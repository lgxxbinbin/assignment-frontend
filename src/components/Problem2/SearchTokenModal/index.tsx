import { useSearchParams } from 'react-router-dom';
import { FC, useMemo, useState } from 'react';
import { ArrowRightLeft, Search } from 'lucide-react';
import { filterByKeyword } from '@/utils';
import { useModal } from '@/context/ModalContext';
import { Token } from '@/types';
import { useUserWallet } from '@/context/UserWalletContext';
import { SWAP_TYPE } from '@/types/enum';
import { mockTokens } from '@/mocks';
import { SearchTokenModalProps } from '../types';

const SearchTokenModal: FC<SearchTokenModalProps> = ({ swapType, fromToken, toToken }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const { userBalance } = useUserWallet();
  const [searchParams, setSearchParams] = useSearchParams();
  const { hideModal } = useModal();
  const tokenSelected = swapType === SWAP_TYPE.FROM ? fromToken : toToken;

  const mergedTokens = useMemo(() => {
    const excludeId =
      swapType === SWAP_TYPE.FROM && toToken
        ? toToken.contractId
        : swapType === SWAP_TYPE.TO && fromToken
        ? fromToken.contractId
        : null;

    return mockTokens
      .filter((token) => token.contractId !== excludeId)
      .map((token) => {
        const matched = userBalance.find((u) => u.contractId === token.contractId);

        return {
          ...token,
          balance: matched?.balance ?? '0',
        };
      });
  }, []);

  const filteredTokens = useMemo(
    () => filterByKeyword(mergedTokens, searchTerm, ['name', 'ticker', 'contractId']),
    [mergedTokens, searchTerm]
  );

  const handleClickToken = (token: Token) => {
    if (tokenSelected?.contractId === token.contractId) return;

    const newParams = new URLSearchParams(searchParams.toString());
    newParams.set(swapType, token.contractId);
    setSearchParams(newParams);
    hideModal();
  };

  return (
    <div className="max-w-md w-full  bg-white rounded-xl  space-y-3">
      <div className="text-lg font-semibold text-gray-800">Select the asset you want to swap</div>
      <div className="text-sm text-gray-500">Search for a token by name, ticker or policy ID.</div>

      <div className="relative flex justify-center items-center">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search token by name, ticker or policy ID..."
          className="w-full pl-10 pr-4 py-2 border border-purple-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-400"
        />
        <Search className="absolute left-3 text-gray-400" />
      </div>

      <div className="space-y-2 max-h-[300px] overflow-y-auto">
        {filteredTokens.map((token) => (
          <div
            key={token.contractId}
            className={` 'flex items-center justify-between p-3 rounded-lg border',
            ${
              tokenSelected?.contractId === token.contractId
                ? 'border-teal-400 bg-teal-50 cursor-not-allowed'
                : 'border-transparent hover:bg-gray-50 cursor-pointer'
            }`}
            onClick={() => handleClickToken(token)}
          >
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center overflow-hidden">
                {token.icon ? (
                  <img src={token.icon} alt={token.name} className="w-full h-full object-cover" />
                ) : (
                  <div className="text-xs text-gray-500">{token.name.slice(0, 2)}</div>
                )}
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <span className="font-semibold text-gray-800">{token.name}</span>
                  {tokenSelected?.contractId === token.contractId && (
                    <span className="text-xs px-2 py-0.5 bg-teal-100 text-teal-700 rounded-full">
                      Selected
                    </span>
                  )}
                  {token.warning && <ArrowRightLeft className="text-orange-400" />}
                </div>
                <div className="text-xs text-gray-500">{token.ticker}</div>
              </div>
            </div>

            <div className="text-right text-sm text-gray-700">
              <div>Avail. Balance</div>
              <div className="font-medium">{token.balance || 0}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SearchTokenModal;
