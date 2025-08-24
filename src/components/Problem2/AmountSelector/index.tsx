import { FC } from 'react';
import { AmountSelectorProps } from '../types';

const AmountSelector: FC<AmountSelectorProps> = ({ onSelect }) => {
  const handleClick = (percent: number) => {
    onSelect(percent);
  };

  return (
    <div className="flex gap-3 mt-2">
      <button
        type="button"
        className="cursor-pointer rounded-full bg-pink-100 text-pink-500 px-4 py-1 text-sm font-medium hover:bg-pink-200 transition"
        onClick={() => handleClick(0.25)}
      >
        25%
      </button>
      <button
        type="button"
        className="cursor-pointer rounded-full bg-pink-100 text-pink-500 px-4 py-1 text-sm font-medium hover:bg-pink-200 transition"
        onClick={() => handleClick(0.5)}
      >
        50%
      </button>
      <button
        type="button"
        className="cursor-pointer rounded-full bg-pink-100 text-pink-500 px-4 py-1 text-sm font-medium hover:bg-pink-200 transition"
        onClick={() => handleClick(1)}
      >
        Max
      </button>
    </div>
  );
};

export default AmountSelector;
