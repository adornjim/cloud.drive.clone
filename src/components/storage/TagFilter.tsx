import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import { TAGS, type TagColor } from '@/lib/storage-data';

const tagBgClasses: Record<TagColor, string> = {
  red: 'bg-tag-red/20 text-tag-red border-tag-red/30',
  orange: 'bg-tag-orange/20 text-tag-orange border-tag-orange/30',
  yellow: 'bg-tag-yellow/20 text-tag-yellow border-tag-yellow/30',
  green: 'bg-tag-green/20 text-tag-green border-tag-green/30',
  blue: 'bg-tag-blue/20 text-tag-blue border-tag-blue/30',
  purple: 'bg-tag-purple/20 text-tag-purple border-tag-purple/30',
  pink: 'bg-tag-pink/20 text-tag-pink border-tag-pink/30',
};

interface TagFilterProps {
  activeTags: TagColor[];
  onToggleTag: (color: TagColor) => void;
  onClear: () => void;
}

export function TagFilter({ activeTags, onToggleTag, onClear }: TagFilterProps) {
  return (
    <div className="flex items-center gap-2 flex-wrap">
      {TAGS.map((tag) => {
        const isActive = activeTags.includes(tag.color);
        return (
          <motion.button
            key={tag.id}
            whileTap={{ scale: 0.95 }}
            onClick={() => onToggleTag(tag.color)}
            className={`
              flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-all duration-200
              ${isActive ? tagBgClasses[tag.color] : 'bg-secondary/50 text-muted-foreground border-border hover:border-muted-foreground/30'}
            `}
          >
            <span className={`w-2 h-2 rounded-full bg-tag-${tag.color}`} />
            {tag.name}
          </motion.button>
        );
      })}
      {activeTags.length > 0 && (
        <button
          onClick={onClear}
          className="flex items-center gap-1 px-2 py-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
        >
          <X className="w-3 h-3" /> Clear
        </button>
      )}
    </div>
  );
}
