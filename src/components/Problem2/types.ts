import { Token } from '@/types';
import { SWAP_TYPE } from '@/types/enum';

export type CurrencySwapForm = {
  fromCurrency: string;
  toCurrency: string;
};

export type SwapPriceDetailsProps = {
  fromToken?: Token;
  toToken?: Token;
  disableSwapBtn: boolean;
  toTokenValue?: string;
};

export type SearchTokenModalProps = {
  swapType: SWAP_TYPE;
  fromToken?: Token;
  toToken?: Token;
};

export type BtnSelectTokenProps = {
  swapType: SWAP_TYPE;
  fromToken?: Token;
  toToken?: Token;
};

export type AmountSelectorProps = {
  onSelect: (percent: number) => void;
};
