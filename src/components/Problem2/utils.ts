import { Token, UserToken } from '@/types';

export const mapBalanceToken = (
  mockTokens: Token[],
  contractIdToken: string | null,
  userBalance: UserToken[]
) => {
  const currentToken = mockTokens.find((item) => item.contractId === contractIdToken);
  if (!currentToken) return undefined;

  const matchedUserItem = userBalance.find(
    (userItem) => userItem.contractId === currentToken.contractId
  );

  return matchedUserItem ? { ...currentToken, ...matchedUserItem } : currentToken;
};
