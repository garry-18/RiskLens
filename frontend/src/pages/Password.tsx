import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, EyeOff, KeyRound, CheckCircle2, AlertCircle } from 'lucide-react';
import { PageTransition } from '../components/PageTransition';
import { GlassCard } from '../components/ui/GlassCard';
import { GlassInput } from '../components/ui/GlassInput';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function Password() {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // Simple heuristic for demo
  const calculateStrength = (pwd: string) => {
    let score = 0;
    if (!pwd) return { score: 0, label: 'Weak', color: 'bg-red-500', width: '0%' };
    
    if (pwd.length > 8) score += 1;
    if (pwd.length > 12) score += 1;
    if (/[A-Z]/.test(pwd)) score += 1;
    if (/[0-9]/.test(pwd)) score += 1;
    if (/[^a-zA-Z0-9]/.test(pwd)) score += 1;

    if (score <= 1) return { score, label: 'Weak', color: 'from-red-600 to-red-400', width: '25%' };
    if (score === 2) return { score, label: 'Fair', color: 'from-red-500 to-orange-400', width: '50%' };
    if (score === 3) return { score, label: 'Good', color: 'from-orange-400 to-yellow-400', width: '75%' };
    return { score, label: 'Strong', color: 'from-brand-violet to-brand-cyan', width: '100%' };
  };

  const strength = useMemo(() => calculateStrength(password), [password]);

  const reqs = [
    { label: 'Minimum 12 characters', met: password.length > 12 },
    { label: 'Contains uppercase letter', met: /[A-Z]/.test(password) },
    { label: 'Contains numeral', met: /[0-9]/.test(password) },
    { label: 'Contains special character', met: /[^a-zA-Z0-9]/.test(password) },
  ];

  return (
    <PageTransition>
      <div className="flex-1 flex flex-col items-center justify-center max-w-4xl mx-auto w-full py-12">
        <div className="text-center mb-12">
          <div className="w-16 h-16 mx-auto bg-gradient-to-br from-brand-violet/20 to-brand-cyan/20 border border-brand-cyan/30 rounded-2xl flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(6,182,212,0.15)]">
            <KeyRound className="w-8 h-8 text-brand-cyan" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">
            Password Health
          </h1>
          <p className="text-gray-400 max-w-xl mx-auto">
            Evaluate cryptographic entropy. Visualize password complexity against modern brute-force algorithms in real-time.
          </p>
        </div>

        <GlassCard className="w-full max-w-2xl p-8 border-brand-violet/30 bg-black/40">
          <div className="relative mb-8">
            <GlassInput 
              icon={<KeyRound className="w-5 h-5 text-gray-400" />}
              type={showPassword ? 'text' : 'password'}
              placeholder="Enter cryptographic key..."
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="pr-12 py-5"
            />
            <button 
              type="button"
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors p-2"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>

          <div className="mb-8">
            <div className="flex justify-between items-end mb-2">
              <span className="text-sm font-medium text-gray-300">Entropy Level</span>
              <motion.span 
                key={strength.label}
                initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }}
                className={twMerge("text-sm font-bold uppercase tracking-wider", 
                  strength.score > 2 ? "text-brand-cyan" : strength.score > 1 ? "text-yellow-400" : "text-red-400"
                )}
              >
                {password ? strength.label : 'Waiting...'}
              </motion.span>
            </div>
            {/* Animated Strength Bar */}
            <div className="h-2 w-full bg-gray-800 rounded-full overflow-hidden">
              <motion.div 
                className={`h-full bg-gradient-to-r ${strength.color}`}
                initial={{ width: '0%' }}
                animate={{ width: password ? strength.width : '0%' }}
                transition={{ duration: 0.4, ease: "easeOut" }}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {reqs.map((r, i) => (
              <div key={i} className="flex items-center gap-3 bg-white/5 p-3 rounded-lg border border-white/5">
                <AnimatePresence mode="wait">
                  {r.met ? (
                    <motion.div key="check" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                      <CheckCircle2 className="w-5 h-5 text-brand-cyan" />
                    </motion.div>
                  ) : (
                    <motion.div key="circle" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                      <AlertCircle className="w-5 h-5 text-gray-500" />
                    </motion.div>
                  )}
                </AnimatePresence>
                <span className={clsx("text-sm transition-colors", r.met ? "text-gray-200" : "text-gray-500")}>
                  {r.label}
                </span>
              </div>
            ))}
          </div>

        </GlassCard>
      </div>
    </PageTransition>
  );
}
