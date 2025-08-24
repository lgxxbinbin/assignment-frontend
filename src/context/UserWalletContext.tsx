import { createContext, useContext, useState, ReactNode } from 'react';
import { UserToken } from '../types';

interface UserWalletContextType {
  userBalance: UserToken[];
  setUserBalance: React.Dispatch<React.SetStateAction<UserToken[]>>;
}

const UserWalletContext = createContext<UserWalletContextType | null>(null);

export const UserWalletProvider = ({ children }: { children: ReactNode }) => {
  const [userBalance, setUserBalance] = useState<UserToken[]>([
    {
      contractId: 'btc',
      name: 'BTC',
      ticker: 'Bitcoin',
      balance: '2000',
    },
  ]);

  return (
    <UserWalletContext.Provider value={{ userBalance, setUserBalance }}>
      {children}
    </UserWalletContext.Provider>
  );
};

export const useUserWallet = () => {
  const ctx = useContext(UserWalletContext);
  if (!ctx) throw new Error('useUserWallet must be used within UserWalletProvider');
  return ctx;
};
