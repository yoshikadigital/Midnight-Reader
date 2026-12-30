import React, { useState, useRef, useEffect } from 'react';
import { useJournal } from '../context/JournalContext';
import { Search, PlusCircle, Lock, Unlock, KeyRound, FolderLock, Database, BarChart2, Github, CloudUpload, CheckCircle2, ChevronDown, ChevronUp, Layers, Wrench } from 'lucide-react';

export const Masthead: React.FC = () => {
  const { 
    activeView, 
    setActiveView, 
    searchQuery, 
    setSearchQuery, 
    setIsAddFileModalOpen,
    setIsNewReviewModalOpen,
    setIsNewNonFictionModalOpen,
    setIsEditHeroModalOpen,
    setIsIntelligenceEditorOpen,
    setIsEditAboutModalOpen,
    setIsEditOffTheRecordModalOpen,
    setIsTimelineEditorOpen,
    setIsStatsEditorOpen,
    setIsCurrentlyReadingModalOpen,
    setSelectedReview,
    setSelectedNonFictionBook,
    reviews,
    nonFictionBooks,
    isAdminUnlocked,
    setIsAdminModalOpen,
    lockAdmin,
    githubUser,
    isGitHubConnected,
    setIsGitHubModalOpen,
    syncToGitHub,
    heroConfig,
    offTheRecordConfig,
    openAlbumEditor
  } = useJournal();

  const [isQuickSyncing, setIsQuickSyncing] = useState(false);
  const [quickSyncFeedback, setQuickSyncFeedback] = useState<string | null>(null);
  const [showSearch, setShowSearch] = useState(false);
  const [showMobileTools, setShowMobileTools] = useState(false);
  const [isAddMenuOpen, setIsAddMenuOpen] = useState(false);
  const addMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (addMenuRef.current && !addMenuRef.current.contains(e.target as Node)) {
        setIsAddMenuOpen(false);
      }
    };
    if (isAddMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isAddMenuOpen]);

  const currentDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  const handleNavClick = (view: typeof activeView) => {
    setSelectedReview(null);
    if (setSelectedNonFictionBook) setSelectedNonFictionBook(null);
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="w-full max-w-6xl mx-auto px-3 sm:px-4 pt-3 sm:pt-4 pb-2 relative">
      
      {/* Top Banner Bar - Editorial Newspaper Info & Editor Clearance status */}
      <div className="flex flex-wrap items-center justify-between text-[10px] sm:text-[11px] font-sans uppercase tracking-[0.12em] sm:tracking-[0.2em] font-bold text-[#1a1a1a] border-b-2 border-black pb-2 mb-3 gap-x-3 gap-y-1.5">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 sm:gap-6">
          <span>{heroConfig?.newspaperVolume || 'Vol. XXIV — No. 114'}</span>
          <span className="hidden sm:inline opacity-40">•</span>
          <span>{currentDate}</span>
        </div>
        <div className="flex items-center gap-2 sm:gap-4">
          {/* Editorial Newspaper Header Info */}
          {isAdminUnlocked ? (
            <div className="flex items-center gap-2">
              <span className="bg-[#8b0000] text-white px-2 py-0.5 text-[10px] font-mono font-bold flex items-center gap-1 shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]">
                <Unlock size={10} /> EDITOR ACTIVE
              </span>
              <button
                onClick={() => setIsAdminModalOpen(true)}
                className="text-[#1a1a1a] hover:text-[#8b0000] underline text-[10px] lowercase font-mono"
              >
                (desk options)
              </button>
            </div>
          ) : (
            <button
              id="btn-investigator-mode"
              onClick={() => setIsAdminModalOpen(true)}
              className="text-[#8b0000] hover:text-black transition-colors cursor-pointer select-none font-bold flex items-center gap-1.5 py-0.5"
              title="Chief Investigator Mode (Password Protected)"
            >
              <Lock size={11} />
              <span>{heroConfig?.classifiedTag || 'Investigator Mode'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Admin Mode Floating Ribbon if unlocked */}
      {isAdminUnlocked && (
        <div className="bg-[#1a1a1a] text-[#f5f2ed] border-2 border-black px-3 sm:px-4 py-2 mb-3 flex flex-col md:flex-row md:flex-wrap md:items-center md:justify-between gap-2 text-xs font-sans shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-ping shrink-0" />
              <span className="font-bold uppercase tracking-wider text-[10px] sm:text-[11px] text-white">
                CHIEF INVESTIGATOR OFFICE ACTIVE
              </span>
            </div>
            <button
              type="button"
              onClick={() => setShowMobileTools(prev => !prev)}
              className="md:hidden flex items-center gap-1 bg-white/10 hover:bg-white/20 text-white border border-white/25 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider shrink-0"
              aria-expanded={showMobileTools}
            >
              <Wrench size={11} />
              <span>{showMobileTools ? 'Hide Tools' : 'Editor Tools'}</span>
              {showMobileTools ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
            </button>
          </div>
          <div className={`${showMobileTools ? 'flex' : 'hidden'} md:flex flex-wrap items-center gap-1.5 sm:gap-2 pt-1 md:pt-0 border-t border-white/15 md:border-t-0`}>
            {isGitHubConnected && (
              <button
                onClick={async () => {
                  setIsQuickSyncing(true);
                  setQuickSyncFeedback(null);
                  const res = await syncToGitHub();
                  setIsQuickSyncing(false);
                  if (res.success) {
                    setQuickSyncFeedback('Synced to GitHub!');
                    setTimeout(() => setQuickSyncFeedback(null), 3500);
                  } else {
                    setQuickSyncFeedback('Sync failed');
                    setTimeout(() => setQuickSyncFeedback(null), 3500);
                  }
                }}
                disabled={isQuickSyncing}
                className="flex items-center gap-1.5 bg-[#166534] hover:bg-black text-white px-2.5 py-1.5 md:py-1 text-[11px] font-bold uppercase transition-colors border border-green-400 shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] disabled:opacity-50"
                title="1-Click synchronize all case files and records to your GitHub Gist"
              >
                <CloudUpload size={12} className={isQuickSyncing ? 'animate-bounce' : ''} />
                <span>{isQuickSyncing ? 'Syncing...' : (quickSyncFeedback || 'Sync to GitHub')}</span>
              </button>
            )}

            <button
              onClick={() => setIsGitHubModalOpen(true)}
              className="flex items-center gap-1 bg-[#24292e] hover:bg-white hover:text-black text-white px-2.5 py-1.5 md:py-1 text-[11px] font-bold uppercase transition-colors border border-white/20"
              title="GitHub Account & Direct Repository Sync"
            >
              <Github size={12} className={isGitHubConnected ? 'text-green-400' : 'text-white'} />
              <span>{isGitHubConnected ? `@${githubUser?.username}` : 'GitHub Sync'}</span>
            </button>
            <button
              onClick={() => setIsNewReviewModalOpen(true)}
              className="flex items-center gap-1 bg-[#8b0000] hover:bg-white hover:text-black text-white px-2.5 py-1.5 md:py-1 text-[11px] font-bold uppercase transition-colors"
            >
              <PlusCircle size={12} />
              <span>+ File Case</span>
            </button>
            <button
              onClick={() => setIsNewNonFictionModalOpen(true)}
              className="flex items-center gap-1 bg-[#3a3a3a] hover:bg-white hover:text-black text-white px-2.5 py-1.5 md:py-1 text-[11px] font-bold uppercase transition-colors"
            >
              <PlusCircle size={12} />
              <span>+ Add to Off the Record</span>
            </button>
            <button
              onClick={() => setIsCurrentlyReadingModalOpen(true)}
              className="flex items-center gap-1 bg-[#8b0000] hover:bg-white hover:text-black text-white px-2.5 py-1.5 md:py-1 text-[11px] font-bold uppercase transition-colors shadow-[1px_1px_0px_0px_rgba(255,255,255,0.3)]"
            >
              <PlusCircle size={12} />
              <span>+ Add to Current Reads</span>
            </button>
            <button
              onClick={() => openAlbumEditor(null)}
              className="flex items-center gap-1 bg-[#222] hover:bg-white hover:text-black text-white px-2.5 py-1.5 md:py-1 text-[11px] font-bold uppercase transition-colors border border-white/20"
            >
              <Layers size={11} className="text-[#8b0000]" />
              <span>+ Create Album</span>
            </button>
            <button
              onClick={() => setIsEditOffTheRecordModalOpen(true)}
              className="flex items-center gap-1 bg-[#222] hover:bg-white hover:text-black text-white px-2.5 py-1.5 md:py-1 text-[11px] font-bold uppercase transition-colors"
            >
              <span>Edit Off the Record</span>
            </button>
            <button
              onClick={() => setIsEditHeroModalOpen(true)}
              className="flex items-center gap-1 bg-[#222] hover:bg-white hover:text-black text-white px-2.5 py-1.5 md:py-1 text-[11px] font-bold uppercase transition-colors"
            >
              <span>Edit Dispatch</span>
            </button>
            <button
              onClick={() => setIsStatsEditorOpen(true)}
              className="flex items-center gap-1 bg-[#222] hover:bg-white hover:text-black text-white px-2.5 py-1.5 md:py-1 text-[11px] font-bold uppercase transition-colors"
            >
              <span>Edit Vital Stats</span>
            </button>
            <button
              onClick={() => setIsCurrentlyReadingModalOpen(true)}
              className="flex items-center gap-1 bg-[#222] hover:bg-white hover:text-black text-white px-2.5 py-1.5 md:py-1 text-[11px] font-bold uppercase transition-colors"
            >
              <span>Edit Current Reads</span>
            </button>
            <button
              onClick={() => setIsIntelligenceEditorOpen(true)}
              className="flex items-center gap-1 bg-[#222] hover:bg-white hover:text-black text-white px-2.5 py-1.5 md:py-1 text-[11px] font-bold uppercase transition-colors"
            >
              <BarChart2 size={11} className="text-[#8b0000]" />
              <span>Edit Reader Reactions</span>
            </button>
            <button
              onClick={() => setIsEditAboutModalOpen(true)}
              className="flex items-center gap-1 bg-[#222] hover:bg-white hover:text-black text-white px-2.5 py-1.5 md:py-1 text-[11px] font-bold uppercase transition-colors"
            >
              <span>Edit About</span>
            </button>
            <button
              onClick={() => setIsTimelineEditorOpen(true)}
              className="flex items-center gap-1 bg-[#222] hover:bg-white hover:text-black text-white px-2.5 py-1.5 md:py-1 text-[11px] font-bold uppercase transition-colors"
            >
              <span>Edit Timeline</span>
            </button>
            <button
              onClick={() => handleNavClick('manage-books')}
              className={`flex items-center gap-1 px-2.5 py-1.5 md:py-1 text-[11px] font-bold uppercase border border-white border-opacity-30 hover:bg-white hover:text-black transition-colors ${
                activeView === 'manage-books' ? 'bg-white text-black' : 'text-white'
              }`}
            >
              <FolderLock size={12} />
              <span>Manage Archive</span>
            </button>
            <button
              onClick={() => handleNavClick('backup-sync')}
              className={`flex items-center gap-1 px-2.5 py-1.5 md:py-1 text-[11px] font-bold uppercase border border-white border-opacity-30 hover:bg-white hover:text-black transition-colors ${
                activeView === 'backup-sync' ? 'bg-white text-black' : 'text-white'
              }`}
            >
              <Database size={12} />
              <span>Backup & Seed Code</span>
            </button>
            <button
              onClick={lockAdmin}
              className="flex items-center gap-1 text-[#d4cfc7] hover:text-white px-2 py-1.5 md:py-1 text-[10px] font-mono underline ml-1"
              title="Lock desk and return to public visitor mode"
            >
              <Lock size={11} />
              <span>Lock Desk</span>
            </button>
          </div>
        </div>
      )}

      {/* Main Newspaper Masthead Title */}
      <div className="text-center py-2 sm:py-4 border-b-2 border-black">
        <h1 
          onClick={() => handleNavClick('home')}
          className="text-[2.05rem] min-[380px]:text-[2.35rem] sm:text-7xl md:text-8xl leading-[1.04] font-black uppercase text-[#1a1a1a] cursor-pointer hover:opacity-90 transition-opacity select-none font-serif tracking-tight sm:tracking-[-2px] break-words"
        >
          {heroConfig?.siteTitle || 'The Midnight Reader'}
        </h1>
        
        <p className="font-serif italic text-xs sm:text-base text-[#1a1a1a] opacity-80 mt-1.5 sm:mt-1 max-w-2xl mx-auto px-1">
          {heroConfig?.siteTagline || "'A student's reading journal — mostly suspicious people, unreliable narrators, and terrible decisions.'"}
        </p>
      </div>

      {/* Navigation & Controls Bar */}
      <div className="border-b border-black pb-2.5 sm:pb-3 pt-2 sm:pt-3 mb-3 sm:mb-4 space-y-2 md:space-y-0">
        <div className="flex items-center justify-between gap-2">
          {/* Desktop Navigation Items (unchanged) */}
          <nav className="hidden md:flex flex-wrap items-center justify-center gap-5 md:gap-6 font-sans text-xs font-bold uppercase tracking-widest text-[#1a1a1a]">
            <button
              id="nav-home"
              onClick={() => handleNavClick('home')}
              className={`transition-all hover:underline ${
                activeView === 'home' 
                  ? 'underline decoration-2 text-[#8b0000]' 
                  : 'hover:text-[#8b0000]'
              }`}
            >
              Home
            </button>
            <button
              id="nav-journal"
              onClick={() => handleNavClick('journal')}
              className={`transition-all hover:underline ${
                activeView === 'journal' 
                  ? 'underline decoration-2 text-[#8b0000]' 
                  : 'hover:text-[#8b0000]'
              }`}
            >
              {heroConfig?.archivesSectionTitle || 'The Archives'} ({reviews.length + nonFictionBooks.length})
            </button>
            <button
              id="nav-casefiles"
              onClick={() => handleNavClick('casefiles')}
              className={`transition-all hover:underline ${
                activeView === 'casefiles' || activeView === 'reviews'
                  ? 'underline decoration-2 text-[#8b0000]' 
                  : 'hover:text-[#8b0000]'
              }`}
            >
              Case Files ({reviews.length})
            </button>
            <button
              id="nav-non-fiction"
              onClick={() => handleNavClick('non-fiction')}
              className={`transition-all hover:underline flex items-center gap-1 ${
                activeView === 'non-fiction' 
                  ? 'underline decoration-2 text-[#8b0000]' 
                  : 'hover:text-[#8b0000]'
              }`}
            >
              <span>{offTheRecordConfig?.title || 'Off the Record'} ({nonFictionBooks.length})</span>
            </button>
            <button
              id="nav-currently-reading"
              onClick={() => handleNavClick('currently-reading')}
              className={`transition-all hover:underline ${
                activeView === 'currently-reading' 
                  ? 'underline decoration-2 text-[#8b0000]' 
                  : 'hover:text-[#8b0000]'
              }`}
            >
              {heroConfig?.currentReadsTitle || 'Currently Reading'}
            </button>
            <button
              id="nav-suspect-board"
              onClick={() => handleNavClick('suspect-board')}
              className={`transition-all hover:underline ${
                activeView === 'suspect-board' 
                  ? 'underline decoration-2 text-[#8b0000]' 
                  : 'hover:text-[#8b0000]'
              }`}
            >
              {heroConfig?.suspectBoardTitle || 'Suspect Board'}
            </button>
            <button
              id="nav-timeline"
              onClick={() => handleNavClick('timeline')}
              className={`transition-all hover:underline ${
                activeView === 'timeline' 
                  ? 'underline decoration-2 text-[#8b0000]' 
                  : 'hover:text-[#8b0000]'
              }`}
            >
              {heroConfig?.timelineTitle || 'Timeline'}
            </button>
            <button
              id="nav-analytics"
              onClick={() => handleNavClick('analytics')}
              className={`transition-all hover:underline flex items-center gap-1 ${
                activeView === 'analytics' 
                  ? 'underline decoration-2 text-[#8b0000]' 
                  : 'hover:text-[#8b0000]'
              }`}
            >
              <BarChart2 size={13} className="text-[#8b0000]" />
              <span>Interrogation Poll</span>
            </button>
            <button
              id="nav-stats"
              onClick={() => handleNavClick('stats')}
              className={`transition-all hover:underline ${
                activeView === 'stats' 
                  ? 'underline decoration-2 text-[#8b0000]' 
                  : 'hover:text-[#8b0000]'
              }`}
            >
              {heroConfig?.statsTitle || 'Stats'}
            </button>
            <button
              id="nav-about"
              onClick={() => handleNavClick('about')}
              className={`transition-all hover:underline ${
                activeView === 'about' 
                  ? 'underline decoration-2 text-[#8b0000]' 
                  : 'hover:text-[#8b0000]'
              }`}
            >
              {heroConfig?.aboutTitle || 'About'}
            </button>
          </nav>

          {/* Mobile Scrollable Horizontal Nav Rail */}
          <nav
            aria-label="Mobile sections"
            className="flex md:hidden items-center gap-4 overflow-x-auto no-scrollbar whitespace-nowrap font-sans text-[11px] font-bold uppercase tracking-wider text-[#1a1a1a] flex-1 min-w-0 pr-2"
          >
            <button
              onClick={() => handleNavClick('home')}
              className={`min-h-[40px] flex items-center shrink-0 transition-all ${
                activeView === 'home' ? 'underline decoration-2 underline-offset-4 text-[#8b0000]' : ''
              }`}
            >
              Home
            </button>
            <button
              onClick={() => handleNavClick('journal')}
              className={`min-h-[40px] flex items-center shrink-0 transition-all ${
                activeView === 'journal' ? 'underline decoration-2 underline-offset-4 text-[#8b0000]' : ''
              }`}
            >
              {heroConfig?.archivesSectionTitle || 'Archives'} ({reviews.length + nonFictionBooks.length})
            </button>
            <button
              onClick={() => handleNavClick('casefiles')}
              className={`min-h-[40px] flex items-center shrink-0 transition-all ${
                activeView === 'casefiles' || activeView === 'reviews' ? 'underline decoration-2 underline-offset-4 text-[#8b0000]' : ''
              }`}
            >
              Cases ({reviews.length})
            </button>
            <button
              onClick={() => handleNavClick('non-fiction')}
              className={`min-h-[40px] flex items-center shrink-0 transition-all ${
                activeView === 'non-fiction' ? 'underline decoration-2 underline-offset-4 text-[#8b0000]' : ''
              }`}
            >
              {offTheRecordConfig?.title || 'Off the Record'} ({nonFictionBooks.length})
            </button>
            <button
              onClick={() => handleNavClick('currently-reading')}
              className={`min-h-[40px] flex items-center shrink-0 transition-all ${
                activeView === 'currently-reading' ? 'underline decoration-2 underline-offset-4 text-[#8b0000]' : ''
              }`}
            >
              {heroConfig?.currentReadsTitle || 'Reading'}
            </button>
            <button
              onClick={() => handleNavClick('suspect-board')}
              className={`min-h-[40px] flex items-center shrink-0 transition-all ${
                activeView === 'suspect-board' ? 'underline decoration-2 underline-offset-4 text-[#8b0000]' : ''
              }`}
            >
              {heroConfig?.suspectBoardTitle || 'Suspects'}
            </button>
            <button
              onClick={() => handleNavClick('timeline')}
              className={`min-h-[40px] flex items-center shrink-0 transition-all ${
                activeView === 'timeline' ? 'underline decoration-2 underline-offset-4 text-[#8b0000]' : ''
              }`}
            >
              {heroConfig?.timelineTitle || 'Timeline'}
            </button>
            <button
              onClick={() => handleNavClick('analytics')}
              className={`min-h-[40px] flex items-center gap-1 shrink-0 transition-all ${
                activeView === 'analytics' ? 'underline decoration-2 underline-offset-4 text-[#8b0000]' : ''
              }`}
            >
              <BarChart2 size={12} className="text-[#8b0000]" />
              <span>Poll</span>
            </button>
            <button
              onClick={() => handleNavClick('stats')}
              className={`min-h-[40px] flex items-center shrink-0 transition-all ${
                activeView === 'stats' ? 'underline decoration-2 underline-offset-4 text-[#8b0000]' : ''
              }`}
            >
              {heroConfig?.statsTitle || 'Stats'}
            </button>
            <button
              onClick={() => handleNavClick('about')}
              className={`min-h-[40px] flex items-center shrink-0 transition-all ${
                activeView === 'about' ? 'underline decoration-2 underline-offset-4 text-[#8b0000]' : ''
              }`}
            >
              {heroConfig?.aboutTitle || 'About'}
            </button>
          </nav>

          {/* Right action controls */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Desktop Inline Search */}
            <div className="hidden md:flex relative items-center">
              {showSearch ? (
                <div className="flex items-center bg-[#ffffff] border border-black px-2 py-0.5 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                  <Search size={13} className="text-black mr-1.5" />
                  <input
                    type="text"
                    placeholder="Search case files..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="bg-transparent text-xs font-mono focus:outline-none w-40 text-[#1a1a1a]"
                    autoFocus
                  />
                  <button
                    onClick={() => {
                      setShowSearch(false);
                      setSearchQuery('');
                    }}
                    className="text-xs text-black hover:text-[#8b0000] ml-1 font-mono font-bold"
                  >
                    ✕
                  </button>
                </div>
              ) : (
                <button
                  id="btn-search-toggle"
                  onClick={() => setShowSearch(true)}
                  className="p-1.5 hover:bg-[#e8e2d8] text-[#1a1a1a] rounded transition-colors"
                  title="Search archive"
                >
                  <Search size={15} />
                </button>
              )}
            </div>

            {/* Mobile Search Toggle Button */}
            <button
              type="button"
              onClick={() => {
                if (showSearch) {
                  setShowSearch(false);
                  setSearchQuery('');
                } else {
                  setShowSearch(true);
                }
              }}
              className={`md:hidden p-2 min-w-[40px] min-h-[40px] flex items-center justify-center border transition-colors ${
                showSearch ? 'bg-black text-white border-black' : 'border-transparent hover:bg-[#e8e2d8] text-[#1a1a1a]'
              }`}
              title="Search archive"
              aria-label="Toggle search"
            >
              <Search size={16} />
            </button>

            {/* New Review Entry Button - ONLY shown if admin unlocked (tap-friendly on mobile) */}
            {isAdminUnlocked && (
              <div className="relative" ref={addMenuRef}>
                <button
                  id="btn-add-file"
                  onClick={() => setIsAddMenuOpen(prev => !prev)}
                  className="flex items-center gap-1 sm:gap-1.5 bg-[#8b0000] hover:bg-black text-white px-2.5 sm:px-3 py-1.5 sm:py-1 text-[11px] sm:text-xs font-sans font-bold uppercase tracking-wider transition-colors shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none cursor-pointer min-h-[36px] sm:min-h-0"
                  title="Add a new file: Case Review, Off the Record, or Current Read"
                  aria-expanded={isAddMenuOpen}
                >
                  <PlusCircle size={13} />
                  <span className="hidden min-[380px]:inline">+ Add File</span>
                  <span className="min-[380px]:hidden">Add</span>
                  <ChevronDown size={11} className={`transition-transform ${isAddMenuOpen ? 'rotate-180' : ''}`} />
                </button>

                {/* Tap- & click-friendly dropdown for direct 1-click filing */}
                {isAddMenuOpen && (
                  <div className="absolute right-0 top-full mt-1.5 w-60 bg-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] py-1 z-50">
                    <button
                      onClick={() => {
                        setIsAddMenuOpen(false);
                        setIsAddFileModalOpen(true);
                      }}
                      className="w-full text-left px-3 py-2.5 sm:py-1.5 text-[11px] font-sans font-bold uppercase hover:bg-[#f5f2ed] flex items-center gap-2 transition-colors cursor-pointer"
                    >
                      <Layers size={12} className="text-[#1a1a1a]" />
                      <span>All Filing Options...</span>
                    </button>
                    <button
                      onClick={() => {
                        setIsAddMenuOpen(false);
                        setIsNewReviewModalOpen(true);
                      }}
                      className="w-full text-left px-3 py-2.5 sm:py-1.5 text-[11px] font-sans font-bold uppercase hover:bg-[#8b0000] hover:text-white flex items-center gap-2 transition-colors cursor-pointer border-t border-gray-100"
                    >
                      <PlusCircle size={12} className="text-[#8b0000]" />
                      <span>+ File Crime Case</span>
                    </button>
                    <button
                      onClick={() => {
                        setIsAddMenuOpen(false);
                        setIsNewNonFictionModalOpen(true);
                      }}
                      className="w-full text-left px-3 py-2.5 sm:py-1.5 text-[11px] font-sans font-bold uppercase hover:bg-black hover:text-white flex items-center gap-2 transition-colors cursor-pointer border-t border-gray-100"
                    >
                      <PlusCircle size={12} />
                      <span>+ Add to Off the Record</span>
                    </button>
                    <button
                      onClick={() => {
                        setIsAddMenuOpen(false);
                        setIsCurrentlyReadingModalOpen(true);
                      }}
                      className="w-full text-left px-3 py-2.5 sm:py-1.5 text-[11px] font-sans font-bold uppercase hover:bg-[#166534] hover:text-white flex items-center gap-2 transition-colors cursor-pointer border-t border-gray-100"
                    >
                      <PlusCircle size={12} className="text-[#166534]" />
                      <span>+ Add to Current Reads</span>
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Mobile Full-Width Search Drawer */}
        {showSearch && (
          <div className="md:hidden flex items-center bg-[#ffffff] border-2 border-black px-3 py-2 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
            <Search size={15} className="text-black mr-2 shrink-0" />
            <input
              type="text"
              placeholder="Search case files, books, authors..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent text-sm font-mono focus:outline-none w-full text-[#1a1a1a]"
              autoFocus
            />
            <button
              type="button"
              onClick={() => {
                setShowSearch(false);
                setSearchQuery('');
              }}
              className="text-sm text-black hover:text-[#8b0000] ml-2 px-1 font-mono font-bold"
              aria-label="Clear and close search"
            >
              ✕
            </button>
          </div>
        )}
      </div>
    </header>
  );
};
