import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, AlertTriangle, ShieldCheck, Search } from 'lucide-react';
import { PageTransition } from '../components/PageTransition';
import { GlassCard } from '../components/ui/GlassCard';
import { GlassInput } from '../components/ui/GlassInput';
import { GlassButton } from '../components/ui/GlassButton';

type ScanState = 'idle' | 'scanning' | 'success' | 'danger';

export function Phishing() {
  const [url, setUrl] = useState('');
  const [status, setStatus] = useState<ScanState>('idle');

  const handleScan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) return;

    setStatus('scanning');
    
    // Simulate network parsing
    setTimeout(() => {
      // Dummy logic to toggle results based on domain for demonstration
      setStatus(url.includes('secure') ? 'success' : 'danger');
    }, 2500);
  };

  const getStatusContent = () => {
    switch (status) {
      case 'scanning':
        return (
          <GlassCard className="mt-12 text-center w-full max-w-2xl relative overflow-hidden border-brand-cyan/50">
            <div className="absolute inset-0 bg-brand-cyan/10 animate-scan z-0" />
            <div className="relative z-10 py-12">
              <div className="w-16 h-16 rounded-full border-t-2 border-r-2 border-brand-cyan animate-spin mx-auto mb-6" />
              <h2 className="text-2xl font-bold mb-2">Analyzing Target</h2>
              <p className="text-gray-400">Executing heuristic analysis on DOM vectors and TLS certificates...</p>
            </div>
          </GlassCard>
        );
      case 'success':
        return (
          <GlassCard className="mt-12 w-full max-w-2xl border-green-500/50 shadow-[0_0_40px_rgba(34,197,94,0.15)] relative overflow-hidden">
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="flex flex-col items-center text-center py-8"
            >
              <div className="w-20 h-20 rounded-full bg-green-500/10 flex items-center justify-center mb-6">
                <ShieldCheck className="w-10 h-10 text-green-500" />
              </div>
              <h2 className="text-3xl font-bold text-green-400 mb-2 border-b-2 border-transparent hover:border-green-400 transition-colors">Target Verified</h2>
              <p className="text-gray-300 mb-6">No malicious signatures detected across heuristic databases.</p>
              
              <div className="w-full grid grid-cols-2 gap-4 mt-4 text-left">
                <div className="bg-black/30 p-4 rounded-xl border border-white/5">
                  <span className="text-sm text-gray-500 block mb-1">SSL/TLS</span>
                  <span className="font-mono text-green-400 text-sm">Valid (grade A+)</span>
                </div>
                <div className="bg-black/30 p-4 rounded-xl border border-white/5">
                  <span className="text-sm text-gray-500 block mb-1">Domain Age</span>
                  <span className="font-mono text-gray-200 text-sm">4.2 Years Old</span>
                </div>
              </div>
            </motion.div>
          </GlassCard>
        );
      case 'danger':
        return (
          <GlassCard className="mt-12 w-full max-w-2xl border-red-500/50 shadow-[0_0_50px_rgba(239,68,68,0.2)] relative overflow-hidden">
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1, transition: { type: 'spring' } }}
              className="flex flex-col items-center text-center py-8 relative z-10"
            >
               <motion.div 
                 animate={{ opacity: [0.5, 1, 0.5] }}
                 transition={{ repeat: Infinity, duration: 2 }}
                 className="absolute inset-0 bg-red-500/5 z-0 pointer-events-none rounded-xl"
               />
              <div className="w-20 h-20 rounded-full bg-red-500/10 flex items-center justify-center mb-6 relative z-10 border border-red-500/20">
                <AlertTriangle className="w-10 h-10 text-red-500 z-10" />
              </div>
              <h2 className="text-3xl font-bold text-red-500 mb-2 relative z-10">Critical Threat Detected</h2>
              <p className="text-gray-300 mb-6 relative z-10">This domain exhibits strong characteristics of a phishing operation.</p>
              
              <div className="w-full text-left space-y-3 relative z-10">
                <div className="flex items-center gap-3 bg-red-500/10 p-3 rounded-lg border border-red-500/20">
                  <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                  <span className="text-sm text-red-200">Suspicious TLD discrepancy detected.</span>
                </div>
                <div className="flex items-center gap-3 bg-orange-500/10 p-3 rounded-lg border border-orange-500/20">
                  <div className="w-2 h-2 rounded-full bg-orange-500" />
                  <span className="text-sm text-orange-200">Recently registered domain (2 days old).</span>
                </div>
              </div>
            </motion.div>
          </GlassCard>
        );
      default:
        return null;
    }
  };

  return (
    <PageTransition>
      <div className="flex-1 flex flex-col items-center justify-center max-w-4xl mx-auto w-full">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-brand-cyan">
            Phishing Link Scanner
          </h1>
          <p className="text-gray-400 max-w-xl mx-auto">
            Deploy advanced heuristics to analyze URLs for deceitful homoglyphs, bad SSL reputations, and known malicious patterns before you click.
          </p>
        </div>

        <form onSubmit={handleScan} className="w-full relative z-20 flex flex-col md:flex-row gap-4 items-center justify-center max-w-2xl px-4">
          <GlassInput 
            icon={<Globe className="w-5 h-5" />}
            placeholder="https://suspicious-link.example.com"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            disabled={status === 'scanning'}
            className="flex-1 text-lg py-5"
          />
          <GlassButton 
            type="submit" 
            variant="primary" 
            disabled={status === 'scanning' || !url}
            className="w-full md:w-auto py-5 px-8 flex items-center justify-center gap-2 whitespace-nowrap"
          >
            <Search className="w-5 h-5" /> Execute Scan
          </GlassButton>
        </form>

        <AnimatePresence mode="wait">
          {status !== 'idle' && (
            <motion.div
              key={status}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full flex justify-center"
            >
              {getStatusContent()}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </PageTransition>
  );
}
