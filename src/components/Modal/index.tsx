import { ReactNode, useEffect } from 'react';
import ReactDOM from 'react-dom';
import { useModal } from '../../context/ModalContext';

export default function Modal({ children }: { children: ReactNode }) {
  const { hideModal } = useModal();

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') hideModal();
    };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [hideModal]);

  return ReactDOM.createPortal(
    <div
      className=" fixed inset-0 z-50 bg-black/50 flex items-center justify-center"
      onClick={hideModal}
    >
      <div
        className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={hideModal}
          className="cursor-pointer absolute top-2 right-3 text-gray-400 hover:text-gray-700"
        >
          ✕
        </button>
        {children}
      </div>
    </div>,
    document.body
  );
}
