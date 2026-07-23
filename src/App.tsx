import { RouterProvider, createBrowserRouter, Outlet, NavLink, useNavigate, useParams, useLocation, Link, useOutletContext } from "react-router";
import { 
  LayoutDashboard, 
  FolderKanban, 
  Video, 
  CheckSquare, 
  Library, 
  Sparkles,
  Search,
  Bell,
  Settings,
  MoreVertical,
  Plus,
  Play,
  FileText,
  Clock,
  ChevronRight,
  ChevronLeft,
  Users,
  Calendar,
  BookOpen,
  ArrowRight,
  ShieldAlert,
  LogOut,
  Building,
  Activity,
  Filter,
  Mic,
  MicOff,
  VideoOff,
  MessageSquare,
  X,
  PanelLeftClose,
  PanelLeftOpen,
  GripVertical
} from "lucide-react";
import React, { useState, useRef, useEffect } from "react";

// --- Components ---

const GlossaryTerm = ({ children, definition }: { children: React.ReactNode, definition: string }) => {
  return (
    <span className="relative group inline-block cursor-help font-bold text-foreground border-b border-dashed border-foreground/40 hover:border-foreground transition-colors">
      {children}
      <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-56 p-2.5 bg-foreground text-background text-xs font-normal rounded-lg opacity-0 group-hover:opacity-100 transition-all translate-y-1 group-hover:translate-y-0 pointer-events-none z-50 text-left shadow-xl">
        <span className="font-bold block mb-1 text-primary-foreground/90 text-[10px] uppercase tracking-wider">Project Term</span>
        {definition}
        <span className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-foreground"></span>
      </span>
    </span>
  );
};

// --- Layouts ---

