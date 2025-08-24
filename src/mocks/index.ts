import { Token } from '../types';
import btc from './../assets/tokens/BTC.svg';
import eth from './../assets/tokens/ETH.svg';
import ada from './../assets/tokens/ADA.svg';
import algo from './../assets/tokens/ALGO.svg';
import atom from './../assets/tokens/ATOM.svg';
import bake from './../assets/tokens/BAKE.svg';
import sushi from './../assets/tokens/SUSHI.svg';
import dodo from './../assets/tokens/DODO.svg';
import inch from './../assets/tokens/1INCH.svg';
import bnb from './../assets/tokens/BNB.svg';

export const mockTokens: Token[] = [
  {
    contractId: 'btc',
    name: 'BTC',
    ticker: 'Bitcoin',
    symbol: 'B',
    icon: btc,
  },
  {
    name: 'ETH',
    ticker: 'Ethereum',
    symbol: 'E',
    contractId: 'eth',
    icon: eth,
  },
  {
    contractId: 'ada',
    name: 'ADA',
    ticker: 'Cardano',
    symbol: '₳',
    icon: ada,
  },
  {
    contractId: 'bnb',
    name: 'BNB',
    ticker: 'BNB Smart Chain',
    icon: bnb,
  },
  {
    contractId: 'algo',
    name: 'ALGO',
    ticker: 'Algorand',
    icon: algo,
  },
  {
    contractId: '0xe02df9e3e622debdd69fb838bb799e3f168902c5',
    name: 'BAKE',
    ticker: 'BAKE',
    icon: bake,
    warning: true,
  },
  {
    name: 'Atom',
    ticker: 'Atom',
    contractId: 'atom',
    icon: atom,
  },
  {
    contractId: '0x6b3595068778dd592e39a122f4f5a5cf09c90fe2',
    name: 'Sushi',
    ticker: 'Sushi',
    icon: sushi,
    warning: true,
  },
  {
    contractId: 'e5a42a1a1d3d1da71b0449663c32798725888d2eb0843c4da',
    name: '1inch',
    ticker: '1inch',
    icon: inch,
    warning: true,
  },
  {
    contractId: '0x43dfc4159d86f3a37a5a4b3d4580b888ad7d4ddd',
    name: 'DODO',
    ticker: 'dodo',
    icon: dodo,
    warning: true,
  },
];
