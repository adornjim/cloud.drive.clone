import { useState } from 'react';
import { motion } from 'framer-motion';
import { X, Clock, User, FileText, ChevronRight } from 'lucide-react';
import type { StorageFile } from '@/lib/storage-data';

interface VersionTimelineProps {
  file: StorageFile;
  onClose: () => void;
}

export function VersionTimeline({ file, onClose }: VersionTimelineProps) {
  const versions = file.versions || [];
  const [selectedVersion, setSelectedVersion] = useState(0);

  return (
    <motion.div
      initial={{ x: '100%', opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: '100%', opacity: 0 }}
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      className="fixed right-0 top-0 h-full w-[380px] glass-strong shadow-elevated z-50 flex flex-col"
    >
      {/* Header */}
      <div className="flex items-center justify-between p-5 border-b border-border">
        <div>
          <h3 className="text-sm font-semibold text-foreground">Version History</h3>
          <p className="text-xs text-muted-foreground mt-0.5">{file.name}</p>
        </div>
        <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-secondary transition-colors hover-scale">
          <X className="w-4 h-4 text-muted-foreground" />
        </button>
      </div>

      {/* Slider */}
      <div className="px-5 py-4 border-b border-border">
        <label className="text-xs text-muted-foreground mb-2 block">Slide to browse versions</label>
        <input
          type="range"
          min={0}
          max={versions.length - 1}
          value={selectedVersion}
          onChange={(e) => setSelectedVersion(Number(e.target.value))}
          className="w-full accent-primary h-1.5 bg-secondary rounded-full appearance-none cursor-pointer
            [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 
            [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-primary [&::-webkit-slider-thumb]:shadow-glow
            [&::-webkit-slider-thumb]:cursor-pointer"
        />
        <div className="flex justify-between text-[10px] text-muted-foreground mt-1">
          <span>v{versions[versions.length - 1]?.version}</span>
          <span>v{versions[0]?.version} (latest)</span>
        </div>
      </div>

      {/* Timeline */}
      <div className="flex-1 overflow-y-auto p-5">
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-[11px] top-2 bottom-2 w-px bg-border" />

          {versions.map((version, i) => (
            <motion.div
              key={version.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.08 }}
              onClick={() => setSelectedVersion(i)}
              className={`relative pl-8 pb-6 cursor-pointer group ${i === selectedVersion ? '' : 'opacity-60 hover:opacity-80'}`}
            >
              {/* Dot */}
              <div className={`absolute left-[6px] top-1 w-3 h-3 rounded-full border-2 transition-colors ${
                i === selectedVersion ? 'bg-primary border-primary shadow-glow' : 'bg-secondary border-border group-hover:border-muted-foreground'
              }`} />

              <div className={`glass rounded-lg p-3 transition-all ${i === selectedVersion ? 'glow-border shadow-soft' : ''}`}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-foreground">Version {version.version}</span>
                  {i === 0 && (
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-primary/10 text-primary font-medium">Latest</span>
                  )}
                </div>
                <p className="text-xs text-muted-foreground mb-2">{version.changes}</p>
                <div className="flex items-center gap-3 text-[10px] text-muted-foreground">
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{version.date}</span>
                  <span className="flex items-center gap-1"><User className="w-3 h-3" />{version.author}</span>
                  <span className="flex items-center gap-1"><FileText className="w-3 h-3" />{version.size}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-border">
        <button className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover-scale transition-all hover:shadow-glow">
          <ChevronRight className="w-4 h-4" />
          Restore v{versions[selectedVersion]?.version}
        </button>
      </div>
    </motion.div>
  );
}
