import React, { useState } from 'react';
import { useJournal } from '../context/JournalContext';
import {
  Home,
  BookOpen,
  FolderLock,
  Bookmark,
  Menu,
  X,
  Users,
  Clock,
  BarChart2,
  PieChart,
  User,
  FileText,
  Database,
  Lock,
  Unlock,
} from 'lucide-react';

export const MobileBottomNav: React.FC = () => {
  const {
    activeView,
    setActiveView,
    setSelectedReview,
    setSelectedNonFictionBook,
    reviews,
    nonFictionBooks,
    heroConfig,
    offTheRecordConfig,
    isAdminUnlocked,
    setIsAdminModalOpen,
    lockAdmin,
  } = useJournal();

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const navigateTo = (view: typeof activeView) => {
    setSelectedReview(null);
    if (setSelectedNonFictionBook) setSelectedNonFictionBook(null);
    setActiveView(view);
    setIsDrawerOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isCasesActive = activeView === 'casefiles' || activeView === 'reviews';
  const isMoreActive = [
    'non-fiction',
    'suspect-board',
    'timeline',
    'analytics',
    'stats',
    'about',
    'manage-books',
    'backup-sync',
  ].includes(activeView);

  return (
    <>
      {/* Fixed Bottom Navigation Bar (Mobile Only) */}
      <nav
        aria-label="Primary mobile navigation"
        className="md:hidden print:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#f5f2ed]/95 backdrop-blur-sm border-t-2 border-black pb-safe shadow-[0_-2px_8px_rgba(0,0,0,0.08)]"
      >
        <div className="grid grid-cols-5 items-stretch">
          <button
            type="button"
            onClick={() => navigateTo('home')}
            className={`flex flex-col items-center justify-center min-h-[52px] px-1 py-1.5 text-[9px] font-sans font-bold uppercase tracking-wider transition-colors ${
              activeView === 'home' ? 'text-[#8b0000] bg-[#ece6da]' : 'text-[#1a1a1a]'
            }`}
          >
            <Home size={18} strokeWidth={activeView === 'home' ? 2.5 : 1.9} />
            <span className="mt-0.5 leading-none">Home</span>
          </button>

          <button
            type="button"
            onClick={() => navigateTo('journal')}
            className={`flex flex-col items-center justify-center min-h-[52px] px-1 py-1.5 text-[9px] font-sans font-bold uppercase tracking-wider transition-colors ${
              activeView === 'journal' ? 'text-[#8b0000] bg-[#ece6da]' : 'text-[#1a1a1a]'
            }`}
          >
            <BookOpen size={18} strokeWidth={activeView === 'journal' ? 2.5 : 1.9} />
            <span className="mt-0.5 leading-none">Archives</span>
          </button>

          <button
            type="button"
            onClick={() => navigateTo('casefiles')}
            className={`flex flex-col items-center justify-center min-h-[52px] px-1 py-1.5 text-[9px] font-sans font-bold uppercase tracking-wider transition-colors ${
              isCasesActive ? 'text-[#8b0000] bg-[#ece6da]' : 'text-[#1a1a1a]'
            }`}
          >
            <FolderLock size={18} strokeWidth={isCasesActive ? 2.5 : 1.9} />
            <span className="mt-0.5 leading-none">Cases</span>
          </button>

          <button
            type="button"
            onClick={() => navigateTo('currently-reading')}
            className={`flex flex-col items-center justify-center min-h-[52px] px-1 py-1.5 text-[9px] font-sans font-bold uppercase tracking-wider transition-colors ${
              activeView === 'currently-reading' ? 'text-[#8b0000] bg-[#ece6da]' : 'text-[#1a1a1a]'
            }`}
          >
            <Bookmark size={18} strokeWidth={activeView === 'currently-reading' ? 2.5 : 1.9} />
            <span className="mt-0.5 leading-none">Current</span>
          </button>

          <button
            type="button"
            onClick={() => setIsDrawerOpen(true)}
            className={`flex flex-col items-center justify-center min-h-[52px] px-1 py-1.5 text-[9px] font-sans font-bold uppercase tracking-wider transition-colors ${
              isMoreActive || isDrawerOpen ? 'text-[#8b0000] bg-[#ece6da]' : 'text-[#1a1a1a]'
            }`}
            aria-expanded={isDrawerOpen}
          >
            <Menu size={18} strokeWidth={isMoreActive || isDrawerOpen ? 2.5 : 1.9} />
            <span className="mt-0.5 leading-none">More</span>
          </button>
        </div>
      </nav>

      {/* Vintage Newspaper Bottom Drawer */}
      {isDrawerOpen && (
        <div
          className="fixed inset-0 z-50 md:hidden print:hidden flex flex-col justify-end bg-black/60 backdrop-blur-[1px]"
          onClick={() => setIsDrawerOpen(false)}
        >
          <div
            className="bg-[#f5f2ed] border-t-4 border-black w-full max-h-[85dvh] overflow-y-auto px-4 pt-4 pb-6 pb-safe shadow-[0_-8px_24px_rgba(0,0,0,0.3)]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Drawer Header */}
            <div className="flex items-center justify-between border-b-2 border-black pb-3 mb-4">
              <div>
                <span className="text-[10px] font-sans font-bold uppercase tracking-widest text-[#8b0000] block">
                  Complete Directory
                </span>
                <h2 className="font-serif font-black text-xl uppercase tracking-tight text-[#1a1a1a]">
                  {heroConfig?.siteTitle || 'The Midnight Reader'}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsDrawerOpen(false)}
                className="w-10 h-10 flex items-center justify-center border-2 border-black bg-white text-[#1a1a1a] hover:bg-black hover:text-white transition-colors"
                aria-label="Close menu"
              >
                <X size={18} />
              </button>
            </div>

            {/* Section Links */}
            <div className="grid grid-cols-1 gap-2">
              <button
                type="button"
                onClick={() => navigateTo('non-fiction')}
                className={`flex items-center justify-between w-full px-3.5 py-3 border-2 border-black text-left font-sans text-xs font-bold uppercase tracking-wider transition-colors ${
                  activeView === 'non-fiction'
                    ? 'bg-[#8b0000] text-white'
                    : 'bg-white text-[#1a1a1a]'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <FileText size={16} />
                  <span>{offTheRecordConfig?.title || 'Off the Record'}</span>
                </span>
                <span className="font-mono text-[11px] opacity-80">({nonFictionBooks.length})</span>
              </button>

              <button
                type="button"
                onClick={() => navigateTo('suspect-board')}
                className={`flex items-center justify-between w-full px-3.5 py-3 border-2 border-black text-left font-sans text-xs font-bold uppercase tracking-wider transition-colors ${
                  activeView === 'suspect-board'
                    ? 'bg-[#8b0000] text-white'
                    : 'bg-white text-[#1a1a1a]'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Users size={16} />
                  <span>{heroConfig?.suspectBoardTitle || 'Suspect Board'}</span>
                </span>
                <span className="font-mono text-[11px] opacity-80">({reviews.length})</span>
              </button>

              <button
                type="button"
                onClick={() => navigateTo('timeline')}
                className={`flex items-center justify-between w-full px-3.5 py-3 border-2 border-black text-left font-sans text-xs font-bold uppercase tracking-wider transition-colors ${
                  activeView === 'timeline'
                    ? 'bg-[#8b0000] text-white'
                    : 'bg-white text-[#1a1a1a]'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Clock size={16} />
                  <span>{heroConfig?.timelineTitle || 'Timeline'}</span>
                </span>
              </button>

              <button
                type="button"
                onClick={() => navigateTo('analytics')}
                className={`flex items-center justify-between w-full px-3.5 py-3 border-2 border-black text-left font-sans text-xs font-bold uppercase tracking-wider transition-colors ${
                  activeView === 'analytics'
                    ? 'bg-[#8b0000] text-white'
                    : 'bg-white text-[#1a1a1a]'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <BarChart2 size={16} />
                  <span>Interrogation Poll</span>
                </span>
              </button>

              <button
                type="button"
                onClick={() => navigateTo('stats')}
                className={`flex items-center justify-between w-full px-3.5 py-3 border-2 border-black text-left font-sans text-xs font-bold uppercase tracking-wider transition-colors ${
                  activeView === 'stats'
                    ? 'bg-[#8b0000] text-white'
                    : 'bg-white text-[#1a1a1a]'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <PieChart size={16} />
                  <span>{heroConfig?.statsTitle || 'Stats'}</span>
                </span>
              </button>

              <button
                type="button"
                onClick={() => navigateTo('about')}
                className={`flex items-center justify-between w-full px-3.5 py-3 border-2 border-black text-left font-sans text-xs font-bold uppercase tracking-wider transition-colors ${
                  activeView === 'about'
                    ? 'bg-[#8b0000] text-white'
                    : 'bg-white text-[#1a1a1a]'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <User size={16} />
                  <span>{heroConfig?.aboutTitle || 'About'}</span>
                </span>
              </button>
            </div>

            {/* Editor Section */}
            <div className="mt-4 pt-4 border-t-2 border-black border-dashed space-y-2">
              {isAdminUnlocked ? (
                <>
                  <div className="flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase text-[#8b0000] mb-1">
                    <Unlock size={12} />
                    <span>Chief Investigator Desk Unlocked</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => navigateTo('manage-books')}
                      className="flex items-center justify-center gap-1.5 px-3 py-2.5 border-2 border-black bg-[#1a1a1a] text-white text-[11px] font-sans font-bold uppercase"
                    >
                      <FolderLock size={13} />
                      <span>Manage</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => navigateTo('backup-sync')}
                      className="flex items-center justify-center gap-1.5 px-3 py-2.5 border-2 border-black bg-[#1a1a1a] text-white text-[11px] font-sans font-bold uppercase"
                    >
                      <Database size={13} />
                      <span>Backup</span>
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      lockAdmin();
                      setIsDrawerOpen(false);
                    }}
                    className="w-full flex items-center justify-center gap-1.5 px-3 py-2.5 border border-black bg-white text-[#8b0000] text-[11px] font-sans font-bold uppercase"
                  >
                    <Lock size={13} />
                    <span>Lock Desk (Visitor Mode)</span>
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setIsDrawerOpen(false);
                    setIsAdminModalOpen(true);
                  }}
                  className="w-full flex items-center justify-center gap-2 px-3 py-3 border-2 border-black bg-[#1a1a1a] text-white text-xs font-sans font-bold uppercase tracking-wider"
                >
                  <Lock size={14} />
                  <span>{heroConfig?.classifiedTag || 'Investigator Mode'}</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
