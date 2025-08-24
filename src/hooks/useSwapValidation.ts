import { useEffect, useState } from 'react';
import { Token } from '../types';
import { compareNumericStrings, subtractServiceFee } from '../utils';

interface useSwapValidationProps {
  watchFromCurrencyValue: string;
  watchToCurrencyValue: string;
  fromToken?: Token;
  toToken?: Token;
  to: string | null;
  setValue: (
    name: 'toCurrency',
    value: string,
    options?:
      | Partial<{
          shouldValidate: boolean;
          shouldDirty: boolean;
          shouldTouch: boolean;
        }>
      | undefined
  ) => void;
}

export function useSwapValidation({
  watchFromCurrencyValue,
  watchToCurrencyValue,
  fromToken,
  toToken,
  to,
  setValue,
}: useSwapValidationProps) {
  const [swapBtnMessage, setSwapBtnMessage] = useState<string>('Select An Asset');
  const [disableSwapBtn, setDisableSwapBtn] = useState(true);

  useEffect(() => {
    const resultCompare = compareNumericStrings(
      subtractServiceFee(watchFromCurrencyValue),
      fromToken?.balance || ''
    );

    if (watchFromCurrencyValue && toToken) setValue('toCurrency', watchFromCurrencyValue);
    else if (!watchFromCurrencyValue && toToken) setValue('toCurrency', '');

    switch (true) {
      case resultCompare > 0 && Boolean(toToken?.contractId):
        setSwapBtnMessage('Insufficient Balance');
        setDisableSwapBtn(true);
        break;
      case watchFromCurrencyValue && resultCompare <= 0 && Boolean(toToken?.contractId):
        setSwapBtnMessage('Swap');
        setDisableSwapBtn(false);
        break;
      case (!watchFromCurrencyValue || !watchToCurrencyValue) && Boolean(toToken):
        setSwapBtnMessage('Enter An Amount');
        setDisableSwapBtn(true);
        break;
      default:
        setDisableSwapBtn(true);
        break;
    }
  }, [watchFromCurrencyValue, to]);

  return { swapBtnMessage, disableSwapBtn };
}
