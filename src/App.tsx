import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Problem1 from './components/Problem1';
import Problem2 from './components/Problem2';
import Header from './components/layout/Header';
import { UserWalletProvider } from './context/UserWalletContext';
import { ModalProvider } from './context/ModalContext';

function App() {
  return (
    <Router>
      <UserWalletProvider>
        <ModalProvider>
          <main className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-300 p-4">
            <Header />
            <Routes>
              <Route path="/" element={<Problem1 />} />
              <Route path="/problem2" element={<Problem2 />} />
            </Routes>
          </main>
        </ModalProvider>
      </UserWalletProvider>
    </Router>
  );
}

export default App;
