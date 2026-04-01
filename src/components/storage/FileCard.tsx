import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  File, Folder, Image, FileText, Film, Archive,
  MoreVertical, Eye, Download, Trash2, Tag, Clock
} from 'lucide-react';
import type { StorageFile, TagColor } from '@/lib/storage-data';

const typeIcons: Record<string, typeof File> = {
  file: File,
  folder: Folder,
  image: Image,
  document: FileText,
  markdown: FileText,
  video: Film,
  archive: Archive,
};

const tagColorClasses: Record<TagColor, string> = {
  red: 'bg-tag-red',
  orange: 'bg-tag-orange',
  yellow: 'bg-tag-yellow',
  green: 'bg-tag-green',
  blue: 'bg-tag-blue',
  purple: 'bg-tag-purple',
  pink: 'bg-tag-pink',
};

interface FileCardProps {
  file: StorageFile;
  onOpen: (file: StorageFile) => void;
  onVersions: (file: StorageFile) => void;
  index: number;
}

export function FileCard({ file, onOpen, onVersions, index }: FileCardProps) {
  const [showMenu, setShowMenu] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const Icon = typeIcons[file.type] || File;

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    cardRef.current.style.transform = `perspective(800px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) scale(1.02)`;
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = 'perspective(800px) rotateY(0deg) rotateX(0deg) scale(1)';
    setShowMenu(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
    >
      <div
        ref={cardRef}
        onClick={() => onOpen(file)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="glass rounded-lg p-4 cursor-pointer shadow-soft group transition-[box-shadow] duration-300 hover:shadow-elevated relative"
        style={{ transformStyle: 'preserve-3d', transition: 'transform 0.15s ease-out, box-shadow 0.3s ease' }}
      >
        {/* Tag dots */}
        <div className="flex gap-1.5 mb-3">
          {file.tags.map((tag, i) => (
            <span key={i} className={`w-2.5 h-2.5 rounded-full ${tagColorClasses[tag]}`} />
          ))}
        </div>

        {/* Icon */}
        <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-secondary/50 mb-3">
          <Icon className="w-6 h-6 text-primary" />
        </div>

        {/* Name */}
        <h3 className="text-sm font-medium text-foreground truncate mb-1">{file.name}</h3>
        <p className="text-xs text-muted-foreground">{file.size} · {file.modified}</p>

        {/* Actions */}
        <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={(e) => { e.stopPropagation(); setShowMenu(!showMenu); }}
            className="p-1 rounded-md hover:bg-secondary/80 transition-colors"
          >
            <MoreVertical className="w-4 h-4 text-muted-foreground" />
          </button>
          {showMenu && (
            <div className="absolute right-0 top-8 glass-strong rounded-lg py-1 min-w-[140px] shadow-elevated z-10 animate-scale-in">
              <button className="flex items-center gap-2 w-full px-3 py-2 text-xs text-foreground hover:bg-secondary/50 transition-colors">
                <Eye className="w-3.5 h-3.5" /> Preview
              </button>
              <button className="flex items-center gap-2 w-full px-3 py-2 text-xs text-foreground hover:bg-secondary/50 transition-colors">
                <Download className="w-3.5 h-3.5" /> Download
              </button>
              <button className="flex items-center gap-2 w-full px-3 py-2 text-xs text-foreground hover:bg-secondary/50 transition-colors">
                <Tag className="w-3.5 h-3.5" /> Edit Tags
              </button>
              {file.versions && (
                <button
                  onClick={(e) => { e.stopPropagation(); onVersions(file); setShowMenu(false); }}
                  className="flex items-center gap-2 w-full px-3 py-2 text-xs text-foreground hover:bg-secondary/50 transition-colors"
                >
                  <Clock className="w-3.5 h-3.5" /> Versions
                </button>
              )}
              <button className="flex items-center gap-2 w-full px-3 py-2 text-xs text-destructive hover:bg-secondary/50 transition-colors">
                <Trash2 className="w-3.5 h-3.5" /> Delete
              </button>
            </div>
          )}
        </div>

        {/* Version badge */}
        {file.versions && (
          <button
            onClick={(e) => { e.stopPropagation(); onVersions(file); }}
            className="absolute bottom-3 right-3 flex items-center gap-1 text-[10px] text-muted-foreground hover:text-primary transition-colors"
          >
            <Clock className="w-3 h-3" />
            v{file.versions[0].version}
          </button>
        )}
      </div>
    </motion.div>
  );
}
