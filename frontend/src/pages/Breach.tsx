import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Shield, AlertOctagon, CheckCircle2, History } from 'lucide-react';
import { PageTransition } from '../components/PageTransition';
import { GlassCard } from '../components/ui/GlassCard';
import { GlassInput } from '../components/ui/GlassInput';
import { GlassButton } from '../components/ui/GlassButton';
import { twMerge } from 'tailwind-merge';

type BreachState = 'idle' | 'scanning' | 'clean' | 'compromised';

const mockBreaches = [
  { id: 1, name: 'Canva', date: 'May 2019', data: ['Email addresses', 'Passwords', 'Usernames'], severity: 'high' },
  { id: 2, name: 'Apollo', date: 'July 2018', data: ['Email addresses', 'Names', 'Phone numbers', 'Titles'], severity: 'medium' },
  { id: 3, name: 'LinkedIn', date: 'May 2016', data: ['Email addresses', 'Passwords'], severity: 'high' },
];

export function Breach() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<BreachState>('idle');

  const handleScan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setStatus('scanning');
    
    // Simulate API search
    setTimeout(() => {
      // Dummy logic
      setStatus(email.includes('test') ? 'clean' : 'compromised');
    }, 2000);
  };

  const getStatusContent = () => {
    switch (status) {
      case 'scanning':
        return (
          <GlassCard className="mt-12 text-center w-full max-w-xl mx-auto border-brand-indigo/50">
            <div className="py-12">
              <div className="relative w-20 h-20 mx-auto mb-6">
                <div className="absolute inset-0 border-4 border-transparent border-t-brand-indigo border-r-brand-violet rounded-full animate-spin" />
                <div className="absolute inset-2 border-4 border-transparent border-b-brand-cyan border-l-brand-violet rounded-full animate-spin" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }} />
                <Mail className="absolute inset-0 m-auto w-6 h-6 text-brand-indigo animate-pulse" />
              </div>
              <h2 className="text-2xl font-bold mb-2">Querying Dark Web Databases</h2>
              <p className="text-gray-400">Searching across 12B+ compromised records...</p>
            </div>
          </GlassCard>
        );
      case 'clean':
        return (
          <GlassCard className="mt-12 w-full max-w-xl mx-auto border-green-500/30 text-center py-10">
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring' }}>
              <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-4" />
              <h2 className="text-3xl font-bold text-green-400 mb-2">No Breaches Found</h2>
              <p className="text-gray-300">Your email address does not appear in any known public data breaches or dark web dumps.</p>
            </motion.div>
          </GlassCard>
        );
      case 'compromised':
        return (
          <div className="mt-12 w-full max-w-4xl mx-auto flex flex-col items-center">
            <GlassCard className="w-full text-center border-red-500/40 bg-red-500/10 mb-12">
               <AlertOctagon className="w-16 h-16 text-red-500 mx-auto mb-4" />
               <h2 className="text-3xl font-bold text-red-400 mb-2">Compromise Detected</h2>
               <p className="text-red-200">Your email has appeared in {mockBreaches.length} known data breaches. Immediate password change recommended.</p>
            </GlassCard>

            <div className="w-full relative">
              {/* Timeline Line */}
              <div className="absolute left-6 md:left-1/2 top-4 bottom-4 w-0.5 bg-gradient-to-b from-red-500/50 via-brand-violet/50 to-transparent -translate-x-1/2 rounded-full" />
              
              <div className="space-y-12">
                {mockBreaches.map((breach, idx) => (
                  <motion.div 
                    key={breach.id}
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.2 }}
                    className={twMerge(
                      "relative w-full flex flex-col md:flex-row items-center",
                      idx % 2 === 0 ? "md:justify-start" : "md:justify-end"
                    )}
                  >
                    {/* Timeline Node */}
                    <div className="absolute left-6 md:left-1/2 w-4 h-4 rounded-full bg-background border-2 border-red-500 -translate-x-1/2 shadow-[0_0_15px_rgba(239,68,68,0.5)] z-10" />
                    
                    {/* Content Card */}
                    <div className={twMerge(
                      "w-full pl-16 md:pl-0 md:w-[45%]",
                      idx % 2 === 0 ? "md:pr-12 text-left md:text-right" : "md:pl-12 text-left"
                    )}>
                      <GlassCard className="border-red-500/20 hover:border-red-500/40">
                        <div className={twMerge(
                          "flex items-center gap-3 mb-3",
                          idx % 2 === 0 ? "md:justify-end" : "justify-start"
                        )}>
                          <span className="px-3 py-1 bg-red-500/20 text-red-300 rounded-full text-xs font-bold uppercase tracking-wider">{breach.date}</span>
                        </div>
                        <h3 className="text-xl font-bold text-gray-100 mb-2">{breach.name}</h3>
                        <div className="flex flex-wrap gap-2 mt-3">
                          {breach.data.map(d => (
                            <span key={d} className="px-2 py-1 bg-background/50 border border-white/10 rounded-md text-xs text-gray-300">
                              {d}
                            </span>
                          ))}
                        </div>
                      </GlassCard>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <PageTransition>
      <div className="flex-1 flex flex-col py-8 w-full max-w-5xl mx-auto">
        <div className="text-center mb-12 max-w-2xl mx-auto">
          <div className="w-16 h-16 mx-auto bg-gradient-to-br from-brand-indigo/20 to-brand-violet/20 border border-brand-violet/30 rounded-2xl flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(124,58,237,0.15)]">
            <History className="w-8 h-8 text-brand-indigo" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">
            Breach Radar
          </h1>
          <p className="text-gray-400">
            Audit your digital footprint across historical data breaches. Discover if your personal information has been compromised.
          </p>
        </div>

        <form onSubmit={handleScan} className="w-full relative z-20 flex flex-col md:flex-row gap-4 items-center justify-center max-w-2xl mx-auto">
          <GlassInput 
            icon={<Mail className="w-5 h-5" />}
            type="email"
            placeholder="target@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={status === 'scanning'}
            className="flex-1 text-lg py-5"
            required
          />
          <GlassButton 
            type="submit" 
            variant="primary" 
            disabled={status === 'scanning' || !email}
            className="w-full md:w-auto py-5 px-8 flex items-center justify-center gap-2 whitespace-nowrap"
          >
            <Shield className="w-5 h-5" /> Audit Identity
          </GlassButton>
        </form>

        <AnimatePresence mode="wait">
          {status !== 'idle' && (
            <motion.div
              key={status}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full flex-1 mt-8"
            >
              {getStatusContent()}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </PageTransition>
  );
}
