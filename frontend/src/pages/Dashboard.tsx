import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ShieldAlert, MailOpen, KeyRound, ArrowRight } from 'lucide-react';
import { GlassCard } from '../components/ui/GlassCard';

const container: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const item: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
};

export function Dashboard() {
  return (
    <motion.div 
      variants={container}
      initial="hidden"
      animate="show"
      className="flex-1 flex flex-col justify-center items-center py-12"
    >
      <motion.div variants={item} className="text-center max-w-3xl mb-16">
        <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-brand-cyan to-brand-violet tracking-tight">
          Next-Gen Digital Security
        </h1>
        <p className="text-lg md:text-xl text-gray-400">
          Advanced threat detection and vulnerability scanning. Protect your digital footprint with RiskLens' comprehensive security suite.
        </p>
      </motion.div>

      <motion.div 
        variants={container}
        className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl"
      >
        {/* Phishing Card */}
        <motion.div variants={item}>
          <Link to="/phishing" className="block outline-none focus:ring-2 focus:ring-brand-violet/50 rounded-2xl">
            <GlassCard className="h-full group cursor-pointer border-[rgba(124,58,237,0.3)] bg-[rgba(26,32,44,0.5)]">
              <div className="w-14 h-14 rounded-full bg-blue-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <ShieldAlert className="w-7 h-7 text-blue-400" />
              </div>
              <h3 className="text-xl font-bold mb-3">Phishing Defense</h3>
              <p className="text-gray-400 mb-6 text-sm">Analyze URLs in real-time to detect malicious phishing attempts and deceptive domains.</p>
              <div className="flex items-center text-brand-cyan font-medium group-hover:translate-x-1 transition-transform">
                Launch Scanner <ArrowRight className="w-4 h-4 ml-2" />
              </div>
            </GlassCard>
          </Link>
        </motion.div>

        {/* Breach Card */}
        <motion.div variants={item}>
          <Link to="/breach" className="block outline-none focus:ring-2 focus:ring-brand-violet/50 rounded-2xl">
            <GlassCard className="h-full group cursor-pointer border-[rgba(124,58,237,0.3)] bg-[rgba(26,32,44,0.5)]">
              <div className="w-14 h-14 rounded-full bg-red-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <MailOpen className="w-7 h-7 text-red-400" />
              </div>
              <h3 className="text-xl font-bold mb-3">Breach Radar</h3>
              <p className="text-gray-400 mb-6 text-sm">Check if your email address or personal credentials have appeared in known data breaches.</p>
              <div className="flex items-center text-red-400 font-medium group-hover:translate-x-1 transition-transform">
                Check Status <ArrowRight className="w-4 h-4 ml-2" />
              </div>
            </GlassCard>
          </Link>
        </motion.div>

        {/* Password Card */}
        <motion.div variants={item}>
          <Link to="/password" className="block outline-none focus:ring-2 focus:ring-brand-violet/50 rounded-2xl">
            <GlassCard className="h-full group cursor-pointer border-[rgba(124,58,237,0.3)] bg-[rgba(26,32,44,0.5)]">
              <div className="w-14 h-14 rounded-full bg-emerald-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <KeyRound className="w-7 h-7 text-emerald-400" />
              </div>
              <h3 className="text-xl font-bold mb-3">Password Health</h3>
              <p className="text-gray-400 mb-6 text-sm">Evaluate password strength and entropy to ensure maximum resilience against attacks.</p>
              <div className="flex items-center text-emerald-400 font-medium group-hover:translate-x-1 transition-transform">
                Test Strength <ArrowRight className="w-4 h-4 ml-2" />
              </div>
            </GlassCard>
          </Link>
        </motion.div>

      </motion.div>
    </motion.div>
  );
}
