import { FC, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { EXECUTION_FEE, TRANSACTION_FEE } from '@/constants';
import { subtractServiceFee } from '@/utils';
import { SwapPriceDetailsProps } from '../types';

export const SwapPriceDetails: FC<SwapPriceDetailsProps> = ({
  fromToken,
  toToken,
  disableSwapBtn,
  toTokenValue = '',
}) => {
  const [showDetails, setShowDetails] = useState(false);
  const { name: fromName } = fromToken ?? {};
  const { name: toName } = toToken ?? {};

  // Business logic for example 1-1
  const minReceive = subtractServiceFee(toTokenValue);

  return (
    <div className=" text-gray-700  rounded-md w-full max-w-lg mx-auto">
      <div className="flex justify-between items-center font-bold text-sm">
        <span>
          1 {fromName} = 1 {toName}
        </span>
        <button
          type="button"
          onClick={() => setShowDetails((prev) => !prev)}
          className="flex justify-center items-center cursor-pointer text-blue-500 focus:outline-none"
        >
          <span>Details</span> {showDetails ? <ChevronUp /> : <ChevronDown />}
        </button>
      </div>

      <AnimatePresence>
        {showDetails && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden mt-4 text-sm space-y-2"
          >
            <div className="flex justify-between text-gray-400">
              <span>Min receive</span>
              <span className="text-gray-700">
                {disableSwapBtn ? '-' : `${minReceive} ${toName}`}
              </span>
            </div>
            <div className="flex justify-between text-gray-400">
              <span>Execution Fee</span>
              <span className="text-gray-700">{`${EXECUTION_FEE} ${fromName}`}</span>
            </div>
            <div className="flex justify-between text-gray-400">
              <span>Transaction Fee</span>
              <span className="text-gray-700">{`${TRANSACTION_FEE} ${fromName}`}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
