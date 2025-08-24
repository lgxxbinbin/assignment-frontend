import { useMemo } from 'react';

// should split these interface to types folder to reuse along project
interface WalletBalance {
  currency: string;
  amount: number;
  // missing blockchain property
  blockchain: string;
}
interface FormattedWalletBalance extends WalletBalance {
  formatted: string;
}

// seem props are not using so we don't need define interface props for this component
const WalletPage = () => {
  const balances = useWalletBalances();
  const prices = usePrices();

  // specific type avoid any + can split this function to common util to reuse
  const getPriority = (blockchain: string): number => {
    switch (blockchain) {
      case 'Osmosis':
        return 100;
      case 'Ethereum':
        return 50;
      case 'Arbitrum':
        return 30;
      case 'Zilliqa':
        return 20;
      case 'Neo':
        return 20;
      default:
        return -99;
    }
  };

  const sortedBalances = useMemo(() => {
    return balances
      .filter((balance: WalletBalance) => {
        const balancePriority = getPriority(balance.blockchain);
        // balancePriority define but not use, lhsPriority use but not define
        // suppose it will be the one

        return balancePriority > -99 && balance.amount <= 0;
      })
      .sort(
        (lhs: WalletBalance, rhs: WalletBalance) =>
          getPriority(rhs.blockchain) - getPriority(lhs.blockchain)
      );
    // redundant code to sorting
    // redundant prices dependencies
  }, [balances]);

  // remove code if not use

  const rows = sortedBalances.map((balance: FormattedWalletBalance) => {
    const usdValue = prices[balance.currency] * balance.amount;
    // adjust key is unique string
    // remove classes.row because it's not define
    return (
      <WalletRow
        key={`${balance.blockchain}-${balance.currency}`}
        amount={balance.amount}
        usdValue={usdValue}
        formattedAmount={balance.formatted}
      />
    );
  });

  // pass rest parameters to div mean nothing -> remove
  return <div>{rows}</div>;
};

// missing export component
export default WalletPage;
