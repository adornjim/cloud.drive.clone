import { useState, useMemo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Cloud, Search, Upload, Grid3X3, List, HardDrive,
  Plus, Bell, Settings, ChevronDown, LayoutDashboard,
  FolderOpen, Star, Trash2, Share2, Clock
} from 'lucide-react';
import { SAMPLE_FILES, type StorageFile, type TagColor } from '@/lib/storage-data';
import { FileCard } from '@/components/storage/FileCard';
import { TagFilter } from '@/components/storage/TagFilter';
import { EncryptedVault } from '@/components/storage/EncryptedVault';
import { VersionTimeline } from '@/components/storage/VersionTimeline';
import { MarkdownEditor } from '@/components/storage/MarkdownEditor';

const NAV_ITEMS = [
  { icon: LayoutDashboard, label: 'All Files', count: 8 },
  { icon: FolderOpen, label: 'Folders', count: 1 },
  { icon: Star, label: 'Starred', count: 3 },
  { icon: Share2, label: 'Shared', count: 2 },
  { icon: Clock, label: 'Recent', count: 5 },
  { icon: Trash2, label: 'Trash', count: 0 },
];

export default function Index() {
  const [activeTags, setActiveTags] = useState<TagColor[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [versionFile, setVersionFile] = useState<StorageFile | null>(null);
  const [markdownFile, setMarkdownFile] = useState<StorageFile | null>(null);
  const [activeNav, setActiveNav] = useState('All Files');

  const filteredFiles = useMemo(() => {
    return SAMPLE_FILES.filter((file) => {
      const matchesTags = activeTags.length === 0 || activeTags.some((t) => file.tags.includes(t));
      const matchesSearch = !searchQuery || file.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesTags && matchesSearch;
    });
  }, [activeTags, searchQuery]);

  const handleToggleTag = (color: TagColor) => {
    setActiveTags((prev) => prev.includes(color) ? prev.filter((t) => t !== color) : [...prev, color]);
  };

  const handleOpenFile = (file: StorageFile) => {
    if (file.type === 'markdown' && file.content) {
      setMarkdownFile(file);
    }
  };

  const totalSize = '4.8 GB';
  const usedPercent = 38;

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Sidebar */}
      <aside className="w-[260px] glass-strong border-r border-border flex flex-col shrink-0">
        {/* Logo */}
        <div className="flex items-center gap-3 px-5 py-5">
          <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center shadow-glow">
            <Cloud className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h1 className="text-sm font-bold text-foreground tracking-tight">NebulaDrive</h1>
            <p className="text-[10px] text-muted-foreground">Next-Gen Cloud</p>
          </div>
        </div>

        {/* Upload button */}
        <div className="px-4 mb-4">
          <button className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover-scale transition-all shadow-glow animate-pulse_glow">
            <Plus className="w-4 h-4" /> Upload Files
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 space-y-0.5">
          {NAV_ITEMS.map(({ icon: Icon, label, count }) => (
            <button
              key={label}
              onClick={() => setActiveNav(label)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all hover-scale ${
                activeNav === label
                  ? 'bg-primary/10 text-primary font-medium'
                  : 'text-muted-foreground hover:text-foreground hover:bg-secondary/50'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span className="flex-1 text-left">{label}</span>
              {count > 0 && (
                <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                  activeNav === label ? 'bg-primary/20 text-primary' : 'bg-secondary text-muted-foreground'
                }`}>
                  {count}
                </span>
              )}
            </button>
          ))}
        </nav>

        {/* Storage usage */}
        <div className="p-4 mx-3 mb-3 glass rounded-xl">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-muted-foreground">Storage Used</span>
            <span className="text-xs font-medium text-foreground">{totalSize}</span>
          </div>
          <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${usedPercent}%` }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
            />
          </div>
          <p className="text-[10px] text-muted-foreground mt-1.5">{usedPercent}% of 12 GB used</p>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <header className="flex items-center gap-4 px-6 py-4 border-b border-border shrink-0">
          <div className="flex-1 relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search files..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl glass border-none text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary/50 transition-all"
            />
          </div>

          <div className="flex items-center gap-1 glass rounded-lg p-0.5">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-md transition-colors ${viewMode === 'grid' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'}`}
            >
              <Grid3X3 className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-md transition-colors ${viewMode === 'list' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'}`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>

          <button className="p-2.5 rounded-xl hover:bg-secondary transition-colors hover-scale relative">
            <Bell className="w-4 h-4 text-muted-foreground" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-primary" />
          </button>
          <button className="p-2.5 rounded-xl hover:bg-secondary transition-colors hover-scale">
            <Settings className="w-4 h-4 text-muted-foreground" />
          </button>
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-xs font-bold text-primary-foreground cursor-pointer hover-scale">
            N
          </div>
        </header>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Tag filter */}
          <div>
            <h3 className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3">Filter by Tags</h3>
            <TagFilter activeTags={activeTags} onToggleTag={handleToggleTag} onClear={() => setActiveTags([])} />
          </div>

          {/* Quick stats */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { icon: HardDrive, label: 'Total Files', value: '8', sub: '4.8 GB' },
              { icon: Upload, label: 'Uploaded Today', value: '3', sub: '156 MB' },
              { icon: Share2, label: 'Shared', value: '2', sub: 'With 4 people' },
            ].map(({ icon: Icon, label, value, sub }) => (
              <div key={label} className="glass rounded-xl p-4 shadow-soft hover-scale transition-all cursor-default">
                <div className="flex items-center gap-2 mb-2">
                  <Icon className="w-4 h-4 text-primary" />
                  <span className="text-xs text-muted-foreground">{label}</span>
                </div>
                <p className="text-xl font-bold text-foreground">{value}</p>
                <p className="text-[10px] text-muted-foreground">{sub}</p>
              </div>
            ))}
          </div>

          {/* Files */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-foreground">My Files</h2>
              <button className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors">
                Modified <ChevronDown className="w-3 h-3" />
              </button>
            </div>

            {filteredFiles.length === 0 ? (
              <div className="glass rounded-xl p-12 text-center">
                <Search className="w-8 h-8 text-muted-foreground mx-auto mb-3" />
                <p className="text-sm text-muted-foreground">No files match your filters</p>
              </div>
            ) : (
              <div className={viewMode === 'grid'
                ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3'
                : 'space-y-2'
              }>
                {filteredFiles.map((file, i) => (
                  <FileCard key={file.id} file={file} onOpen={handleOpenFile} onVersions={setVersionFile} index={i} />
                ))}
              </div>
            )}
          </div>

          {/* Vault */}
          <EncryptedVault onOpenFile={handleOpenFile} onVersions={setVersionFile} />
        </div>
      </main>

      {/* Version Timeline Panel */}
      <AnimatePresence>
        {versionFile && <VersionTimeline file={versionFile} onClose={() => setVersionFile(null)} />}
      </AnimatePresence>

      {/* Markdown Editor Modal */}
      <AnimatePresence>
        {markdownFile && <MarkdownEditor file={markdownFile} onClose={() => setMarkdownFile(null)} />}
      </AnimatePresence>
    </div>
  );
}
