import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { User, X, ArrowRight, CheckCircle2, HelpCircle, CircleDollarSign } from 'lucide-react';
import { LoginModalContent } from './LoginModal';

interface AuthModalProps {
  showLoginModal: boolean;
  resetToLanding: () => void;
  isLoading: boolean;
  loginError: string;
  handleGoogleLogin: () => void;
  setShowLoginModal: (show: boolean) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  showLoginModal,
  resetToLanding,
  isLoading,
  loginError,
  handleGoogleLogin,
  setShowLoginModal,
}) => {
  return (
    <AnimatePresence>
      {showLoginModal && (
        <div className="fixed inset-0 z-[100] flex items-start justify-center p-4 overflow-y-auto py-10 md:items-center">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={resetToLanding}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm"
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative bg-white rounded-[2.5rem] shadow-2xl w-full max-w-md my-auto"
          >
            <div className="p-8 md:p-12">
              <LoginModalContent 
                setShowLoginModal={setShowLoginModal}
                isLoading={isLoading}
                loginError={loginError}
                handleGoogleLogin={handleGoogleLogin}
              />
            </div>
            <button onClick={resetToLanding} className="absolute top-6 right-6 p-2 hover:bg-slate-100 rounded-full transition-colors">
              <X className="w-5 h-5 text-slate-400" />
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
