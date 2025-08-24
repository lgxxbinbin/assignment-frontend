import { useState } from 'react';

const Problem1 = () => {
  const [number, setNumber] = useState('');

  // not recommended for large data
  const sum_to_n_a = (n: number) => {
    let result = 0;
    for (let index = 1; index <= n; index++) {
      result += index;
    }
    return result;
  };

  // not recommended for large data
  const sum_to_n_b = (n: number) => {
    return Array(n)
      .fill(0)
      .reduce((acc, _, i) => acc + (i + 1), 0);
  };

  // best performance for large data
  const sum_to_n_c = (n: number) => {
    return (n * (n + 1)) / 2;
  };

  return (
    <div className="max-w-md mx-auto mt-10 bg-white p-6 rounded-2xl shadow-xl border border-gray-200 space-y-4">
      <label htmlFor="number" className="block text-sm font-medium text-gray-700 mb-1">
        Enter a positive number:
      </label>
      <input
        type="text"
        id="number"
        value={number}
        onChange={(e) => {
          const val = e.target.value;
          console.log('change', val);
          if (/^\d*$/.test(val)) {
            setNumber(val);
          }
        }}
        className="w-full border border-gray-300 rounded px-3 py-2 mb-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      <div className="flex flex-col">
        <span>sum_to_n_c : {sum_to_n_c(Number(number))}</span>
      </div>
    </div>
  );
};

export default Problem1;
