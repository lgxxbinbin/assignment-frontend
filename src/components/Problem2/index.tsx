import { useSearchParams } from 'react-router-dom';
import { Controller, ControllerRenderProps, useForm, useWatch } from 'react-hook-form';
import { ChangeEvent, useEffect, useMemo, useState } from 'react';
import { ArrowRightLeft } from 'lucide-react';
import Big from 'big.js';

import { useUserWallet } from '@/context/UserWalletContext';
import { formatShortNumber, formatWithCommas, isNotZero, subtractServiceFee } from '@/utils';
import { SwapPriceDetails } from './SwapPriceDetails';
import { mapBalanceToken } from './utils';
import AmountSelector from './AmountSelector';
import { Loading } from '@/assets/Loading';
import BtnSelectToken from './BtnSelectToken';
import { useSwapValidation } from '@/hooks/useSwapValidation';
import { CurrencySwapForm } from './types';
import { mockTokens } from '@/mocks';
import { SWAP_TYPE } from '@/types/enum';
import { NUMBER_WITH_DECIMAL_PATTERN } from '@/constants';

const CurrencySwapForm = () => {
  const { control, handleSubmit, setValue, getValues } = useForm<CurrencySwapForm>({
    defaultValues: {
      fromCurrency: '',
      toCurrency: '',
    },
  });

  const [isLoading, setIsLoading] = useState(false);

  const [searchParams, setSearchParams] = useSearchParams();
  const { userBalance, setUserBalance } = useUserWallet();
  const from = searchParams.get('from');
  const to = searchParams.get('to');

  const fromToken = useMemo(
    () => mapBalanceToken(mockTokens, from, userBalance),
    [from, userBalance]
  );
  const toToken = useMemo(() => mapBalanceToken(mockTokens, to, userBalance), [to, userBalance]);

  const watchFromCurrencyValue = useWatch({ control, name: 'fromCurrency' });
  const watchToCurrencyValue = useWatch({ control, name: 'toCurrency' });

  const { swapBtnMessage, disableSwapBtn } = useSwapValidation({
    watchFromCurrencyValue,
    watchToCurrencyValue,
    fromToken,
    toToken,
    to,
    setValue,
  });

  useEffect(() => {
    if (watchToCurrencyValue && fromToken) setValue('fromCurrency', watchToCurrencyValue);
    else if (!watchToCurrencyValue && fromToken) setValue('fromCurrency', '');
  }, [watchToCurrencyValue, from]);

  const onSubmit = async (data: CurrencySwapForm) => {
    if (disableSwapBtn) return;

    setIsLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      const { fromCurrency, toCurrency } = data;

      if (!fromToken?.balance) return;
      let hasNewToken = true;

      const newUserBalance = userBalance.map((item) => {
        const isFromToken = item.contractId === fromToken.contractId;
        const isToToken = item.contractId === toToken?.contractId;

        if (isFromToken && item.balance) {
          const updatedBalance = new Big(item.balance).minus(fromCurrency);
          return {
            ...item,
            balance: subtractServiceFee(updatedBalance.toString()),
          };
        }

        if (isToToken && item.balance) {
          hasNewToken = false;
          const updatedBalance = new Big(item.balance).plus(fromCurrency);
          return {
            ...item,
            balance: updatedBalance.toString(),
          };
        }

        return item;
      });

      setValue('fromCurrency', '');
      setValue('toCurrency', '');

      if (toToken && hasNewToken)
        return setUserBalance([
          ...newUserBalance,
          {
            ...toToken,
            balance: toCurrency,
          },
        ]);

      return setUserBalance(newUserBalance);
    } catch (err) {
      console.error('Simulated swap error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const swap = () => {
    if (!to) return;

    setValue('fromCurrency', watchToCurrencyValue);
    setValue('toCurrency', watchFromCurrencyValue);

    const newParams = new URLSearchParams(searchParams.toString());
    newParams.set('from', toToken?.contractId ?? 'btc');
    fromToken && newParams.set('to', fromToken?.contractId);

    setSearchParams(newParams);
  };

  const handleSelectAmount = (percent: number) => {
    const { balance = '' } = fromToken ?? {};
    if (!isNotZero(balance)) return setValue('fromCurrency', '');

    if (percent === 1) {
      return setValue('fromCurrency', subtractServiceFee(Big(balance).times(percent).toString()));
    }
    setValue('fromCurrency', Big(balance).times(percent).toString());
  };

  const handleChangeInput = <T extends Record<string, any>>(
    e: ChangeEvent<HTMLInputElement>,
    field: ControllerRenderProps<T, any>
  ) => {
    {
      // Only allow numbers and decimal point
      const value = e.target.value.replace(NUMBER_WITH_DECIMAL_PATTERN, '');
      const decimalCount = value.split('.').length - 1;
      if (decimalCount > 1) return;

      // Store the raw string value (without commas) in form state
      field.onChange(value);
    }
  };

  return (
    <form className="max-w-md mx-auto mt-10 bg-white p-6 rounded-2xl shadow-xl border border-gray-200 space-y-4">
      <div className="border border-gray-300 rounded-lg flex flex-col">
        <div className="flex justify-between px-3 py-2">
          <span>You sell</span>
          <span>Avail. Balance: {formatShortNumber(fromToken?.balance)}</span>
        </div>
        <div className="flex justify-between items-center ">
          <Controller
            name="fromCurrency"
            control={control}
            render={({ field }) => {
              return (
                <input
                  {...field}
                  value={formatWithCommas(field.value)}
                  onChange={(e) => handleChangeInput(e, field)}
                  type="text"
                  placeholder="0.00"
                  className="text-4xl w-[65%] px-3 py-2 border-0 rounded-none focus:ring-0 focus:outline-none"
                />
              );
            }}
          />

          <BtnSelectToken swapType={SWAP_TYPE.FROM} fromToken={fromToken} toToken={toToken} />
        </div>
        <div className="flex justify-end px-3 pb-2">
          <AmountSelector onSelect={handleSelectAmount} />
        </div>
      </div>

      <div className="flex justify-center">
        <button
          type="button"
          onClick={swap}
          className="bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-full p-2 cursor-pointer"
          aria-label="Swap currencies"
        >
          <ArrowRightLeft className="w-5 h-5" />
        </button>
      </div>

      <div className="border border-gray-300 rounded-lg flex flex-col">
        <div className="flex justify-between px-3 py-2">
          <span>You buy</span>
          <span>Avail. Balance: {formatShortNumber(toToken?.balance)}</span>
        </div>
        <div className="flex justify-between items-center ">
          <Controller
            name="toCurrency"
            control={control}
            render={({ field }) => (
              <input
                value={formatWithCommas(field.value)}
                onChange={(e) => handleChangeInput(e, field)}
                type="text"
                placeholder="0.00"
                className="text-4xl w-[65%] px-3 py-2 border-0 rounded-none focus:ring-0 focus:outline-none"
              />
            )}
          />

          <BtnSelectToken swapType={SWAP_TYPE.TO} fromToken={fromToken} toToken={toToken} />
        </div>
      </div>

      <SwapPriceDetails
        fromToken={fromToken}
        toToken={toToken}
        disableSwapBtn={disableSwapBtn}
        toTokenValue={getValues('toCurrency')}
      />

      <button
        type="submit"
        onClick={handleSubmit(onSubmit)}
        className={`w-full rounded-lg flex justify-center py-4 text-white text-center font-medium
        hover:bg-pink-300 transition-colors
        ${
          disableSwapBtn || isLoading
            ? 'cursor-not-allowed bg-pink-300'
            : 'cursor-pointer bg-pink-400'
        }
        `}
      >
        {isLoading ? <Loading /> : swapBtnMessage}
      </button>
    </form>
  );
};

export default CurrencySwapForm;
