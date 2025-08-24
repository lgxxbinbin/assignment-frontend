export type Token = {
  contractId: string;
  name: string;
  ticker: string;
  icon: string;
  balance?: string;
  warning?: boolean;
  symbol?: string;
};

export type UserToken = Omit<Token, 'warning' | 'icon'>;
