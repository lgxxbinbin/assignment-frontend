import { Link } from 'react-router-dom';

function Header() {
  return (
    <header className="bg-lightblue-600 text-white p-4 shadow-md">
      <nav className="flex gap-4">
        <Link to="/" className="hover:underline">
          Problem 1
        </Link>
        <Link to="/problem2?from=btc" className="hover:underline">
          Problem 2
        </Link>
      </nav>
    </header>
  );
}

export default Header;
