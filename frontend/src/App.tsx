import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Header } from './components/Header';
import { Dashboard } from './pages/Dashboard';
import { Phishing } from './pages/Phishing';
import { Breach } from './pages/Breach';
import { Password } from './pages/Password';

function App() {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-background text-gray-100 flex flex-col font-sans selection:bg-brand-violet/30 overflow-x-hidden">
      {/* Background gradients for Deep Sea vibe */}
      <div className="fixed inset-0 z-[-1] pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-brand-violet/10 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-brand-cyan/10 blur-[120px]" />
        <div className="absolute top-[40%] left-[50%] translate-x-[-50%] w-[50%] h-[50%] rounded-full bg-brand-indigo/5 blur-[150px]" />
      </div>

      <Header />
      
      <main className="flex-1 flex flex-col relative w-full h-full">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/phishing" element={<Phishing />} />
            <Route path="/breach" element={<Breach />} />
            <Route path="/password" element={<Password />} />
          </Routes>
        </AnimatePresence>
      </main>
    </div>
  );
}

export default App;