const AppShell = () => {
  const { spaceId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const [isAIOpen, setIsAIOpen] = useState(false);
  const [activeAITab, setActiveAITab] = useState<'project' | 'meeting'>('project');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [aiWidth, setAiWidth] = useState(400);

  // Close mobile sidebar on navigation
  useEffect(() => {
    setIsMobileSidebarOpen(false);
  }, [location.pathname]);

  const startDrag = (e: React.MouseEvent) => {
    e.preventDefault();
    const onDrag = (moveEvent: MouseEvent) => {
      const newWidth = document.body.clientWidth - moveEvent.clientX;
      if (newWidth > 300 && newWidth < 800) {
        setAiWidth(newWidth);
      }
    };
    const onMouseUp = () => {
      document.removeEventListener('mousemove', onDrag);
      document.removeEventListener('mouseup', onMouseUp);
    };
    document.addEventListener('mousemove', onDrag);
    document.addEventListener('mouseup', onMouseUp);
  };

  // Basic breadcrumb logic
  const getBreadcrumbs = () => {
    const paths = location.pathname.split('/').filter(Boolean);
    if (paths.length === 0) return [];
    
    return paths.map((path, index) => {
      const url = `/${paths.slice(0, index + 1).join('/')}`;
      let label = path;
      if (path === 'spaces') label = 'Workspaces';
      if (path === spaceId) label = 'Q3 Launch Project'; // Mock project name
      return { label, url };
    });
  };

  const SidebarContent = ({ mobile = false }: { mobile?: boolean }) => (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Workspace Link & Collapse Button */}
      <div className="h-14 flex items-center justify-between border-b border-border shrink-0 px-3">
        {(isSidebarOpen || mobile) ? (
          <>
            <Link to="/spaces" className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted/50 p-1.5 rounded-md transition-colors">
              <ChevronLeft className="w-4 h-4" />
              Workspaces
            </Link>
            {!mobile && (
              <button
                onClick={() => setIsSidebarOpen(false)}
                className="text-muted-foreground hover:bg-muted hover:text-foreground transition-colors shrink-0 p-1.5 rounded-md"
                title="Collapse Sidebar"
              >
                <PanelLeftClose className="w-4 h-4" />
              </button>
            )}
            {mobile && (
              <button
                onClick={() => setIsMobileSidebarOpen(false)}
                className="text-muted-foreground hover:bg-muted hover:text-foreground transition-colors shrink-0 p-1.5 rounded-md"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </>
        ) : (
          <div className="flex flex-col items-center w-full gap-2 py-2">
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="text-muted-foreground hover:bg-muted hover:text-foreground transition-colors p-1.5 rounded-md mx-auto"
              title="Expand Sidebar"
            >
              <PanelLeftOpen className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* Project Selector */}
      <div className="p-3 border-b border-border">
        <div className={`flex items-center gap-3 min-w-0 p-1.5 rounded-md border border-border bg-card shadow-sm ${(!isSidebarOpen && !mobile) && 'justify-center'}`}>
          <div className="w-6 h-6 rounded bg-foreground text-background flex items-center justify-center text-xs font-bold shrink-0">Q</div>
          {(isSidebarOpen || mobile) && (
            <div className="flex-1 min-w-0">
              <div className="text-sm font-semibold truncate leading-none">Q3 Launch</div>
            </div>
          )}
        </div>
      </div>
      
      {/* Navigation */}
      <div className="flex-1 overflow-y-auto py-4 flex flex-col gap-6 custom-scrollbar overflow-x-hidden">
        <div className="px-3">
          <nav className="flex flex-col gap-0.5">
            <NavLink to={`/spaces/${spaceId}`} end title="Overview" className={({ isActive }) => `flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive && !isAIOpen ? 'bg-muted text-foreground' : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground'} ${(!isSidebarOpen && !mobile) && 'justify-center'}`}>
              <LayoutDashboard className="w-4 h-4 shrink-0" /> 
              <span className={`transition-opacity duration-300 whitespace-nowrap ${(isSidebarOpen || mobile) ? 'opacity-100' : 'opacity-0 hidden'}`}>Overview</span>
            </NavLink>
            <button 
              onClick={() => { setIsAIOpen(true); setActiveAITab('project'); if(mobile) setIsMobileSidebarOpen(false); }} 
              title="Project AI"
              className={`flex w-full items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${isAIOpen && activeAITab === 'project' ? 'bg-muted text-foreground' : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground'} ${(!isSidebarOpen && !mobile) && 'justify-center'}`}
            >
              <Sparkles className="w-4 h-4 shrink-0" /> 
              <span className={`transition-opacity duration-300 whitespace-nowrap ${(isSidebarOpen || mobile) ? 'opacity-100' : 'opacity-0 hidden'}`}>Project AI</span>
            </button>
          </nav>
        </div>

        <div className="px-3">
          {(isSidebarOpen || mobile) && <div className="px-3 text-[11px] font-semibold text-muted-foreground uppercase tracking-wider mb-2 whitespace-nowrap">Collaboration</div>}
          {(!isSidebarOpen && !mobile) && <div className="h-px w-full bg-border my-2"></div>}
          <nav className="flex flex-col gap-0.5">
            <NavLink to={`/spaces/${spaceId}/meetings`} title="Meetings" className={({ isActive }) => `flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive ? 'bg-muted text-foreground' : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground'} ${(!isSidebarOpen && !mobile) && 'justify-center'}`}>
              <Video className="w-4 h-4 shrink-0" /> 
              <span className={`transition-opacity duration-300 whitespace-nowrap ${(isSidebarOpen || mobile) ? 'opacity-100' : 'opacity-0 hidden'}`}>Meetings</span>
            </NavLink>
            <NavLink to={`/spaces/${spaceId}/tasks`} title="Tasks" className={({ isActive }) => `flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive ? 'bg-muted text-foreground' : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground'} ${(!isSidebarOpen && !mobile) && 'justify-center'}`}>
              <CheckSquare className="w-4 h-4 shrink-0" /> 
              <span className={`transition-opacity duration-300 whitespace-nowrap ${(isSidebarOpen || mobile) ? 'opacity-100' : 'opacity-0 hidden'}`}>Tasks</span>
            </NavLink>
            <NavLink to={`/spaces/${spaceId}/knowledge`} title="Knowledge" className={({ isActive }) => `flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive ? 'bg-muted text-foreground' : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground'} ${(!isSidebarOpen && !mobile) && 'justify-center'}`}>
              <Library className="w-4 h-4 shrink-0" /> 
              <span className={`transition-opacity duration-300 whitespace-nowrap ${(isSidebarOpen || mobile) ? 'opacity-100' : 'opacity-0 hidden'}`}>Knowledge</span>
            </NavLink>
            <NavLink to={`/spaces/${spaceId}/calendar`} title="Calendar" className={({ isActive }) => `flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive ? 'bg-muted text-foreground' : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground'} ${(!isSidebarOpen && !mobile) && 'justify-center'}`}>
              <Calendar className="w-4 h-4 shrink-0" /> 
              <span className={`transition-opacity duration-300 whitespace-nowrap ${(isSidebarOpen || mobile) ? 'opacity-100' : 'opacity-0 hidden'}`}>Calendar</span>
            </NavLink>
          </nav>
        </div>

        <div className="px-3">
          {(isSidebarOpen || mobile) && <div className="px-3 text-[11px] font-semibold text-muted-foreground uppercase tracking-wider mb-2 whitespace-nowrap">Administration</div>}
          {(!isSidebarOpen && !mobile) && <div className="h-px w-full bg-border my-2"></div>}
          <nav className="flex flex-col gap-0.5">
            <NavLink to={`/spaces/${spaceId}/members`} title="Members" className={({ isActive }) => `flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive ? 'bg-muted text-foreground' : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground'} ${(!isSidebarOpen && !mobile) && 'justify-center'}`}>
              <Users className="w-4 h-4 shrink-0" /> 
              <span className={`transition-opacity duration-300 whitespace-nowrap ${(isSidebarOpen || mobile) ? 'opacity-100' : 'opacity-0 hidden'}`}>Members</span>
            </NavLink>
            <NavLink to={`/spaces/${spaceId}/terms`} title="Terms Dictionary" className={({ isActive }) => `flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive ? 'bg-muted text-foreground' : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground'} ${(!isSidebarOpen && !mobile) && 'justify-center'}`}>
              <BookOpen className="w-4 h-4 shrink-0" /> 
              <span className={`transition-opacity duration-300 whitespace-nowrap ${(isSidebarOpen || mobile) ? 'opacity-100' : 'opacity-0 hidden'}`}>Terms Dictionary</span>
            </NavLink>
            <NavLink to={`/spaces/${spaceId}/settings`} title="Settings" className={({ isActive }) => `flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive ? 'bg-muted text-foreground' : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground'} ${(!isSidebarOpen && !mobile) && 'justify-center'}`}>
              <Settings className="w-4 h-4 shrink-0" /> 
              <span className={`transition-opacity duration-300 whitespace-nowrap ${(isSidebarOpen || mobile) ? 'opacity-100' : 'opacity-0 hidden'}`}>Settings</span>
            </NavLink>
          </nav>
        </div>
      </div>

      {/* User Profile */}
      <div className="p-3 border-t border-border overflow-hidden whitespace-nowrap flex items-center justify-between">
        <div 
          onClick={() => navigate('/settings')}
          className={`flex items-center gap-3 p-2 rounded-md hover:bg-muted cursor-pointer transition-colors ${(!isSidebarOpen && !mobile) && 'justify-center w-full'}`}
          title="Account Settings"
        >
          <div className="w-7 h-7 rounded bg-muted-foreground/20 flex items-center justify-center text-xs font-medium shrink-0">
            AK
          </div>
          <div className={`flex-1 overflow-hidden transition-opacity duration-300 ${(isSidebarOpen || mobile) ? 'opacity-100' : 'opacity-0 hidden'}`}>
            <div className="text-sm font-medium truncate">Alex Kim</div>
          </div>
          {(isSidebarOpen || mobile) && <Settings className="w-4 h-4 text-muted-foreground shrink-0" />}
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-background font-sans text-foreground">
      {/* Sidebar - Desktop */}
      <aside className={`hidden md:flex ${isSidebarOpen ? 'w-64' : 'w-[68px]'} border-r border-border bg-card flex flex-col h-full shrink-0 transition-all duration-300 relative z-20`}>
        <SidebarContent />
      </aside>

      {/* Sidebar - Mobile Overlay */}
      {isMobileSidebarOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" onClick={() => setIsMobileSidebarOpen(false)}></div>
          <aside className="absolute inset-y-0 left-0 w-72 bg-card border-r border-border shadow-2xl animate-in slide-in-from-left duration-300">
            <SidebarContent mobile />
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Header */}
        <header className="h-14 px-4 md:px-6 flex items-center justify-between border-b border-border bg-background shrink-0 gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button 
              onClick={() => setIsMobileSidebarOpen(true)}
              className="md:hidden p-2 -ml-2 text-muted-foreground hover:bg-muted rounded-md transition-colors"
            >
              <PanelLeftOpen className="w-5 h-5" />
            </button>
            <div className="hidden sm:flex items-center gap-2 text-sm min-w-0">
              {getBreadcrumbs().map((crumb, i, arr) => (
                <div key={crumb.url} className="flex items-center gap-2 shrink-0">
                  <Link to={crumb.url} className={`hover:underline truncate max-w-[150px] ${i === arr.length - 1 ? 'text-foreground font-medium' : 'text-muted-foreground'}`}>
                    {crumb.label}
                  </Link>
                  {i < arr.length - 1 && <span className="text-muted-foreground">/</span>}
                </div>
              ))}
            </div>
            {/* Mobile Title (visible when breadcrumbs hidden) */}
            <div className="sm:hidden font-bold text-sm truncate">
              {getBreadcrumbs().pop()?.label || "MeetingMind"}
            </div>
          </div>

          <div className="flex items-center gap-2 md:gap-3 shrink-0">
            <div className="relative hidden sm:block">
              <Search className="w-4 h-4 absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input 
                type="text" 
                placeholder="Search..."
                className="pl-8 pr-3 py-1.5 w-48 lg:w-64 rounded-md bg-muted/50 border border-transparent text-sm focus:bg-background focus:border-border focus:outline-none focus:ring-1 focus:ring-primary/50 transition-all"
              />
            </div>
            <button className="w-8 h-8 flex items-center justify-center rounded-md hover:bg-muted text-muted-foreground transition-colors relative">
              <Bell className="w-4 h-4" />
              <span className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-blue-500"></span>
            </button>
            <button 
              onClick={() => { setIsAIOpen(true); setActiveAITab('meeting'); }}
              className="md:hidden w-8 h-8 flex items-center justify-center rounded-md hover:bg-muted text-primary transition-colors"
            >
              <Sparkles className="w-4 h-4" />
            </button>
          </div>
        </header>

        {/* Page Content & AI Overlay */}
        <main className="flex-1 min-h-0 bg-muted/10 relative flex overflow-hidden">
          <div className="flex-1 min-w-0 overflow-y-auto custom-scrollbar flex flex-col">
            <Outlet context={{ toggleAI: () => setIsAIOpen(true) }} />
          </div>

          {/* AI Slide-out Drawer */}
          {isAIOpen && (
            <div 
              style={{ width: window.innerWidth < 768 ? '100%' : aiWidth }}
              className={`fixed inset-y-0 right-0 z-40 md:relative border-l border-border bg-card shadow-[-10px_0_30px_-15px_rgba(0,0,0,0.1)] flex flex-col shrink-0 transition-all duration-300 ${window.innerWidth < 768 ? 'w-full' : ''}`}
            >
              {/* Drag Handle - only for desktop */}
              <div 
                className="hidden md:flex absolute left-0 top-0 bottom-0 w-1.5 cursor-col-resize hover:bg-primary/50 active:bg-primary z-50 transition-colors items-center justify-center group"
                onMouseDown={startDrag}
              >
                <div className="opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center">
                  <div className="w-1 h-8 rounded-full bg-primary/80"></div>
                </div>
              </div>

              <div className="p-4 border-b border-border flex flex-col gap-4 bg-muted/30">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded bg-primary/10 text-primary flex items-center justify-center">
                      <Sparkles className="w-3.5 h-3.5" />
                    </div>
                    <h2 className="font-semibold text-sm">AI Assistant</h2>
                  </div>
                  <button 
                    onClick={() => setIsAIOpen(false)}
                    className="w-7 h-7 flex items-center justify-center rounded-md hover:bg-muted text-muted-foreground transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                
                <div className="flex bg-background border border-border p-1 rounded-md">
                  <button 
                    onClick={() => setActiveAITab('project')}
                    className={`flex-1 text-xs py-1.5 rounded font-medium transition-colors ${activeAITab === 'project' ? 'bg-muted text-foreground' : 'text-muted-foreground hover:bg-muted/50'}`}
                  >
                    Project AI
                  </button>
                  <button 
                    onClick={() => setActiveAITab('meeting')}
                    className={`flex-1 text-xs py-1.5 rounded font-medium transition-colors ${activeAITab === 'meeting' ? 'bg-muted text-foreground' : 'text-muted-foreground hover:bg-muted/50'}`}
                  >
                    Meeting AI
                  </button>
                </div>
              </div>

              {activeAITab === 'project' ? (
                <>
                  <div className="p-3 border-b border-border bg-card text-xs text-muted-foreground flex items-start gap-2">
                    <ShieldAlert className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                    <span>Searching official knowledge and authorized meetings in <strong>Q3 Launch</strong>.</span>
                  </div>

                  <div className="flex-1 overflow-y-auto p-4 space-y-6">
                    <div className="flex justify-start">
                      <div className="bg-muted px-4 py-3 rounded-2xl rounded-tl-sm text-sm text-foreground max-w-[90%]">
                        Hello! I'm synced with the Q3 Launch Project. How can I help you today?
                      </div>
                    </div>
                    
                    <div className="flex justify-end">
                      <div className="bg-foreground text-background px-4 py-3 rounded-2xl rounded-tr-sm text-sm max-w-[90%]">
                        What was decided about the Auth UI error states?
                      </div>
                    </div>

                    <div className="flex justify-start">
                      <div className="bg-muted px-4 py-3 rounded-2xl rounded-tl-sm text-sm text-foreground max-w-[95%]">
                        <p className="mb-3">
                          Based on the <GlossaryTerm definition="A recurring meeting focused on technical foundation and cross-team alignment.">Architecture Sync</GlossaryTerm> from yesterday, the team decided to <GlossaryTerm definition="The second iteration of the authentication user interface designed by Alex.">approve Auth UI mockups v2</GlossaryTerm>, but minor revisions are needed for the error state handling.
                        </p>
                        <p className="mb-3">Alex is tasked with updating these states by tomorrow.</p>
                        <div className="bg-card rounded-lg p-3 border border-border space-y-2">
                          <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Sources</div>
                          <div className="flex items-center gap-2 text-xs text-foreground cursor-pointer hover:underline">
                            <Video className="w-3.5 h-3.5 text-blue-500" /> Architecture Sync (Yesterday)
                          </div>
                          <div className="flex items-center gap-2 text-xs text-foreground cursor-pointer hover:underline">
                            <CheckSquare className="w-3.5 h-3.5 text-emerald-500" /> TSK-102: Update Figma error states
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 border-t border-border bg-card shrink-0">
                    <div className="flex gap-2 mb-3 overflow-x-auto custom-scrollbar pb-1">
                      <button className="whitespace-nowrap px-3 py-1.5 rounded-full border border-border text-xs text-muted-foreground hover:bg-muted transition-colors">Summarize PRD</button>
                      <button className="whitespace-nowrap px-3 py-1.5 rounded-full border border-border text-xs text-muted-foreground hover:bg-muted transition-colors">Open tasks</button>
                    </div>
                    <div className="relative">
                      <input 
                        type="text" 
                        placeholder="Ask Project AI..."
                        className="w-full bg-muted border-none rounded-xl pl-4 pr-10 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary/50 transition-all"
                      />
                      <button className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-md bg-foreground hover:bg-foreground/90 text-background flex items-center justify-center transition-colors">
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div className="p-3 border-b border-border bg-card text-xs text-muted-foreground flex items-start gap-2">
                    <ShieldAlert className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                    <span>Searching transcript, report, and decisions from <strong>Weekly Sync: Product &amp; Design</strong>.</span>
                  </div>

                  <div className="flex-1 overflow-y-auto p-4 space-y-6">
                    <div className="flex justify-start">
                      <div className="bg-muted px-4 py-3 rounded-2xl rounded-tl-sm text-sm text-foreground max-w-[90%]">
                        I've analyzed this meeting. Ask me anything about what was discussed, who said what, or what decisions were made.
                      </div>
                    </div>
                  </div>

                  <div className="p-4 border-t border-border bg-card shrink-0">
                    <div className="relative">
                      <input 
                        type="text" 
                        placeholder="Ask about this meeting..."
                        className="w-full bg-muted border-none rounded-xl pl-4 pr-10 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary/50 transition-all"
                      />
                      <button className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-md bg-foreground hover:bg-foreground/90 text-background flex items-center justify-center transition-colors">
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

// --- Pages ---

// 1. Landing Page (/)
const LandingPage = () => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center text-center p-8">
      <div className="max-w-3xl space-y-6">
        <div className="w-16 h-16 bg-foreground text-background rounded-xl flex items-center justify-center mx-auto mb-8">
          <span className="text-2xl font-bold">M</span>
        </div>
        <h1 className="text-5xl font-bold tracking-tight text-foreground">
          Meetings shouldn't be the end.<br/>They should be the beginning.
        </h1>
        <p className="text-xl text-muted-foreground">
          MeetingMind seamlessly connects your meetings to transcripts, tasks, knowledge bases, and AI. Experience the continuous collaboration cycle.
        </p>
        <div className="pt-8">
          <button 
            onClick={() => navigate('/spaces')}
            className="bg-foreground text-background px-8 py-3 rounded-md text-sm font-medium hover:bg-foreground/90 transition-colors inline-flex items-center gap-2"
          >
            Go to Workspaces <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

// 2. Workspace Home (/spaces)
const WorkspaceHome = () => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-muted/10 p-8 lg:p-12">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Your Spaces</h1>
            <p className="text-sm text-muted-foreground">Select a project space to continue your work.</p>
          </div>
          <button className="bg-foreground text-background px-4 py-2 rounded-md text-sm font-medium hover:bg-foreground/90 transition-colors inline-flex items-center gap-2">
            <Plus className="w-4 h-4" /> New Space
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { id: "q3-launch", name: "Q3 Launch Project", role: "OWNER", members: 14, meetings: 3, tasks: 12 },
            { id: "design-system", name: "Design System 2.0", role: "ADMIN", members: 8, meetings: 1, tasks: 5 },
            { id: "security-audit", name: "Enterprise Security Audit", role: "MEMBER", members: 22, meetings: 0, tasks: 2 },
          ].map(space => (
            <div 
              key={space.id}
              onClick={() => navigate(`/spaces/${space.id}`)}
              className="bg-card border border-border rounded-lg p-5 hover:border-foreground/30 hover:shadow-sm transition-all cursor-pointer group"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-10 h-10 rounded bg-muted flex items-center justify-center text-foreground font-bold group-hover:bg-foreground group-hover:text-background transition-colors">
                  {space.name.charAt(0)}
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-muted text-muted-foreground uppercase tracking-wider">
                  {space.role}
                </span>
              </div>
              <h3 className="font-semibold text-foreground mb-1">{space.name}</h3>
              <div className="flex gap-4 text-xs text-muted-foreground mt-4 pt-4 border-t border-border">
                <span className="flex items-center gap-1"><Users className="w-3 h-3" /> {space.members}</span>
                <span className="flex items-center gap-1"><Video className="w-3 h-3" /> {space.meetings} live</span>
                <span className="flex items-center gap-1"><CheckSquare className="w-3 h-3" /> {space.tasks} tasks</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// 3. Project Home (/spaces/:spaceId)
const ProjectHome = () => {
  const navigate = useNavigate();
  const { toggleAI } = useOutletContext<{ toggleAI: () => void }>();

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold truncate">Project Overview</h1>
        <div className="flex items-center gap-2 shrink-0">
          <span className="px-2 py-1 rounded bg-muted text-xs font-medium text-muted-foreground">Space Role: OWNER</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Main Column */}
        <div className="lg:col-span-8 space-y-6 min-w-0">
          
          {/* Next Meeting Banner */}
          <div className="bg-card border border-border rounded-lg p-5 flex items-center justify-between gap-4">
            <div className="flex items-center gap-4 min-w-0 flex-1">
              <div className="w-12 h-12 bg-blue-500/10 text-blue-600 rounded flex items-center justify-center shrink-0">
                <Video className="w-6 h-6" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-semibold text-blue-600 uppercase tracking-wider shrink-0">Up Next</span>
                  <span className="text-xs text-muted-foreground truncate">In 15 mins (2:00 PM)</span>
                </div>
                <h3 className="font-semibold text-foreground truncate block w-full">Weekly Sync: Product & Design</h3>
              </div>
            </div>
            <button 
              onClick={() => navigate('meetings/m-123')}
              className="bg-foreground text-background px-4 py-2 rounded-md text-sm font-medium hover:bg-foreground/90 transition-colors shrink-0"
            >
              Join
            </button>
          </div>

          {/* Open Tasks */}
          <div className="bg-card border border-border rounded-lg overflow-hidden min-w-0">
            <div className="px-5 py-4 border-b border-border flex items-center justify-between">
              <h3 className="font-semibold">My Open Tasks</h3>
              <button className="text-sm text-muted-foreground hover:text-foreground shrink-0">View all</button>
            </div>
            <div className="divide-y divide-border">
              {[
                { title: "Review Auth Flow mockups and update design system", priority: "High", date: "Today" },
                { title: "Finalize PRD v2 for the upcoming Q3 sprint planning", priority: "Medium", date: "Tomorrow" },
              ].map((t, i) => (
                <div key={i} className="px-5 py-3 flex items-center justify-between hover:bg-muted/30 transition-colors cursor-pointer min-w-0 gap-4">
                  <div className="flex items-center gap-3 min-w-0 flex-1">
                    <div className="w-4 h-4 rounded border border-muted-foreground/40 shrink-0"></div>
                    <span className="text-sm font-medium truncate block w-full">{t.title}</span>
                  </div>
                  <div className="flex items-center gap-3 text-xs shrink-0">
                    <span className="text-muted-foreground">{t.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Transcripts/Reports */}
          <div className="bg-card border border-border rounded-lg overflow-hidden min-w-0">
            <div className="px-5 py-4 border-b border-border flex items-center justify-between">
              <h3 className="font-semibold">Recent Confirmed Reports</h3>
            </div>
            <div className="divide-y divide-border">
              {[
                { title: "Architecture Sync: Finalize backend auth flow", date: "Yesterday", status: "Confirmed" },
                { title: "Design Kickoff", date: "Oct 20", status: "Confirmed" },
              ].map((m, i) => (
                <div key={i} className="px-5 py-3 flex items-center justify-between hover:bg-muted/30 transition-colors cursor-pointer min-w-0 gap-4">
                  <div className="flex items-center gap-3 min-w-0 flex-1">
                    <FileText className="w-4 h-4 text-muted-foreground shrink-0" />
                    <span className="text-sm font-medium truncate block w-full">{m.title}</span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-medium border border-emerald-200">
                      {m.status}
                    </span>
                    <span className="text-xs text-muted-foreground w-16 text-right">{m.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Side Column */}
        <div className="lg:col-span-4 space-y-6 min-w-0">
          {/* Project Stats */}
          <div className="bg-card border border-border rounded-lg p-5">
            <h3 className="font-semibold mb-4 text-sm">Project Activity</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-muted-foreground">Task Completion</span>
                  <span className="font-medium">24 / 32</span>
                </div>
                <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-foreground rounded-full w-[75%]"></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-muted-foreground">Knowledge Indexed</span>
                  <span className="font-medium">100%</span>
                </div>
                <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-blue-500 rounded-full w-full"></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-muted-foreground">Meetings This Month</span>
                  <span className="font-medium">12</span>
                </div>
                <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 rounded-full w-[60%]"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Members */}
          <div className="bg-card border border-border rounded-lg p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-sm">Members</h3>
              <span className="text-xs text-muted-foreground">5 people</span>
            </div>
            <div className="space-y-2.5">
              {[
                { name: "Alex Kim", role: "Owner", initials: "AK" },
                { name: "Sarah Park", role: "Editor", initials: "SP" },
                { name: "James Lee", role: "Viewer", initials: "JL" },
              ].map((m) => (
                <div key={m.name} className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded-full bg-muted flex items-center justify-center text-xs font-medium text-muted-foreground shrink-0">{m.initials}</div>
                  <div className="flex-1 min-w-0">
                    <span className="text-sm font-medium truncate block">{m.name}</span>
                  </div>
                  <span className="text-[11px] text-muted-foreground">{m.role}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// 4. Meeting List (/spaces/:spaceId/meetings)
const MeetingList = () => {
  const navigate = useNavigate();
  return (
    <div className="p-8 max-w-7xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Meetings</h1>
          <p className="text-sm text-muted-foreground">Manage upcoming, live, and past meetings.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="px-4 py-2 rounded-md bg-card border border-border text-sm font-medium hover:bg-muted flex items-center gap-2 transition-colors">
            <Filter className="w-4 h-4" /> Filter
          </button>
          <button className="px-4 py-2 rounded-md bg-foreground text-background text-sm font-medium hover:bg-foreground/90 flex items-center gap-2 transition-colors">
            <Plus className="w-4 h-4" /> Schedule Meeting
          </button>
        </div>
      </div>

      <div className="bg-card border border-border rounded-lg overflow-hidden">
        <table className="w-full text-sm text-left">
          <thead className="text-xs text-muted-foreground uppercase border-b border-border bg-muted/30">
            <tr>
              <th className="px-6 py-4 font-medium">Meeting Topic</th>
              <th className="px-6 py-4 font-medium">Status</th>
              <th className="px-6 py-4 font-medium">Date & Time</th>
              <th className="px-6 py-4 font-medium">Host</th>
              <th className="px-6 py-4 font-medium">Participants</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {[
              { id: "m-123", topic: "Weekly Sync: Product & Design", status: "Upcoming", time: "Today, 2:00 PM", host: "Alex Kim", participants: 4 },
              { id: "m-124", topic: "Architecture Sync: Auth Flow", status: "Confirmed", time: "Yesterday, 3:00 PM", host: "Sarah Jenkins", participants: 5 },
              { id: "m-125", topic: "Design System Review", status: "Draft", time: "Oct 20, 10:00 AM", host: "Alex Kim", participants: 3 },
            ].map(meeting => (
              <tr 
                key={meeting.id} 
                onClick={() => navigate(meeting.id)}
                className="hover:bg-muted/50 cursor-pointer transition-colors"
              >
                <td className="px-6 py-4 font-medium text-foreground">{meeting.topic}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${
                    meeting.status === 'Upcoming' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                    meeting.status === 'Confirmed' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                    'bg-amber-50 text-amber-700 border-amber-200'
                  }`}>
                    {meeting.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-muted-foreground">{meeting.time}</td>
                <td className="px-6 py-4 text-muted-foreground">{meeting.host}</td>
                <td className="px-6 py-4 text-muted-foreground flex items-center gap-1"><Users className="w-3.5 h-3.5" /> {meeting.participants}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// 5. Meeting Context Layout (/spaces/:spaceId/meetings/:meetingId/*)
const MeetingContextLayout = () => {
  const { spaceId, meetingId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  // Extract the current tab from the URL
  const currentTab = location.pathname.split('/').pop();
  const isOverview = currentTab === meetingId;

  return (
    <div className="flex flex-col h-full bg-background">
      {/* Meeting Context Header */}
      <div className="border-b border-border bg-card px-8 pt-6 pb-0 flex flex-col gap-6 shrink-0">
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-blue-50 text-blue-700 border border-blue-200">Upcoming</span>
              <span className="text-sm text-muted-foreground font-medium">Today, 2:00 PM - 3:00 PM</span>
            </div>
            <h1 className="text-2xl font-bold text-foreground">Weekly Sync: Product & Design</h1>
          </div>
          <button 
            onClick={() => navigate('live/prejoin')}
            className="bg-primary text-primary-foreground px-6 py-2.5 rounded-md text-sm font-bold shadow-sm hover:bg-primary/90 flex items-center gap-2 transition-colors"
          >
            <Video className="w-4 h-4" /> Enter Meeting Room
          </button>
        </div>

        {/* Context Navigation Tabs */}
        <nav className="flex items-center gap-6 text-sm font-medium">
          <NavLink 
            to={`/spaces/${spaceId}/meetings/${meetingId}`} 
            end
            className={({ isActive }) => `pb-3 border-b-2 transition-colors ${isActive ? 'border-foreground text-foreground' : 'border-transparent text-muted-foreground hover:text-foreground hover:border-border'}`}
          >
            Overview
          </NavLink>
          <NavLink 
            to={`/spaces/${spaceId}/meetings/${meetingId}/participants`}
            className={({ isActive }) => `pb-3 border-b-2 transition-colors ${isActive ? 'border-foreground text-foreground' : 'border-transparent text-muted-foreground hover:text-foreground hover:border-border'}`}
          >
            Participants
          </NavLink>
          <NavLink 
            to={`/spaces/${spaceId}/meetings/${meetingId}/transcript`}
            className={({ isActive }) => `pb-3 border-b-2 transition-colors ${isActive ? 'border-foreground text-foreground' : 'border-transparent text-muted-foreground hover:text-foreground hover:border-border'}`}
          >
            Transcript
          </NavLink>
          <NavLink 
            to={`/spaces/${spaceId}/meetings/${meetingId}/report`}
            className={({ isActive }) => `pb-3 border-b-2 transition-colors ${isActive ? 'border-foreground text-foreground' : 'border-transparent text-muted-foreground hover:text-foreground hover:border-border'}`}
          >
            AI Report
          </NavLink>
          <NavLink 
            to={`/spaces/${spaceId}/meetings/${meetingId}/tasks`}
            className={({ isActive }) => `pb-3 border-b-2 transition-colors ${isActive ? 'border-foreground text-foreground' : 'border-transparent text-muted-foreground hover:text-foreground hover:border-border'}`}
          >
            Task Candidates
          </NavLink>
        </nav>
      </div>

      <div className="flex-1 overflow-y-auto p-8 max-w-5xl mx-auto w-full">
        <Outlet />
      </div>
    </div>
  );
};

// 5.1 Meeting Detail Overview
const MeetingOverview = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
      <div className="md:col-span-2 space-y-6 order-2 md:order-1">
        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="font-semibold mb-4 text-foreground">Agenda & Description</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Weekly sync to align product requirements with design deliverables for the Q3 launch.
            <br/><br/>
            1. Review JWT Auth Flow mockups (15m)<br/>
            2. Discuss Design System button updates (15m)<br/>
            3. Open Q&A and next steps (15m)
          </p>
        </div>
      </div>
      
      <div className="md:col-span-1 space-y-6 order-1 md:order-2">
        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="font-semibold mb-4 text-foreground flex items-center justify-between">
            Participants (4)
          </h3>
          <div className="space-y-4">
            {[
              { name: "Alex Kim", role: "HOST", email: "alex@acme.com" },
              { name: "Sarah Jenkins", role: "PARTICIPANT", email: "sarah@acme.com" },
              { name: "David Chen", role: "GUEST", email: "david@acme.com" },
            ].map(p => (
              <div key={p.name} className="flex items-center gap-3">
                <div className="w-8 h-8 rounded bg-muted flex items-center justify-center text-xs font-bold text-foreground">
                  {p.name.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-foreground truncate">{p.name}</div>
                  <div className="text-xs text-muted-foreground truncate">{p.email}</div>
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground shrink-0">{p.role}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// 5.1a Meeting Participants Management
const MeetingParticipants = () => {
  const [participants, setParticipants] = useState([
    { id: 1, name: "Alex Kim",      email: "alex@acme.com",   role: "HOST",   initials: "AK", canReport: true, canAI: true },
    { id: 2, name: "Sarah Jenkins", email: "sarah@acme.com",  role: "EDITOR", initials: "SJ", canReport: true, canAI: true },
    { id: 3, name: "David Chen",    email: "david@acme.com",  role: "VIEWER", initials: "DC", canReport: false, canAI: false },
  ]);
  
  // Emulating empty list to represent "Needs API Connection" state for available space members
  const [availableMembers, setAvailableMembers] = useState<any[]>([]);
  const [selectedMemberId, setSelectedMemberId] = useState<string>("");
  const [selectedRole, setSelectedRole] = useState("VIEWER");

  const [joinRequests, setJoinRequests] = useState([
    { id: 6, name: "James Lee", email: "james@acme.com", initials: "JL", time: "10 mins ago" },
  ]);
  const [pendingRoleChange, setPendingRoleChange] = useState<{ id: number, name: string, newRole: string } | null>(null);
  const [pendingRemoval, setPendingRemoval] = useState<{ id: number, name: string } | null>(null);

  const roleColor: Record<string, string> = {
    HOST:   "bg-foreground text-background",
    EDITOR: "bg-blue-50 text-blue-700 border border-blue-200",
    VIEWER: "bg-muted text-muted-foreground border border-border",
  };

  const isLastHost = (id: number) => {
    const hostCount = participants.filter(p => p.role === "HOST").length;
    const member = participants.find(p => p.id === id);
    return hostCount <= 1 && member?.role === "HOST";
  };

  const changeRole = (id: number, role: string) =>
    setParticipants(prev => prev.map(p => p.id === id ? { ...p, role, canReport: role !== 'VIEWER', canAI: role !== 'VIEWER' } : p));
  const remove = (id: number) => setParticipants(prev => prev.filter(p => p.id !== id));
  
  const approveRequest = (req: any) => {
    setParticipants(prev => [...prev, { ...req, role: "VIEWER", canReport: false, canAI: false }]);
    setJoinRequests(prev => prev.filter(r => r.id !== req.id));
  };
  const declineRequest = (id: number) => setJoinRequests(prev => prev.filter(r => r.id !== id));

  const addSpaceMember = () => {
    if (!selectedMemberId) return;
    const member = availableMembers.find(m => m.id.toString() === selectedMemberId);
    if (member) {
      setParticipants(prev => [...prev, { ...member, role: selectedRole, canReport: selectedRole !== 'VIEWER', canAI: selectedRole !== 'VIEWER' }]);
      setAvailableMembers(prev => prev.filter(m => m.id !== member.id));
      setSelectedMemberId("");
      setSelectedRole("VIEWER");
    }
  };

  return (
    <div className="space-y-8 relative">
      {pendingRoleChange && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-card border border-border rounded-xl shadow-xl w-full max-w-md overflow-hidden flex flex-col animate-in zoom-in-95 duration-200">
            <div className="p-6 pb-4">
              <h3 className="text-lg font-bold text-foreground mb-2">Change Meeting Role</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Change <strong>{pendingRoleChange.name}</strong>'s role to <strong>{pendingRoleChange.newRole}</strong>? This affects their access to transcripts, reports, and Meeting AI.
              </p>
            </div>
            <div className="p-4 bg-muted/30 border-t border-border flex items-center justify-end gap-3">
              <button 
                onClick={() => setPendingRoleChange(null)} 
                className="px-4 py-2 rounded-md text-sm font-medium hover:bg-muted text-foreground transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={() => { changeRole(pendingRoleChange.id, pendingRoleChange.newRole); setPendingRoleChange(null); }} 
                className="px-4 py-2 rounded-md bg-foreground text-background text-sm font-bold hover:bg-foreground/90 transition-colors shadow-sm"
              >
                Confirm Change
              </button>
            </div>
          </div>
        </div>
      )}

      {pendingRemoval && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-card border border-border rounded-xl shadow-xl w-full max-w-md overflow-hidden flex flex-col animate-in zoom-in-95 duration-200">
            <div className="p-6 pb-4 text-center">
              <div className="w-12 h-12 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <ShieldAlert className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">Revoke Access</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Are you sure you want to remove <strong>{pendingRemoval.name}</strong> from this meeting? They will lose all access to meeting content immediately.
              </p>
            </div>
            <div className="p-4 bg-muted/30 border-t border-border flex items-center justify-end gap-3">
              <button 
                onClick={() => setPendingRemoval(null)} 
                className="px-4 py-2 rounded-md text-sm font-medium hover:bg-muted text-foreground transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={() => { remove(pendingRemoval.id); setPendingRemoval(null); }} 
                className="px-4 py-2 rounded-md bg-red-600 text-white text-sm font-bold hover:bg-red-700 transition-colors shadow-sm"
              >
                Remove Access
              </button>
            </div>
          </div>
        </div>
      )}

      <div>
        <h2 className="text-lg font-bold">Meeting Participants</h2>
        <p className="text-sm text-muted-foreground mt-0.5">Space membership does not grant access to this meeting. Grant access to an existing Space member, or review a join request.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Grant Access */}
        <div className="bg-card border border-border rounded-lg p-5 space-y-4">
          <div>
            <h3 className="font-semibold text-sm">Grant Access</h3>
            <p className="text-xs text-muted-foreground mt-0.5">Select a Space member to grant them explicit meeting access.</p>
          </div>
          <div className="flex gap-2">
            <select
              value={selectedMemberId}
              onChange={e => setSelectedMemberId(e.target.value)}
              disabled={availableMembers.length === 0}
              className={`flex-1 px-3 py-2 rounded-md border border-border bg-background text-sm focus:outline-none focus:ring-1 focus:ring-primary/50 ${availableMembers.length === 0 ? 'text-muted-foreground bg-muted/50 cursor-not-allowed' : 'text-foreground'}`}
            >
              <option value="" disabled>
                {availableMembers.length === 0 ? "API Connection Required to load Space Members" : "Select Space Member"}
              </option>
              {availableMembers.map(m => (
                <option key={m.id} value={m.id}>{m.name} ({m.email})</option>
              ))}
            </select>
            <select
              value={selectedRole}
              onChange={e => setSelectedRole(e.target.value)}
              className="px-3 py-2 rounded-md border border-border bg-background text-sm focus:outline-none text-foreground"
            >
              <option value="VIEWER">VIEWER</option>
              <option value="EDITOR">EDITOR</option>
              <option value="HOST">HOST</option>
            </select>
            <button
              onClick={addSpaceMember}
              disabled={availableMembers.length === 0 || !selectedMemberId}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors whitespace-nowrap ${availableMembers.length > 0 && selectedMemberId ? 'bg-foreground text-background hover:bg-foreground/90' : 'bg-muted text-muted-foreground cursor-not-allowed'}`}
            >
              Grant Access
            </button>
          </div>
        </div>

        {/* Pending Join Requests */}
        <div className="bg-card border border-border rounded-lg p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-sm">Pending Join Requests</h3>
            <span className="text-[10px] font-semibold bg-muted px-2 py-0.5 rounded text-muted-foreground">{joinRequests.length} Pending</span>
          </div>
          {joinRequests.length > 0 ? (
            <div className="divide-y divide-border border border-border rounded-md bg-card overflow-hidden">
              {joinRequests.map(req => (
                <div key={req.id} className="flex items-center justify-between p-3 bg-background">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-xs font-bold text-foreground shrink-0">{req.initials}</div>
                    <div>
                      <div className="text-sm font-medium">{req.name}</div>
                      <div className="text-xs text-muted-foreground">{req.time}</div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => declineRequest(req.id)} className="px-3 py-1.5 rounded text-xs font-medium border border-border text-muted-foreground hover:bg-muted transition-colors">Reject</button>
                    <button onClick={() => approveRequest(req)} className="px-3 py-1.5 rounded text-xs font-medium bg-foreground text-background hover:bg-foreground/90 transition-colors">Approve</button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-sm text-muted-foreground border border-dashed border-border rounded-md p-4 text-center">
              No pending requests
            </div>
          )}
        </div>
      </div>

      {/* Participant List */}
      <div className="bg-card border border-border rounded-lg overflow-hidden">
        <div className="px-5 py-4 border-b border-border flex items-center justify-between">
          <h3 className="font-semibold text-sm">Active Participants</h3>
          <span className="text-xs text-muted-foreground">{participants.length} users have access</span>
        </div>
        <div className="px-5 py-3 border-b border-border bg-muted/30 grid grid-cols-12 gap-4 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
          <span className="col-span-5">Participant</span>
          <span className="col-span-3">Role</span>
          <span className="col-span-4 text-right">Capabilities</span>
        </div>
        <div className="divide-y divide-border">
          {participants.map(p => {
            const isLast = isLastHost(p.id);
            return (
              <div key={p.id} className="px-5 py-3.5 grid grid-cols-12 gap-4 items-center hover:bg-muted/20 transition-colors group">
                <div className="col-span-5 flex items-center gap-3 min-w-0">
                  <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-xs font-bold text-foreground shrink-0">{p.initials}</div>
                  <div className="min-w-0">
                    <div className="text-sm font-medium text-foreground truncate">{p.name}</div>
                    <div className="text-xs text-muted-foreground truncate">{p.email}</div>
                  </div>
                </div>
                <div className="col-span-3">
                  <select
                    disabled={isLast}
                    value={p.role}
                    onChange={e => setPendingRoleChange({ id: p.id, name: p.name, newRole: e.target.value })}
                    className={`text-xs border border-border rounded-md px-2 py-1 bg-background focus:outline-none focus:ring-1 focus:ring-primary/50 ${isLast ? 'opacity-70 cursor-not-allowed' : ''}`}
                  >
                    <option value="VIEWER">VIEWER</option>
                    <option value="EDITOR">EDITOR</option>
                    <option value="HOST">HOST</option>
                  </select>
                  {isLast && <div className="text-[9px] text-amber-600 mt-1">Cannot demote last HOST</div>}
                </div>
                <div className="col-span-4 flex items-center justify-end gap-4">
                  <div className="flex items-center gap-2 text-xs">
                    <span className={`flex items-center gap-1 ${p.canReport ? 'text-foreground' : 'text-muted-foreground opacity-50'}`}>
                      <FileText className="w-3.5 h-3.5" /> Report
                    </span>
                    <span className={`flex items-center gap-1 ${p.canAI ? 'text-foreground' : 'text-muted-foreground opacity-50'}`}>
                      <Sparkles className="w-3.5 h-3.5" /> AI
                    </span>
                  </div>
                  <button 
                    onClick={() => setPendingRemoval({ id: p.id, name: p.name })} 
                    disabled={isLast}
                    className={`ml-1 ${isLast ? 'opacity-30 cursor-not-allowed' : 'opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-red-500'}`} 
                    title={isLast ? "Cannot remove last HOST" : "Remove access"}
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
// 5.2 Transcript
const MeetingTranscript = () => {
  const [search, setSearch] = useState("");
  const segments = [
    { speaker: "Alex Kim", time: "00:01:12", text: "Alright everyone, let's get started. Today we need to finalize the JWT auth flow mockups and make sure design and product are aligned before the sprint." },
    { speaker: "Sarah Jenkins", time: "00:01:45", text: "I've reviewed the latest mockups. The token refresh logic looks solid, but I have a few questions about edge cases when the refresh token also expires." },
    { speaker: "David Chen", time: "00:02:30", text: "Good point. We should handle that with a silent re-authentication flow. The user shouldn't see any interruption unless they've been completely idle for 24 hours." },
    { speaker: "Alex Kim", time: "00:03:10", text: "Agreed. Sarah, can you update the design to include the timeout screen? It should match the existing error state patterns in the design system." },
    { speaker: "Sarah Jenkins", time: "00:03:55", text: "Sure. I'll have a draft ready by tomorrow EOD and post it in the design channel for async review." },
    { speaker: "David Chen", time: "00:04:20", text: "Also, we need to finalize the button component variants. The outlined style isn't in the design system yet but we need it for the auth screens." },
    { speaker: "Alex Kim", time: "00:05:00", text: "Let's add that to the design system backlog and treat it as a P1. Sarah, can you create a task for that?" },
    { speaker: "Sarah Jenkins", time: "00:05:22", text: "On it. I'll also link it to the Q3 launch milestone so it shows up in the project dashboard." },
    { speaker: "Alex Kim", time: "00:06:10", text: "Great. Any blockers before we wrap up?" },
    { speaker: "David Chen", time: "00:06:30", text: "None from my side. The backend implementation is blocked on the final design spec, so the sooner that's confirmed the better." },
    { speaker: "Alex Kim", time: "00:07:00", text: "Understood. Sarah, that's your priority this week. Let's close out here. Thanks everyone." },
  ];
  const avatarColor: Record<string, string> = {
    "Alex Kim": "bg-blue-100 text-blue-700",
    "Sarah Jenkins": "bg-purple-100 text-purple-700",
    "David Chen": "bg-emerald-100 text-emerald-700",
  };
  const filtered = segments.filter(s =>
    search === "" || s.text.toLowerCase().includes(search.toLowerCase()) || s.speaker.toLowerCase().includes(search.toLowerCase())
  );
  return (
    <div className="space-y-2">
      <div className="flex items-center gap-3 mb-6">
        <div className="relative flex-1 max-w-sm">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search transcript..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 rounded-md border border-border bg-card text-sm focus:outline-none focus:ring-1 focus:ring-primary/50"
          />
        </div>
        <span className="text-xs text-muted-foreground">{filtered.length} segments</span>
      </div>
      {filtered.map((seg, i) => (
        <div key={i} className="flex gap-4 group hover:bg-muted/30 rounded-lg p-3 -mx-3 transition-colors">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 ${avatarColor[seg.speaker] ?? "bg-muted text-muted-foreground"}`}>
            {seg.speaker.charAt(0)}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-baseline gap-2 mb-1">
              <span className="text-sm font-semibold text-foreground">{seg.speaker}</span>
              <span className="text-xs text-muted-foreground font-mono">{seg.time}</span>
            </div>
            <p className="text-sm text-foreground/80 leading-relaxed">{seg.text}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

// 5.3 AI Report
const MeetingAIReport = () => {
  const [confirmed, setConfirmed] = useState(false);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [aiAction, setAiAction] = useState("");
  const [isAiProcessing, setIsAiProcessing] = useState(false);
  const [reportVersion, setReportVersion] = useState(1);

  const handleAiAction = () => {
    if (!aiAction.trim()) return;
    setIsAiProcessing(true);
    // Simulate AI update
    setTimeout(() => {
      setIsAiProcessing(false);
      setAiAction("");
      setReportVersion(v => v + 1);
    }, 1500);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {showConfirmDialog && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-card border border-border rounded-xl shadow-xl w-full max-w-md overflow-hidden flex flex-col animate-in zoom-in-95 duration-200">
            <div className="p-6 pb-4">
              <h3 className="text-lg font-bold text-foreground mb-2">Confirm Report</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Are you sure you want to confirm this report? Once confirmed, it will be added to the project knowledge base and become <span className="text-foreground font-semibold">read-only</span>.
              </p>
            </div>
            <div className="p-4 bg-muted/30 border-t border-border flex items-center justify-end gap-3">
              <button 
                onClick={() => setShowConfirmDialog(false)} 
                className="px-4 py-2 rounded-md text-sm font-medium hover:bg-muted text-foreground transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={() => { setConfirmed(true); setShowConfirmDialog(false); }} 
                className="px-4 py-2 rounded-md bg-emerald-600 text-white text-sm font-bold hover:bg-emerald-700 transition-colors shadow-sm"
              >
                Confirm Report
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="lg:col-span-2 space-y-6">
        {/* Status Bar */}
        <div className={`flex flex-col sm:flex-row items-center justify-between rounded-lg px-5 py-3 border gap-4 ${confirmed ? "bg-emerald-50 border-emerald-200" : "bg-amber-50 border-amber-200"}`}>
          <div className="flex items-center gap-2">
            {confirmed
              ? <><span className="w-2 h-2 rounded-full bg-emerald-500 inline-block animate-pulse"></span><span className="text-sm font-medium text-emerald-800">Report Confirmed — added to project knowledge base</span></>
              : <><span className="w-2 h-2 rounded-full bg-amber-500 inline-block animate-pulse"></span><span className="text-sm font-medium text-amber-800">Draft — review and confirm to add to knowledge base</span></>
            }
          </div>
          {!confirmed && (
            <button
              onClick={() => setShowConfirmDialog(true)}
              className="w-full sm:w-auto bg-foreground text-background text-xs font-bold px-4 py-2 rounded-md hover:bg-foreground/90 transition-colors shadow-sm"
            >
              Confirm Report
            </button>
          )}
        </div>

        {/* Summary */}
        <div className="bg-card border border-border rounded-lg p-6 space-y-3 relative overflow-hidden group">
          {isAiProcessing && (
            <div className="absolute inset-0 bg-background/50 backdrop-blur-[1px] flex items-center justify-center z-10">
              <div className="flex flex-col items-center gap-2">
                <Sparkles className="w-5 h-5 text-primary animate-bounce" />
                <span className="text-xs font-medium">AI is refining...</span>
              </div>
            </div>
          )}
          <div className="flex items-center justify-between mb-1">
            <h3 className="font-semibold text-foreground">Meeting Summary</h3>
            <span className="text-[10px] text-muted-foreground font-mono">v{reportVersion}.0</span>
          </div>
          <p className="text-sm text-foreground/80 leading-relaxed">
            The team aligned on the <GlossaryTerm definition="JSON Web Token — a compact, URL-safe means of representing claims to be transferred between two parties.">JWT</GlossaryTerm> auth flow for the Q3 launch. Key decisions included handling silent re-authentication for expired refresh tokens and defining a 24-hour idle timeout. Sarah Jenkins will update the <GlossaryTerm definition="A centralized library of reusable UI components, design tokens, and usage guidelines that ensure visual and functional consistency.">design system</GlossaryTerm> with a timeout screen and a new outlined button variant, both treated as P1 priority.
          </p>
        </div>

        {/* Key Decisions */}
        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="font-semibold text-foreground mb-4">Key Decisions</h3>
          <ul className="space-y-3">
            {[
              "Silent re-authentication flow when refresh token expires; user sees interruption only after 24h idle.",
              "Outlined button variant to be added to design system as P1 before auth screen implementation.",
              "Timeout/error screen design to follow existing error state patterns.",
            ].map((d, i) => (
              <li key={i} className="flex gap-3 text-sm text-foreground/80">
                <span className="w-5 h-5 rounded-full bg-primary/10 text-primary text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">{i + 1}</span>
                {d}
              </li>
            ))}
          </ul>
        </div>

        {/* Action Items */}
        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="font-semibold text-foreground mb-4">Action Items</h3>
          <div className="space-y-3">
            {[
              { who: "Sarah Jenkins", what: "Design timeout screen matching existing error state patterns", due: "Tomorrow EOD" },
              { who: "Sarah Jenkins", what: "Create outlined button variant task and link to Q3 milestone", due: "Today" },
              { who: "David Chen", what: "Backend implementation unblocked after design spec confirmed", due: "This week" },
            ].map((a, i) => (
              <div key={i} className="flex items-start gap-3 py-2 border-b border-border last:border-0">
                <div className="w-4 h-4 rounded border border-muted-foreground/40 shrink-0 mt-0.5"></div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-foreground">{a.what}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-muted-foreground font-medium">→ {a.who}</span>
                    <span className="text-xs text-muted-foreground">· {a.due}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right AI Edit Panel */}
      <div className="lg:col-span-1 border border-border rounded-lg bg-card flex flex-col min-h-[400px] lg:min-h-[500px]">
        <div className="p-4 border-b border-border bg-muted/30">
          <h3 className="font-semibold text-sm flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-primary" /> AI Editing Assistant
          </h3>
          <p className="text-xs text-muted-foreground mt-1">Select text to refine or ask me to modify the draft.</p>
        </div>
        
        <div className="flex-1 p-4 overflow-y-auto space-y-4">
          {!confirmed ? (
            <>
              <div className="bg-muted px-4 py-3 rounded-2xl rounded-tl-sm text-sm text-foreground">
                How would you like to edit this report? For example:
              </div>
              <div className="grid grid-cols-1 gap-2">
                {[
                  "Make the summary more concise",
                  "Extract technical requirements",
                  "Format action items as a table",
                  "Fix tone to be more professional"
                ].map((suggestion) => (
                  <button 
                    key={suggestion}
                    onClick={() => { setAiAction(suggestion); handleAiAction(); }}
                    disabled={isAiProcessing}
                    className="text-left px-3 py-2 text-xs border border-border rounded-md hover:bg-muted transition-colors disabled:opacity-50"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </>
          ) : (
            <div className="text-sm text-muted-foreground text-center mt-10">
              <ShieldAlert className="w-8 h-8 mx-auto mb-2 opacity-50" />
              This report is confirmed and cannot be edited.
            </div>
          )}
        </div>

        {!confirmed && (
          <div className="p-3 border-t border-border bg-card">
            <div className="relative">
              <input 
                type="text" 
                value={aiAction}
                onChange={(e) => setAiAction(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAiAction()}
                disabled={isAiProcessing}
                placeholder="Ask AI to edit..."
                className="w-full bg-muted border-none rounded-xl pl-4 pr-10 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary/50 transition-all disabled:opacity-50"
              />
              <button 
                onClick={handleAiAction}
                disabled={isAiProcessing || !aiAction.trim()}
                className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-md bg-foreground hover:bg-foreground/90 text-background flex items-center justify-center transition-colors disabled:opacity-50"
              >
                {isAiProcessing ? <Clock className="w-3.5 h-3.5 animate-spin" /> : <ArrowRight className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// 5.4 Task Candidates
const MeetingTaskCandidates = () => {
  const [tasks, setTasks] = useState([
    { id: 1, title: "Design timeout screen matching existing error state patterns", assignee: "Sarah Jenkins", priority: "High", added: false },
    { id: 2, title: "Add outlined button variant to design system (P1)", assignee: "Sarah Jenkins", priority: "High", added: false },
    { id: 3, title: "Link outlined button task to Q3 launch milestone", assignee: "Sarah Jenkins", priority: "Medium", added: false },
    { id: 4, title: "Review final design spec for backend JWT implementation", assignee: "David Chen", priority: "High", added: false },
    { id: 5, title: "Post auth timeout screen draft in design channel", assignee: "Sarah Jenkins", priority: "Low", added: false },
  ]);

  const toggle = (id: number) => setTasks(prev => prev.map(t => t.id === id ? { ...t, added: !t.added } : t));
  const addedCount = tasks.filter(t => t.added).length;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">AI-extracted task candidates from this meeting. Select which ones to add to the project board.</p>
        <button
          className={`text-sm font-semibold px-4 py-2 rounded-md transition-colors ${addedCount > 0 ? "bg-foreground text-background hover:bg-foreground/90" : "bg-muted text-muted-foreground cursor-not-allowed"}`}
          disabled={addedCount === 0}
        >
          Add {addedCount > 0 ? `${addedCount} ` : ""}to Board
        </button>
      </div>

      <div className="bg-card border border-border rounded-lg divide-y divide-border overflow-hidden">
        {tasks.map(task => (
          <div
            key={task.id}
            onClick={() => toggle(task.id)}
            className={`flex items-center gap-4 px-5 py-4 cursor-pointer transition-colors ${task.added ? "bg-primary/5" : "hover:bg-muted/30"}`}
          >
            <div className={`w-5 h-5 rounded border-2 flex items-center justify-center shrink-0 transition-colors ${task.added ? "bg-primary border-primary" : "border-muted-foreground/40"}`}>
              {task.added && <span className="text-white text-xs font-bold">✓</span>}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground truncate">{task.title}</p>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-xs text-muted-foreground">{task.assignee}</span>
              </div>
            </div>
            <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border shrink-0 ${
              task.priority === "High" ? "bg-red-50 text-red-700 border-red-200" :
              task.priority === "Medium" ? "bg-amber-50 text-amber-700 border-amber-200" :
              "bg-slate-50 text-slate-600 border-slate-200"
            }`}>{task.priority}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

// 5.5 Meeting AI Chat
const MeetingAIChat = () => {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    { role: "assistant", text: "I've analyzed this meeting. Ask me anything about what was discussed, who said what, or what decisions were made." },
  ]);

  const send = () => {
    if (!input.trim()) return;
    const userMsg = input.trim();
    setInput("");
    setMessages(prev => [
      ...prev,
      { role: "user", text: userMsg },
      { role: "assistant", text: "Based on the transcript, " + (userMsg.toLowerCase().includes("decision") ? "three key decisions were made: (1) silent re-auth for expired refresh tokens, (2) outlined button variant as P1, and (3) timeout screen matching existing error states." : "the team discussed the JWT auth flow extensively. Sarah Jenkins will handle the design updates, while David Chen is waiting on the final spec to proceed with backend work.") },
    ]);
  };

  return (
    <div className="flex flex-col h-full" style={{ minHeight: "60vh" }}>
      <div className="flex-1 space-y-4 overflow-y-auto pb-4">
        {messages.map((m, i) => (
          <div key={i} className={`flex gap-3 ${m.role === "user" ? "flex-row-reverse" : ""}`}>
            {m.role === "assistant" && (
              <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                <Sparkles className="w-3.5 h-3.5 text-primary" />
              </div>
            )}
            <div className={`max-w-[80%] rounded-xl px-4 py-3 text-sm leading-relaxed ${m.role === "user" ? "bg-foreground text-background rounded-tr-sm" : "bg-card border border-border text-foreground rounded-tl-sm"}`}>
              {m.text}
            </div>
          </div>
        ))}
      </div>
      <div className="flex gap-2 pt-4 border-t border-border">
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && send()}
          placeholder="Ask about this meeting..."
          className="flex-1 px-4 py-2.5 rounded-lg border border-border bg-card text-sm focus:outline-none focus:ring-1 focus:ring-primary/50"
        />
        <button
          onClick={send}
          className="px-4 py-2.5 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors"
        >
          Send
        </button>
      </div>
    </div>
  );
};

// 6. Project Tasks — Kanban Board
const ProjectTasks = () => {
  const columns = [
    {
      id: "todo", label: "To Do", color: "text-slate-600", dot: "bg-slate-400",
      tasks: [
        { id: "t1", title: "Design outlined button variant for design system", assignee: "SJ", priority: "High", label: "Design" },
        { id: "t2", title: "Write unit tests for JWT refresh token logic", assignee: "DC", priority: "Medium", label: "Backend" },
        { id: "t3", title: "Update onboarding copy for new auth flow", assignee: "AK", priority: "Low", label: "Copy" },
      ],
    },
    {
      id: "inprogress", label: "In Progress", color: "text-blue-600", dot: "bg-blue-500",
      tasks: [
        { id: "t4", title: "JWT auth flow mockups — final spec", assignee: "SJ", priority: "High", label: "Design" },
        { id: "t5", title: "Backend: silent re-auth middleware", assignee: "DC", priority: "High", label: "Backend" },
      ],
    },
    {
      id: "review", label: "In Review", color: "text-purple-600", dot: "bg-purple-500",
      tasks: [
        { id: "t6", title: "PRD v2 — Q3 sprint scope", assignee: "AK", priority: "Medium", label: "Docs" },
      ],
    },
    {
      id: "done", label: "Done", color: "text-emerald-600", dot: "bg-emerald-500",
      tasks: [
        { id: "t7", title: "Set up project space in MeetingMind", assignee: "AK", priority: "Low", label: "Setup" },
        { id: "t8", title: "Define Q3 launch milestones", assignee: "AK", priority: "Medium", label: "Planning" },
        { id: "t9", title: "Kick-off meeting recap confirmed", assignee: "SJ", priority: "Low", label: "Docs" },
      ],
    },
  ];

  const priorityStyle: Record<string, string> = {
    High: "bg-red-50 text-red-600 border-red-200",
    Medium: "bg-amber-50 text-amber-600 border-amber-200",
    Low: "bg-slate-50 text-slate-500 border-slate-200",
  };

  return (
    <div className="p-6 flex flex-col gap-4 h-full">
      <div className="flex items-center justify-between shrink-0">
        <h1 className="text-xl font-bold">Tasks</h1>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground px-3 py-1.5 rounded-md hover:bg-muted transition-colors">
            <Filter className="w-3.5 h-3.5" /> Filter
          </button>
          <button className="flex items-center gap-1.5 text-sm font-medium bg-foreground text-background px-3 py-1.5 rounded-md hover:bg-foreground/90 transition-colors">
            <Plus className="w-3.5 h-3.5" /> New Task
          </button>
        </div>
      </div>

      <div className="flex gap-4 overflow-x-auto pb-2 flex-1">
        {columns.map(col => (
          <div key={col.id} className="flex flex-col gap-3 min-w-[280px] w-[280px]">
            {/* Column Header */}
            <div className="flex items-center gap-2 px-1">
              <span className={`w-2 h-2 rounded-full shrink-0 ${col.dot}`}></span>
              <span className={`text-sm font-semibold ${col.color}`}>{col.label}</span>
              <span className="text-xs text-muted-foreground ml-auto">{col.tasks.length}</span>
            </div>

            {/* Cards */}
            <div className="flex flex-col gap-2 flex-1">
              {col.tasks.map(task => (
                <div
                  key={task.id}
                  className="bg-card border border-border rounded-lg p-3.5 cursor-pointer hover:border-border/80 hover:shadow-sm transition-all group"
                >
                  <p className="text-sm font-medium text-foreground leading-snug mb-3">{task.title}</p>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded border ${priorityStyle[task.priority]}`}>{task.priority}</span>
                      <span className="text-[10px] text-muted-foreground px-1.5 py-0.5 rounded border border-border bg-muted/30">{task.label}</span>
                    </div>
                    <div className="w-6 h-6 rounded-full bg-muted flex items-center justify-center text-[10px] font-bold text-muted-foreground shrink-0">
                      {task.assignee}
                    </div>
                  </div>
                </div>
              ))}
              {/* Add card button */}
              <button className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors w-full">
                <Plus className="w-3.5 h-3.5" /> Add task
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// 7. Knowledge Base — Graph View
type KNode = { id: string; label: string; type: "hub" | "report" | "doc" | "task" | "term"; x: number; y: number; desc: string; connections: string[] };
type KEdge = { from: string; to: string };

const NODES: KNode[] = [
  { id: "hub",   label: "Q3 Launch",           type: "hub",    x: 500, y: 300, desc: "Central project hub connecting all knowledge in the Q3 Launch space.", connections: ["r1","r2","r3","d1","d2","t1","t2","tm1","tm2"] },
  // Reports
  { id: "r1",    label: "Weekly Sync Report",   type: "report", x: 280, y: 150, desc: "AI-confirmed meeting report from the Weekly Sync: Product & Design session.", connections: ["hub","t1","tm1"] },
  { id: "r2",    label: "Architecture Sync",    type: "report", x: 190, y: 290, desc: "AI report covering backend auth flow decisions and JWT implementation plan.", connections: ["hub","d1","t2"] },
  { id: "r3",    label: "Design Kickoff",       type: "report", x: 250, y: 430, desc: "Kickoff session report establishing design direction for Q3.", connections: ["hub","d2","tm2"] },
  // Docs
  { id: "d1",    label: "PRD v2",               type: "doc",    x: 680, y: 130, desc: "Product Requirements Document v2 defining the full scope for Q3 sprint.", connections: ["hub","r2","t1","t2"] },
  { id: "d2",    label: "Design System Guide",  type: "doc",    x: 790, y: 250, desc: "Official design system reference for button variants, color tokens, and typography.", connections: ["hub","r3","tm1"] },
  // Tasks
  { id: "t1",    label: "JWT Auth Mockups",     type: "task",   x: 720, y: 420, desc: "Design task: finalize JWT auth flow screens matching design system patterns.", connections: ["hub","r1","d1"] },
  { id: "t2",    label: "Silent Re-auth",       type: "task",   x: 600, y: 480, desc: "Backend task: implement silent re-authentication middleware for expired tokens.", connections: ["hub","r2","d1"] },
  // Terms
  { id: "tm1",   label: "JWT",                  type: "term",   x: 380, y: 80,  desc: "JSON Web Token — compact, URL-safe token format used for auth between services.", connections: ["hub","r1","d2"] },
  { id: "tm2",   label: "Design System",        type: "term",   x: 650, y: 60,  desc: "Centralized library of reusable UI components, design tokens, and guidelines.", connections: ["hub","r3","d2"] },
];

const EDGES: KEdge[] = Array.from(
  new Set(
    NODES.flatMap(n => n.connections.map(c => [n.id, c].sort().join("--")))
  )
).map(key => { const [from, to] = key.split("--"); return { from, to }; });

const NODE_STYLE: Record<KNode["type"], { fill: string; stroke: string; label: string; dot: string }> = {
  hub:    { fill: "#09090B",  stroke: "#09090B",  label: "Hub",    dot: "bg-foreground" },
  report: { fill: "#2563EB",  stroke: "#2563EB",  label: "Report", dot: "bg-blue-600" },
  doc:    { fill: "#7C3AED",  stroke: "#7C3AED",  label: "Doc",    dot: "bg-violet-600" },
  task:   { fill: "#059669",  stroke: "#059669",  label: "Task",   dot: "bg-emerald-600" },
  term:   { fill: "#D97706",  stroke: "#D97706",  label: "Term",   dot: "bg-amber-600" },
};

type KFolder = { id: string; label: string; nodeIds: string[] };

const FOLDERS: KFolder[] = [
  { id: "f-hub",     label: "Q3 Launch",       nodeIds: ["hub"] },
  { id: "f-reports", label: "Meeting Reports",  nodeIds: ["r1", "r2", "r3"] },
  { id: "f-docs",    label: "Documents",        nodeIds: ["d1", "d2"] },
  { id: "f-tasks",   label: "Tasks",            nodeIds: ["t1", "t2"] },
  { id: "f-terms",   label: "Terms",            nodeIds: ["tm1", "tm2"] },
];

const FolderIcon = ({ open }: { open: boolean }) => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="shrink-0 text-muted-foreground">
    {open
      ? <path d="M1 4.5C1 3.67 1.67 3 2.5 3H5.38L6.5 4.5H11.5C12.33 4.5 13 5.17 13 6V10.5C13 11.33 12.33 12 11.5 12H2.5C1.67 12 1 11.33 1 10.5V4.5Z" fill="currentColor" opacity="0.15" stroke="currentColor" strokeWidth="1"/>
      : <path d="M1 4.5C1 3.67 1.67 3 2.5 3H5.38L6.5 4.5H11.5C12.33 4.5 13 5.17 13 6V10.5C13 11.33 12.33 12 11.5 12H2.5C1.67 12 1 11.33 1 10.5V4.5Z" stroke="currentColor" strokeWidth="1" fill="none"/>
    }
  </svg>
);

const FileIcon = ({ type }: { type: KNode["type"] }) => {
  const colors: Record<KNode["type"], string> = {
    hub: "text-foreground", report: "text-blue-500", doc: "text-violet-500", task: "text-emerald-500", term: "text-amber-500",
  };
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className={`shrink-0 ${colors[type]}`}>
      <rect x="1.5" y="0.5" width="7" height="9" rx="1" stroke="currentColor" strokeWidth="1" fill="currentColor" fillOpacity="0.1"/>
      <path d="M8.5 0.5L10.5 2.5V10.5C10.5 11.05 10.05 11.5 9.5 11.5H2.5" stroke="currentColor" strokeWidth="1" fill="none"/>
    </svg>
  );
};

const ProjectKnowledge = () => {
  const [selected, setSelected] = useState<KNode | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [folders, setFolders] = useState<KFolder[]>(FOLDERS);
  const [openFolders, setOpenFolders] = useState<Set<string>>(new Set(FOLDERS.map(f => f.id)));
  const [renamingId, setRenamingId] = useState<string | null>(null);
  const [renameValue, setRenameValue] = useState("");
  const [dragNodeId, setDragNodeId] = useState<string | null>(null);
  const [dragOverFolderId, setDragOverFolderId] = useState<string | null>(null);
  const [transform, setTransform] = useState({ x: 0, y: 0, scale: 1 });
  const svgRef = useRef<SVGSVGElement>(null);
  const isPanning = useRef(false);
  const lastMouse = useRef({ x: 0, y: 0 });

  const highlightIds = hovered
    ? new Set([hovered, ...(NODES.find(n => n.id === hovered)?.connections ?? [])])
    : selected
    ? new Set([selected.id, ...selected.connections])
    : null;

  const toggleFolder = (id: string) =>
    setOpenFolders(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });

  const startRename = (folder: KFolder) => {
    setRenamingId(folder.id);
    setRenameValue(folder.label);
  };

  const commitRename = () => {
    if (!renamingId) return;
    setFolders(prev => prev.map(f => f.id === renamingId ? { ...f, label: renameValue.trim() || f.label } : f));
    setRenamingId(null);
  };

  const addFolder = () => {
    const id = `f-custom-${Date.now()}`;
    const newFolder: KFolder = { id, label: "New Folder", nodeIds: [] };
    setFolders(prev => [...prev, newFolder]);
    setOpenFolders(prev => new Set([...prev, id]));
    setRenamingId(id);
    setRenameValue("New Folder");
  };

  const deleteFolder = (id: string) => {
    const folder = folders.find(f => f.id === id);
    if (!folder) return;
    // Move orphaned nodes to first folder
    setFolders(prev => {
      const remaining = prev.filter(f => f.id !== id);
      if (folder.nodeIds.length > 0 && remaining.length > 0) {
        return remaining.map((f, i) => i === 0 ? { ...f, nodeIds: [...f.nodeIds, ...folder.nodeIds] } : f);
      }
      return remaining;
    });
  };

  const moveNode = (nodeId: string, targetFolderId: string) => {
    setFolders(prev => prev.map(f => {
      if (f.nodeIds.includes(nodeId)) return { ...f, nodeIds: f.nodeIds.filter(n => n !== nodeId) };
      if (f.id === targetFolderId) return { ...f, nodeIds: [...f.nodeIds, nodeId] };
      return f;
    }));
  };

  const matchesSearch = (node: KNode) =>
    search === "" || node.label.toLowerCase().includes(search.toLowerCase());

  const onSvgMouseDown = (e: React.MouseEvent) => {
    if ((e.target as SVGElement).tagName === "svg" || (e.target as SVGElement).tagName === "rect") {
      isPanning.current = true;
      lastMouse.current = { x: e.clientX, y: e.clientY };
    }
  };
  const onSvgMouseMove = (e: React.MouseEvent) => {
    if (!isPanning.current) return;
    const dx = e.clientX - lastMouse.current.x;
    const dy = e.clientY - lastMouse.current.y;
    lastMouse.current = { x: e.clientX, y: e.clientY };
    setTransform(t => ({ ...t, x: t.x + dx, y: t.y + dy }));
  };
  const onSvgMouseUp = () => { isPanning.current = false; };
  const onWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? 0.9 : 1.1;
    setTransform(t => ({ ...t, scale: Math.min(3, Math.max(0.3, t.scale * delta)) }));
  };

  return (
    <div className="flex h-full overflow-hidden">
      {/* Left Panel — Editable Directory Tree */}
      <div className="w-60 shrink-0 border-r border-border bg-card flex flex-col h-full">
        <div className="px-3 py-2.5 border-b border-border flex items-center gap-2">
          <div className="relative flex-1">
            <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search nodes..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-7 pr-2 py-1.5 rounded-md border border-border bg-background text-xs focus:outline-none focus:ring-1 focus:ring-primary/50"
            />
          </div>
          <button
            onClick={addFolder}
            title="New folder"
            className="w-7 h-7 flex items-center justify-center rounded-md hover:bg-muted text-muted-foreground hover:text-foreground transition-colors shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto custom-scrollbar py-1.5 px-1">
          {folders.map(folder => {
            const isOpen = openFolders.has(folder.id);
            const visibleNodes = folder.nodeIds
              .map(id => NODES.find(n => n.id === id)!)
              .filter(Boolean)
              .filter(matchesSearch);
            const isDragOver = dragOverFolderId === folder.id;
            if (search !== "" && visibleNodes.length === 0) return null;
            return (
              <div
                key={folder.id}
                className="mb-0.5"
                onDragOver={e => { e.preventDefault(); setDragOverFolderId(folder.id); }}
                onDragLeave={() => setDragOverFolderId(null)}
                onDrop={e => {
                  e.preventDefault();
                  if (dragNodeId) moveNode(dragNodeId, folder.id);
                  setDragNodeId(null);
                  setDragOverFolderId(null);
                }}
              >
                {/* Folder row */}
                <div className={`flex items-center gap-1 px-1 py-0.5 rounded-md transition-colors group ${isDragOver ? "bg-primary/10 ring-1 ring-primary/30" : "hover:bg-muted/30"}`}>
                  <button onClick={() => toggleFolder(folder.id)} className="flex items-center gap-1.5 flex-1 min-w-0 py-1">
                    <svg width="10" height="10" viewBox="0 0 10 10" className={`shrink-0 text-muted-foreground transition-transform ${isOpen ? "rotate-90" : ""}`}>
                      <path d="M3 2L7 5L3 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                    </svg>
                    <FolderIcon open={isOpen} />
                    {renamingId === folder.id ? (
                      <input
                        autoFocus
                        value={renameValue}
                        onChange={e => setRenameValue(e.target.value)}
                        onBlur={commitRename}
                        onKeyDown={e => { if (e.key === "Enter") commitRename(); if (e.key === "Escape") setRenamingId(null); }}
                        onClick={e => e.stopPropagation()}
                        className="flex-1 min-w-0 text-xs font-medium bg-background border border-primary rounded px-1 py-0 focus:outline-none"
                      />
                    ) : (
                      <span
                        onDoubleClick={e => { e.stopPropagation(); startRename(folder); }}
                        className="text-xs font-medium text-foreground truncate"
                      >
                        {folder.label}
                      </span>
                    )}
                    <span className="text-[9px] text-muted-foreground ml-auto shrink-0 pr-1">{folder.nodeIds.length}</span>
                  </button>
                  {/* Folder actions — hover reveal */}
                  <div className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                    <button
                      onClick={() => startRename(folder)}
                      title="Rename"
                      className="w-5 h-5 flex items-center justify-center rounded hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M1.5 8.5L3.5 8L8 3.5L6.5 2L2 6.5L1.5 8.5Z" stroke="currentColor" strokeWidth="1" strokeLinejoin="round"/><path d="M6 2.5L7.5 4" stroke="currentColor" strokeWidth="1"/></svg>
                    </button>
                    <button
                      onClick={() => deleteFolder(folder.id)}
                      title="Delete folder"
                      className="w-5 h-5 flex items-center justify-center rounded hover:bg-red-50 text-muted-foreground hover:text-red-500 transition-colors"
                    >
                      <X className="w-2.5 h-2.5" />
                    </button>
                  </div>
                </div>

                {/* Children */}
                {isOpen && (
                  <div className="ml-3 border-l border-border pl-2 mt-0.5 space-y-0.5">
                    {visibleNodes.map(node => (
                      <div
                        key={node.id}
                        draggable
                        onDragStart={() => setDragNodeId(node.id)}
                        onDragEnd={() => setDragNodeId(null)}
                        onClick={() => setSelected(selected?.id === node.id ? null : node)}
                        onMouseEnter={() => setHovered(node.id)}
                        onMouseLeave={() => setHovered(null)}
                        className={`flex items-center gap-2 px-2 py-1.5 rounded-md cursor-pointer transition-colors hover:bg-muted/50 group/node ${selected?.id === node.id ? "bg-muted" : ""} ${dragNodeId === node.id ? "opacity-40" : ""}`}
                      >
                        {/* Drag handle */}
                        <svg width="8" height="12" viewBox="0 0 8 12" className="shrink-0 text-muted-foreground/40 group-hover/node:text-muted-foreground cursor-grab transition-colors" fill="currentColor">
                          <circle cx="2" cy="2" r="1"/><circle cx="6" cy="2" r="1"/>
                          <circle cx="2" cy="6" r="1"/><circle cx="6" cy="6" r="1"/>
                          <circle cx="2" cy="10" r="1"/><circle cx="6" cy="10" r="1"/>
                        </svg>
                        <FileIcon type={node.type} />
                        <span className={`text-xs truncate flex-1 ${selected?.id === node.id ? "font-semibold text-foreground" : "text-foreground/80"}`}>{node.label}</span>
                      </div>
                    ))}
                    {visibleNodes.length === 0 && search === "" && (
                      <div className="px-2 py-2 text-[10px] text-muted-foreground italic">Empty folder</div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Canvas */}
      <div className="flex-1 relative overflow-hidden bg-[#FAFAFA]" style={{ backgroundImage: "radial-gradient(circle, #E4E4E7 1px, transparent 1px)", backgroundSize: "24px 24px" }}>
        {/* Toolbar */}
        <div className="absolute top-3 left-3 z-10 flex items-center gap-1.5 bg-card border border-border rounded-lg px-2 py-1.5 shadow-sm">
          <button onClick={() => setTransform(t => ({ ...t, scale: Math.min(3, t.scale * 1.2) }))} className="w-6 h-6 flex items-center justify-center rounded hover:bg-muted text-muted-foreground text-sm font-bold transition-colors">+</button>
          <span className="text-xs text-muted-foreground w-10 text-center font-mono">{Math.round(transform.scale * 100)}%</span>
          <button onClick={() => setTransform(t => ({ ...t, scale: Math.max(0.3, t.scale * 0.8) }))} className="w-6 h-6 flex items-center justify-center rounded hover:bg-muted text-muted-foreground text-sm font-bold transition-colors">−</button>
          <div className="w-px h-4 bg-border mx-0.5"></div>
          <button onClick={() => setTransform({ x: 0, y: 0, scale: 1 })} className="text-[10px] text-muted-foreground hover:text-foreground px-1.5 py-0.5 rounded hover:bg-muted transition-colors">Reset</button>
        </div>

        {/* Legend */}
        <div className="absolute top-3 right-3 z-10 bg-card border border-border rounded-lg px-3 py-2 shadow-sm space-y-1.5">
          {(Object.entries(NODE_STYLE) as [KNode["type"], typeof NODE_STYLE[KNode["type"]]][]).map(([type, s]) => (
            <div key={type} className="flex items-center gap-2">
              <span className={`w-2 h-2 rounded-full ${s.dot}`}></span>
              <span className="text-[10px] text-muted-foreground capitalize">{s.label}</span>
            </div>
          ))}
        </div>

        <svg
          ref={svgRef}
          className="w-full h-full cursor-grab active:cursor-grabbing select-none"
          onMouseDown={onSvgMouseDown}
          onMouseMove={onSvgMouseMove}
          onMouseUp={onSvgMouseUp}
          onMouseLeave={onSvgMouseUp}
          onWheel={onWheel}
        >
          <rect width="100%" height="100%" fill="transparent" />
          <g transform={`translate(${transform.x}, ${transform.y}) scale(${transform.scale})`}>
            {/* Edges */}
            {EDGES.map(edge => {
              const fromNode = NODES.find(n => n.id === edge.from);
              const toNode = NODES.find(n => n.id === edge.to);
              if (!fromNode || !toNode) return null;
              const isHighlighted = highlightIds
                ? highlightIds.has(edge.from) && highlightIds.has(edge.to)
                : false;
              const dimmed = highlightIds && !isHighlighted;
              return (
                <line
                  key={`${edge.from}-${edge.to}`}
                  x1={fromNode.x} y1={fromNode.y}
                  x2={toNode.x} y2={toNode.y}
                  stroke={isHighlighted ? "#09090B" : "#D4D4D8"}
                  strokeWidth={isHighlighted ? 1.5 : 1}
                  strokeOpacity={dimmed ? 0.15 : 1}
                  strokeDasharray={isHighlighted ? undefined : "4 3"}
                  style={{ transition: "all 0.15s" }}
                />
              );
            })}

            {/* Nodes */}
            {NODES.map(node => {
              const s = NODE_STYLE[node.type];
              const isHub = node.type === "hub";
              const r = isHub ? 22 : 14;
              const isSelected = selected?.id === node.id;
              const isHov = hovered === node.id;
              const dimmed = highlightIds && !highlightIds.has(node.id);
              return (
                <g
                  key={node.id}
                  transform={`translate(${node.x}, ${node.y})`}
                  onClick={() => setSelected(selected?.id === node.id ? null : node)}
                  onMouseEnter={() => setHovered(node.id)}
                  onMouseLeave={() => setHovered(null)}
                  className="cursor-pointer"
                  style={{ opacity: dimmed ? 0.2 : 1, transition: "opacity 0.15s" }}
                >
                  {/* Glow ring when selected */}
                  {(isSelected || isHov) && (
                    <circle r={r + 6} fill={s.fill} opacity={0.15} />
                  )}
                  <circle
                    r={r}
                    fill={s.fill}
                    stroke="white"
                    strokeWidth={isSelected ? 3 : 2}
                    style={{ transition: "r 0.15s" }}
                  />
                  {isHub && (
                    <text textAnchor="middle" dominantBaseline="central" fill="white" fontSize={10} fontWeight="700">Q3</text>
                  )}
                  <text
                    y={r + 10}
                    textAnchor="middle"
                    fill="#09090B"
                    fontSize={10}
                    fontWeight={isSelected ? "700" : "500"}
                    style={{ pointerEvents: "none" }}
                  >
                    {node.label}
                  </text>
                </g>
              );
            })}
          </g>
        </svg>
      </div>

      {/* Right Detail Panel */}
      {selected && (
        <div className="w-64 shrink-0 border-l border-border bg-card flex flex-col h-full">
          <div className="p-4 border-b border-border flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className={`w-2.5 h-2.5 rounded-full ${NODE_STYLE[selected.type].dot}`}></span>
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground capitalize">{selected.type}</span>
            </div>
            <button onClick={() => setSelected(null)} className="w-6 h-6 flex items-center justify-center rounded hover:bg-muted text-muted-foreground transition-colors">
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            <div>
              <h3 className="font-semibold text-foreground text-sm leading-snug">{selected.label}</h3>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">{selected.desc}</p>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground mb-2">Connected to</p>
              <div className="space-y-1">
                {selected.connections.map(cid => {
                  const cn = NODES.find(n => n.id === cid);
                  if (!cn) return null;
                  return (
                    <button
                      key={cid}
                      onClick={() => setSelected(cn)}
                      className="w-full flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-muted transition-colors text-left"
                    >
                      <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${NODE_STYLE[cn.type].dot}`}></span>
                      <span className="text-xs text-foreground truncate">{cn.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
          <div className="p-4 border-t border-border">
            <button className="w-full py-2 rounded-md bg-foreground text-background text-xs font-semibold hover:bg-foreground/90 transition-colors">
              Open Full Page
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// 8. Members & Roles
const ProjectMembers = () => {
  const [inviteEmail, setInviteEmail] = useState("");
  const [members, setMembers] = useState([
    { id: 1, name: "Alex Kim",      email: "alex@acme.com",   role: "OWNER",  initials: "AK", joined: "Sep 1, 2024",  active: true },
    { id: 2, name: "Sarah Jenkins", email: "sarah@acme.com",  role: "ADMIN", initials: "SJ", joined: "Sep 3, 2024",  active: true },
    { id: 3, name: "David Chen",    email: "david@acme.com",  role: "ADMIN", initials: "DC", joined: "Sep 3, 2024",  active: true },
    { id: 4, name: "Mina Park",     email: "mina@acme.com",   role: "MEMBER", initials: "MP", joined: "Sep 10, 2024", active: false },
    { id: 5, name: "Ryan Torres",   email: "ryan@acme.com",   role: "MEMBER", initials: "RT", joined: "Oct 1, 2024",  active: true },
  ]);
  const [pendingRoleChange, setPendingRoleChange] = useState<{ id: number, name: string, newRole: string } | null>(null);

  const roleColor: Record<string, string> = {
    OWNER:  "bg-foreground text-background",
    ADMIN: "bg-blue-50 text-blue-700 border border-blue-200",
    MEMBER: "bg-muted text-muted-foreground border border-border",
  };
  const changeRole = (id: number, role: string) =>
    setMembers(prev => prev.map(m => m.id === id ? { ...m, role } : m));
  const remove = (id: number) => setMembers(prev => prev.filter(m => m.id !== id));

  return (
    <div className="p-8 max-w-3xl mx-auto space-y-8 relative">
      {pendingRoleChange && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-card border border-border rounded-xl shadow-xl w-full max-w-md overflow-hidden flex flex-col">
            <div className="p-6 pb-4">
              <h3 className="text-lg font-bold text-foreground mb-2">Change Member Role</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Are you sure you want to change <strong>{pendingRoleChange.name}</strong>'s role to <strong>{pendingRoleChange.newRole}</strong>? This will update their permissions immediately.
              </p>
            </div>
            <div className="p-4 bg-muted/30 border-t border-border flex items-center justify-end gap-3">
              <button 
                onClick={() => setPendingRoleChange(null)} 
                className="px-4 py-2 rounded-md text-sm font-medium hover:bg-muted text-foreground transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={() => { changeRole(pendingRoleChange.id, pendingRoleChange.newRole); setPendingRoleChange(null); }} 
                className="px-4 py-2 rounded-md bg-foreground text-background text-sm font-medium hover:bg-foreground/90 transition-colors"
              >
                Confirm Change
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold">Members & Roles</h1>
          <p className="text-sm text-muted-foreground mt-0.5">{members.length} members in this space</p>
        </div>
      </div>

      {/* Invite */}
      <div className="bg-card border border-border rounded-lg p-5 space-y-3">
        <h3 className="font-semibold text-sm">Invite Member</h3>
        <div className="flex gap-2">
          <input
            type="email"
            placeholder="colleague@company.com"
            value={inviteEmail}
            onChange={e => setInviteEmail(e.target.value)}
            className="flex-1 px-3 py-2 rounded-md border border-border bg-background text-sm focus:outline-none focus:ring-1 focus:ring-primary/50"
          />
          <select className="px-3 py-2 rounded-md border border-border bg-background text-sm focus:outline-none text-muted-foreground">
            <option>ADMIN</option>
            <option>MEMBER</option>
          </select>
          <button
            onClick={() => setInviteEmail("")}
            className="px-4 py-2 bg-foreground text-background rounded-md text-sm font-medium hover:bg-foreground/90 transition-colors"
          >
            Send Invite
          </button>
        </div>
      </div>

      {/* Member List */}
      <div className="bg-card border border-border rounded-lg overflow-hidden">
        <div className="px-5 py-3 border-b border-border bg-muted/30 grid grid-cols-12 gap-4 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
          <span className="col-span-5">Member</span>
          <span className="col-span-3">Role</span>
          <span className="col-span-2">Joined</span>
          <span className="col-span-2 text-right">Status</span>
        </div>
        <div className="divide-y divide-border">
          {members.map(m => (
            <div key={m.id} className="px-5 py-3.5 grid grid-cols-12 gap-4 items-center hover:bg-muted/20 transition-colors group">
              <div className="col-span-5 flex items-center gap-3 min-w-0">
                <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-xs font-bold text-foreground shrink-0">{m.initials}</div>
                <div className="min-w-0">
                  <div className="text-sm font-medium text-foreground truncate">{m.name}</div>
                  <div className="text-xs text-muted-foreground truncate">{m.email}</div>
                </div>
              </div>
              <div className="col-span-3">
                {m.role === "OWNER" ? (
                  <span className={`text-[10px] font-bold tracking-wider px-2 py-0.5 rounded ${roleColor[m.role]}`}>OWNER</span>
                ) : (
                  <select
                    value={m.role}
                    onChange={e => setPendingRoleChange({ id: m.id, name: m.name, newRole: e.target.value })}
                    className="text-xs border border-border rounded-md px-2 py-1 bg-background focus:outline-none focus:ring-1 focus:ring-primary/50"
                  >
                    <option>ADMIN</option>
                    <option>MEMBER</option>
                  </select>
                )}
              </div>
              <div className="col-span-2 text-xs text-muted-foreground">{m.joined}</div>
              <div className="col-span-2 flex items-center justify-end gap-2">
                <span className={`w-1.5 h-1.5 rounded-full ${m.active ? "bg-emerald-500" : "bg-muted-foreground/30"}`}></span>
                <span className="text-xs text-muted-foreground">{m.active ? "Active" : "Inactive"}</span>
                {m.role !== "OWNER" && (
                  <button onClick={() => remove(m.id)} className="opacity-0 group-hover:opacity-100 transition-opacity ml-1 text-muted-foreground hover:text-red-500">
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Role Descriptions */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { role: "OWNER", desc: "Full access. Can manage members, settings, and delete the space." },
          { role: "ADMIN", desc: "Can manage tasks, add users to meetings, and confirm reports." },
          { role: "MEMBER", desc: "Can view space content and participate in authorized meetings." },
        ].map(r => (
          <div key={r.role} className="bg-card border border-border rounded-lg p-4">
            <span className={`text-xs font-semibold px-2 py-0.5 rounded inline-block mb-2 ${roleColor[r.role]}`}>{r.role}</span>
            <p className="text-xs text-muted-foreground leading-relaxed">{r.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

// 9. Terms Dictionary
const TermsDictionary = () => {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<null | typeof terms[0]>(null);
  const [showAdd, setShowAdd] = useState(false);
  const [newTerm, setNewTerm] = useState({ term: "", definition: "" });

  const terms = [
    { id: 1, term: "JWT", full: "JSON Web Token", definition: "A compact, URL-safe means of representing claims between two parties. Used for stateless authentication.", category: "Backend", usedIn: ["Architecture Sync", "PRD v2", "Weekly Sync Report"] },
    { id: 2, term: "Design System", full: "Design System", definition: "Centralized library of reusable UI components, design tokens, and guidelines ensuring visual consistency.", category: "Design", usedIn: ["Weekly Sync Report", "Design Kickoff"] },
    { id: 3, term: "STT", full: "Speech-to-Text", definition: "Real-time transcription of spoken audio to text. Used in live meetings to generate searchable transcripts.", category: "AI", usedIn: ["Architecture Sync"] },
    { id: 4, term: "PRD", full: "Product Requirements Document", definition: "Formal document describing the purpose, features, and behavior of a product or feature being built.", category: "Product", usedIn: ["PRD v2", "Design Kickoff"] },
    { id: 5, term: "P1", full: "Priority 1", definition: "Highest urgency classification. Must be resolved before any other work proceeds.", category: "Process", usedIn: ["Weekly Sync Report", "Architecture Sync"] },
    { id: 6, term: "Silent Re-auth", full: "Silent Re-authentication", definition: "Automatically refreshing an expired auth session in the background without interrupting the user experience.", category: "Backend", usedIn: ["Architecture Sync", "Weekly Sync Report"] },
  ];

  const categoryColor: Record<string, string> = {
    Backend: "bg-blue-50 text-blue-700 border-blue-200",
    Design:  "bg-purple-50 text-purple-700 border-purple-200",
    AI:      "bg-emerald-50 text-emerald-700 border-emerald-200",
    Product: "bg-amber-50 text-amber-700 border-amber-200",
    Process: "bg-slate-50 text-slate-600 border-slate-200",
  };

  const filtered = terms.filter(t =>
    search === "" || t.term.toLowerCase().includes(search.toLowerCase()) || t.definition.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex h-full overflow-hidden">
      {/* List */}
      <div className="w-72 shrink-0 border-r border-border bg-card flex flex-col h-full">
        <div className="p-3 border-b border-border space-y-2">
          <div className="relative">
            <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search terms..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-7 pr-2 py-1.5 rounded-md border border-border bg-background text-xs focus:outline-none focus:ring-1 focus:ring-primary/50"
            />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto custom-scrollbar divide-y divide-border">
          {filtered.map(t => (
            <button
              key={t.id}
              onClick={() => setSelected(t)}
              className={`w-full px-4 py-3 text-left hover:bg-muted/30 transition-colors ${selected?.id === t.id ? "bg-muted" : ""}`}
            >
              <div className="flex items-center justify-between gap-2 mb-0.5">
                <span className="text-sm font-semibold text-foreground">{t.term}</span>
                <span className={`text-[9px] font-medium px-1.5 py-0.5 rounded border shrink-0 ${categoryColor[t.category]}`}>{t.category}</span>
              </div>
              <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">{t.definition}</p>
            </button>
          ))}
        </div>
        <div className="p-3 border-t border-border">
          <button
            onClick={() => setShowAdd(true)}
            className="w-full flex items-center justify-center gap-1.5 py-2 rounded-md bg-foreground text-background text-xs font-semibold hover:bg-foreground/90 transition-colors"
          >
            <Plus className="w-3.5 h-3.5" /> Add Term
          </button>
        </div>
      </div>

      {/* Detail / Add */}
      <div className="flex-1 overflow-y-auto">
        {showAdd ? (
          <div className="p-8 max-w-xl space-y-4">
            <h2 className="font-bold text-lg">Add New Term</h2>
            <div className="space-y-3">
              <div>
                <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block mb-1">Term / Abbreviation</label>
                <input value={newTerm.term} onChange={e => setNewTerm(p => ({ ...p, term: e.target.value }))} placeholder="e.g. JWT" className="w-full px-3 py-2 rounded-md border border-border bg-background text-sm focus:outline-none focus:ring-1 focus:ring-primary/50" />
              </div>
              <div>
                <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block mb-1">Definition</label>
                <textarea value={newTerm.definition} onChange={e => setNewTerm(p => ({ ...p, definition: e.target.value }))} rows={4} placeholder="Explain what this term means in your project context..." className="w-full px-3 py-2 rounded-md border border-border bg-background text-sm focus:outline-none focus:ring-1 focus:ring-primary/50 resize-none" />
              </div>
            </div>
            <div className="flex gap-2">
              <button onClick={() => setShowAdd(false)} className="px-4 py-2 rounded-md border border-border text-sm text-muted-foreground hover:bg-muted transition-colors">Cancel</button>
              <button onClick={() => setShowAdd(false)} className="px-4 py-2 rounded-md bg-foreground text-background text-sm font-semibold hover:bg-foreground/90 transition-colors">Save Term</button>
            </div>
          </div>
        ) : selected ? (
          <div className="p-8 max-w-xl space-y-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className={`text-[10px] font-medium px-2 py-0.5 rounded border ${categoryColor[selected.category]}`}>{selected.category}</span>
                </div>
                <h2 className="text-2xl font-bold text-foreground">{selected.term}</h2>
                <p className="text-sm text-muted-foreground mt-0.5">{selected.full}</p>
              </div>
            </div>
            <div className="bg-card border border-border rounded-lg p-5">
              <p className="text-sm text-foreground leading-relaxed">{selected.definition}</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">Referenced in</p>
              <div className="space-y-2">
                {selected.usedIn.map(ref => (
                  <div key={ref} className="flex items-center gap-3 px-3 py-2 rounded-md border border-border bg-card hover:bg-muted/30 cursor-pointer transition-colors">
                    <FileText className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
                    <span className="text-sm text-foreground">{ref}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-muted-foreground ml-auto" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-center p-8 text-muted-foreground">
            <BookOpen className="w-10 h-10 mb-3 opacity-30" />
            <p className="text-sm">Select a term to view its definition</p>
          </div>
        )}
      </div>
    </div>
  );
};

// 10. Calendar
const ProjectCalendar = () => {
  const [currentMonth] = useState({ year: 2024, month: 10 }); // October 2024
  const [selectedDay, setSelectedDay] = useState<number | null>(22);

  const meetings: Record<number, { title: string; time: string; status: string }[]> = {
    7:  [{ title: "Design Kickoff", time: "10:00 AM", status: "Confirmed" }],
    14: [{ title: "Architecture Sync", time: "3:00 PM", status: "Confirmed" }],
    21: [{ title: "Design System Review", time: "10:00 AM", status: "Draft" }],
    22: [{ title: "Weekly Sync: Product & Design", time: "2:00 PM", status: "Upcoming" }],
    28: [{ title: "Q3 Sprint Planning", time: "11:00 AM", status: "Upcoming" }],
    29: [{ title: "Stakeholder Demo", time: "4:00 PM", status: "Upcoming" }],
  };

  const statusStyle: Record<string, string> = {
    Confirmed: "bg-emerald-500",
    Upcoming:  "bg-blue-500",
    Draft:     "bg-amber-500",
  };
  const statusBadge: Record<string, string> = {
    Confirmed: "bg-emerald-50 text-emerald-700 border-emerald-200",
    Upcoming:  "bg-blue-50 text-blue-700 border-blue-200",
    Draft:     "bg-amber-50 text-amber-700 border-amber-200",
  };

  const daysInMonth = 31;
  const firstDay = 2; // Tuesday (0=Sun)
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const blanks = Array.from({ length: firstDay }, (_, i) => i);
  const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const today = 22;

  return (
    <div className="p-6 flex gap-6 h-full overflow-hidden">
      {/* Calendar Grid */}
      <div className="flex-1 flex flex-col min-w-0">
        <div className="flex items-center justify-between mb-5 shrink-0">
          <h1 className="text-xl font-bold">October 2024</h1>
          <div className="flex items-center gap-1">
            <button className="w-8 h-8 flex items-center justify-center rounded-md hover:bg-muted text-muted-foreground transition-colors text-sm font-bold">‹</button>
            <button className="px-3 py-1.5 text-xs rounded-md border border-border hover:bg-muted text-muted-foreground transition-colors">Today</button>
            <button className="w-8 h-8 flex items-center justify-center rounded-md hover:bg-muted text-muted-foreground transition-colors text-sm font-bold">›</button>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-px bg-border rounded-lg overflow-hidden border border-border flex-1">
          {/* Weekday headers */}
          {weekdays.map(d => (
            <div key={d} className="bg-muted/50 px-2 py-2 text-center text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">
              {d}
            </div>
          ))}
          {/* Blank cells */}
          {blanks.map(i => <div key={`b${i}`} className="bg-background" />)}
          {/* Day cells */}
          {days.map(day => {
            const dayMeetings = meetings[day] ?? [];
            const isToday = day === today;
            const isSelected = day === selectedDay;
            return (
              <div
                key={day}
                onClick={() => setSelectedDay(day)}
                className={`bg-background p-2 cursor-pointer hover:bg-muted/30 transition-colors min-h-[72px] ${isSelected ? "ring-1 ring-inset ring-primary" : ""}`}
              >
                <span className={`text-xs font-semibold inline-flex w-6 h-6 items-center justify-center rounded-full ${isToday ? "bg-foreground text-background" : "text-foreground"}`}>
                  {day}
                </span>
                <div className="mt-1 space-y-0.5">
                  {dayMeetings.map((m, i) => (
                    <div key={i} className="flex items-center gap-1">
                      <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${statusStyle[m.status]}`}></span>
                      <span className="text-[10px] text-foreground truncate">{m.title}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Side Panel */}
      <div className="w-64 shrink-0 flex flex-col gap-4">
        <div className="bg-card border border-border rounded-lg p-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
            {selectedDay ? `October ${selectedDay}` : "Select a day"}
          </p>
          {selectedDay && (meetings[selectedDay] ?? []).length > 0 ? (
            <div className="space-y-3">
              {(meetings[selectedDay] ?? []).map((m, i) => (
                <div key={i} className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${statusStyle[m.status]}`}></span>
                    <span className="text-sm font-medium text-foreground leading-snug">{m.title}</span>
                  </div>
                  <div className="flex items-center gap-2 pl-3.5">
                    <Clock className="w-3 h-3 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">{m.time}</span>
                    <span className={`text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded border ${statusBadge[m.status]}`}>{m.status}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-muted-foreground">No meetings scheduled</p>
          )}
        </div>

        <div className="bg-card border border-border rounded-lg p-4 space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">Legend</p>
          {Object.entries(statusStyle).map(([s, cls]) => (
            <div key={s} className="flex items-center gap-2">
              <span className={`w-2 h-2 rounded-full ${cls}`}></span>
              <span className="text-xs text-muted-foreground">{s}</span>
            </div>
          ))}
        </div>

        <button className="w-full flex items-center justify-center gap-1.5 py-2.5 rounded-lg bg-foreground text-background text-sm font-semibold hover:bg-foreground/90 transition-colors">
          <Plus className="w-4 h-4" /> Schedule Meeting
        </button>
      </div>
    </div>
  );
};

// 11. Pre-join Room
const PrejoinRoom = () => {
  const navigate = useNavigate();
  const { spaceId, meetingId } = useParams();
  const [micOn, setMicOn] = useState(true);
  const [camOn, setCamOn] = useState(true);
  const [name] = useState("Alex Kim");

  return (
    <div className="min-h-screen bg-[#09090B] flex items-center justify-center p-6">
      <div className="w-full max-w-4xl grid grid-cols-5 gap-8 items-center">
        {/* Video Preview */}
        <div className="col-span-3 space-y-4">
          <div className="aspect-video bg-zinc-900 rounded-2xl overflow-hidden relative border border-white/10 flex items-center justify-center">
            {camOn ? (
              <div className="w-full h-full bg-gradient-to-br from-zinc-800 to-zinc-900 flex items-center justify-center">
                <div className="w-20 h-20 rounded-full bg-zinc-700 flex items-center justify-center text-3xl font-bold text-white">A</div>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-3 text-zinc-500">
                <VideoOff className="w-10 h-10" />
                <span className="text-sm">Camera is off</span>
              </div>
            )}
            {/* Name tag */}
            <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-sm text-white text-xs px-3 py-1.5 rounded-full font-medium">
              {name} (You)
            </div>
            {/* Controls */}
            <div className="absolute bottom-4 right-4 flex gap-2">
              <button
                onClick={() => setMicOn(p => !p)}
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${micOn ? "bg-white/10 hover:bg-white/20 text-white" : "bg-red-500 hover:bg-red-600 text-white"}`}
              >
                {micOn ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4" />}
              </button>
              <button
                onClick={() => setCamOn(p => !p)}
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${camOn ? "bg-white/10 hover:bg-white/20 text-white" : "bg-red-500 hover:bg-red-600 text-white"}`}
              >
                {camOn ? <Video className="w-4 h-4" /> : <VideoOff className="w-4 h-4" />}
              </button>
            </div>
          </div>
          <div className="flex items-center gap-2 justify-center text-zinc-500 text-xs">
            <span className={`w-1.5 h-1.5 rounded-full ${micOn ? "bg-emerald-500" : "bg-red-500"}`}></span>
            {micOn ? "Microphone active" : "Microphone muted"}
            <span className="mx-2">·</span>
            <span className={`w-1.5 h-1.5 rounded-full ${camOn ? "bg-emerald-500" : "bg-red-500"}`}></span>
            {camOn ? "Camera active" : "Camera off"}
          </div>
        </div>

        {/* Info Panel */}
        <div className="col-span-2 space-y-6">
          <div>
            <div className="text-zinc-500 text-xs font-semibold uppercase tracking-wider mb-1">You are joining</div>
            <h1 className="text-white text-2xl font-bold leading-tight">Weekly Sync: Product & Design</h1>
            <p className="text-zinc-400 text-sm mt-1">Today, 2:00 PM – 3:00 PM</p>
          </div>

          <div className="space-y-2">
            <div className="text-zinc-500 text-[10px] font-semibold uppercase tracking-wider">Participants (4)</div>
            <div className="flex -space-x-2">
              {["AK","SJ","DC","MP"].map((i, idx) => (
                <div key={idx} className="w-8 h-8 rounded-full bg-zinc-700 border-2 border-zinc-900 flex items-center justify-center text-[10px] font-bold text-white">{i}</div>
              ))}
            </div>
            <p className="text-zinc-500 text-xs">Sarah Jenkins, David Chen, and 2 others</p>
          </div>

          <div className="space-y-2">
            <div className="text-zinc-500 text-[10px] font-semibold uppercase tracking-wider">STT Recording</div>
            <div className="flex items-center gap-2 bg-zinc-800 rounded-lg px-3 py-2.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="text-zinc-300 text-xs">Auto-transcription enabled</span>
            </div>
          </div>

          <button
            onClick={() => navigate(`/spaces/${spaceId}/meetings/${meetingId}/live`)}
            className="w-full py-3 bg-primary text-white rounded-xl font-bold text-base hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20"
          >
            Join Now
          </button>
          <button
            onClick={() => navigate(-1)}
            className="w-full py-2 text-zinc-500 hover:text-zinc-300 text-sm transition-colors"
          >
            Go back
          </button>
        </div>
      </div>
    </div>
  );
};

// 12. Live Meeting & STT
const LiveMeeting = () => {
  const navigate = useNavigate();
  const { spaceId, meetingId } = useParams();
  const [micOn, setMicOn] = useState(true);
  const [camOn, setCamOn] = useState(true);
  const [elapsed, setElapsed] = useState(312); // 5:12
  const [activeTab, setActiveTab] = useState<"transcript" | "chat">("transcript");

  useEffect(() => {
    const t = setInterval(() => setElapsed(p => p + 1), 1000);
    return () => clearInterval(t);
  }, []);

  const fmt = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

  const liveSegments = [
    { speaker: "Alex Kim",      initials: "AK", time: "00:01:12", text: "Alright everyone, let's get started. Today we need to finalize the JWT auth flow." },
    { speaker: "Sarah Jenkins", initials: "SJ", time: "00:01:45", text: "I've reviewed the latest mockups. The token refresh logic looks solid." },
    { speaker: "David Chen",    initials: "DC", time: "00:02:30", text: "We should handle expired refresh tokens with a silent re-authentication flow." },
    { speaker: "Alex Kim",      initials: "AK", time: "00:03:10", text: "Agreed. Sarah, can you update the design to include the timeout screen?" },
    { speaker: "Sarah Jenkins", initials: "SJ", time: "00:03:55", text: "Sure. I'll have a draft ready by tomorrow EOD and post it in the design channel." },
  ];

  const participants = [
    { initials: "AK", name: "Alex Kim",      active: true },
    { initials: "SJ", name: "Sarah Jenkins", active: false },
    { initials: "DC", name: "David Chen",    active: false },
    { initials: "MP", name: "Mina Park",     active: false },
  ];

  return (
    <div className="h-screen bg-zinc-950 flex flex-col overflow-hidden">
      {/* Top Bar */}
      <div className="h-12 flex items-center justify-between px-6 bg-zinc-900 border-b border-white/5 shrink-0">
        <div className="flex items-center gap-3">
          <span className="text-white text-sm font-semibold truncate max-w-xs">Weekly Sync: Product & Design</span>
          <span className="flex items-center gap-1.5 text-xs text-emerald-400 font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            LIVE · {fmt(elapsed)}
          </span>
        </div>
        <div className="flex items-center gap-2 text-zinc-400 text-xs">
          <Mic className="w-3.5 h-3.5 text-emerald-400" />
          <span className="text-emerald-400">STT Active</span>
        </div>
      </div>

      <div className="flex flex-1 min-h-0">
        {/* Video Grid */}
        <div className="flex-1 flex flex-col min-w-0">
          <div className="flex-1 grid grid-cols-2 gap-2 p-3">
            {participants.map(p => (
              <div key={p.initials} className={`relative bg-zinc-900 rounded-xl overflow-hidden flex items-center justify-center border ${p.active ? "border-emerald-500/60" : "border-white/5"}`}>
                <div className="w-14 h-14 rounded-full bg-zinc-700 flex items-center justify-center text-xl font-bold text-white">{p.initials}</div>
                <div className="absolute bottom-3 left-3 flex items-center gap-2">
                  <span className="bg-black/60 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-full font-medium">{p.name}</span>
                  {p.active && <span className="w-5 h-5 bg-black/60 rounded-full flex items-center justify-center"><Mic className="w-2.5 h-2.5 text-emerald-400" /></span>}
                </div>
              </div>
            ))}
          </div>

          {/* Controls */}
          <div className="h-16 flex items-center justify-center gap-3 bg-zinc-900 border-t border-white/5 shrink-0">
            <button onClick={() => setMicOn(p => !p)} className={`w-11 h-11 rounded-full flex items-center justify-center transition-colors ${micOn ? "bg-zinc-700 hover:bg-zinc-600 text-white" : "bg-red-500 hover:bg-red-600 text-white"}`}>
              {micOn ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
            </button>
            <button onClick={() => setCamOn(p => !p)} className={`w-11 h-11 rounded-full flex items-center justify-center transition-colors ${camOn ? "bg-zinc-700 hover:bg-zinc-600 text-white" : "bg-red-500 hover:bg-red-600 text-white"}`}>
              {camOn ? <Video className="w-5 h-5" /> : <VideoOff className="w-5 h-5" />}
            </button>
            <button
              onClick={() => navigate(`/spaces/${spaceId}/meetings/${meetingId}`)}
              className="px-5 h-11 rounded-full bg-red-500 hover:bg-red-600 text-white text-sm font-bold transition-colors ml-4"
            >
              End
            </button>
          </div>
        </div>

        {/* Right Panel — Transcript / Chat */}
        <div className="w-72 shrink-0 bg-zinc-900 border-l border-white/5 flex flex-col">
          <div className="flex border-b border-white/5 shrink-0">
            {(["transcript","chat"] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 py-3 text-xs font-semibold capitalize transition-colors ${activeTab === tab ? "text-white border-b-2 border-white" : "text-zinc-500 hover:text-zinc-300"}`}
              >
                {tab === "transcript" ? "Live Transcript" : "Chat"}
              </button>
            ))}
          </div>

          {activeTab === "transcript" ? (
            <div className="flex-1 overflow-y-auto p-3 space-y-3 custom-scrollbar">
              {liveSegments.map((s, i) => (
                <div key={i} className="flex gap-2.5">
                  <div className="w-6 h-6 rounded-full bg-zinc-700 flex items-center justify-center text-[9px] font-bold text-white shrink-0 mt-0.5">{s.initials}</div>
                  <div>
                    <div className="flex items-baseline gap-2 mb-0.5">
                      <span className="text-[11px] font-semibold text-zinc-300">{s.speaker}</span>
                      <span className="text-[10px] text-zinc-600 font-mono">{s.time}</span>
                    </div>
                    <p className="text-xs text-zinc-400 leading-relaxed">{s.text}</p>
                  </div>
                </div>
              ))}
              {/* Typing indicator */}
              <div className="flex gap-2.5 items-center">
                <div className="w-6 h-6 rounded-full bg-zinc-700 flex items-center justify-center text-[9px] font-bold text-white shrink-0">DC</div>
                <div className="flex gap-1 py-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-zinc-500 animate-bounce" style={{ animationDelay: "0ms" }}></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-zinc-500 animate-bounce" style={{ animationDelay: "150ms" }}></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-zinc-500 animate-bounce" style={{ animationDelay: "300ms" }}></span>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex items-center justify-center text-zinc-600 text-xs">
              No messages yet
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// 13. Project Settings
const ProjectSettings = () => {
  const [projectName, setProjectName] = useState("Q3 Launch");
  const [description, setDescription] = useState("End-to-end collaboration space for the Q3 product launch cycle.");
  const [aiEnabled, setAiEnabled] = useState(true);
  const [autoConfirm, setAutoConfirm] = useState(false);
  const [sttEnabled, setSttEnabled] = useState(true);
  const [showDanger, setShowDanger] = useState(false);

  const Toggle = ({ value, onChange }: { value: boolean; onChange: () => void }) => (
    <button
      onClick={onChange}
      className={`relative w-9 h-5 rounded-full transition-colors shrink-0 ${value ? "bg-foreground" : "bg-muted-foreground/30"}`}
    >
      <span className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${value ? "translate-x-4" : ""}`} />
    </button>
  );

  return (
    <div className="p-8 max-w-2xl mx-auto space-y-8">
      <h1 className="text-xl font-bold">Project Settings</h1>

      {/* General */}
      <section className="bg-card border border-border rounded-lg overflow-hidden">
        <div className="px-5 py-4 border-b border-border">
          <h2 className="font-semibold text-sm">General</h2>
        </div>
        <div className="p-5 space-y-4">
          <div>
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block mb-1.5">Project Name</label>
            <input value={projectName} onChange={e => setProjectName(e.target.value)} className="w-full px-3 py-2 rounded-md border border-border bg-background text-sm focus:outline-none focus:ring-1 focus:ring-primary/50" />
          </div>
          <div>
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block mb-1.5">Description</label>
            <textarea value={description} onChange={e => setDescription(e.target.value)} rows={3} className="w-full px-3 py-2 rounded-md border border-border bg-background text-sm focus:outline-none focus:ring-1 focus:ring-primary/50 resize-none" />
          </div>
          <button className="px-4 py-2 bg-foreground text-background rounded-md text-sm font-semibold hover:bg-foreground/90 transition-colors">Save Changes</button>
        </div>
      </section>

      {/* AI & Automation */}
      <section className="bg-card border border-border rounded-lg overflow-hidden">
        <div className="px-5 py-4 border-b border-border">
          <h2 className="font-semibold text-sm">AI & Automation</h2>
        </div>
        <div className="divide-y divide-border">
          {[
            { label: "Project AI", desc: "Enable the AI assistant panel for this space.", value: aiEnabled, toggle: () => setAiEnabled(p => !p) },
            { label: "Auto-confirm Reports", desc: "Automatically confirm AI meeting reports without manual review.", value: autoConfirm, toggle: () => setAutoConfirm(p => !p) },
            { label: "Live STT in Meetings", desc: "Enable real-time speech-to-text transcription during meetings.", value: sttEnabled, toggle: () => setSttEnabled(p => !p) },
          ].map(item => (
            <div key={item.label} className="px-5 py-4 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-foreground">{item.label}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{item.desc}</p>
              </div>
              <Toggle value={item.value} onChange={item.toggle} />
            </div>
          ))}
        </div>
      </section>

      {/* Danger Zone */}
      <section className="bg-card border border-red-200 rounded-lg overflow-hidden">
        <button
          onClick={() => setShowDanger(p => !p)}
          className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-red-50/50 transition-colors"
        >
          <h2 className="font-semibold text-sm text-red-600">Danger Zone</h2>
          <svg width="12" height="12" viewBox="0 0 10 10" className={`text-red-400 transition-transform ${showDanger ? "rotate-90" : ""}`}>
            <path d="M3 2L7 5L3 8" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
          </svg>
        </button>
        {showDanger && (
          <div className="px-5 pb-5 space-y-3 border-t border-red-100">
            <div className="mt-4 flex items-center justify-between gap-4 p-4 rounded-lg bg-red-50 border border-red-200">
              <div>
                <p className="text-sm font-medium text-red-800">Archive this space</p>
                <p className="text-xs text-red-600 mt-0.5">The space becomes read-only. Members lose edit access.</p>
              </div>
              <button className="px-3 py-1.5 rounded-md border border-red-300 text-red-700 text-xs font-semibold hover:bg-red-100 transition-colors shrink-0">Archive</button>
            </div>
            <div className="flex items-center justify-between gap-4 p-4 rounded-lg bg-red-50 border border-red-200">
              <div>
                <p className="text-sm font-medium text-red-800">Delete this space</p>
                <p className="text-xs text-red-600 mt-0.5">Permanently deletes all meetings, reports, and knowledge. Cannot be undone.</p>
              </div>
              <button className="px-3 py-1.5 rounded-md bg-red-600 text-white text-xs font-semibold hover:bg-red-700 transition-colors shrink-0">Delete</button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
};

// 14. Account Settings
const AccountSettings = () => {
  const navigate = useNavigate();
  const [name, setName] = useState("Alex Kim");
  const [email] = useState("alex@acme.com");
  const [activeTab, setActiveTab] = useState<"profile" | "notifications" | "security">("profile");

  const tabs = [
    { id: "profile" as const, label: "Profile" },
    { id: "notifications" as const, label: "Notifications" },
    { id: "security" as const, label: "Security" },
  ];

  const Toggle = ({ value, onChange }: { value: boolean; onChange: () => void }) => (
    <button onClick={onChange} className={`relative w-9 h-5 rounded-full transition-colors shrink-0 ${value ? "bg-foreground" : "bg-muted-foreground/30"}`}>
      <span className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${value ? "translate-x-4" : ""}`} />
    </button>
  );

  const [notifs, setNotifs] = useState({ meetingReminder: true, reportReady: true, taskAssigned: true, weeklyDigest: false });

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-8 py-10">
        {/* Back */}
        <button onClick={() => navigate(-1)} className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M9 2L4 7L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
          Back
        </button>

        <div className="flex items-center gap-4 mb-8">
          <div className="w-14 h-14 rounded-full bg-foreground text-background flex items-center justify-center text-xl font-bold">A</div>
          <div>
            <h1 className="text-xl font-bold">{name}</h1>
            <p className="text-sm text-muted-foreground">{email}</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-6 border-b border-border mb-8">
          {tabs.map(t => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className={`pb-3 text-sm font-medium border-b-2 transition-colors ${activeTab === t.id ? "border-foreground text-foreground" : "border-transparent text-muted-foreground hover:text-foreground"}`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {activeTab === "profile" && (
          <div className="space-y-6">
            <div className="bg-card border border-border rounded-lg p-5 space-y-4">
              <div>
                <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block mb-1.5">Full Name</label>
                <input value={name} onChange={e => setName(e.target.value)} className="w-full px-3 py-2 rounded-md border border-border bg-background text-sm focus:outline-none focus:ring-1 focus:ring-primary/50" />
              </div>
              <div>
                <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block mb-1.5">Email</label>
                <input value={email} readOnly className="w-full px-3 py-2 rounded-md border border-border bg-muted text-sm text-muted-foreground cursor-not-allowed" />
              </div>
              <div>
                <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block mb-1.5">Timezone</label>
                <select className="w-full px-3 py-2 rounded-md border border-border bg-background text-sm focus:outline-none">
                  <option>Asia/Seoul (KST, UTC+9)</option>
                  <option>America/New_York (EST, UTC-5)</option>
                  <option>Europe/London (GMT, UTC+0)</option>
                </select>
              </div>
              <button className="px-4 py-2 bg-foreground text-background rounded-md text-sm font-semibold hover:bg-foreground/90 transition-colors">Save Profile</button>
            </div>
          </div>
        )}

        {activeTab === "notifications" && (
          <div className="bg-card border border-border rounded-lg divide-y divide-border overflow-hidden">
            {[
              { key: "meetingReminder" as const, label: "Meeting Reminders", desc: "15-minute notice before scheduled meetings." },
              { key: "reportReady" as const, label: "AI Report Ready", desc: "When a meeting AI report is generated and ready for review." },
              { key: "taskAssigned" as const, label: "Task Assigned", desc: "When a task is assigned to you from a meeting." },
              { key: "weeklyDigest" as const, label: "Weekly Digest", desc: "Summary of the week's meetings and decisions every Monday." },
            ].map(item => (
              <div key={item.key} className="px-5 py-4 flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-medium">{item.label}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{item.desc}</p>
                </div>
                <Toggle value={notifs[item.key]} onChange={() => setNotifs(p => ({ ...p, [item.key]: !p[item.key] }))} />
              </div>
            ))}
          </div>
        )}

        {activeTab === "security" && (
          <div className="space-y-4">
            <div className="bg-card border border-border rounded-lg p-5 space-y-4">
              <h3 className="font-semibold text-sm">Change Password</h3>
              {["Current Password", "New Password", "Confirm New Password"].map(label => (
                <div key={label}>
                  <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block mb-1.5">{label}</label>
                  <input type="password" placeholder="••••••••" className="w-full px-3 py-2 rounded-md border border-border bg-background text-sm focus:outline-none focus:ring-1 focus:ring-primary/50" />
                </div>
              ))}
              <button className="px-4 py-2 bg-foreground text-background rounded-md text-sm font-semibold hover:bg-foreground/90 transition-colors">Update Password</button>
            </div>
            <AccountSecurity />
          </div>
        )}
      </div>
    </div>
  );
};

// 15. Meeting Join Request (unauthenticated)
const MeetingAccess = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-6">
        <div className="text-center max-w-sm">
          <div className="w-14 h-14 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-4">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M5 13L9 17L19 7" stroke="#059669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </div>
          <h1 className="text-xl font-bold mb-2">Request Sent</h1>
          <p className="text-sm text-muted-foreground leading-relaxed">The meeting host has been notified. You'll receive an email confirmation once your request is approved.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6">
      <div className="w-full max-w-sm space-y-6">
        <div className="text-center">
          <div className="w-10 h-10 rounded-lg bg-foreground flex items-center justify-center mx-auto mb-4">
            <span className="text-background font-bold text-sm">M</span>
          </div>
          <h1 className="text-xl font-bold">Join Meeting</h1>
          <p className="text-sm text-muted-foreground mt-1">Request access to this meeting</p>
        </div>

        <div className="bg-card border border-border rounded-xl p-5 space-y-1 text-sm">
          <p className="font-semibold text-foreground">Weekly Sync: Product & Design</p>
          <p className="text-muted-foreground">Hosted by Alex Kim · Today, 2:00 PM</p>
        </div>

        <div className="space-y-3">
          <div>
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block mb-1.5">Your Name</label>
            <input value={name} onChange={e => setName(e.target.value)} placeholder="Jane Smith" className="w-full px-3 py-2.5 rounded-lg border border-border bg-card text-sm focus:outline-none focus:ring-1 focus:ring-primary/50" />
          </div>
          <div>
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block mb-1.5">Work Email</label>
            <input value={email} onChange={e => setEmail(e.target.value)} placeholder="jane@company.com" type="email" className="w-full px-3 py-2.5 rounded-lg border border-border bg-card text-sm focus:outline-none focus:ring-1 focus:ring-primary/50" />
          </div>
          <button
            onClick={() => { if (name && email) setSubmitted(true); }}
            className={`w-full py-2.5 rounded-lg text-sm font-semibold transition-colors ${name && email ? "bg-foreground text-background hover:bg-foreground/90" : "bg-muted text-muted-foreground cursor-not-allowed"}`}
          >
            Request Access
          </button>
        </div>

        <p className="text-center text-xs text-muted-foreground">The host will be notified and can admit you to the meeting.</p>
      </div>
    </div>
  );
};

// 16. Invitation Response
const InvitationResponse = () => {
  const navigate = useNavigate();
  const [responded, setResponded] = useState<"accepted" | "declined" | null>(null);

  if (responded) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-6">
        <div className="text-center max-w-sm space-y-4">
          <div className={`w-14 h-14 rounded-full flex items-center justify-center mx-auto ${responded === "accepted" ? "bg-emerald-100" : "bg-muted"}`}>
            {responded === "accepted"
              ? <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M5 13L9 17L19 7" stroke="#059669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              : <X className="w-6 h-6 text-muted-foreground" />
            }
          </div>
          <h1 className="text-xl font-bold">{responded === "accepted" ? "Invitation Accepted" : "Invitation Declined"}</h1>
          <p className="text-sm text-muted-foreground">
            {responded === "accepted"
              ? "You've joined the Q3 Launch space. You can now access all shared meetings and knowledge."
              : "You've declined this invitation. The workspace owner has been notified."
            }
          </p>
          {responded === "accepted" && (
            <button onClick={() => navigate("/spaces/space-1")} className="px-6 py-2.5 bg-foreground text-background rounded-lg text-sm font-semibold hover:bg-foreground/90 transition-colors">
              Go to Space
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6">
      <div className="w-full max-w-sm space-y-6">
        <div className="text-center">
          <div className="w-10 h-10 rounded-lg bg-foreground flex items-center justify-center mx-auto mb-4">
            <span className="text-background font-bold text-sm">M</span>
          </div>
          <p className="text-sm text-muted-foreground">You've been invited to join</p>
          <h1 className="text-2xl font-bold mt-1">Q3 Launch</h1>
        </div>

        <div className="bg-card border border-border rounded-xl p-5 space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-muted flex items-center justify-center text-sm font-bold">AK</div>
            <div>
              <p className="text-sm font-medium">Alex Kim invited you</p>
              <p className="text-xs text-muted-foreground">as Editor · alex@acme.com</p>
            </div>
          </div>
          <div className="border-t border-border pt-3 space-y-1.5 text-xs text-muted-foreground">
            {["Access shared meeting transcripts & reports", "Collaborate on project knowledge base", "Participate in AI-assisted workflows"].map(f => (
              <div key={f} className="flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-muted-foreground shrink-0"></span>
                {f}
              </div>
            ))}
          </div>
        </div>

        <div className="flex gap-3">
          <button onClick={() => setResponded("declined")} className="flex-1 py-2.5 rounded-lg border border-border text-sm font-semibold text-muted-foreground hover:bg-muted transition-colors">
            Decline
          </button>
          <button onClick={() => setResponded("accepted")} className="flex-1 py-2.5 rounded-lg bg-foreground text-background text-sm font-semibold hover:bg-foreground/90 transition-colors">
            Accept
          </button>
        </div>
        <p className="text-center text-xs text-muted-foreground">This invitation expires in 7 days.</p>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────
// SHARED UI PRIMITIVES
// ─────────────────────────────────────────────

// Empty / Loading / Error / Retry states
const EmptyState = ({ icon, title, desc, action }: { icon: React.ReactNode; title: string; desc?: string; action?: React.ReactNode }) => (
  <div className="flex flex-col items-center justify-center py-20 px-6 text-center">
    <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center mb-4 text-muted-foreground">{icon}</div>
    <h3 className="text-sm font-semibold text-foreground mb-1">{title}</h3>
    {desc && <p className="text-xs text-muted-foreground max-w-xs leading-relaxed mb-4">{desc}</p>}
    {action}
  </div>
);

const LoadingState = ({ label = "Loading..." }: { label?: string }) => (
  <div className="flex flex-col items-center justify-center py-20 gap-3">
    <div className="w-6 h-6 border-2 border-border border-t-foreground rounded-full animate-spin" />
    <p className="text-xs text-muted-foreground">{label}</p>
  </div>
);

const ErrorState = ({ title = "Something went wrong", desc, onRetry }: { title?: string; desc?: string; onRetry?: () => void }) => (
  <div className="flex flex-col items-center justify-center py-20 px-6 text-center">
    <div className="w-12 h-12 rounded-xl bg-red-50 border border-red-200 flex items-center justify-center mb-4">
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M10 6v4m0 4h.01M3 10a7 7 0 1114 0A7 7 0 013 10z" stroke="#EF4444" strokeWidth="1.5" strokeLinecap="round"/></svg>
    </div>
    <h3 className="text-sm font-semibold text-foreground mb-1">{title}</h3>
    {desc && <p className="text-xs text-muted-foreground max-w-xs leading-relaxed mb-4">{desc}</p>}
    {onRetry && (
      <button onClick={onRetry} className="flex items-center gap-1.5 px-4 py-2 rounded-md bg-foreground text-background text-xs font-semibold hover:bg-foreground/90 transition-colors">
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M1 6a5 5 0 005 5 5 5 0 004.9-4M11 6a5 5 0 00-5-5 5 5 0 00-4.9 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/><path d="M9 2l2 2-2 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
        Retry
      </button>
    )}
  </div>
);

// ─────────────────────────────────────────────
// MODAL SYSTEM
// ─────────────────────────────────────────────

type ModalType =
  | "create-project" | "edit-project" | "delete-project"
  | "create-meeting" | "edit-meeting" | "delete-meeting"
  | "invite-member" | "change-role" | "transfer-owner"
  | null;

const Modal = ({ type, onClose }: { type: ModalType; onClose: () => void }) => {
  const [value, setValue] = useState("");
  const [role, setRole] = useState("Editor");
  const [confirmed, setConfirmed] = useState(false);

  if (!type) return null;

  const overlay = (children: React.ReactNode, width = "max-w-md") => (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm" onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className={`w-full ${width} bg-card rounded-xl border border-border shadow-2xl`} onClick={e => e.stopPropagation()}>
        {children}
      </div>
    </div>
  );

  const Header = ({ title, desc }: { title: string; desc?: string }) => (
    <div className="px-6 py-5 border-b border-border flex items-start justify-between gap-4">
      <div>
        <h2 className="font-semibold text-foreground">{title}</h2>
        {desc && <p className="text-xs text-muted-foreground mt-0.5">{desc}</p>}
      </div>
      <button onClick={onClose} className="w-7 h-7 flex items-center justify-center rounded-md hover:bg-muted text-muted-foreground transition-colors shrink-0"><X className="w-4 h-4" /></button>
    </div>
  );

  const Footer = ({ primary, primaryDanger, onPrimary }: { primary: string; primaryDanger?: boolean; onPrimary: () => void }) => (
    <div className="px-6 py-4 border-t border-border flex items-center justify-end gap-2">
      <button onClick={onClose} className="px-4 py-2 rounded-md border border-border text-sm text-muted-foreground hover:bg-muted transition-colors">Cancel</button>
      <button onClick={onPrimary} className={`px-4 py-2 rounded-md text-sm font-semibold transition-colors ${primaryDanger ? "bg-red-600 text-white hover:bg-red-700" : "bg-foreground text-background hover:bg-foreground/90"}`}>{primary}</button>
    </div>
  );

  const Field = ({ label, children }: { label: string; children: React.ReactNode }) => (
    <div>
      <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block mb-1.5">{label}</label>
      {children}
    </div>
  );

  const inputCls = "w-full px-3 py-2 rounded-md border border-border bg-background text-sm focus:outline-none focus:ring-1 focus:ring-primary/50";

  // ── Create / Edit Project
  if (type === "create-project" || type === "edit-project") {
    const isEdit = type === "edit-project";
    return overlay(
      <>
        <Header title={isEdit ? "Edit Project" : "New Project"} desc={isEdit ? "Update project details." : "Create a new collaboration space."} />
        <div className="px-6 py-5 space-y-4">
          <Field label="Project Name"><input className={inputCls} placeholder="e.g. Q3 Launch" defaultValue={isEdit ? "Q3 Launch" : ""} /></Field>
          <Field label="Description"><textarea className={`${inputCls} resize-none`} rows={3} placeholder="What is this project about?" defaultValue={isEdit ? "End-to-end collaboration space for the Q3 product launch cycle." : ""} /></Field>
          <Field label="Visibility">
            <select className={inputCls}>
              <option>Private — invite only</option>
              <option>Internal — all workspace members</option>
            </select>
          </Field>
        </div>
        <Footer primary={isEdit ? "Save Changes" : "Create Project"} onPrimary={onClose} />
      </>
    );
  }

  // ── Delete Project
  if (type === "delete-project") {
    return overlay(
      <>
        <Header title="Delete Project" desc="This action cannot be undone." />
        <div className="px-6 py-5 space-y-4">
          <div className="rounded-lg bg-red-50 border border-red-200 p-4 text-sm text-red-800 leading-relaxed">
            All meetings, reports, tasks, and knowledge in <strong>Q3 Launch</strong> will be permanently deleted.
          </div>
          <Field label='Type "Q3 Launch" to confirm'>
            <input className={inputCls} value={value} onChange={e => setValue(e.target.value)} placeholder="Q3 Launch" />
          </Field>
        </div>
        <Footer primary="Delete Project" primaryDanger onPrimary={onClose} />
      </>
    );
  }

  // ── Create / Edit Meeting
  if (type === "create-meeting" || type === "edit-meeting") {
    const isEdit = type === "edit-meeting";
    return overlay(
      <>
        <Header title={isEdit ? "Edit Meeting" : "Schedule Meeting"} />
        <div className="px-6 py-5 space-y-4">
          <Field label="Title"><input className={inputCls} placeholder="e.g. Weekly Sync: Product & Design" defaultValue={isEdit ? "Weekly Sync: Product & Design" : ""} /></Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Date"><input type="date" className={inputCls} defaultValue="2024-10-22" /></Field>
            <Field label="Time"><input type="time" className={inputCls} defaultValue="14:00" /></Field>
          </div>
          <Field label="Duration">
            <select className={inputCls}>
              <option>30 minutes</option>
              <option selected>1 hour</option>
              <option>1.5 hours</option>
              <option>2 hours</option>
            </select>
          </Field>
          <Field label="Agenda / Description"><textarea className={`${inputCls} resize-none`} rows={3} placeholder="What will be covered?" /></Field>
        </div>
        <Footer primary={isEdit ? "Save Changes" : "Schedule"} onPrimary={onClose} />
      </>
    );
  }

  // ── Delete Meeting
  if (type === "delete-meeting") {
    return overlay(
      <>
        <Header title="Delete Meeting" desc="This will remove the meeting and its associated transcript." />
        <div className="px-6 py-5">
          <div className="rounded-lg bg-muted p-4 text-sm text-foreground">
            <p className="font-medium">Weekly Sync: Product & Design</p>
            <p className="text-muted-foreground text-xs mt-0.5">Today, 2:00 PM · 4 participants</p>
          </div>
        </div>
        <Footer primary="Delete Meeting" primaryDanger onPrimary={onClose} />
      </>
    );
  }

  // ── Invite Member
  if (type === "invite-member") {
    return overlay(
      <>
        <Header title="Invite Member" desc="They'll receive an email with a link to join." />
        <div className="px-6 py-5 space-y-4">
          <Field label="Email Address"><input className={inputCls} type="email" placeholder="colleague@company.com" /></Field>
          <Field label="Role">
            <div className="grid grid-cols-2 gap-2 mt-1">
              {["Editor", "Viewer"].map(r => (
                <button key={r} onClick={() => setRole(r)} className={`px-3 py-2.5 rounded-lg border text-sm font-medium text-left transition-colors ${role === r ? "border-foreground bg-foreground text-background" : "border-border text-muted-foreground hover:border-foreground/40"}`}>
                  <div className="font-semibold">{r}</div>
                  <div className={`text-[10px] mt-0.5 ${role === r ? "text-background/70" : "text-muted-foreground"}`}>{r === "Editor" ? "Can create & edit" : "Read-only access"}</div>
                </button>
              ))}
            </div>
          </Field>
          <Field label="Personal Message (optional)"><textarea className={`${inputCls} resize-none`} rows={2} placeholder="Add a note..." /></Field>
        </div>
        <Footer primary="Send Invite" onPrimary={onClose} />
      </>
    );
  }

  // ── Change Role
  if (type === "change-role") {
    return overlay(
      <>
        <Header title="Change Role" desc="Update Sarah Jenkins's access level." />
        <div className="px-6 py-5 space-y-3">
          {["Editor", "Viewer"].map(r => (
            <button key={r} onClick={() => setRole(r)} className={`w-full flex items-center justify-between px-4 py-3 rounded-lg border transition-colors ${role === r ? "border-foreground bg-muted" : "border-border hover:border-foreground/30"}`}>
              <div>
                <p className="text-sm font-semibold text-foreground">{r}</p>
                <p className="text-xs text-muted-foreground">{r === "Editor" ? "Can create meetings, reports, and tasks" : "Read-only — confirmed reports and knowledge base"}</p>
              </div>
              <div className={`w-4 h-4 rounded-full border-2 shrink-0 transition-colors ${role === r ? "border-foreground bg-foreground" : "border-muted-foreground"}`} />
            </button>
          ))}
        </div>
        <Footer primary="Update Role" onPrimary={onClose} />
      </>
    );
  }

  // ── Transfer Owner
  if (type === "transfer-owner") {
    return overlay(
      <>
        <Header title="Transfer Ownership" desc="You will lose owner privileges after transfer." />
        <div className="px-6 py-5 space-y-4">
          <div className="rounded-lg bg-amber-50 border border-amber-200 p-3 text-xs text-amber-800 leading-relaxed">
            After transfer, your role becomes <strong>Editor</strong>. Only the new owner can reverse this.
          </div>
          <Field label="Transfer to">
            <select className={inputCls}>
              <option>Sarah Jenkins (Editor)</option>
              <option>David Chen (Editor)</option>
              <option>Mina Park (Viewer)</option>
            </select>
          </Field>
          <Field label='Type "transfer" to confirm'>
            <input className={inputCls} value={value} onChange={e => setValue(e.target.value)} placeholder="transfer" />
          </Field>
        </div>
        <Footer primary="Transfer Ownership" primaryDanger onPrimary={onClose} />
      </>
    );
  }

  return null;
};

// Demo: modal launcher for testing all modal types
const ModalDemo = () => {
  const [activeModal, setActiveModal] = useState<ModalType>(null);
  const modals: { type: ModalType; label: string; group: string }[] = [
    { group: "Project", type: "create-project", label: "Create Project" },
    { group: "Project", type: "edit-project", label: "Edit Project" },
    { group: "Project", type: "delete-project", label: "Delete Project" },
    { group: "Meeting", type: "create-meeting", label: "Schedule Meeting" },
    { group: "Meeting", type: "edit-meeting", label: "Edit Meeting" },
    { group: "Meeting", type: "delete-meeting", label: "Delete Meeting" },
    { group: "Member", type: "invite-member", label: "Invite Member" },
    { group: "Member", type: "change-role", label: "Change Role" },
    { group: "Member", type: "transfer-owner", label: "Transfer Owner" },
  ];
  const groups = Array.from(new Set(modals.map(m => m.group)));
  return (
    <div className="p-8 max-w-2xl mx-auto space-y-8">
      <div>
        <h1 className="text-xl font-bold mb-1">Modal Library</h1>
        <p className="text-sm text-muted-foreground">All shared modals — click to preview</p>
      </div>
      {groups.map(g => (
        <div key={g}>
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">{g}</p>
          <div className="flex flex-wrap gap-2">
            {modals.filter(m => m.group === g).map(m => (
              <button key={m.type} onClick={() => setActiveModal(m.type)} className="px-4 py-2 rounded-md border border-border text-sm hover:bg-muted transition-colors">
                {m.label}
              </button>
            ))}
          </div>
        </div>
      ))}

      {/* States demo */}
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">UI States</p>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-card border border-border rounded-lg overflow-hidden">
            <p className="px-4 py-2 border-b border-border text-xs font-semibold text-muted-foreground">Empty</p>
            <EmptyState icon={<FileText className="w-5 h-5" />} title="No reports yet" desc="Confirmed meeting reports will appear here." action={<button className="px-3 py-1.5 text-xs rounded-md bg-foreground text-background font-medium">Schedule a meeting</button>} />
          </div>
          <div className="bg-card border border-border rounded-lg overflow-hidden">
            <p className="px-4 py-2 border-b border-border text-xs font-semibold text-muted-foreground">Loading</p>
            <LoadingState label="Fetching reports..." />
          </div>
          <div className="bg-card border border-border rounded-lg overflow-hidden">
            <p className="px-4 py-2 border-b border-border text-xs font-semibold text-muted-foreground">Error</p>
            <ErrorState title="Failed to load" desc="Could not reach the server." onRetry={() => {}} />
          </div>
          <div className="bg-card border border-border rounded-lg overflow-hidden">
            <p className="px-4 py-2 border-b border-border text-xs font-semibold text-muted-foreground">Empty (no action)</p>
            <EmptyState icon={<Users className="w-5 h-5" />} title="No members invited" desc="Invite teammates to start collaborating." />
          </div>
        </div>
      </div>

      <Modal type={activeModal} onClose={() => setActiveModal(null)} />
    </div>
  );
};

// ─────────────────────────────────────────────
// 17. Login / Sign In
// ─────────────────────────────────────────────
const LoginPage = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!email || !password) { setError("Please fill in all fields."); return; }
    setLoading(true);
    setTimeout(() => { setLoading(false); navigate("/spaces"); }, 1200);
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Left — Brand panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-foreground flex-col justify-between p-12">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <span className="text-white font-bold text-lg">MeetingMind</span>
        </div>
        <div className="space-y-6">
          <blockquote className="text-white/80 text-xl leading-relaxed font-light">
            "Every decision we make in meetings deserves to be remembered, acted on, and built upon."
          </blockquote>
          <div className="flex flex-col gap-4">
            {[
              { icon: <Mic className="w-4 h-4" />, text: "Real-time transcription with speaker attribution" },
              { icon: <Sparkles className="w-4 h-4" />, text: "AI-generated reports, decisions, and task extraction" },
              { icon: <Library className="w-4 h-4" />, text: "Project knowledge base built automatically from meetings" },
            ].map(f => (
              <div key={f.text} className="flex items-center gap-3 text-white/60 text-sm">
                <div className="w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center shrink-0">{f.icon}</div>
                {f.text}
              </div>
            ))}
          </div>
        </div>
        <p className="text-white/30 text-xs">© 2024 MeetingMind. All rights reserved.</p>
      </div>

      {/* Right — Form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-sm space-y-7">
          <div>
            <div className="lg:hidden flex items-center gap-2 mb-8">
              <div className="w-7 h-7 rounded-lg bg-foreground flex items-center justify-center"><Sparkles className="w-3.5 h-3.5 text-background" /></div>
              <span className="font-bold">MeetingMind</span>
            </div>
            <h1 className="text-2xl font-bold text-foreground">Welcome back</h1>
            <p className="text-sm text-muted-foreground mt-1">Sign in to your workspace</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block mb-1.5">Work Email</label>
              <input
                type="email" value={email} onChange={e => setEmail(e.target.value)}
                placeholder="alex@company.com"
                className="w-full px-3 py-2.5 rounded-lg border border-border bg-card text-sm focus:outline-none focus:ring-1 focus:ring-primary/50 transition-all"
              />
            </div>
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Password</label>
                <button type="button" className="text-xs text-primary hover:underline">Forgot password?</button>
              </div>
              <input
                type="password" value={password} onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-3 py-2.5 rounded-lg border border-border bg-card text-sm focus:outline-none focus:ring-1 focus:ring-primary/50 transition-all"
              />
            </div>
            {error && <p className="text-xs text-red-500 bg-red-50 border border-red-200 rounded-lg px-3 py-2">{error}</p>}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 rounded-lg bg-foreground text-background text-sm font-semibold hover:bg-foreground/90 transition-colors disabled:opacity-60 flex items-center justify-center gap-2"
            >
              {loading ? <><div className="w-4 h-4 border-2 border-background/30 border-t-background rounded-full animate-spin" /> Signing in...</> : "Sign In"}
            </button>
          </form>

          <div className="relative">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-border" /></div>
            <div className="relative flex justify-center"><span className="bg-background px-3 text-xs text-muted-foreground">or continue with</span></div>
          </div>

          <button className="w-full py-2.5 rounded-lg border border-border text-sm font-medium flex items-center justify-center gap-2.5 hover:bg-muted transition-colors">
            <svg width="16" height="16" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
            Continue with Google
          </button>

          <p className="text-center text-xs text-muted-foreground">
            Don't have an account? <button onClick={() => navigate("/spaces")} className="text-foreground font-semibold hover:underline">Request access</button>
          </p>
        </div>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────
// 18. Project AI — full page with citations
// ─────────────────────────────────────────────
type AIMessage = { role: "user" | "assistant"; text: string; sources?: { label: string; type: "report" | "doc" | "term" }[]; noEvidence?: boolean };

const ProjectAIPage = () => {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<AIMessage[]>([
    {
      role: "assistant",
      text: "Hi! I'm the Q3 Launch Project AI. I can answer questions based on **confirmed meeting reports**, **official documents**, and the **knowledge base** for this project. Ask me anything.",
      sources: [],
    },
  ]);
  const bottomRef = useRef<HTMLDivElement>(null);

  const suggestions = [
    "What decisions were made about the JWT auth flow?",
    "Who is responsible for the design system update?",
    "What is the current task completion rate?",
    "Summarize last week's architecture sync",
  ];

  const send = (text?: string) => {
    const q = (text ?? input).trim();
    if (!q) return;
    setInput("");
    const noEvidence = q.toLowerCase().includes("budget") || q.toLowerCase().includes("roadmap 2025");
    const response: AIMessage = noEvidence
      ? {
          role: "assistant",
          text: "I couldn't find any relevant information in the authorized knowledge base for this question.",
          noEvidence: true,
        }
      : {
          role: "assistant",
          text: q.toLowerCase().includes("jwt")
            ? "Based on the **Architecture Sync** report, the team decided to implement a **silent re-authentication** flow when the refresh token expires. Users will only see an interruption after **24 hours of inactivity**. Sarah Jenkins is responsible for updating the design to include a timeout screen."
            : q.toLowerCase().includes("task")
            ? "According to the **Project Activity** data, **24 out of 32 tasks** are complete (75%). The two highest-priority open tasks are the JWT auth mockups and the silent re-auth middleware implementation."
            : "Based on confirmed meeting reports for the Q3 Launch project, the team is currently focused on finalizing the auth flow design and ensuring the design system is updated with the new button variants before the sprint begins.",
          sources: [
            { label: "Architecture Sync Report", type: "report" },
            { label: "PRD v2", type: "doc" },
            { label: "JWT (Term)", type: "term" },
          ],
        };

    setMessages(prev => [...prev, { role: "user", text: q }, response]);
    setTimeout(() => bottomRef.current?.scrollIntoView({ behavior: "smooth" }), 50);
  };

  const sourceStyle: Record<string, string> = {
    report: "bg-blue-50 text-blue-700 border-blue-200",
    doc: "bg-violet-50 text-violet-700 border-violet-200",
    term: "bg-amber-50 text-amber-700 border-amber-200",
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="px-6 py-4 border-b border-border bg-card shrink-0 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-primary" />
          </div>
          <div>
            <h2 className="font-semibold text-sm">Project AI</h2>
            <p className="text-[10px] text-muted-foreground">Searches confirmed reports & official knowledge only</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground border border-border rounded-full px-2.5 py-1">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
          Authorized sources only
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto custom-scrollbar px-6 py-6 space-y-6">
        {messages.map((m, i) => (
          <div key={i} className={`flex gap-3 ${m.role === "user" ? "flex-row-reverse" : ""}`}>
            {m.role === "assistant" && (
              <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                <Sparkles className="w-3.5 h-3.5 text-primary" />
              </div>
            )}
            <div className={`max-w-[75%] space-y-2 ${m.role === "user" ? "items-end flex flex-col" : ""}`}>
              {m.noEvidence ? (
                <div className="rounded-xl px-4 py-3 border border-dashed border-border bg-muted/30 text-sm text-muted-foreground flex items-start gap-2.5">
                  <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-muted-foreground/60" />
                  <div>
                    <p className="font-medium text-foreground text-xs mb-0.5">No evidence found</p>
                    <p className="text-xs leading-relaxed">{m.text}</p>
                  </div>
                </div>
              ) : (
                <div className={`rounded-xl px-4 py-3 text-sm leading-relaxed ${m.role === "user" ? "bg-foreground text-background rounded-tr-sm" : "bg-card border border-border text-foreground rounded-tl-sm"}`}>
                  {m.text.split("**").map((chunk, ci) => ci % 2 === 1 ? <strong key={ci}>{chunk}</strong> : chunk)}
                </div>
              )}
              {m.sources && m.sources.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pl-1">
                  <span className="text-[10px] text-muted-foreground self-center">Sources:</span>
                  {m.sources.map(s => (
                    <span key={s.label} className={`text-[10px] font-medium px-2 py-0.5 rounded-full border ${sourceStyle[s.type]}`}>{s.label}</span>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
        {messages.length === 1 && (
          <div className="space-y-2">
            <p className="text-xs text-muted-foreground font-medium">Suggested questions</p>
            <div className="grid grid-cols-1 gap-2 max-w-lg">
              {suggestions.map(s => (
                <button key={s} onClick={() => send(s)} className="text-left px-4 py-2.5 rounded-lg border border-border bg-card hover:bg-muted/50 text-sm text-foreground transition-colors">
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="px-6 py-4 border-t border-border bg-card shrink-0">
        <div className="flex gap-2">
          <input
            value={input} onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === "Enter" && send()}
            placeholder="Ask about this project... (try 'budget' for no-evidence state)"
            className="flex-1 px-4 py-2.5 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-1 focus:ring-primary/50"
          />
          <button onClick={() => send()} className="px-4 py-2.5 bg-primary text-white rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors">Send</button>
        </div>
        <p className="text-[10px] text-muted-foreground mt-2 text-center">AI answers are based only on confirmed project knowledge. Always verify critical decisions.</p>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────
// 19. Meeting Report — enhanced with workflow states
// ─────────────────────────────────────────────
type ReportStatus = "uninitialized" | "generating" | "draft" | "editing" | "confirmed";

const MeetingReport = () => {
  const [status, setStatus] = useState<ReportStatus>("uninitialized");
  const [editMode, setEditMode] = useState(false);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [summaryText, setSummaryText] = useState(
    "The team aligned on the JWT auth flow for the Q3 launch. Key decisions included handling silent re-authentication for expired refresh tokens and defining a 24-hour idle timeout. Sarah Jenkins will update the design system with a timeout screen and a new outlined button variant, both treated as P1 priority."
  );
  const [extractedTasks, setExtractedTasks] = useState([
    { id: 1, title: "Design timeout screen matching existing error state patterns", assignee: "Sarah Jenkins", added: false },
    { id: 2, title: "Add outlined button variant to design system (P1)", assignee: "Sarah Jenkins", added: false },
    { id: 3, title: "Review final design spec for backend JWT implementation", assignee: "David Chen", added: false },
  ]);

  const startGeneration = () => {
    setStatus("generating");
    setTimeout(() => setStatus("draft"), 2000);
  };

  if (status === "uninitialized") {
    return (
      <div className="flex flex-col items-center justify-center h-full py-24 px-6 text-center bg-card border border-border rounded-xl">
        <div className="w-14 h-14 rounded-2xl bg-emerald-50 flex items-center justify-center mb-5 border border-emerald-200">
          <FileText className="w-7 h-7 text-emerald-600" />
        </div>
        <h1 className="text-xl font-bold text-foreground mb-2">Transcript is Ready</h1>
        <p className="text-sm text-muted-foreground max-w-sm leading-relaxed mb-8">The meeting transcript has been processed successfully. You can now generate the AI meeting report.</p>
        <button onClick={startGeneration} className="px-5 py-2.5 rounded-lg bg-foreground text-background text-sm font-medium hover:bg-foreground/90 transition-colors flex items-center gap-2">
          <Sparkles className="w-4 h-4" /> Generate AI Report
        </button>
      </div>
    );
  }

  if (status === "generating") {
    return (
      <div className="flex flex-col items-center justify-center h-full py-24 px-6 text-center bg-card border border-border rounded-xl">
        <div className="w-14 h-14 rounded-2xl bg-muted flex items-center justify-center mb-5 animate-pulse">
          <Sparkles className="w-7 h-7 text-primary" />
        </div>
        <h1 className="text-xl font-bold text-foreground mb-2">Generating Report...</h1>
        <p className="text-sm text-muted-foreground max-w-sm leading-relaxed mb-8">Analyzing the transcript to extract summary, decisions, and task candidates.</p>
        <div className="w-48 h-1.5 bg-muted rounded-full overflow-hidden">
          <div className="h-full bg-primary rounded-full w-2/3 animate-[pulse_1.5s_ease-in-out_infinite]"></div>
        </div>
      </div>
    );
  }

  const statusConfig: Record<Exclude<ReportStatus, "uninitialized" | "generating">, { label: string; color: string; bg: string; border: string; desc: string }> = {
    draft:     { label: "Candidate",  color: "text-amber-700",   bg: "bg-amber-50",   border: "border-amber-200", desc: "AI-generated candidate — review before saving" },
    editing:   { label: "Draft",      color: "text-blue-700",    bg: "bg-blue-50",    border: "border-blue-200",  desc: "Draft — under review and editing" },
    confirmed: { label: "Confirmed",  color: "text-emerald-700", bg: "bg-emerald-50", border: "border-emerald-200", desc: "Official Report — added to project knowledge base" },
  };

  const sc = statusConfig[status as Exclude<ReportStatus, "uninitialized" | "generating">];

  const decisions = [
    { id: 1, text: "Silent re-authentication flow when refresh token expires; user sees interruption only after 24h idle.", accepted: true },
    { id: 2, text: "Outlined button variant to be added to design system as P1 before auth screen implementation.", accepted: true },
    { id: 3, text: "Timeout/error screen design to follow existing error state patterns.", accepted: false },
  ];

  const addedCount = extractedTasks.filter(t => t.added).length;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {showConfirmDialog && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-card border border-border rounded-xl shadow-xl w-full max-w-md overflow-hidden flex flex-col">
            <div className="p-6 pb-4">
              <h3 className="text-lg font-bold text-foreground mb-2">Confirm Report</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Are you sure you want to confirm this report? Once confirmed, it will be added to the official project knowledge base as a finalized record.
              </p>
            </div>
            <div className="p-4 bg-muted/30 border-t border-border flex items-center justify-end gap-3">
              <button 
                onClick={() => setShowConfirmDialog(false)} 
                className="px-4 py-2 rounded-md text-sm font-medium hover:bg-muted text-foreground transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={() => { setStatus("confirmed"); setEditMode(false); setShowConfirmDialog(false); }} 
                className="px-4 py-2 rounded-md bg-emerald-600 text-white text-sm font-medium hover:bg-emerald-700 transition-colors"
              >
                Confirm Report
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="lg:col-span-2 space-y-5">
        {/* Status bar */}
        <div className={`flex items-center justify-between rounded-lg px-5 py-3 border ${sc.bg} ${sc.border}`}>
          <div className="flex items-center gap-3">
            <span className={`text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border ${sc.bg} ${sc.border} ${sc.color}`}>{sc.label}</span>
            <span className={`text-sm ${sc.color}`}>{sc.desc}</span>
          </div>
          <div className="flex items-center gap-2">
            {status === "draft" && (
              <><button onClick={() => { setStatus("editing"); setEditMode(true); }} className="px-3 py-1.5 rounded-md border border-blue-300 text-blue-700 bg-white text-xs font-semibold hover:bg-blue-50 transition-colors">Start Review</button>
              <button onClick={() => setShowConfirmDialog(true)} className="px-3 py-1.5 rounded-md bg-foreground text-background text-xs font-semibold hover:bg-foreground/90 transition-colors">Quick Confirm</button></>
            )}
            {status === "editing" && (
              <><button onClick={() => setEditMode(p => !p)} className="px-3 py-1.5 rounded-md border border-border text-xs font-semibold hover:bg-muted transition-colors">{editMode ? "Preview" : "Edit"}</button>
              <button onClick={() => setShowConfirmDialog(true)} className="px-3 py-1.5 rounded-md bg-foreground text-background text-xs font-semibold hover:bg-foreground/90 transition-colors">Confirm Report</button></>
            )}
            {status === "confirmed" && (
              <button onClick={() => setStatus("editing")} className="px-3 py-1.5 rounded-md border border-border text-xs text-muted-foreground hover:bg-muted transition-colors">Reopen for editing</button>
            )}
          </div>
        </div>

        {/* Status stepper */}
        <div className="flex items-center gap-2">
          {(["draft","editing","confirmed"] as Exclude<ReportStatus, "uninitialized"| "generating">[]).map((s, i) => {
            const past = ["draft","editing","confirmed"].indexOf(status) >= i;
            return (
              <React.Fragment key={s}>
                <div className={`flex items-center gap-1.5 ${past ? "" : "opacity-40"}`}>
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${past ? "bg-foreground text-background" : "bg-muted text-muted-foreground"}`}>{i+1}</div>
                  <span className="text-xs font-medium capitalize text-foreground">{statusConfig[s].label}</span>
                </div>
                {i < 2 && <div className={`flex-1 h-px ${past && status !== (["draft","editing","confirmed"][i] as ReportStatus) ? "bg-foreground" : "bg-border"}`} />}
              </React.Fragment>
            );
          })}
        </div>

        {/* Summary */}
        <div className="bg-card border border-border rounded-lg p-6 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-foreground">Meeting Summary</h3>
            {status === "editing" && (
              <button onClick={() => setEditMode(p => !p)} className="text-xs text-primary hover:underline">{editMode ? "Preview" : "Edit"}</button>
            )}
          </div>
          {editMode && status === "editing" ? (
            <textarea value={summaryText} onChange={e => setSummaryText(e.target.value)} rows={6} className="w-full px-3 py-2 rounded-md border border-border bg-background text-sm focus:outline-none focus:ring-1 focus:ring-primary/50 resize-none leading-relaxed" />
        ) : (
          <p className="text-sm text-foreground/80 leading-relaxed">{summaryText}</p>
        )}
      </div>

      {/* Key Decisions */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="font-semibold text-foreground mb-4">Key Decisions</h3>
        <div className="space-y-3">
          {decisions.map((d, i) => (
            <div key={d.id} className={`flex gap-3 p-3 rounded-lg border ${d.accepted ? "border-emerald-200 bg-emerald-50" : "border-border bg-muted/30"}`}>
              <div className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 ${d.accepted ? "bg-emerald-500 text-white" : "bg-muted-foreground/20 text-muted-foreground"}`}>{i + 1}</div>
              <p className="text-sm text-foreground/80 flex-1 leading-relaxed">{d.text}</p>
              {!d.accepted && status !== "confirmed" && (
                <span className="text-[10px] font-medium text-muted-foreground border border-border bg-background rounded px-1.5 py-0.5 shrink-0 self-start">Pending</span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Task Extraction */}
      <div className="bg-card border border-border rounded-lg overflow-hidden">
        <div className="px-5 py-4 border-b border-border flex items-center justify-between">
          <h3 className="font-semibold">Extracted Tasks</h3>
          <button
            disabled={addedCount === 0}
            className={`text-xs font-semibold px-3 py-1.5 rounded-md transition-colors ${addedCount > 0 ? "bg-foreground text-background hover:bg-foreground/90" : "bg-muted text-muted-foreground cursor-not-allowed"}`}
          >
            Add {addedCount > 0 ? addedCount : ""} to Board
          </button>
        </div>
        <div className="divide-y divide-border">
          {extractedTasks.map(task => (
            <div
              key={task.id}
              onClick={() => setExtractedTasks(prev => prev.map(t => t.id === task.id ? { ...t, added: !t.added } : t))}
              className={`flex items-center gap-3 px-5 py-3.5 cursor-pointer transition-colors ${task.added ? "bg-primary/5" : "hover:bg-muted/30"}`}
            >
              <div className={`w-4 h-4 rounded border-2 flex items-center justify-center shrink-0 transition-colors ${task.added ? "bg-primary border-primary" : "border-muted-foreground/40"}`}>
                {task.added && <span className="text-white text-[9px] font-bold">✓</span>}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-foreground truncate">{task.title}</p>
                <p className="text-xs text-muted-foreground">→ {task.assignee}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      </div>

      {/* Right AI Edit Panel */}
      <div className="lg:col-span-1 border border-border rounded-lg bg-card flex flex-col min-h-[500px] h-fit">
        <div className="p-4 border-b border-border bg-muted/30">
          <h3 className="font-semibold text-sm flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-primary" /> AI Editing Assistant
          </h3>
          <p className="text-xs text-muted-foreground mt-1">Ask AI to refine the text, extract tasks, or reformat.</p>
        </div>
        
        <div className="flex-1 p-4 overflow-y-auto space-y-4">
          {status !== "confirmed" ? (
            <>
              <div className="bg-muted px-4 py-3 rounded-2xl rounded-tl-sm text-sm text-foreground">
                How would you like to edit this report? For example:
                <ul className="mt-2 space-y-1 text-muted-foreground text-xs list-disc pl-4">
                  <li>Make the summary more concise</li>
                  <li>Extract technical requirements</li>
                  <li>Format action items as a table</li>
                </ul>
              </div>

              <div className="flex justify-end mt-4">
                <div className="bg-foreground text-background px-4 py-3 rounded-2xl rounded-tr-sm text-sm max-w-[90%]">
                  Extract technical requirements from the summary.
                </div>
              </div>

              <div className="bg-muted p-4 rounded-2xl rounded-tl-sm text-sm text-foreground space-y-4">
                <p>Here are the technical requirements extracted from the summary:</p>
                <div className="bg-background border border-border p-3 rounded-lg text-xs leading-relaxed space-y-2">
                  <p><strong>Technical Requirements:</strong></p>
                  <ul className="list-disc pl-4 space-y-1">
                    <li>Implement silent re-authentication for expired refresh tokens.</li>
                    <li>Configure a 24-hour idle timeout for user sessions.</li>
                    <li>Update design system with a new outlined button variant (P1).</li>
                    <li>Design timeout screen to match existing error state patterns.</li>
                  </ul>
                </div>
                <div className="flex gap-2 justify-end">
                  <button className="px-3 py-1.5 rounded-md border border-border text-xs font-semibold hover:bg-muted transition-colors text-muted-foreground">
                    Cancel
                  </button>
                  <button className="px-3 py-1.5 rounded-md bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 transition-colors">
                    Apply to Report
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="text-sm text-muted-foreground text-center mt-10">
              <ShieldAlert className="w-8 h-8 mx-auto mb-2 opacity-50" />
              This report is confirmed and cannot be edited.
            </div>
          )}
        </div>

        {status !== "confirmed" && (
          <div className="p-3 border-t border-border bg-card">
            <div className="relative">
              <input 
                type="text" 
                placeholder="Ask AI to edit..."
                className="w-full bg-muted border-none rounded-xl pl-4 pr-10 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary/50 transition-all"
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-md bg-foreground hover:bg-foreground/90 text-background flex items-center justify-center transition-colors">
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────
// 20. Permission Denied
// ─────────────────────────────────────────────
const PermissionDenied = ({ type = "project" }: { type?: "project" | "meeting" | "report" }) => {
  const navigate = useNavigate();
  const config = {
    project: { title: "Access Denied", desc: "You don't have permission to view this project. Contact the project owner to request access.", back: "Go to Workspaces", backTo: "/spaces" },
    meeting:  { title: "Meeting Restricted", desc: "This meeting is not accessible with your current role. Only authorized members can view transcripts and reports.", back: "Back to Meetings", backTo: -1 },
    report:   { title: "Report Not Available", desc: "This report hasn't been confirmed yet, or you don't have permission to view draft reports.", back: "Back to Overview", backTo: -1 },
  }[type];

  return (
    <div className="flex flex-col items-center justify-center h-full py-24 px-6 text-center">
      <div className="w-14 h-14 rounded-2xl bg-muted flex items-center justify-center mb-5">
        <ShieldAlert className="w-7 h-7 text-muted-foreground" />
      </div>
      <h1 className="text-xl font-bold text-foreground mb-2">{config.title}</h1>
      <p className="text-sm text-muted-foreground max-w-sm leading-relaxed mb-8">{config.desc}</p>
      <div className="flex items-center gap-3">
        <button
          onClick={() => typeof config.backTo === "string" ? navigate(config.backTo) : navigate(-1)}
          className="px-5 py-2.5 rounded-lg border border-border text-sm font-medium hover:bg-muted transition-colors"
        >
          {config.back}
        </button>
        <button className="px-5 py-2.5 rounded-lg bg-foreground text-background text-sm font-medium hover:bg-foreground/90 transition-colors">
          Request Access
        </button>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────
// 21. Account Security — sessions
// ─────────────────────────────────────────────
const AccountSecurity = () => {
  const [sessions, setSessions] = useState([
    { id: 1, device: "Chrome on macOS", location: "Seoul, KR", lastActive: "Now — current session", current: true, icon: "🖥" },
    { id: 2, device: "Safari on iPhone 15", location: "Seoul, KR", lastActive: "2 hours ago", current: false, icon: "📱" },
    { id: 3, device: "Chrome on Windows", location: "Busan, KR", lastActive: "Yesterday, 3:42 PM", current: false, icon: "🖥" },
    { id: 4, device: "MeetingMind Mobile (Android)", location: "Seoul, KR", lastActive: "Oct 18, 2024", current: false, icon: "📱" },
  ]);
  const [revokeAll, setRevokeAll] = useState(false);

  const revoke = (id: number) => setSessions(prev => prev.filter(s => s.id === id && s.current ? true : s.id !== id));

  return (
    <div className="space-y-6">
      <div className="bg-card border border-border rounded-lg overflow-hidden">
        <div className="px-5 py-4 border-b border-border flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-sm">Active Sessions</h3>
            <p className="text-xs text-muted-foreground mt-0.5">{sessions.length} devices signed in</p>
          </div>
          {!revokeAll && sessions.filter(s => !s.current).length > 0 && (
            <button onClick={() => { setRevokeAll(true); setSessions(prev => prev.filter(s => s.current)); }} className="text-xs font-semibold text-red-600 hover:text-red-700 transition-colors">
              Sign out all other devices
            </button>
          )}
        </div>
        <div className="divide-y divide-border">
          {sessions.map(s => (
            <div key={s.id} className="px-5 py-4 flex items-center gap-4">
              <div className="text-2xl shrink-0">{s.icon}</div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-medium text-foreground truncate">{s.device}</p>
                  {s.current && <span className="text-[9px] font-bold uppercase tracking-wider bg-emerald-100 text-emerald-700 px-1.5 py-0.5 rounded-full shrink-0">Current</span>}
                </div>
                <p className="text-xs text-muted-foreground">{s.location} · {s.lastActive}</p>
              </div>
              {!s.current && (
                <button onClick={() => revoke(s.id)} className="text-xs text-muted-foreground hover:text-red-500 border border-border hover:border-red-300 px-2.5 py-1 rounded-md transition-colors shrink-0">
                  Revoke
                </button>
              )}
            </div>
          ))}
        </div>
        {revokeAll && (
          <div className="px-5 py-3 bg-emerald-50 border-t border-emerald-200 text-xs text-emerald-700 font-medium">
            All other sessions have been signed out.
          </div>
        )}
      </div>
    </div>
  );
};

const PlaceholderPage = ({ title }: { title: string }) => (
  <div className="p-8 flex flex-col items-center justify-center h-full text-center">
    <div className="w-12 h-12 bg-muted rounded flex items-center justify-center mb-4">
      <Activity className="w-6 h-6 text-muted-foreground" />
    </div>
    <h2 className="text-lg font-semibold mb-2">{title}</h2>
    <p className="text-sm text-muted-foreground max-w-sm">This screen is part of the 21-page architecture but is currently a placeholder awaiting detailed implementation.</p>
  </div>
);

// --- Router Setup ---

const router = createBrowserRouter([
  { path: "/", Component: LandingPage },
  { path: "/login", Component: LoginPage },
  { path: "/meeting-access", Component: MeetingAccess },
  { path: "/spaces", Component: WorkspaceHome },
  {
    path: "/spaces/:spaceId",
    Component: AppShell,
    children: [
      { index: true, Component: ProjectHome },
      { path: "meetings", Component: MeetingList },
      {
        path: "meetings/:meetingId",
        Component: MeetingContextLayout,
        children: [
          { index: true, Component: MeetingOverview },
          { path: "transcript", Component: MeetingTranscript },
          { path: "participants", Component: MeetingParticipants },
          { path: "report", Component: MeetingReport },
          { path: "tasks", Component: MeetingTaskCandidates },
          { path: "ai", Component: MeetingAIChat },
        ]
      },
      { path: "tasks", Component: ProjectTasks },
      { path: "knowledge", Component: ProjectKnowledge },
      { path: "ai", Component: ProjectAIPage },
      { path: "calendar", Component: ProjectCalendar },
      { path: "members", Component: ProjectMembers },
      { path: "terms", Component: TermsDictionary },
      { path: "settings", Component: ProjectSettings },
      { path: "denied", Component: () => <PermissionDenied type="project" /> },
      { path: "ui", Component: ModalDemo },
    ],
  },
  { path: "/spaces/:spaceId/meetings/:meetingId/live/prejoin", Component: PrejoinRoom },
  { path: "/spaces/:spaceId/meetings/:meetingId/live", Component: LiveMeeting },
  { path: "/space-invitations/:spaceId/:invitationId", Component: InvitationResponse },
  { path: "/settings", Component: AccountSettings },
  { path: "/denied", Component: () => <PermissionDenied type="project" /> },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
