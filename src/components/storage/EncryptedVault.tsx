import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Lock, Unlock, Eye, EyeOff } from 'lucide-react';
import { VAULT_FILES, type StorageFile } from '@/lib/storage-data';
import { FileCard } from './FileCard';

const VAULT_PASSWORD = 'vault123';

function MatrixRain({ onComplete }: { onComplete: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    const chars = 'アイウエオカキクケコサシスセソタチツテトナニヌネノ0123456789ABCDEF';
    const fontSize = 14;
    const columns = Math.floor(canvas.width / fontSize);
    const drops: number[] = new Array(columns).fill(1);

    let frame = 0;
    const maxFrames = 120;

    const draw = () => {
      ctx.fillStyle = 'rgba(10, 12, 18, 0.08)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = '#00ff41';
      ctx.font = `${fontSize}px monospace`;
      ctx.shadowBlur = 8;
      ctx.shadowColor = '#00ff41';

      for (let i = 0; i < drops.length; i++) {
        const text = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }

      frame++;
      if (frame < maxFrames) {
        requestAnimationFrame(draw);
      } else {
        onComplete();
      }
    };

    draw();
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 z-10 rounded-lg overflow-hidden"
    >
      <canvas ref={canvasRef} className="w-full h-full" />
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: [0, 1.2, 1] }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="flex items-center gap-2 px-4 py-2 rounded-full"
          style={{ background: 'rgba(0, 255, 65, 0.1)', border: '1px solid rgba(0, 255, 65, 0.3)' }}
        >
          <Unlock className="w-5 h-5" style={{ color: '#00ff41' }} />
          <span className="text-sm font-mono font-bold" style={{ color: '#00ff41' }}>DECRYPTING...</span>
        </motion.div>
      </div>
    </motion.div>
  );
}

interface EncryptedVaultProps {
  onOpenFile: (file: StorageFile) => void;
  onVersions: (file: StorageFile) => void;
}

export function EncryptedVault({ onOpenFile, onVersions }: EncryptedVaultProps) {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [showMatrix, setShowMatrix] = useState(false);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleUnlock = () => {
    if (password === VAULT_PASSWORD) {
      setError('');
      setShowMatrix(true);
    } else {
      setError('Invalid password');
    }
  };

  const handleMatrixComplete = useCallback(() => {
    setShowMatrix(false);
    setIsUnlocked(true);
  }, []);

  return (
    <div className="relative">
      <div className="flex items-center gap-2 mb-4">
        <Shield className="w-5 h-5 text-primary" />
        <h2 className="text-lg font-semibold text-foreground">Encrypted Vault</h2>
        {isUnlocked && (
          <button
            onClick={() => { setIsUnlocked(false); setPassword(''); }}
            className="ml-auto text-xs text-muted-foreground hover:text-foreground flex items-center gap-1 transition-colors"
          >
            <Lock className="w-3 h-3" /> Lock
          </button>
        )}
      </div>

      <div className="glass rounded-lg relative overflow-hidden min-h-[200px]">
        <AnimatePresence>{showMatrix && <MatrixRain onComplete={handleMatrixComplete} />}</AnimatePresence>

        {!isUnlocked ? (
          <div className="flex flex-col items-center justify-center py-12 px-6">
            <motion.div animate={{ scale: [1, 1.05, 1] }} transition={{ repeat: Infinity, duration: 2 }}>
              <Lock className="w-10 h-10 text-muted-foreground mb-4" />
            </motion.div>
            <p className="text-sm text-muted-foreground mb-4">Enter vault password to access encrypted files</p>
            <div className="flex gap-2 w-full max-w-xs">
              <div className="relative flex-1">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => { setPassword(e.target.value); setError(''); }}
                  onKeyDown={(e) => e.key === 'Enter' && handleUnlock()}
                  placeholder="Password"
                  className="w-full px-3 py-2 pr-8 rounded-lg bg-secondary/50 border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                />
                <button onClick={() => setShowPassword(!showPassword)} className="absolute right-2 top-1/2 -translate-y-1/2">
                  {showPassword ? <EyeOff className="w-3.5 h-3.5 text-muted-foreground" /> : <Eye className="w-3.5 h-3.5 text-muted-foreground" />}
                </button>
              </div>
              <button
                onClick={handleUnlock}
                className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover-scale transition-all"
              >
                Unlock
              </button>
            </div>
            {error && <p className="text-xs text-destructive mt-2">{error}</p>}
            <p className="text-[10px] text-muted-foreground mt-3">Hint: vault123</p>
          </div>
        ) : (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {VAULT_FILES.map((file, i) => (
              <FileCard key={file.id} file={file} onOpen={onOpenFile} onVersions={onVersions} index={i} />
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
}
