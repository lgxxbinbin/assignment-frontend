import { ChevronDown } from 'lucide-react';
import { FC } from 'react';
import SearchTokenModal from '../SearchTokenModal';
import { BtnSelectTokenProps } from '../types';
import Modal from '@/components/Modal';
import { useModal } from '@/context/ModalContext';
import { SWAP_TYPE } from '@/types/enum';

const BtnSelectToken: FC<BtnSelectTokenProps> = ({ swapType, fromToken, toToken }) => {
  const { showModal } = useModal();

  const currentToken = swapType === SWAP_TYPE.FROM ? fromToken : toToken;
  const { name, icon } = currentToken ?? {};

  const handleClick = () => {
    showModal(
      <Modal>
        <SearchTokenModal swapType={swapType} fromToken={fromToken} toToken={toToken} />
      </Modal>
    );
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className="flex justify-center mr-3 gap-2 cursor-pointer
        rounded-full border border-gray-200 bg-white shadow-sm hover:shadow-md transition px-3 py-2"
    >
      {name ? (
        <>
          <img className="w-6 h-6 rounded-full" src={icon} alt="token logo" />
          <span className="text-gray-700 font-semibold">{name}</span>
          <ChevronDown />
        </>
      ) : (
        <span className="text-gray-700 font-semibold">Select token</span>
      )}
    </button>
  );
};

export default BtnSelectToken;
