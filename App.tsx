import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { HashRouter, Routes, Route, Link, useNavigate, useParams, useLocation, Navigate } from 'react-router-dom';
import { 
  Trophy, 
  Users, 
  Play, 
  BarChart3, 
  Search, 
  UserCircle, 
  Sparkles, 
  RefreshCw,
  PlusCircle,
  UserPlus,
  Copy,
  Upload,
  Camera,
  Timer,
  ClipboardList,
  ChevronRight,
  ChevronLeft,
  TrendingUp,
  AlertCircle,
  Share2,
  Check,
  Medal,
  LayoutList,
  Mail,
  X,
  Send,
  Radio,
  Activity,
  Maximize2,
  ArrowUpRight,
  History,
  Calendar,
  ExternalLink,
  ArrowUp,
  ArrowDown,
  ArrowUpDown,
  Star,
  Edit2,
  Save,
  Menu,
  Settings,
  Trash2,
  Shuffle,
  UserMinus,
  UserCheck,
  ShieldCheck,
  Clock,
  Skull,
  Globe,
  Info
} from 'lucide-react';
import { Player, FantasyTeam, League, DraftState, Position, BoxScore } from './types';
import { INITIAL_PLAYER_POOL, MAX_ROUNDS, SELECTION_SUNDAY_DATE } from './constants';
import { Button } from './components/Button';
import { getDraftAdvice, simulateTournamentProgress, getNCAAScores, GameScore } from './geminiService';

// --- Utility Functions ---
const generateTournamentId = () => Math.random().toString(36).substring(2, 8).toUpperCase();

// --- Countdown Component ---
const SelectionCountdown = () => {
  const [timeLeft, setTimeLeft] = useState<{ days: number; hours: number; minutes: number; seconds: number } | null>(null);

  useEffect(() => {
    const target = new Date(SELECTION_SUNDAY_DATE).getTime();
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const difference = target - now;

      if (difference <= 0) {
        clearInterval(interval);
        setTimeLeft(null);
      } else {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000)
        });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  if (!timeLeft) return (
    <div className="bg-orange-600/20 border border-orange-500/30 rounded-2xl px-6 py-3 text-orange-500 font-black uppercase text-sm animate-pulse backdrop-blur-md">
      Tournament Live - Selection Complete
    </div>
  );

  return (
    <div className="flex flex-col items-center gap-2">
      <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.2em] drop-shadow-md">Selection Sunday 2026 Countdown</p>
      <div className="flex gap-4">
        {[
          { label: 'Days', val: timeLeft.days },
          { label: 'Hrs', val: timeLeft.hours },
          { label: 'Min', val: timeLeft.minutes },
          { label: 'Sec', val: timeLeft.seconds }
        ].map((unit, i) => (
          <div key={i} className="flex flex-col items-center">
            <div className="bg-slate-900/80 border border-slate-700/50 backdrop-blur-md rounded-xl w-14 h-14 flex items-center justify-center shadow-xl">
              <span className="text-xl font-black text-orange-500 font-mono">{unit.val.toString().padStart(2, '0')}</span>
            </div>
            <span className="text-[8px] font-bold text-slate-300 uppercase mt-1 drop-shadow-md">{unit.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

// --- Navbar ---
const Navbar = ({ activeLeague }: { activeLeague?: League }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  // Close menu on route change
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  // If on home page, show a minimal navbar to focus on the landing content
  const navLinks = (activeLeague && !isHomePage) ? [
    { to: `/league/${activeLeague.id}/my-tournament`, label: 'My Tournament', icon: Users },
    { to: `/league/${activeLeague.id}/scoreboard`, label: 'Scoreboard', icon: BarChart3 },
    { to: `/league/${activeLeague.id}/my-team`, label: 'My Team', icon: ClipboardList },
    { to: `/league/${activeLeague.id}/draft`, label: 'Draft Room', icon: Play },
    { to: `/league/${activeLeague.id}/players`, label: 'Scouting', icon: Search },
    { to: `/ncaa-scores`, label: 'NCAA Scores', icon: Activity },
    { to: `/league/${activeLeague.id}/manager`, label: 'Manager', icon: Settings },
  ] : [
    { to: `/ncaa-scores`, label: 'NCAA Scores', icon: Activity },
  ];

  return (
    <nav className="bg-slate-900 border-b border-slate-800 sticky top-0 z-50 w-full">
      <div className="w-full px-4 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between h-16 gap-6">
          <Link to="/" className="flex items-center gap-2 shrink-0 group">
            <div className="bg-orange-600 p-1.5 rounded-lg group-hover:scale-110 transition-transform">
              <Trophy className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-extrabold tracking-tight text-white uppercase hidden sm:block">MARCH MADNESS MANAGER</span>
            <span className="text-xl font-extrabold tracking-tight text-white uppercase sm:hidden">MMM</span>
          </Link>
          
          {/* Desktop Nav */}
          <div className="hidden lg:flex flex-1 items-center space-x-8 overflow-x-auto no-scrollbar">
            {navLinks.map((link) => (
              <Link 
                key={link.to}
                to={link.to} 
                className={`transition-colors flex items-center gap-2 text-sm font-bold whitespace-nowrap ${
                  location.pathname === link.to ? 'text-orange-500' : 'text-slate-300 hover:text-orange-500'
                }`}
              >
                <link.icon className="w-4 h-4" /> {link.label}
              </Link>
            ))}
          </div>
          
          <div className="flex items-center gap-4 shrink-0 pl-4 lg:border-l lg:border-slate-800">
            <button className="text-slate-400 hover:text-white hidden sm:block"><UserCircle className="w-6 h-6" /></button>
            {/* Hamburger Toggle */}
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 text-slate-400 hover:text-white focus:outline-none"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMenuOpen && (
        <div className="lg:hidden absolute top-16 left-0 w-full bg-slate-900 border-b border-slate-800 animate-in slide-in-from-top duration-200 z-50">
          <div className="flex flex-col p-4 space-y-1">
            {navLinks.map((link) => (
              <Link 
                key={link.to}
                to={link.to} 
                className={`flex items-center gap-3 p-4 rounded-xl font-bold text-base transition-colors ${
                  location.pathname === link.to 
                    ? 'bg-orange-600/10 text-orange-500' 
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <link.icon className="w-5 h-5" /> {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

const LandingPage = ({ activeLeagueId }: { activeLeagueId: string | null }) => (
  <div className="relative min-h-[calc(100vh-64px)] flex flex-col items-center justify-center p-6 text-center space-y-12 overflow-hidden">
    <div className="absolute inset-0 z-0 select-none pointer-events-none">
        <video 
            autoPlay 
            loop 
            muted 
            playsInline 
            className="w-full h-full object-cover blur-[6px] scale-110 opacity-50"
        >
            <source src="https://assets.mixkit.co/videos/preview/mixkit-basketball-player-dribbling-in-a-court-43896-large.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-slate-950/85" />
    </div>

    <div className="relative z-10 flex flex-col items-center gap-12 w-full max-w-4xl animate-in fade-in zoom-in-95 duration-700">
        <SelectionCountdown />
        
        <div className="space-y-6 max-w-3xl">
            <h1 className="text-5xl md:text-8xl font-black text-white leading-[0.9] tracking-tight drop-shadow-2xl">
                CREATE YOUR ONE SHINING <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-orange-600">MOMENT!</span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-200 font-medium drop-shadow-lg max-w-2xl mx-auto leading-relaxed">
                The premier fantasy basketball experience for NCAA March Madness 2026. Scout scoring leaders, draft your squad, and track every bucket in real-time.
            </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-2xl pt-4">
            <Link to="/create-tournament" className="w-full block group">
                <Button variant="primary" fullWidth className="h-20 md:h-24 text-xl md:text-2xl flex items-center justify-center gap-3 shadow-2xl shadow-orange-600/30 border border-orange-500/50 group-hover:scale-105 transition-all duration-300">
                <PlusCircle className="w-8 h-8" /> Create Tournament
                </Button>
            </Link>
            <Link to="/create-team" className="w-full block group">
                <Button variant="secondary" fullWidth className="h-20 md:h-24 text-xl md:text-2xl flex items-center justify-center gap-3 bg-slate-800/80 backdrop-blur-md border border-slate-600/50 hover:bg-slate-700/80 group-hover:scale-105 transition-all duration-300">
                <UserPlus className="w-8 h-8" /> Join Tournament
                </Button>
            </Link>
            {activeLeagueId && (
                <Link to={`/league/${activeLeagueId}/my-tournament`} className="md:col-span-2 w-full block">
                <Button variant="ghost" fullWidth className="py-4 text-lg flex items-center justify-center gap-2 border-orange-500/30 text-orange-400 hover:bg-orange-500/10 backdrop-blur-sm">
                    <ClipboardList className="w-5 h-5" /> Return to Tournament
                </Button>
                </Link>
            )}
        </div>
    </div>
  </div>
);

// --- Scores Page Component ---
const NCAAScoresPage = ({ league }: { league?: League }) => {
    const [games, setGames] = useState<GameScore[]>([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('Top 25');
    const [selectedDate, setSelectedDate] = useState(new Date());

    const tabs = ['Top 25', 'All Games', 'ACC', 'Big 12', 'Big East', 'Big Ten', 'SEC', 'Pac-12', 'WCC'];

    const fetchScores = useCallback(async () => {
        setLoading(true);
        const dateStr = selectedDate.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
        const result = await getNCAAScores(dateStr);
        setGames(result);
        setLoading(false);
    }, [selectedDate]);

    useEffect(() => {
        fetchScores();
    }, [fetchScores]);

    const handlePrevDay = () => {
      const newDate = new Date(selectedDate);
      newDate.setDate(newDate.getDate() - 1);
      setSelectedDate(newDate);
    };

    const handleNextDay = () => {
      const newDate = new Date(selectedDate);
      newDate.setDate(newDate.getDate() + 1);
      setSelectedDate(newDate);
    };

    const handleGoToToday = () => {
      setSelectedDate(new Date());
    };

    const getLogo = (name: string) => `https://api.dicebear.com/7.x/initials/svg?seed=${name}&backgroundColor=1e293b&chars=1`;

    const filteredGames = useMemo(() => {
        if (activeTab === 'All Games') return games;
        if (activeTab === 'Top 25') {
            return games.filter(g => (g.homeRank && g.homeRank <= 25) || (g.awayRank && g.awayRank <= 25));
        }
        return games.filter(g => g.conference === activeTab);
    }, [games, activeTab]);

    const isToday = selectedDate.toDateString() === new Date().toDateString();

    return (
        <div className="min-h-screen bg-slate-950 pb-16">
            <Navbar activeLeague={league} />
            <div className="w-full px-4 sm:px-8 lg:px-12 py-8 space-y-8 animate-in fade-in duration-500">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="space-y-4">
                        <h1 className="text-4xl font-black uppercase text-white tracking-tighter flex items-center gap-3">
                            <Activity className="w-10 h-10 text-orange-600" />
                            NCAA Scores
                        </h1>
                        
                        {/* Date Navigation */}
                        <div className="flex items-center gap-2 group">
                          <button 
                            onClick={handlePrevDay}
                            className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-orange-500 transition-all shadow-lg"
                            title="Previous Day"
                          >
                            <ChevronLeft className="w-5 h-5" />
                          </button>
                          
                          <div className="bg-slate-900 border border-slate-800 rounded-xl px-6 py-2 flex flex-col items-center min-w-[200px] shadow-xl relative overflow-hidden">
                             {isToday && <div className="absolute top-0 left-0 w-full h-1 bg-orange-600" />}
                             <p className="text-white font-black text-sm uppercase tracking-tight">
                                {selectedDate.toLocaleDateString('en-US', { weekday: 'long' })}
                             </p>
                             <p className="text-slate-400 font-medium font-mono text-[10px] uppercase tracking-widest">
                                {selectedDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                             </p>
                          </div>

                          <button 
                            onClick={handleNextDay}
                            className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-orange-500 transition-all shadow-lg"
                            title="Next Day"
                          >
                            <ChevronRight className="w-5 h-5" />
                          </button>

                          {!isToday && (
                            <button 
                              onClick={handleGoToToday}
                              className="ml-2 text-[10px] font-black uppercase text-orange-500 hover:text-orange-400 border border-orange-500/20 px-2 py-1 rounded-md transition-colors"
                            >
                              Go To Today
                            </button>
                          )}
                        </div>
                    </div>
                    <Button onClick={fetchScores} disabled={loading} variant="secondary" className="flex items-center gap-2">
                        <RefreshCw className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
                        Refresh Scores
                    </Button>
                </div>

                {/* Conference Tabs */}
                <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar border-b border-slate-900">
                    {tabs.map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wide whitespace-nowrap transition-all ${
                                activeTab === tab 
                                ? 'bg-orange-600 text-white shadow-lg shadow-orange-600/20 scale-105' 
                                : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-600'
                            }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4">
                    {loading ? (
                       Array.from({ length: 10 }).map((_, i) => (
                           <div key={i} className="bg-slate-900 border border-slate-800 rounded-lg h-32 animate-pulse" />
                       ))
                    ) : filteredGames.length > 0 ? (
                        filteredGames.map((game) => (
                            <div key={game.id} className="bg-white border border-slate-300 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow group/card">
                                <div className="px-4 py-3 border-b border-slate-100 flex justify-between items-center bg-slate-50 transition-colors group-hover/card:bg-orange-50">
                                    <span className={`text-[10px] font-bold uppercase tracking-widest ${game.status.includes('Final') ? 'text-slate-900' : 'text-orange-600'}`}>
                                        {game.status}
                                    </span>
                                    <div className="flex items-center gap-2">
                                        <span className="text-[9px] font-black text-slate-400 uppercase">{game.conference}</span>
                                        <span className="text-[10px] font-semibold text-slate-300">|</span>
                                        <span className="text-[10px] font-semibold text-slate-400">NCAA M BB</span>
                                    </div>
                                </div>
                                <div className="p-4 space-y-3">
                                    {/* Away Team */}
                                    <div className="flex justify-between items-center">
                                        <div className="flex items-center gap-3">
                                            <img src={getLogo(game.awayTeam)} alt={game.awayTeam} className="w-6 h-6 rounded-full" />
                                            <div className="flex flex-col">
                                                <div className="flex items-center gap-1">
                                                    {game.awayRank && <span className="text-[10px] text-slate-500 font-bold">#{game.awayRank}</span>}
                                                    <span className="text-sm font-bold text-slate-900 leading-none">{game.awayTeam}</span>
                                                </div>
                                                <span className="text-[9px] text-slate-500 font-medium">{game.awayRecord}</span>
                                            </div>
                                        </div>
                                        <span className={`text-lg font-bold font-mono ${parseInt(game.awayScore) > parseInt(game.homeScore) ? 'text-slate-900' : 'text-slate-500'}`}>
                                            {game.awayScore}
                                        </span>
                                    </div>

                                    {/* Home Team */}
                                    <div className="flex justify-between items-center">
                                        <div className="flex items-center gap-3">
                                            <img src={getLogo(game.homeTeam)} alt={game.homeTeam} className="w-6 h-6 rounded-full" />
                                            <div className="flex flex-col">
                                                <div className="flex items-center gap-1">
                                                    {game.homeRank && <span className="text-[10px] text-slate-500 font-bold">#{game.homeRank}</span>}
                                                    <span className="text-sm font-bold text-slate-900 leading-none">{game.homeTeam}</span>
                                                </div>
                                                <span className="text-[9px] text-slate-500 font-medium">{game.homeRecord}</span>
                                            </div>
                                        </div>
                                        <span className={`text-lg font-bold font-mono ${parseInt(game.homeScore) > parseInt(game.awayScore) ? 'text-slate-900' : 'text-slate-500'}`}>
                                            {game.homeScore}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="col-span-full py-24 text-center text-slate-500 bg-slate-900/50 rounded-xl border border-slate-800">
                            <p className="text-sm font-medium">No games found for {activeTab} on this date.</p>
                        </div>
                    )}
                </div>
                
                <div className="text-center pt-8 border-t border-slate-900">
                    <p className="text-[10px] text-slate-600 uppercase font-bold tracking-widest opacity-60">Scores provided by Gemini AI Simulation</p>
                </div>
            </div>
        </div>
    );
};

const PlayerDeepDiveModal = ({ player, onClose }: { player: Player; onClose: () => void }) => {
  if (!player) return null;
  const maxPoints = Math.max(...(player.recentGames?.map(g => g.points) || [30]));

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-xl animate-in fade-in duration-300" onClick={onClose} />
      <div className="relative w-full max-w-4xl bg-slate-900 border border-slate-800 rounded-[2.5rem] shadow-[0_0_50px_rgba(0,0,0,0.5)] overflow-hidden animate-in zoom-in-95 duration-300">
        <button onClick={onClose} className="absolute top-6 right-6 z-10 p-2 bg-slate-800/80 text-white rounded-full hover:bg-orange-600 transition-all">
          <X className="w-6 h-6" />
        </button>
        <div className="flex flex-col md:flex-row h-full">
          <div className="md:w-1/3 bg-slate-950 p-8 border-r border-slate-800 flex flex-col items-center text-center space-y-6">
            <div className="relative">
              <div className="w-48 h-48 rounded-3xl bg-slate-900 border-2 border-orange-500/20 overflow-hidden shadow-2xl relative group/img">
                <img 
                  src={player.photoUrl || "https://www.ncaa.com/modules/custom/casablanca_core/img/sport_basketball-men_headshot.png"} 
                  alt={player.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover/img:scale-110" 
                  onError={(e) => { (e.target as HTMLImageElement).src = "https://www.ncaa.com/modules/custom/casablanca_core/img/sport_basketball-men_headshot.png"; }} 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent" />
              </div>
              <div className="absolute -bottom-4 -right-4 bg-orange-600 text-white p-3 rounded-2xl shadow-xl font-black text-xl border-4 border-slate-950">#{player.seed}</div>
            </div>
            <div className="space-y-1">
              <h2 className="text-3xl font-black text-white leading-tight uppercase tracking-tight">{player.name}</h2>
              <p className="text-orange-500 font-bold uppercase tracking-widest text-sm">{player.team} • {player.position}</p>
            </div>
            <div className="w-full grid grid-cols-2 gap-4">
              <div className="bg-slate-900 rounded-2xl p-4 border border-slate-800">
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Season Avg</p>
                <p className="text-2xl font-black text-white">{player.pointsPerGame}</p>
              </div>
              <div className="bg-slate-900 rounded-2xl p-4 border border-slate-800">
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Rank</p>
                <p className="text-2xl font-black text-white">#{player.rank || '-'}</p>
              </div>
            </div>
            <div className="w-full pt-4">
              <a 
                href={player.profileUrl} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black text-sm uppercase tracking-widest py-4 rounded-2xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-blue-600/20 active:scale-95"
              >
                <ExternalLink className="w-5 h-5" /> More Info
              </a>
            </div>
          </div>
          <div className="flex-1 p-8 space-y-8 overflow-y-auto max-h-[90vh] md:max-h-none">
            <div className="space-y-6">
              <h3 className="text-sm font-black text-white uppercase tracking-widest flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-orange-500" /> Scoring Velocity (Last 7 Games)
              </h3>
              <div className="bg-slate-950/50 border border-slate-800 rounded-3xl p-8 shadow-inner">
                <div className="flex items-end justify-between h-48 gap-4">
                  {player.recentGames?.map((game, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center group gap-3">
                      <div className="w-full flex flex-col-reverse items-center gap-2">
                        <div className="w-full bg-gradient-to-t from-orange-600 to-orange-400 rounded-t-lg transition-all duration-500 group-hover:from-orange-500 group-hover:to-orange-300 shadow-[0_0_15px_rgba(234,88,12,0.2)]" style={{ height: `${(game.points / maxPoints) * 100}%` }} />
                        <span className="text-xs font-black text-white group-hover:text-orange-500 transition-colors">{game.points}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const InviteModal = ({ isOpen, onClose, leagueId }: { isOpen: boolean; onClose: () => void; leagueId: string }) => {
  const [emails, setEmails] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const handleSendInvites = async () => {
    if (!emails.trim()) return;
    setIsSending(true);
    await new Promise(r => setTimeout(r, 1500));
    setIsSending(false);
    setIsSent(true);
    setTimeout(() => { setIsSent(false); setEmails(''); onClose(); }, 2000);
  };
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl animate-in zoom-in-95 duration-200">
        <button onClick={onClose} className="absolute top-4 right-4 text-slate-500 hover:text-white"><X className="w-6 h-6" /></button>
        <div className="space-y-6">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 bg-orange-600/10 rounded-xl flex items-center justify-center mx-auto border border-orange-500/20"><Mail className="w-6 h-6 text-orange-600" /></div>
            <h2 className="text-2xl font-black text-white uppercase">Invite Your Crew</h2>
            <p className="text-sm text-slate-400">Add player emails to invite them to this tournament.</p>
          </div>
          <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 flex items-center justify-between">
            <div><p className="text-[10px] font-bold text-slate-600 uppercase tracking-widest">Tournament ID</p><p className="text-lg font-black text-orange-500 font-mono tracking-widest">{leagueId}</p></div>
            <button onClick={() => { navigator.clipboard.writeText(leagueId); alert("ID Copied!"); }} className="p-3 bg-slate-800 hover:bg-orange-600 text-slate-400 hover:text-white rounded-xl transition-all"><Copy className="w-4 h-4" /></button>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">Email List (separated by commas)</label>
            <textarea className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-4 text-slate-200 outline-none focus:ring-2 focus:ring-orange-600 transition-all min-h-[100px] resize-none" placeholder="coach@example.com, star@ncaa.com..." value={emails} onChange={(e) => setEmails(e.target.value)} />
          </div>
          <Button variant="primary" fullWidth className="py-4 text-lg flex items-center justify-center gap-2" onClick={handleSendInvites} disabled={isSending || isSent || !emails.trim()}>{isSending ? <RefreshCw className="w-5 h-5 animate-spin" /> : isSent ? <Check className="w-5 h-5" /> : <Send className="w-5 h-5" />}{isSending ? "Sending..." : isSent ? "Sent!" : "Dispatch Invites"}</Button>
        </div>
      </div>
    </div>
  );
};
const AddTeamModal = ({ isOpen, onClose, onAddTeam }: { isOpen: boolean; onClose: () => void; onAddTeam: (team: FantasyTeam) => void }) => {
  const [teamName, setTeamName] = useState('');
  const [realName, setRealName] = useState('');
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const handleSubmit = async () => {
    if (!teamName.trim() || !realName.trim() || !email.trim()) return;
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    const newTeam: FantasyTeam = { id: Math.random().toString(36).substring(7), name: teamName, owner: 'User', ownerRealName: realName, roster: [], totalScore: 0 };
    onAddTeam(newTeam);
    setIsSubmitting(false);
    onClose();
    setTeamName(''); setRealName(''); setEmail('');
    alert(`Team "${teamName}" created! Invitation sent to ${email}.`);
  };
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl animate-in zoom-in-95 duration-200">
        <button onClick={onClose} className="absolute top-4 right-4 text-slate-500 hover:text-white"><X className="w-6 h-6" /></button>
        <div className="space-y-6">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 bg-orange-600/10 rounded-xl flex items-center justify-center mx-auto border border-orange-500/20"><UserPlus className="w-6 h-6 text-orange-600" /></div>
            <h2 className="text-2xl font-black text-white uppercase">Add New Team</h2>
            <p className="text-sm text-slate-400">Create a team for a friend and invite them.</p>
          </div>
          <div className="space-y-4">
            <div className="space-y-2"><label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">Team Name</label><input className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-4 text-slate-200 outline-none focus:ring-2 focus:ring-orange-600 transition-all" placeholder="The Net Rippers" value={teamName} onChange={(e) => setTeamName(e.target.value)} /></div>
            <div className="space-y-2"><label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">Owner Real Name</label><input className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-4 text-slate-200 outline-none focus:ring-2 focus:ring-orange-600 transition-all" placeholder="Jane Doe" value={realName} onChange={(e) => setRealName(e.target.value)} /></div>
            <div className="space-y-2"><label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">Invite Email</label><input className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-4 text-slate-200 outline-none focus:ring-2 focus:ring-orange-600 transition-all" placeholder="jane@example.com" value={email} onChange={(e) => setEmail(e.target.value)} /></div>
          </div>
          <Button variant="primary" fullWidth className="py-4 text-lg flex items-center justify-center gap-2" onClick={handleSubmit} disabled={isSubmitting || !teamName.trim() || !realName.trim() || !email.trim()}>{isSubmitting ? <RefreshCw className="w-5 h-5 animate-spin" /> : <Mail className="w-5 h-5" />}{isSubmitting ? "Creating..." : "Create & Invite"}</Button>
        </div>
      </div>
    </div>
  );
};
const TournamentDashboard = ({ league, onSimulate, onAddTeam }: { league: League; onSimulate: () => Promise<void>; onAddTeam: (team: FantasyTeam) => void }) => {
  const [isSimulating, setIsSimulating] = useState(false);
  const [isInviteOpen, setIsInviteOpen] = useState(false);
  const [isAddTeamOpen, setIsAddTeamOpen] = useState(false);
  const [isLiveMode, setIsLiveMode] = useState(false);
  const liveTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  
  const handleSimulate = async () => { setIsSimulating(true); await onSimulate(); setIsSimulating(false); };
  
  useEffect(() => {
    if (isLiveMode && league.draftState.isCompleted) { liveTimerRef.current = setInterval(() => { handleSimulate(); }, 30000); } else if (liveTimerRef.current) { clearInterval(liveTimerRef.current); }
    return () => { if (liveTimerRef.current) clearInterval(liveTimerRef.current); };
  }, [isLiveMode, league.draftState.isCompleted]);
  
  const sortedTeams = [...league.teams].sort((a, b) => b.totalScore - a.totalScore);
  const userTeam = league.teams.find(t => t.owner === 'User');

  // Top 10 Scoring Players Logic
  const allDraftedPlayers = league.players.filter(p => p.isDrafted);
  const topScorers = allDraftedPlayers.sort((a, b) => b.totalPoints - a.totalPoints).slice(0, 10);

  return (
    <>
      <div className="space-y-8 animate-in fade-in duration-500">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex-1">
            <h1 className="text-4xl font-black uppercase text-white tracking-tighter leading-none">{league.name}</h1>
            <div className="flex wrap items-center gap-4 mt-3">
              <p className="text-slate-400 flex items-center gap-2">Invite Code: <span className="text-orange-500 font-mono font-bold tracking-widest bg-slate-900 px-2 py-0.5 rounded border border-slate-800">{league.id}</span></p>
              <button onClick={() => setIsLiveMode(!isLiveMode)} className={`flex items-center gap-2 px-3 py-1 rounded-full border text-[10px] font-black uppercase transition-all ${isLiveMode ? 'bg-orange-600 border-orange-500 text-white animate-pulse' : 'bg-slate-900 border border-slate-800 text-slate-500'}`}><Activity className="w-3 h-3" />{isLiveMode ? "Live Mode Active" : "Enable Live Mode"}</button>
            </div>
          </div>
          <SelectionCountdown />
          <div className="flex items-center gap-3">
            <Button 
                variant="ghost" 
                className="flex items-center gap-2 border-slate-700 hover:border-orange-500 hover:text-orange-500" 
                onClick={() => setIsAddTeamOpen(true)}
                disabled={league.draftState.isStarted}
                title={league.draftState.isStarted ? "Cannot add teams after draft has started" : "Add Team"}
            >
                <UserPlus className="w-5 h-5" /> Add Team
            </Button>
            <Button variant="ghost" className="flex items-center gap-2 border-slate-700 hover:border-orange-500 hover:text-orange-500" onClick={() => setIsInviteOpen(true)}><Share2 className="w-5 h-5" /> Invite</Button>
            <Button variant="primary" onClick={handleSimulate} disabled={isSimulating || !league.draftState.isCompleted} className="flex items-center gap-2 shadow-lg shadow-orange-600/20">{isSimulating ? <RefreshCw className="w-5 h-5 animate-spin" /> : <Play className="w-5 h-5" />} Simulate Round</Button>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl">
              <div className="p-6 bg-slate-800/50 border-b border-slate-800"><h2 className="text-sm font-black uppercase tracking-widest flex items-center gap-2 text-white"><BarChart3 className="w-5 h-5 text-orange-500" /> Leaderboard</h2></div>
              <div className="p-2 space-y-1">
                {sortedTeams.slice(0, 5).map((team, idx) => (
                  <Link to={`/league/${league.id}/team/${team.id}`} key={team.id} className="flex items-center justify-between p-4 hover:bg-slate-800/30 rounded-2xl transition-all group cursor-pointer">
                    <div className="flex items-center gap-4">
                      <span className={`text-xl font-black w-6 text-center ${idx === 0 ? 'text-yellow-500' : idx === 1 ? 'text-slate-300' : idx === 2 ? 'text-orange-800' : 'text-slate-700'}`}>#{idx + 1}</span>
                      <div className="flex items-center gap-3">
                        {team.profilePic ? <img src={team.profilePic} className="w-10 h-10 rounded-full border-2 border-slate-800 group-hover:border-orange-500/50 transition-colors" /> : <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-xs font-bold text-slate-500 border border-slate-700">{team.ownerRealName?.charAt(0)}</div>}
                        <div><p className="font-bold text-white group-hover:text-orange-500 transition-colors">{team.name}</p><p className="text-[10px] text-slate-500 font-bold uppercase">{team.ownerRealName}</p></div>
                      </div>
                    </div>
                    <div className="text-right"><p className="text-2xl font-black text-white group-hover:text-orange-500 transition-colors">{team.totalScore}</p><p className="text-[8px] text-slate-600 uppercase font-black">POINTS</p></div>
                  </Link>
                ))}
                <Link to={`/league/${league.id}/scoreboard`} className="block p-4 text-center text-xs font-black uppercase text-slate-500 hover:text-orange-500 transition-colors">View Full Scoreboard →</Link>
              </div>
            </div>
          </div>
          <div className="lg:col-span-2">
            <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl">
              <div className="p-6 bg-slate-800/50 border-b border-slate-800 flex justify-between items-center">
                <h2 className="text-sm font-black uppercase tracking-widest text-white flex items-center gap-2"><Trophy className="w-5 h-5 text-orange-500" /> Tournament Leaders (Top 10)</h2>
                <span className="text-[10px] font-bold text-slate-500 bg-slate-950 px-2 py-1 rounded">PLAYERS</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="text-[10px] font-bold text-slate-500 uppercase bg-slate-900/50 tracking-widest"><tr><th className="px-6 py-4">Player</th><th className="px-6 py-4">Fantasy Team</th><th className="px-6 py-4 text-right">Total Points</th></tr></thead>
                  <tbody className="divide-y divide-slate-800">
                    {topScorers.length > 0 ? (topScorers.map((p, index) => (
                      <tr key={p.id} className="hover:bg-slate-800/30 transition-colors group">
                        <td className="px-6 py-4 flex items-center gap-3">
                            <span className="text-slate-600 font-mono text-xs w-4">{index + 1}</span>
                            <div className="w-8 h-8 rounded-lg bg-slate-800 overflow-hidden border border-slate-700 shrink-0"><img src={p.photoUrl || `https://api.dicebear.com/7.x/avataaars/svg?seed=${p.id}`} className="w-full h-full object-cover" onError={(e) => (e.target as HTMLImageElement).src = `https://api.dicebear.com/7.x/avataaars/svg?seed=${p.id}`} /></div>
                            <div><p className="font-bold text-slate-200 group-hover:text-orange-500 transition-colors">{p.name}</p><p className="text-[9px] text-slate-500 uppercase font-bold">{p.team}</p></div>
                        </td>
                        <td className="px-6 py-4 text-xs font-bold text-slate-400">{p.draftedBy || '-'}</td>
                        <td className="px-6 py-4 text-right font-black text-white text-lg">{p.totalPoints}</td>
                      </tr>
                    ))) : (<tr><td colSpan={3} className="px-6 py-20 text-center text-slate-700 font-black uppercase tracking-widest text-xs">No drafted players yet</td></tr>)}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
      <InviteModal isOpen={isInviteOpen} onClose={() => setIsInviteOpen(false)} leagueId={league.id} />
      <AddTeamModal isOpen={isAddTeamOpen} onClose={() => setIsAddTeamOpen(false)} onAddTeam={onAddTeam} />
    </>
  );
};
const PlayerScouting = ({ league, onToggleFavorite }: { league: League; onToggleFavorite: (id: string) => void }) => {
  const [search, setSearch] = useState('');
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [selectedPlayer, setSelectedPlayer] = useState<Player | null>(null);
  const [sortConfig, setSortConfig] = useState<{ key: keyof Player; direction: 'asc' | 'desc' }>({ key: 'rank', direction: 'asc' });
  const handleSort = (key: keyof Player) => { setSortConfig(current => ({ key, direction: current.key === key && current.direction === 'asc' ? 'desc' : 'asc' })); };
  const filtered = useMemo(() => {
    let data = league.players.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.team.toLowerCase().includes(search.toLowerCase()));
    if (showFavoritesOnly) data = data.filter(p => p.isFavorite);
    return data.sort((a, b) => {
      const aVal = a[sortConfig.key]; const bVal = b[sortConfig.key];
      if (typeof aVal === 'string' && typeof bVal === 'string') return sortConfig.direction === 'asc' ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
      const aNum = typeof aVal === 'number' ? aVal : (sortConfig.direction === 'asc' ? Infinity : -Infinity);
      const bNum = typeof bVal === 'number' ? bVal : (sortConfig.direction === 'asc' ? Infinity : -Infinity);
      if (aNum < bNum) return sortConfig.direction === 'asc' ? -1 : 1; if (aNum > bNum) return sortConfig.direction === 'asc' ? 1 : -1; return 0;
    });
  }, [league.players, search, sortConfig, showFavoritesOnly]);
  const SortHeader = ({ label, sortKey, className = "" }: { label: string, sortKey: keyof Player, className?: string }) => (
    <th className={`px-6 py-4 cursor-pointer hover:bg-slate-800 transition-colors group select-none ${className}`} onClick={() => handleSort(sortKey)}>
      <div className={`flex items-center gap-2 ${className.includes('text-right') ? 'justify-end' : ''}`}>{label}<div className={`transition-opacity ${sortConfig.key === sortKey ? 'opacity-100' : 'opacity-30 group-hover:opacity-60'}`}>{sortConfig.key === sortKey && sortConfig.direction === 'desc' ? <ArrowDown className="w-3 h-3 text-orange-500" /> : <ArrowUp className="w-3 h-3 text-orange-500" />}</div></div>
    </th>
  );
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2"><h1 className="text-4xl font-black uppercase text-white tracking-tighter">Scouting Report</h1><p className="text-slate-500">Comprehensive chart of all draft-eligible players.</p></div>
        <div className="flex items-center gap-4 text-xs font-black text-slate-500 uppercase tracking-widest bg-slate-900 border border-slate-800 rounded-2xl px-6 py-3"><Calendar className="w-4 h-4 text-orange-500" /> Scoring Tracker 2026</div>
      </div>
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1"><Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500 w-5 h-5" /><input type="text" placeholder="Filter by name, team, or rank..." className="w-full bg-slate-900 border border-slate-800 rounded-3xl py-5 pl-14 pr-8 text-white focus:ring-2 focus:ring-orange-600 transition-all outline-none shadow-xl" value={search} onChange={(e) => setSearch(e.target.value)} /></div>
        <button onClick={() => setShowFavoritesOnly(!showFavoritesOnly)} className={`px-6 py-5 rounded-3xl border flex items-center justify-center gap-2 transition-all font-bold text-sm ${showFavoritesOnly ? 'bg-orange-600 border-orange-500 text-white shadow-lg shadow-orange-600/20' : 'bg-slate-900 border border-slate-400 hover:text-white hover:border-slate-700'}`}><Star className={`w-5 h-5 ${showFavoritesOnly ? 'fill-white' : ''}`} /><span className="whitespace-nowrap">{showFavoritesOnly ? 'Favorites Only' : 'Show Favorites'}</span></button>
      </div>
      <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-slate-950/80 text-[10px] font-bold text-slate-500 uppercase tracking-widest border-b border-slate-800 sticky top-0 z-10 backdrop-blur-md"><tr><SortHeader label="Fav" sortKey="isFavorite" className="w-16 text-center" /><SortHeader label="Rank" sortKey="rank" /><SortHeader label="Player Name" sortKey="name" /><SortHeader label="Team / Seed" sortKey="team" /><SortHeader label="Region" sortKey="region" /><SortHeader label="Position" sortKey="position" /><SortHeader label="Height" sortKey="height" /><SortHeader label="PPG" sortKey="pointsPerGame" className="text-right" /><th className="px-6 py-4 text-right">Status</th></tr></thead>
            <tbody className="divide-y divide-slate-800/50">
              {filtered.map((p) => (
                <tr key={p.id} className={`group transition-all duration-200 cursor-pointer ${p.isDrafted ? 'bg-slate-900/50 grayscale opacity-60' : 'hover:bg-slate-800/40'}`}>
                  <td className="px-6 py-4 text-center" onClick={(e) => { e.stopPropagation(); onToggleFavorite(p.id); }}><button className="p-1 hover:scale-110 transition-transform"><Star className={`w-5 h-5 ${p.isFavorite ? 'fill-orange-500 text-orange-500' : 'text-slate-600 hover:text-orange-500'}`} /></button></td>
                  <td className="px-6 py-4 font-mono text-slate-500 group-hover:text-white transition-colors" onClick={() => setSelectedPlayer(p)}>#{p.rank || '-'}</td>
                  <td className="px-6 py-4" onClick={() => setSelectedPlayer(p)}><div className="flex items-center gap-4"><div className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700 overflow-hidden shadow-sm group-hover:border-orange-500/50 transition-all"><img src={p.photoUrl || `https://api.dicebear.com/7.x/avataaars/svg?seed=${p.id}`} alt={p.name} className="w-full h-full object-cover" onError={(e) => (e.target as HTMLImageElement).src = `https://api.dicebear.com/7.x/avataaars/svg?seed=${p.id}`} /></div><span className="font-bold text-white text-sm group-hover:text-orange-500 transition-colors">{p.name}</span></div></td>
                  <td className="px-6 py-4" onClick={() => setSelectedPlayer(p)}><div className="flex flex-col"><span className="text-sm font-semibold text-slate-300">{p.team}</span><span className="text-[10px] font-bold text-slate-600 uppercase tracking-wider">Seed #{p.seed}</span></div></td>
                  <td className="px-6 py-4 text-sm font-bold text-slate-400" onClick={() => setSelectedPlayer(p)}>{p.region}</td>
                  <td className="px-6 py-4" onClick={() => setSelectedPlayer(p)}><span className="bg-slate-800 text-slate-400 px-2 py-1 rounded text-[10px] font-black uppercase tracking-widest border border-slate-700">{p.position}</span></td>
                  <td className="px-6 py-4 text-sm text-slate-400 font-mono" onClick={() => setSelectedPlayer(p)}>{p.height}</td>
                  <td className="px-6 py-4 text-right" onClick={() => setSelectedPlayer(p)}><span className="text-lg font-black text-white group-hover:text-orange-500 transition-colors">{p.pointsPerGame}</span></td>
                  <td className="px-6 py-4 text-right" onClick={() => setSelectedPlayer(p)}>{p.isDrafted ? (<span className="text-[10px] font-black text-red-500 uppercase tracking-widest bg-red-500/10 px-2 py-1 rounded border border-red-500/20">Drafted</span>) : (<span className="text-[10px] font-black text-green-500 uppercase tracking-widest bg-green-500/10 px-2 py-1 rounded border border-green-500/20 group-hover:bg-green-500 group-hover:text-white transition-all">Available</span>)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      {selectedPlayer && (<PlayerDeepDiveModal player={selectedPlayer} onClose={() => setSelectedPlayer(null)} />)}
    </div>
  );
};

const ScoreBoard = ({ league }: { league: League }) => {
  const sortedTeams = [...league.teams].sort((a, b) => b.totalScore - a.totalScore);
  const leaderScore = sortedTeams[0]?.totalScore || 0;

  const getTrophy = (idx: number) => {
    if (idx === 0) return <Trophy className="w-8 h-8 text-yellow-400 drop-shadow-[0_0_8px_rgba(250,204,21,0.5)]" />;
    if (idx === 1) return <Medal className="w-8 h-8 text-slate-300 drop-shadow-[0_0_8px_rgba(203,213,225,0.5)]" />;
    if (idx === 2) return <Medal className="w-8 h-8 text-amber-700 drop-shadow-[0_0_8px_rgba(180,83,9,0.5)]" />;
    return null;
  };
  return (
    <div className="w-full space-y-8 animate-in slide-in-from-bottom duration-500">
      <div className="text-center space-y-2"><h1 className="text-5xl font-black uppercase text-white tracking-tighter">Scoreboard</h1><p className="text-slate-500 font-bold uppercase tracking-widest text-sm">Real-time Standings</p></div>
      <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl">
        <div className="grid grid-cols-12 bg-slate-950/50 text-[10px] font-bold text-slate-500 uppercase tracking-widest py-4 border-b border-slate-800">
            <div className="col-span-1 text-center">Rank</div>
            <div className="col-span-5 px-4">Team Details</div>
            <div className="col-span-2 text-center">Pts Behind</div>
            <div className="col-span-2 text-center">Players Left</div>
            <div className="col-span-2 text-right px-8">Total</div>
        </div>
        <div className="divide-y divide-slate-800">
          {sortedTeams.map((team, idx) => {
            const pointsBehind = leaderScore - team.totalScore;
            const playersLeft = team.roster.filter(p => !p.isEliminated).length;
            
            return (
            <Link to={`/league/${league.id}/team/${team.id}`} key={team.id} className="group relative grid grid-cols-12 items-center hover:bg-slate-800/40 transition-all cursor-pointer py-6">
              {idx < 3 && <div className="absolute left-0 top-0 w-1 h-full bg-orange-600 shadow-[0_0_15px_rgba(234,88,12,0.5)]" />}
              
              <div className="col-span-1 flex justify-center"><span className={`text-2xl font-black ${idx === 0 ? 'text-yellow-500 italic scale-125' : 'text-slate-700'}`}>{idx + 1}</span></div>
              
              <div className="col-span-5 flex items-center gap-6 px-4">
                  <div className="relative shrink-0">
                    {team.profilePic ? <img src={team.profilePic} className="w-12 h-12 rounded-xl border-2 border-slate-800 group-hover:border-orange-500 transition-colors" /> : <div className="w-12 h-12 rounded-xl bg-slate-800 border-2 border-slate-700 flex items-center justify-center text-lg font-black text-slate-500">{team.ownerRealName?.charAt(0)}</div>}
                    {idx < 3 && <div className="absolute -top-2 -left-2 bg-slate-950 p-1 rounded-lg border border-slate-800 scale-75">{getTrophy(idx)}</div>}
                  </div>
                  <div><h3 className="text-xl font-black text-white group-hover:text-orange-500 transition-colors uppercase tracking-tight truncate">{team.name}</h3><p className="text-xs font-bold text-slate-500 uppercase">{team.ownerRealName}</p></div>
              </div>

              <div className="col-span-2 text-center">
                  <span className={`text-lg font-mono font-bold ${pointsBehind === 0 ? 'text-green-500' : 'text-red-400'}`}>
                      {pointsBehind === 0 ? '-' : `-${pointsBehind}`}
                  </span>
              </div>

              <div className="col-span-2 text-center">
                  <span className="bg-slate-800 text-white px-3 py-1 rounded-lg text-sm font-bold border border-slate-700">{playersLeft} / 15</span>
              </div>

              <div className="col-span-2 text-right px-8"><div className="flex flex-col items-end"><p className="text-4xl font-black text-white group-hover:text-orange-500 transition-all tabular-nums">{team.totalScore}</p><span className="text-[10px] font-black text-slate-600 uppercase">PTS</span></div></div>
            </Link>
          )})}
          {sortedTeams.length === 0 && (<div className="py-24 text-center col-span-12"><BarChart3 className="w-16 h-16 text-slate-800 mx-auto mb-4" /><p className="text-slate-600 font-black uppercase tracking-widest">No teams registered yet</p></div>)}
        </div>
      </div>
    </div>
  );
};
const DraftRoom = ({ league, onPick, onStartDraft }: { league: League; onPick: (pId: string) => void; onStartDraft: () => void }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [advice, setAdvice] = useState<string>('');
  const [loadingAdvice, setLoadingAdvice] = useState(false);
  const [timeLeft, setTimeLeft] = useState(90);
  const [viewedTeamIndex, setViewedTeamIndex] = useState(0);
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [sortConfig, setSortConfig] = useState<{ key: keyof Player; direction: 'asc' | 'desc' }>({ key: 'rank', direction: 'asc' });
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const availablePlayers = useMemo(() => { return [...league.players].filter(p => !p.isDrafted); }, [league.players]);
  const filteredPlayers = useMemo(() => {
    let data = [...availablePlayers];
    if (searchTerm) { data = data.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()) || p.team.toLowerCase().includes(searchTerm.toLowerCase())); }
    if (showFavoritesOnly) { data = data.filter(p => p.isFavorite); }
    data.sort((a, b) => {
      const aVal = a[sortConfig.key]; const bVal = b[sortConfig.key];
      if (typeof aVal === 'string' && typeof bVal === 'string') { return sortConfig.direction === 'asc' ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal); }
      const aNum = typeof aVal === 'number' ? aVal : (sortConfig.direction === 'asc' ? Infinity : -Infinity); const bNum = typeof bVal === 'number' ? bVal : (sortConfig.direction === 'asc' ? Infinity : -Infinity);
      if (aNum < bNum) return sortConfig.direction === 'asc' ? -1 : 1; if (aNum > bNum) return sortConfig.direction === 'asc' ? 1 : -1; return 0;
    });
    return data;
  }, [availablePlayers, searchTerm, showFavoritesOnly, sortConfig]);
  const handleSort = (key: keyof Player) => { setSortConfig(current => ({ key, direction: current.key === key && current.direction === 'desc' ? 'asc' : 'desc' })); };
  const currentPickingTeam = league.teams.find(t => t.id === league.draftState.pickOrder[league.draftState.currentPickIndex]);
  const isUserTurn = currentPickingTeam?.owner === 'User';
  
  // Calculate picks away
  const userTeamId = league.teams.find(t => t.owner === 'User')?.id;
  let picksAway: number | null = null;
  if (userTeamId && league.draftState.isStarted && !league.draftState.isCompleted) {
     const remainingPicks = league.draftState.pickOrder.slice(league.draftState.currentPickIndex);
     const nextIndex = remainingPicks.indexOf(userTeamId);
     if (nextIndex !== -1) picksAway = nextIndex;
  }

  const autoPick = useCallback(() => {
    if (availablePlayers.length > 0) { 
        // Always pick the lowest numerical rank (best available) when timer expires
        const sortedByRank = [...availablePlayers].sort((a, b) => (a.rank || 999) - (b.rank || 999)); 
        onPick(sortedByRank[0].id); 
    }
  }, [availablePlayers, onPick]);
  useEffect(() => { const idx = league.teams.findIndex(t => t.owner === 'User'); if (idx !== -1) setViewedTeamIndex(idx); }, []);
  useEffect(() => {
    if (league.draftState.isStarted && !league.draftState.isCompleted) {
      setTimeLeft(90); if (timerRef.current) clearInterval(timerRef.current);
      timerRef.current = setInterval(() => { setTimeLeft(prev => { if (prev <= 1) { clearInterval(timerRef.current!); autoPick(); return 0; } return prev - 1; }); }, 1000);
    } return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [league.draftState.currentPickIndex, league.draftState.currentRound, league.draftState.isStarted, league.draftState.isCompleted, autoPick]);
  const getAdvice = async () => { setLoadingAdvice(true); const userTeam = league.teams.find(t => t.owner === 'User')?.roster || []; const res = await getDraftAdvice(userTeam, availablePlayers); setAdvice(res); setLoadingAdvice(false); };
  const formatTime = (seconds: number) => { const m = Math.floor(seconds / 60); const s = seconds % 60; return `${m}:${s.toString().padStart(2, '0')}`; };
  const handlePrevTeam = () => { setViewedTeamIndex(prev => (prev === 0 ? league.teams.length - 1 : prev - 1)); };
  const handleNextTeam = () => { setViewedTeamIndex(prev => (prev === league.teams.length - 1 ? 0 : prev + 1)); };
  const viewedTeam = league.teams[viewedTeamIndex];
  const viewedRoster = viewedTeam ? league.players.filter(p => p.draftedBy === viewedTeam.name) : [];
  const SortHeader = ({ label, sortKey, className = "" }: { label: string, sortKey: keyof Player, className?: string }) => (
    <div className={`cursor-pointer hover:text-white transition-colors flex items-center gap-1 select-none ${className}`} onClick={() => handleSort(sortKey)}>{label}<div className={`transition-opacity ${sortConfig.key === sortKey ? 'opacity-100' : 'opacity-30'}`}>{sortConfig.key === sortKey && sortConfig.direction === 'asc' ? <ArrowUp className="w-3 h-3 text-orange-500" /> : <ArrowDown className="w-3 h-3 text-orange-500" />}</div></div>
  );
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div><h1 className="text-3xl font-black uppercase text-white">{league.draftState.isCompleted ? "Draft Results" : "Draft Room"} {!league.draftState.isCompleted && <span className="text-orange-500"> Round {league.draftState.currentRound}</span>}</h1><p className="text-slate-400">ID: {league.id} • Pick {league.draftState.currentPickIndex + 1} of {league.teams.length}</p></div>
        <div className="flex items-center gap-4">
          {picksAway !== null && (
            <div className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-1.5 flex flex-col items-center shadow-lg">
                <span className="text-[10px] font-bold text-slate-500 uppercase flex items-center gap-1"><Clock className="w-3 h-3" /> Your Next Pick</span>
                <span className={`text-xl font-black leading-none ${picksAway === 0 ? 'text-green-500 animate-pulse' : 'text-white'}`}>
                {picksAway === 0 ? 'NOW' : `in ${picksAway}`}
                </span>
            </div>
          )}
          {league.draftState.isStarted && !league.draftState.isCompleted && (<div className={`flex items-center gap-2 px-4 py-2 rounded-xl border ${timeLeft < 20 ? 'border-red-500 bg-red-500/10 text-red-500 animate-pulse' : 'border-slate-700 bg-slate-800 text-slate-300'}`}><Timer className="w-5 h-5" /><span className="text-2xl font-mono font-bold">{formatTime(timeLeft)}</span></div>)}
          {league.draftState.isStarted && !league.draftState.isCompleted && (<div className={`px-4 py-2 rounded-full border ${isUserTurn ? 'border-orange-500 bg-orange-500/10 text-orange-500 animate-pulse' : 'border-slate-700 bg-slate-800 text-slate-400'} font-bold`}>{isUserTurn ? "YOUR TURN" : `${currentPickingTeam?.name.toUpperCase()} PICKING...`}</div>)}
        </div>
      </div>
      {!league.draftState.isStarted && (<div className="bg-slate-900 border border-slate-800 rounded-3xl p-12 text-center space-y-6 shadow-2xl"><div className="w-20 h-20 bg-orange-600/10 rounded-full flex items-center justify-center mx-auto border border-orange-500/20"><Play className="w-10 h-10 text-orange-500" /></div><div className="space-y-2"><h2 className="text-3xl font-black text-white uppercase tracking-tight">Ready to Begin?</h2><p className="text-slate-400 max-w-md mx-auto">Once started, each team has 1:30 to pick. If the timer expires, the highest PPG player will be auto-selected.</p></div><div className="pt-4 max-w-xs mx-auto"><Button variant="primary" fullWidth className="py-4 text-xl" onClick={onStartDraft}>Start Draft</Button></div></div>)}
      {league.draftState.isCompleted && (<div className="flex flex-col items-center justify-center py-16 space-y-8 animate-in zoom-in-95 duration-500"><div className="relative"><Trophy className="w-32 h-32 text-yellow-500 drop-shadow-[0_0_30px_rgba(234,179,8,0.5)]" /><Star className="w-12 h-12 text-orange-500 absolute -top-2 -right-2 animate-bounce" /></div><div className="text-center space-y-4"><h1 className="text-5xl font-black text-white uppercase tracking-tighter">Draft Complete</h1><p className="text-xl text-slate-400 font-medium max-w-md">The roster is set. The stage is ready. Let the madness begin!</p></div><Link to={`/league/${league.id}/my-team`}><Button variant="primary" className="text-xl px-12 py-5 shadow-2xl shadow-orange-600/30">View My Team</Button></Link></div>)}
      {league.draftState.isStarted && !league.draftState.isCompleted && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center gap-4"><div className="relative flex-1"><Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 w-5 h-5" /><input type="text" placeholder="Search players or teams..." className="w-full bg-slate-900 border border-slate-800 rounded-xl py-3 pl-10 pr-4 text-slate-200 focus:outline-none focus:ring-2 focus:ring-orange-500" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} /></div><button onClick={() => setShowFavoritesOnly(!showFavoritesOnly)} className={`px-4 py-3 rounded-xl border flex items-center justify-center gap-2 transition-all font-bold text-sm ${showFavoritesOnly ? 'bg-orange-600 border-orange-500 text-white' : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'}`}><Star className={`w-4 h-4 ${showFavoritesOnly ? 'fill-white' : ''}`} />{showFavoritesOnly ? 'Favorites Only' : 'Show Favorites'}</button></div>
            <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden shadow-xl">
              <div className="grid grid-cols-9 p-4 border-b border-slate-800 text-[10px] font-bold text-slate-500 uppercase tracking-wider bg-slate-950/50"><div className="col-span-1 text-center"><SortHeader label="RK" sortKey="rank" className="justify-center" /></div><div className="col-span-2"><SortHeader label="Player" sortKey="name" /></div><div className="col-span-2"><SortHeader label="Team" sortKey="team" /></div><div><SortHeader label="Region" sortKey="region" /></div><div><SortHeader label="Seed" sortKey="seed" /></div><div><SortHeader label="PPG" sortKey="pointsPerGame" /></div><span className="text-right">Action</span></div>
              <div className="divide-y divide-slate-800 max-h-[500px] overflow-y-auto">
                {filteredPlayers.length === 0 ? (<div className="py-12 text-center text-slate-500">No players found</div>) : (filteredPlayers.map(p => (<div key={p.id} className="grid grid-cols-9 p-4 items-center hover:bg-slate-800/50 transition-colors"><div className="col-span-1 text-center font-mono font-bold text-slate-400">{p.rank || '-'}</div><div className="col-span-2 flex items-center gap-3"><div className="w-8 h-8 rounded-lg bg-slate-800 overflow-hidden border border-slate-700 shrink-0"><img src={p.photoUrl || `https://api.dicebear.com/7.x/avataaars/svg?seed=${p.id}`} className="w-full h-full object-cover" onError={(e) => (e.target as HTMLImageElement).src = `https://api.dicebear.com/7.x/avataaars/svg?seed=${p.id}`} /></div><div className="truncate relative pr-4"><p className="font-bold text-white text-sm truncate flex items-center gap-1">{p.name}{p.isFavorite && <Star className="w-3 h-3 text-orange-500 fill-orange-500 shrink-0" />}</p><p className="text-[9px] text-slate-500 font-bold uppercase">{p.position}</p></div></div><div className="col-span-2 text-slate-400 text-xs truncate">{p.team}</div><div className="text-slate-400 text-xs truncate">{p.region}</div><div className="text-slate-400 font-mono text-xs">#{p.seed}</div><div className="text-orange-500 font-black text-sm">{p.pointsPerGame}</div><div className="text-right"><Button variant="primary" className="text-[10px] px-3 py-1.5 uppercase tracking-tighter" disabled={!isUserTurn} onClick={() => onPick(p.id)}>Select</Button></div></div>)))}
              </div>
            </div>
          </div>
          <div className="space-y-6">
            <div className="bg-orange-600/10 border border-orange-500/20 rounded-2xl p-6 shadow-lg"><h3 className="font-bold text-orange-500 flex items-center justify-between mb-4"><span className="flex items-center gap-2 uppercase tracking-tight text-sm"><Sparkles className="w-4 h-4" /> AI Scout</span><button onClick={getAdvice} disabled={loadingAdvice || !isUserTurn} className="text-[10px] font-black uppercase hover:underline bg-orange-600 text-white px-2 py-1 rounded">Get Advice</button></h3><p className="text-sm text-slate-300 leading-relaxed italic border-l-2 border-orange-500/30 pl-4 py-1">{advice || "Need help? Click 'Get Advice' for an expert player analysis based on your roster needs."}</p></div>
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-lg">
               <h3 className="font-bold text-white mb-4 flex items-center gap-2 uppercase text-sm tracking-tight"><Users className="w-5 h-5 text-slate-400" /> Draft Sequence</h3>
               <div className="space-y-3">
               {/* Updated Draft Sequence Logic */}
               {league.draftState.pickOrder.slice(league.draftState.currentPickIndex, league.draftState.currentPickIndex + 5).map((tid, idx) => { 
                  const t = league.teams.find(team => team.id === tid); 
                  const active = idx === 0;
                  const realPickNumber = league.draftState.currentPickIndex + idx + 1;
                  return (
                     <div key={`${tid}-${idx}`} className={`flex items-center gap-3 p-3 rounded-xl transition-all ${active ? 'bg-orange-600 border border-orange-500 shadow-orange-500/20 shadow-lg scale-[1.02]' : 'bg-slate-800/50 border border-slate-700/50 opacity-60'}`}>
                        {t?.profilePic ? <img src={t.profilePic} className="w-8 h-8 rounded-full border border-white/20" /> : <div className={`w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-black ${active ? 'bg-white text-orange-600' : 'bg-slate-700 text-slate-500'}`}>{realPickNumber}</div>}
                        <div className="flex-1 truncate"><p className={`text-sm font-bold ${active ? 'text-white' : 'text-slate-400'}`}>{t?.name}</p><p className={`text-[10px] uppercase tracking-tighter ${active ? 'text-white/70' : 'text-slate-600'}`}>{t?.ownerRealName}</p></div>
                     </div>
                  ); 
               })}
               {league.draftState.pickOrder.length - league.draftState.currentPickIndex > 5 && (
                  <p className="text-center text-[10px] text-slate-500 uppercase font-bold pt-2">... {league.draftState.pickOrder.length - league.draftState.currentPickIndex - 5} picks remaining</p>
               )}
               </div>
            </div>
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-lg">
               <div className="flex items-center justify-between mb-4 bg-slate-950 p-2 rounded-xl border border-slate-800"><button onClick={handlePrevTeam} className="p-2 hover:bg-slate-800 rounded-lg transition-colors group"><ChevronLeft className="w-5 h-5 text-slate-500 group-hover:text-white" /></button><div className="text-center"><h3 className="font-black text-white uppercase text-sm tracking-tight flex items-center justify-center gap-2">{viewedTeam?.name || "Unknown Team"}{viewedTeam?.owner === 'User' && <span className="bg-orange-600 text-[8px] px-1.5 rounded text-white">YOU</span>}</h3><p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">{viewedTeam?.ownerRealName}</p></div><button onClick={handleNextTeam} className="p-2 hover:bg-slate-800 rounded-lg transition-colors group"><ChevronRight className="w-5 h-5 text-slate-500 group-hover:text-white" /></button></div>
               <div className="space-y-2 max-h-[300px] overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent">
                  {viewedRoster.length === 0 ? (<div className="text-center py-8 border border-dashed border-slate-800 rounded-xl"><UserPlus className="w-8 h-8 text-slate-700 mx-auto mb-2" /><p className="text-xs text-slate-600 italic">No players drafted yet.</p></div>) : (viewedRoster.map((p) => (<div key={p.id} className="flex items-center justify-between p-3 bg-slate-800/30 hover:bg-slate-800/60 transition-colors rounded-xl border border-slate-800/50 group"><div className="flex items-center gap-3 overflow-hidden"><div className="w-8 h-8 rounded-lg bg-slate-700 shrink-0 overflow-hidden border border-slate-600/50"><img src={p.photoUrl || `https://api.dicebear.com/7.x/avataaars/svg?seed=${p.id}`} className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity" onError={(e) => (e.target as HTMLImageElement).src = `https://api.dicebear.com/7.x/avataaars/svg?seed=${p.id}`} /></div><div className="truncate"><p className="text-xs font-bold text-slate-300 group-hover:text-white truncate transition-colors">{p.name}</p><p className="text-[9px] text-slate-500 uppercase font-bold tracking-wider">{p.team}</p></div></div><div className="text-right shrink-0"><span className="text-[10px] font-black text-orange-500 bg-orange-500/10 px-1.5 py-0.5 rounded border border-orange-500/20">{p.pointsPerGame} PPG</span></div></div>)))}
               </div>
               <div className="mt-4 pt-3 border-t border-slate-800 flex justify-between items-center"><span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Roster Size</span><span className="text-xs text-white font-black bg-slate-800 px-2 py-1 rounded-lg border border-slate-700">{viewedRoster.length} / {MAX_ROUNDS}</span></div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const TeamDetailView = ({ league, onUpdateTeam }: { league: League; onUpdateTeam: (teamId: string, updates: Partial<FantasyTeam>) => void }) => {
  const { teamId } = useParams();
  const userTeam = league.teams.find(t => t.owner === 'User');
  const viewedTeam = teamId ? league.teams.find(t => t.id === teamId) : userTeam;
  const isOwnTeam = viewedTeam && userTeam && viewedTeam.id === userTeam.id;
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState('');
  const [editOwner, setEditOwner] = useState('');

  useEffect(() => { if (viewedTeam) { setEditName(viewedTeam.name); setEditOwner(viewedTeam.ownerRealName || ''); } }, [viewedTeam]);
  const handleSave = () => { if (viewedTeam && editName.trim()) { onUpdateTeam(viewedTeam.id, { name: editName, ownerRealName: editOwner }); setIsEditing(false); } };
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && viewedTeam) {
      const resizeImage = (file: File): Promise<string> => {
        return new Promise((resolve) => {
           const reader = new FileReader();
           reader.readAsDataURL(file);
           reader.onload = (event) => { const img = new Image(); img.src = event.target?.result as string; img.onload = () => { const canvas = document.createElement('canvas'); const MAX_WIDTH = 200; const MAX_HEIGHT = 200; let width = img.width; let height = img.height; if (width > height) { if (width > MAX_WIDTH) { height *= MAX_WIDTH / width; width = MAX_WIDTH; } } else { if (height > MAX_HEIGHT) { width *= MAX_HEIGHT / height; height = MAX_HEIGHT; } } canvas.width = width; canvas.height = height; const ctx = canvas.getContext('2d'); ctx?.drawImage(img, 0, 0, width, height); resolve(canvas.toDataURL('image/jpeg', 0.7)); } }
        })
      };
      try { const resizedBase64 = await resizeImage(file); onUpdateTeam(viewedTeam.id, { profilePic: resizedBase64 }); } catch (err) { console.error("Error resizing image", err); alert("Could not process image."); }
    }
  };

  if (!viewedTeam) {
     if (!teamId) {
        return (<div className="text-center py-24 space-y-4"><Users className="w-16 h-16 text-slate-700 mx-auto" /><h2 className="text-2xl font-black text-white uppercase">Team Not Found</h2><Link to="/create-team"><Button variant="primary">Join Now</Button></Link></div>);
     } else {
        return (<div className="text-center py-24 space-y-4"><AlertCircle className="w-16 h-16 text-red-500 mx-auto" /><h2 className="text-2xl font-black text-white uppercase">Team Not Found</h2><p className="text-slate-400">The team ID you are looking for does not exist in this tournament.</p><Link to={`/league/${league.id}/scoreboard`}><Button variant="secondary">Back to Scoreboard</Button></Link></div>);
     }
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-6">
          <div className={`relative group ${isOwnTeam ? 'cursor-pointer' : ''}`} onClick={() => isOwnTeam && fileInputRef.current?.click()}>
            {isOwnTeam && (<input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleFileChange} />)}
            <div className={`w-24 h-24 bg-slate-900 rounded-3xl border-2 border-slate-800 flex items-center justify-center text-4xl font-black text-slate-700 shadow-xl overflow-hidden relative transition-colors ${isOwnTeam ? 'hover:border-orange-500' : ''}`}>{viewedTeam.profilePic ? (<img src={viewedTeam.profilePic} alt={viewedTeam.name} className="w-full h-full object-cover" />) : (viewedTeam.name.charAt(0))}{isOwnTeam && (<div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"><Camera className="w-8 h-8 text-white" /></div>)}</div>
            {isOwnTeam && (<div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-slate-800 text-[8px] font-bold px-2 py-0.5 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-slate-700">EDIT PHOTO</div>)}
          </div>
          <div className="flex-1">
            {isEditing && isOwnTeam ? (
              <div className="space-y-3 p-4 bg-slate-900/50 rounded-2xl border border-slate-800 animate-in fade-in duration-200">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1"><label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Team Name</label><input value={editName} onChange={(e) => setEditName(e.target.value)} className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2 text-lg font-black text-white focus:ring-2 focus:ring-orange-600 outline-none uppercase placeholder:text-slate-700" placeholder="TEAM NAME" autoFocus /></div>
                  <div className="space-y-1"><label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Owner Name</label><input value={editOwner} onChange={(e) => setEditOwner(e.target.value)} className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2 text-sm font-bold text-white focus:ring-2 focus:ring-orange-600 outline-none placeholder:text-slate-700" placeholder="Owner Real Name" /></div>
                </div>
                <div className="flex gap-3 pt-1"><button onClick={handleSave} className="bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-colors shadow-lg shadow-orange-600/20"><Save className="w-4 h-4" /> Save Changes</button><button onClick={() => { setIsEditing(false); setEditName(viewedTeam.name); setEditOwner(viewedTeam.ownerRealName || ''); }} className="bg-slate-800 hover:bg-slate-700 text-slate-300 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors">Cancel</button></div>
              </div>
            ) : (<div className="group"><div className="flex items-center gap-4 mb-1"><h1 className="text-4xl font-black uppercase text-white tracking-tighter">{viewedTeam.name}</h1>{isOwnTeam && (<button onClick={() => setIsEditing(true)} className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-slate-500 hover:text-white hover:bg-orange-600 transition-all opacity-0 group-hover:opacity-100" title="Edit Team Details"><Edit2 className="w-4 h-4" /></button>)}</div><p className="text-slate-500 font-bold uppercase tracking-widest text-sm flex items-center gap-2"><UserCircle className="w-4 h-4" /> Owned by {viewedTeam.ownerRealName}</p></div>)}
          </div>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-2xl px-6 py-4 text-center"><p className="text-[10px] font-black text-slate-600 uppercase tracking-widest">Total Fantasy Points</p><p className="text-4xl font-black text-orange-600">{viewedTeam.totalScore}</p></div>
      </div>
      <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl">
        <div className="p-6 bg-slate-800/50 border-b border-slate-800 flex justify-between items-center"><h2 className="text-sm font-black uppercase tracking-widest text-white flex items-center gap-2"><ClipboardList className="w-5 h-5 text-orange-500" /> Roster Management</h2><span className="text-[10px] font-bold text-slate-500 bg-slate-950 px-2 py-1 rounded">{viewedTeam.roster.length} / {MAX_ROUNDS} PLAYERS</span></div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="text-[10px] font-bold text-slate-500 uppercase bg-slate-900/50 tracking-widest"><tr><th className="px-6 py-4">Player</th><th className="px-6 py-4">Position</th><th className="px-6 py-4">Team</th><th className="px-6 py-4">R64</th><th className="px-6 py-4">R32</th><th className="px-6 py-4">S16</th><th className="px-6 py-4">E8</th><th className="px-6 py-4">F4</th><th className="px-6 py-4">FIN</th><th className="px-6 py-4 text-right">TOTAL</th></tr></thead>
            <tbody className="divide-y divide-slate-800">
              {viewedTeam.roster.length ? viewedTeam.roster.map(p => (
                <tr key={p.id} className="hover:bg-slate-800/30 transition-colors group">
                  <td className="px-6 py-4 flex items-center gap-3"><div className="w-8 h-8 rounded-lg bg-slate-800 overflow-hidden border border-slate-700"><img src={p.photoUrl || `https://api.dicebear.com/7.x/avataaars/svg?seed=${p.id}`} className="w-full h-full object-cover" onError={(e) => (e.target as HTMLImageElement).src = `https://api.dicebear.com/7.x/avataaars/svg?seed=${p.id}`} /></div><div><p className="font-bold text-slate-200 group-hover:text-orange-500 transition-colors">{p.name}</p></div></td>
                  <td className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">{p.position}</td><td className="px-6 py-4 text-xs text-slate-400">{p.team}</td>
                  {p.roundPoints.map((pts, i) => (<td key={i} className={`px-6 py-4 text-xs font-mono ${pts > 0 ? 'text-white' : 'text-slate-700'}`}>{pts || '-'}</td>))}
                  <td className="px-6 py-4 text-right font-black text-orange-500 text-lg">{p.totalPoints}</td>
                </tr>
              )) : (<tr><td colSpan={10} className="px-6 py-24 text-center"><LayoutList className="w-12 h-12 text-slate-800 mx-auto" /><p className="text-slate-600 font-black uppercase tracking-widest text-xs mt-4">No players drafted yet.</p></td></tr>)}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const TournamentManager = ({ 
  league, 
  onRandomizeOrder, 
  onUpdatePlayerRoundScore, // Updated Prop
  onRemoveTeam, 
  onUpdateTeam, // New prop
  onForceAddPlayer, 
  onForceDropPlayer,
  onTogglePlayerElimination
}: { 
  league: League; 
  onRandomizeOrder: () => void;
  onUpdatePlayerRoundScore: (playerId: string, roundIdx: number, points: number) => void; // Updated Prop Type
  onRemoveTeam: (teamId: string) => void;
  onUpdateTeam: (teamId: string, updates: Partial<FantasyTeam>) => void;
  onForceAddPlayer: (teamId: string, playerId: string) => void;
  onForceDropPlayer: (teamId: string, playerId: string) => void;
  onTogglePlayerElimination: (playerId: string) => void;
}) => {
  const [activeTab, setActiveTab] = useState<'draft' | 'scores' | 'teams' | 'roster'>('draft');
  const [selectedTeamId, setSelectedTeamId] = useState(league.teams[0]?.id || '');
  const [rosterSearch, setRosterSearch] = useState('');
  const [scoreTeamIdx, setScoreTeamIdx] = useState(0); // For Score Editing Cycling
  const [editingTeam, setEditingTeam] = useState<{id: string, name: string, owner: string} | null>(null);

  // Available players for force adding
  const availablePlayers = useMemo(() => {
    return league.players.filter(p => !p.isDrafted && p.name.toLowerCase().includes(rosterSearch.toLowerCase())).slice(0, 10);
  }, [league.players, rosterSearch]);

  const selectedTeam = league.teams.find(t => t.id === selectedTeamId);
  const currentScoreTeam = league.teams[scoreTeamIdx];

  const handleNextScoreTeam = () => { setScoreTeamIdx(prev => prev === league.teams.length - 1 ? 0 : prev + 1); };
  const handlePrevScoreTeam = () => { setScoreTeamIdx(prev => prev === 0 ? league.teams.length - 1 : prev - 1); };

  const roundLabels = ['R64', 'R32', 'S16', 'E8', 'F4', 'FIN'];

  return (
    <div className="w-full space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          <h1 className="text-4xl font-black uppercase text-white tracking-tighter">Commissioner Tools</h1>
          <p className="text-slate-500">Manage tournament settings, rosters, and scoring.</p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 border-b border-slate-800 pb-1">
        {[
          { id: 'draft', label: 'Draft Order', icon: Shuffle },
          { id: 'scores', label: 'Edit Scores', icon: Edit2 },
          { id: 'teams', label: 'Manage Teams', icon: Users },
          { id: 'roster', label: 'Edit Rosters', icon: UserCheck }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex items-center gap-2 px-6 py-3 rounded-t-xl font-bold text-sm transition-all ${activeTab === tab.id ? 'bg-slate-900 text-orange-500 border-t border-x border-slate-800' : 'text-slate-500 hover:text-slate-300'}`}
          >
            <tab.icon className="w-4 h-4" /> {tab.label}
          </button>
        ))}
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-b-3xl rounded-tr-3xl p-8 min-h-[400px]">
        
        {/* Draft Order Tab */}
        {activeTab === 'draft' && (
          <div className="space-y-6 max-w-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-black text-white uppercase">Current Draft Order</h3>
              <Button onClick={onRandomizeOrder} className="flex items-center gap-2" disabled={league.draftState.isStarted}>
                <Shuffle className="w-4 h-4" /> Randomize Order
              </Button>
            </div>
            <div className="space-y-2">
              {league.draftState.pickOrder.slice(0, league.teams.length).map((tid, idx) => {
                const team = league.teams.find(t => t.id === tid);
                return (
                  <div key={idx} className="flex items-center gap-4 bg-slate-950 p-4 rounded-xl border border-slate-800">
                    <span className="font-mono text-slate-500 w-8">#{idx + 1}</span>
                    <span className="font-bold text-white">{team?.name}</span>
                    <span className="text-xs text-slate-500 uppercase ml-auto">{team?.ownerRealName}</span>
                  </div>
                );
              })}
            </div>
            {league.draftState.isStarted && <p className="text-red-500 text-sm italic">* Draft has started, order cannot be changed.</p>}
          </div>
        )}

        {/* Edit Scores Tab - Redesigned */}
        {activeTab === 'scores' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between bg-slate-950 p-4 rounded-2xl border border-slate-800">
               <button onClick={handlePrevScoreTeam} className="p-2 hover:bg-slate-800 rounded-lg transition-colors group"><ChevronLeft className="w-6 h-6 text-slate-500 group-hover:text-white" /></button>
               <div className="text-center">
                  <h3 className="font-black text-white uppercase text-xl tracking-tight">{currentScoreTeam?.name || "No Teams"}</h3>
                  <p className="text-xs text-slate-500 uppercase font-bold tracking-widest">{currentScoreTeam?.ownerRealName}</p>
               </div>
               <button onClick={handleNextScoreTeam} className="p-2 hover:bg-slate-800 rounded-lg transition-colors group"><ChevronRight className="w-6 h-6 text-slate-500 group-hover:text-white" /></button>
            </div>
            
            <div className="overflow-x-auto">
               <table className="w-full text-left">
                  <thead className="text-[10px] font-bold text-slate-500 uppercase tracking-widest border-b border-slate-800">
                     <tr>
                        <th className="px-4 py-3">Player</th>
                        <th className="px-2 py-3 text-center">Status</th>
                        {roundLabels.map(r => <th key={r} className="px-2 py-3 text-center w-16">{r}</th>)}
                        <th className="px-4 py-3 text-right">Total</th>
                     </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/50">
                     {currentScoreTeam?.roster.map(p => (
                        <tr key={p.id} className="hover:bg-slate-800/30">
                           <td className="px-4 py-3 font-bold text-white text-sm">{p.name} <span className="text-[10px] text-slate-500 block font-normal">{p.team}</span></td>
                           <td className="px-2 py-3 text-center">
                              <button 
                                onClick={() => onTogglePlayerElimination(p.id)}
                                className={`p-1.5 rounded transition-colors ${p.isEliminated ? 'bg-red-500 text-white' : 'bg-slate-800 text-slate-500 hover:text-white'}`}
                                title={p.isEliminated ? "Mark as Active" : "Mark as Eliminated"}
                              >
                                <Skull className="w-4 h-4" />
                              </button>
                           </td>
                           {p.roundPoints.map((score, rIdx) => (
                              <td key={rIdx} className="px-2 py-3 text-center">
                                 <input 
                                    type="number"
                                    min="0"
                                    className="w-12 bg-slate-950 border border-slate-700 rounded p-1 text-center text-xs font-mono text-white focus:border-orange-500 outline-none"
                                    value={score}
                                    onChange={(e) => onUpdatePlayerRoundScore(p.id, rIdx, parseInt(e.target.value) || 0)}
                                 />
                              </td>
                           ))}
                           <td className="px-4 py-3 text-right font-black text-orange-500">{p.totalPoints}</td>
                        </tr>
                     ))}
                     {(!currentScoreTeam?.roster || currentScoreTeam.roster.length === 0) && (
                        <tr><td colSpan={9} className="text-center py-8 text-slate-500 italic">No players on roster</td></tr>
                     )}
                  </tbody>
               </table>
            </div>
          </div>
        )}

        {/* Manage Teams Tab */}
        {activeTab === 'teams' && (
          <div className="space-y-6">
            <div className="flex justify-end">
               <div className="text-right">
                  <p className="text-xs text-slate-500 uppercase font-bold mb-1">Invite Code</p>
                  <p className="text-xl font-mono text-orange-500 bg-slate-950 px-3 py-1 rounded border border-slate-800 select-all">{league.id}</p>
               </div>
            </div>
            <div className="grid gap-4">
              {league.teams.map(team => (
                <div key={team.id} className="flex items-center justify-between bg-slate-950 p-4 rounded-xl border border-slate-800 group">
                  <div className="flex items-center gap-4 flex-1">
                    <div className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center text-slate-500 font-bold border border-slate-700">{team.name.charAt(0)}</div>
                    
                    {editingTeam?.id === team.id ? (
                        <div className="flex-1 grid grid-cols-2 gap-2">
                           <input 
                              value={editingTeam.name}
                              onChange={(e) => setEditingTeam({...editingTeam, name: e.target.value})}
                              className="bg-slate-900 border border-slate-700 rounded px-3 py-1 text-white text-sm"
                              placeholder="Team Name"
                              autoFocus
                           />
                           <input 
                              value={editingTeam.owner}
                              onChange={(e) => setEditingTeam({...editingTeam, owner: e.target.value})}
                              className="bg-slate-900 border border-slate-700 rounded px-3 py-1 text-white text-sm"
                              placeholder="Owner Name"
                           />
                        </div>
                    ) : (
                        <div>
                           <p className="font-bold text-white">{team.name} {team.owner === 'User' && <span className="text-[10px] bg-orange-600 px-1 rounded text-white ml-2">YOU</span>}</p>
                           <p className="text-xs text-slate-500 uppercase">{team.ownerRealName}</p>
                        </div>
                    )}
                  </div>
                  
                  <div className="flex items-center gap-2">
                     {editingTeam?.id === team.id ? (
                        <>
                           <button 
                              onClick={() => {
                                 onUpdateTeam(team.id, { name: editingTeam.name, ownerRealName: editingTeam.owner });
                                 setEditingTeam(null);
                              }}
                              className="p-2 bg-green-600/20 text-green-500 rounded hover:bg-green-600/30"
                           >
                              <Check className="w-4 h-4" />
                           </button>
                           <button 
                              onClick={() => setEditingTeam(null)}
                              className="p-2 bg-slate-800 text-slate-400 rounded hover:bg-slate-700"
                           >
                              <X className="w-4 h-4" />
                           </button>
                        </>
                     ) : (
                        <button 
                           onClick={() => setEditingTeam({ id: team.id, name: team.name, owner: team.ownerRealName || '' })}
                           className="p-2 text-slate-500 hover:text-white hover:bg-slate-800 rounded opacity-0 group-hover:opacity-100 transition-all"
                        >
                           <Edit2 className="w-4 h-4" />
                        </button>
                     )}
                     
                     {team.owner !== 'User' && !editingTeam && (
                     <Button variant="danger" onClick={() => { if(confirm(`Remove ${team.name}?`)) onRemoveTeam(team.id) }} className="opacity-0 group-hover:opacity-100 transition-opacity text-xs py-1 px-3">
                        <Trash2 className="w-3 h-3 mr-1 inline" /> Remove
                     </Button>
                     )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Roster Editor Tab */}
        {activeTab === 'roster' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="text-sm font-black text-slate-500 uppercase tracking-widest">Select Team to Edit</h3>
              <select 
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white outline-none focus:border-orange-500"
                value={selectedTeamId}
                onChange={(e) => setSelectedTeamId(e.target.value)}
              >
                {league.teams.map(t => <option key={t.id} value={t.id}>{t.name} ({t.ownerRealName})</option>)}
              </select>

              <div className="space-y-2 max-h-[400px] overflow-y-auto pr-2">
                {selectedTeam?.roster.map(p => (
                  <div key={p.id} className="flex items-center justify-between bg-slate-950 p-3 rounded-lg border border-slate-800">
                    <div className="flex items-center gap-3">
                       <img src={p.photoUrl} className="w-8 h-8 rounded bg-slate-900 object-cover" />
                       <div>
                          <p className="text-sm font-bold text-slate-200">{p.name}</p>
                          <p className="text-[10px] text-slate-500 uppercase">{p.team}</p>
                       </div>
                    </div>
                    <button 
                      onClick={() => onForceDropPlayer(selectedTeam.id, p.id)}
                      className="text-red-500 hover:text-red-400 p-2 hover:bg-red-500/10 rounded"
                      title="Drop Player"
                    >
                      <UserMinus className="w-4 h-4" />
                    </button>
                  </div>
                ))}
                {selectedTeam?.roster.length === 0 && <p className="text-slate-600 text-center py-8 italic">Empty Roster</p>}
              </div>
            </div>

            <div className="space-y-4 border-l border-slate-800 pl-8">
              <h3 className="text-sm font-black text-slate-500 uppercase tracking-widest">Add Player</h3>
              <div className="relative">
                 <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 w-4 h-4" />
                 <input 
                   value={rosterSearch}
                   onChange={(e) => setRosterSearch(e.target.value)}
                   placeholder="Search available players..."
                   className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2 pl-9 pr-4 text-white text-sm focus:border-orange-500 outline-none"
                 />
              </div>
              <div className="space-y-2 max-h-[400px] overflow-y-auto pr-2">
                {availablePlayers.map(p => (
                  <div key={p.id} className="flex items-center justify-between bg-slate-950 p-3 rounded-lg border border-slate-800">
                    <div>
                       <p className="text-sm font-bold text-slate-200">{p.name}</p>
                       <p className="text-[10px] text-slate-500 uppercase">{p.team} • {p.pointsPerGame} PPG</p>
                    </div>
                    <button 
                      onClick={() => onForceAddPlayer(selectedTeam.id, p.id)}
                      className="text-green-500 hover:text-green-400 p-2 hover:bg-green-500/10 rounded"
                      title="Add Player"
                    >
                      <UserPlus className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const LeagueManager = ({ leagues, setLeagues }: { leagues: League[], setLeagues: React.Dispatch<React.SetStateAction<League[]>> }) => {
  const { leagueId } = useParams();
  const league = leagues.find(l => l.id === leagueId);

  if (!league) return (
     <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center space-y-4">
        <AlertCircle className="w-16 h-16 text-red-500" />
        <h1 className="text-2xl font-black text-white uppercase">League Not Found</h1>
        <Link to="/"><Button>Return Home</Button></Link>
     </div>
  );

  const updateLeague = (updates: Partial<League>) => {
    setLeagues((prev: League[]) => prev.map((l: League) => l.id === leagueId ? { ...l, ...updates } : l));
  };
  
  const handleAddTeam = (team: FantasyTeam) => {
     updateLeague({ teams: [...league.teams, team] });
  };
  
  const handleStartDraft = () => {
    const order = league.teams.map(t => t.id).sort(() => Math.random() - 0.5);
    updateLeague({
      draftState: {
        ...league.draftState,
        isStarted: true,
        pickOrder: order
      }
    });
  };
  
  const handlePick = (playerId: string) => {
      const currentTeamId = league.draftState.pickOrder[league.draftState.currentPickIndex];
      const player = league.players.find(p => p.id === playerId);
      const team = league.teams.find(t => t.id === currentTeamId);
      
      if (!player || !team) return;
      
      const updatedPlayers = league.players.map(p => p.id === playerId ? { ...p, isDrafted: true, draftedBy: team.name } : p);
      const updatedTeams = league.teams.map(t => t.id === currentTeamId ? { ...t, roster: [...t.roster, { ...player, isDrafted: true, draftedBy: team.name }] } : t);
      
      let newPickIndex = league.draftState.currentPickIndex + 1;
      let nextRound = league.draftState.currentRound;
      let isSnakeForward = league.draftState.isSnakeForward;
      let pickOrder = [...league.draftState.pickOrder];
      let isCompleted = league.draftState.isCompleted;

      if (newPickIndex >= pickOrder.length) {
         newPickIndex = 0;
         nextRound++;
         isSnakeForward = !isSnakeForward;
         pickOrder = pickOrder.reverse();
      }
      
      if (nextRound > MAX_ROUNDS) isCompleted = true;

      updateLeague({
         players: updatedPlayers,
         teams: updatedTeams,
         draftState: {
            ...league.draftState,
            currentRound: nextRound,
            currentPickIndex: newPickIndex,
            pickOrder: pickOrder,
            isSnakeForward,
            isCompleted
         }
      });
  };
  
  const handleSimulate = async () => {
    const draftedPlayers = league.players.filter(p => p.isDrafted && !p.isEliminated);
    if (draftedPlayers.length === 0) return;
    
    const results = await simulateTournamentProgress(draftedPlayers);
    
    let updatedPlayers = [...league.players];
    let updatedTeams = [...league.teams];
    
    results.forEach(res => {
       const pIndex = updatedPlayers.findIndex(p => p.id === res.playerId);
       if (pIndex !== -1) {
          const p = updatedPlayers[pIndex];
          const roundIdx = p.roundPoints.findIndex(s => s === 0);
          if (roundIdx !== -1) {
             const newRounds = [...p.roundPoints];
             newRounds[roundIdx] = res.pointsScored;
             updatedPlayers[pIndex] = { 
                ...p, 
                roundPoints: newRounds, 
                totalPoints: p.totalPoints + res.pointsScored 
             };
          }
       }
    });
    
    updatedTeams = updatedTeams.map(t => ({
       ...t,
       roster: t.roster.map(rp => updatedPlayers.find(up => up.id === rp.id) || rp),
       totalScore: t.roster.reduce((acc, p) => {
          const updatedP = updatedPlayers.find(up => up.id === p.id);
          return acc + (updatedP ? updatedP.totalPoints : 0);
       }, 0)
    }));
    
    updateLeague({ players: updatedPlayers, teams: updatedTeams });
  };

  return (
    <>
      <Navbar activeLeague={league} />
      <div className="w-full px-4 sm:px-8 lg:px-12 py-8">
        <Routes>
           <Route path="my-tournament" element={<TournamentDashboard league={league} onAddTeam={handleAddTeam} onSimulate={handleSimulate} />} />
           <Route path="scoreboard" element={<ScoreBoard league={league} />} />
           <Route path="draft" element={<DraftRoom league={league} onStartDraft={handleStartDraft} onPick={handlePick} />} />
           <Route path="players" element={<PlayerScouting league={league} onToggleFavorite={(id) => {
               const updatedPlayers = league.players.map(p => p.id === id ? { ...p, isFavorite: !p.isFavorite } : p);
               updateLeague({ players: updatedPlayers });
           }} />} />
           <Route path="my-team" element={<TeamDetailView league={league} onUpdateTeam={(tid, updates) => {
               const updatedTeams = league.teams.map(t => t.id === tid ? { ...t, ...updates } : t);
               updateLeague({ teams: updatedTeams });
           }} />} />
           <Route path="team/:teamId" element={<TeamDetailView league={league} onUpdateTeam={(tid, updates) => {
               const updatedTeams = league.teams.map(t => t.id === tid ? { ...t, ...updates } : t);
               updateLeague({ teams: updatedTeams });
           }} />} />
           <Route path="manager" element={<TournamentManager 
              league={league} 
              onRandomizeOrder={() => {
                 const order = league.teams.map(t => t.id).sort(() => Math.random() - 0.5);
                 updateLeague({ draftState: { ...league.draftState, pickOrder: order } });
              }}
              onUpdatePlayerRoundScore={(pid, ridx, pts) => {
                 const updatedPlayers = league.players.map(p => {
                    if (p.id === pid) {
                       const newRounds = [...p.roundPoints];
                       newRounds[ridx] = pts;
                       const newTotal = newRounds.reduce((a, b) => a + b, 0);
                       return { ...p, roundPoints: newRounds, totalPoints: newTotal };
                    }
                    return p;
                 });
                 const updatedTeams = league.teams.map(t => ({
                     ...t,
                     roster: t.roster.map(r => updatedPlayers.find(up => up.id === r.id) || r),
                     totalScore: t.roster.reduce((acc, r) => {
                        const up = updatedPlayers.find(u => u.id === r.id);
                        return acc + (up ? up.totalPoints : 0);
                     }, 0)
                 }));
                 updateLeague({ players: updatedPlayers, teams: updatedTeams });
              }}
              onRemoveTeam={(tid) => {
                 updateLeague({ teams: league.teams.filter(t => t.id !== tid) });
              }}
              onUpdateTeam={(tid, updates) => {
                 updateLeague({ teams: league.teams.map(t => t.id === tid ? { ...t, ...updates } : t) });
              }}
              /* Fix missing currentTeamId error by using provided tid */
              onForceAddPlayer={(tid, pid) => {
                  const player = league.players.find(p => p.id === pid);
                  const team = league.teams.find(t => t.id === tid);
                  if (!player || !team) return;
                  const updatedPlayers = league.players.map(p => p.id === pid ? { ...p, isDrafted: true, draftedBy: team.name } : p);
                  const updatedTeams = league.teams.map(t => t.id === tid ? { ...t, roster: [...t.roster, { ...player, isDrafted: true, draftedBy: team.name }] } : t);
                  updateLeague({ players: updatedPlayers, teams: updatedTeams });
              }}
              /* Fix missing currentTeamId error by using provided tid */
              onForceDropPlayer={(tid, pid) => {
                  const updatedPlayers = league.players.map(p => p.id === pid ? { ...p, isDrafted: false, draftedBy: undefined } : p);
                  const updatedTeams = league.teams.map(t => t.id === tid ? { ...t, roster: t.roster.filter(p => p.id !== pid) } : t);
                  updateLeague({ players: updatedPlayers, teams: updatedTeams });
              }}
              onTogglePlayerElimination={(pid) => {
                 const updatedPlayers = league.players.map(p => p.id === pid ? { ...p, isEliminated: !p.isEliminated } : p);
                 const updatedTeams = league.teams.map(t => ({
                     ...t,
                     roster: t.roster.map(r => updatedPlayers.find(up => up.id === r.id) || r)
                 }));
                 updateLeague({ players: updatedPlayers, teams: updatedTeams });
              }}
           />} />
        </Routes>
      </div>
      <div className="fixed bottom-0 left-0 w-full z-10 text-center py-2 bg-slate-950/80 backdrop-blur pointer-events-none">
        <span className="text-slate-500 text-[10px] uppercase font-bold tracking-widest opacity-60">Created by Joshua Steinberg</span>
      </div>
    </>
  );
};

const CreateTournament = ({ onCreate }: { onCreate: (name: string, teamName: string, ownerName: string) => string }) => {
  const [step, setStep] = useState(1);
  const [tournamentName, setTournamentName] = useState('');
  const [teamName, setTeamName] = useState('');
  const [ownerName, setOwnerName] = useState('');
  const navigate = useNavigate();

  const handleFinalize = () => {
    const leagueId = onCreate(tournamentName, teamName, ownerName);
    navigate(`/league/${leagueId}/my-tournament`);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 p-4 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-orange-600/20 rounded-full blur-[100px]" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-600/20 rounded-full blur-[100px]" />
      </div>
      <div className="w-full max-w-md bg-slate-900/80 backdrop-blur-xl p-8 rounded-3xl border border-slate-800 space-y-8 shadow-2xl relative z-10 animate-in zoom-in-95 duration-300">
        
        {/* Step Indicator */}
        <div className="flex justify-center gap-2">
          <div className={`h-1.5 w-12 rounded-full transition-all ${step >= 1 ? 'bg-orange-600' : 'bg-slate-800'}`} />
          <div className={`h-1.5 w-12 rounded-full transition-all ${step >= 2 ? 'bg-orange-600' : 'bg-slate-800'}`} />
        </div>

        {step === 1 ? (
          <>
            <div className="text-center space-y-2">
               <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-700 rounded-2xl mx-auto flex items-center justify-center shadow-lg shadow-orange-500/30 rotate-3">
                  <Trophy className="w-8 h-8 text-white" />
               </div>
               <h1 className="text-3xl font-black text-white uppercase tracking-tight pt-4">Create Tournament</h1>
               <p className="text-slate-400 font-medium">Step 1: Name your tournament</p>
            </div>
            <div className="space-y-4">
               <div className="space-y-2">
                  <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">Tournament Name</label>
                  <input 
                    value={tournamentName} onChange={e => setTournamentName(e.target.value)} 
                    placeholder="e.g. Office Madness 2026" 
                    className="w-full bg-slate-950 border border-slate-800 p-4 rounded-xl text-white outline-none focus:ring-2 focus:ring-orange-600 transition-all placeholder:text-slate-700 font-bold"
                    autoFocus
                  />
               </div>
               <Button variant="primary" fullWidth className="py-4 text-lg shadow-xl shadow-orange-600/20" onClick={() => setStep(2)} disabled={!tournamentName.trim()}>
                  Next Step
               </Button>
               <Link to="/" className="block">
                  <Button variant="ghost" fullWidth className="py-4">Cancel</Button>
               </Link>
            </div>
          </>
        ) : (
          <>
            <div className="text-center space-y-2">
               <div className="w-16 h-16 bg-slate-800 rounded-2xl mx-auto flex items-center justify-center shadow-lg border border-slate-700 -rotate-3">
                  <UserPlus className="w-8 h-8 text-white" />
               </div>
               <h1 className="text-3xl font-black text-white uppercase tracking-tight pt-4">Your Team</h1>
               <p className="text-slate-400 font-medium">Step 2: Define your squad for "{tournamentName}"</p>
            </div>
            <div className="space-y-4">
               <div className="space-y-2">
                  <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">Team Name</label>
                  <input 
                    value={teamName} onChange={e => setTeamName(e.target.value)} 
                    placeholder="e.g. Bucket Getters" 
                    className="w-full bg-slate-950 border border-slate-800 p-4 rounded-xl text-white outline-none focus:ring-2 focus:ring-orange-600 transition-all placeholder:text-slate-700 font-bold uppercase"
                    autoFocus
                  />
               </div>
               <div className="space-y-2">
                  <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">Coach Name</label>
                  <input 
                    value={ownerName} onChange={e => setOwnerName(e.target.value)} 
                    placeholder="Your Real Name" 
                    className="w-full bg-slate-950 border border-slate-800 p-4 rounded-xl text-white outline-none focus:ring-2 focus:ring-orange-600 transition-all placeholder:text-slate-700 font-bold"
                  />
               </div>
               <div className="grid grid-cols-2 gap-4">
                 <Button variant="secondary" fullWidth className="py-4 font-bold" onClick={() => setStep(1)}>
                    Back
                 </Button>
                 <Button variant="primary" fullWidth className="py-4 text-lg shadow-xl shadow-orange-600/20" onClick={handleFinalize} disabled={!teamName.trim() || !ownerName.trim()}>
                    Finish
                 </Button>
               </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

const CreateTeam = ({ onJoin }: { onJoin: (leagueId: string, team: FantasyTeam) => void }) => {
  const [leagueId, setLeagueId] = useState('');
  const [teamName, setTeamName] = useState('');
  const [ownerName, setOwnerName] = useState('');
  const navigate = useNavigate();
  
  const handleJoin = () => {
    const team: FantasyTeam = {
      id: Math.random().toString(36).substring(2, 9),
      name: teamName,
      owner: 'User',
      ownerRealName: ownerName,
      roster: [],
      totalScore: 0
    };
    onJoin(leagueId, team);
    navigate(`/league/${leagueId}/my-tournament`);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 p-4 relative overflow-hidden">
       <div className="absolute inset-0 pointer-events-none">
          <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-orange-600/20 rounded-full blur-[100px]" />
          <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/20 rounded-full blur-[100px]" />
      </div>
      <div className="w-full max-w-md bg-slate-900/80 backdrop-blur-xl p-8 rounded-3xl border border-slate-800 space-y-8 shadow-2xl relative z-10 animate-in zoom-in-95 duration-300">
        <div className="text-center space-y-2">
           <div className="w-16 h-16 bg-slate-800 rounded-2xl mx-auto flex items-center justify-center shadow-lg border border-slate-700 -rotate-3">
              <UserPlus className="w-8 h-8 text-white" />
           </div>
           <h1 className="text-3xl font-black text-white uppercase tracking-tight pt-4">Join League</h1>
           <p className="text-slate-400 font-medium">Enter league code to join</p>
        </div>
        <div className="space-y-4">
           <div className="space-y-2">
              <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">League ID</label>
              <input value={leagueId} onChange={e => setLeagueId(e.target.value)} placeholder="ENTER CODE" className="w-full bg-slate-950 border border-slate-800 p-4 rounded-xl text-white outline-none focus:ring-2 focus:ring-orange-600 transition-all placeholder:text-slate-700 font-mono font-bold uppercase" />
           </div>
           <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                 <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">Team Name</label>
                 <input value={teamName} onChange={e => setTeamName(e.target.value)} placeholder="Team Name" className="w-full bg-slate-950 border border-slate-800 p-4 rounded-xl text-white outline-none focus:ring-2 focus:ring-orange-600 transition-all placeholder:text-slate-700 font-bold" />
              </div>
              <div className="space-y-2">
                 <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">Owner</label>
                 <input value={ownerName} onChange={e => setOwnerName(e.target.value)} placeholder="Your Name" className="w-full bg-slate-950 border border-slate-800 p-4 rounded-xl text-white outline-none focus:ring-2 focus:ring-orange-600 transition-all placeholder:text-slate-700 font-bold" />
              </div>
           </div>
           
           <Button variant="primary" fullWidth className="py-4 text-lg shadow-xl shadow-orange-600/20" onClick={handleJoin} disabled={!leagueId || !teamName || !ownerName}>
              Join Tournament
           </Button>
           <Link to="/" className="block">
              <Button variant="ghost" fullWidth className="py-4">Cancel</Button>
           </Link>
        </div>
      </div>
    </div>
  );
};

const App = () => {
  const [leagues, setLeagues] = useState<League[]>(() => {
    try {
      const saved = localStorage.getItem('march_madness_leagues_2026');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('march_madness_leagues_2026', JSON.stringify(leagues));
  }, [leagues]);

  const handleCreateLeague = (name: string, teamName: string, ownerName: string): string => {
    const id = generateTournamentId();
    const newTeam: FantasyTeam = {
      id: Math.random().toString(36).substring(2, 9),
      name: teamName,
      owner: 'User',
      ownerRealName: ownerName,
      roster: [],
      totalScore: 0
    };
    const newLeague: League = {
      id,
      name,
      inviteCode: Math.random().toString(36).substring(7),
      teams: [newTeam],
      draftState: {
        isStarted: false,
        isCompleted: false,
        currentRound: 1,
        currentPickIndex: 0,
        pickOrder: [],
        isSnakeForward: true
      },
      players: JSON.parse(JSON.stringify(INITIAL_PLAYER_POOL))
    };
    setLeagues(prev => [...prev, newLeague]);
    return id;
  };

  const handleJoinLeague = (leagueId: string, team: FantasyTeam) => {
    setLeagues(prev => prev.map(l => {
      if (l.id === leagueId) {
        return { ...l, teams: [...l.teams, team] };
      }
      return l;
    }));
  };

  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={
           <>
              <Navbar activeLeague={leagues.length > 0 ? leagues[0] : undefined} />
              <LandingPage activeLeagueId={leagues.length > 0 ? leagues[0].id : null} />
           </>
        } />
        <Route path="/ncaa-scores" element={<NCAAScoresPage league={leagues.length > 0 ? leagues[0] : undefined} />} />
        <Route path="/create-tournament" element={<CreateTournament onCreate={handleCreateLeague} />} />
        <Route path="/create-team" element={<CreateTeam onJoin={handleJoinLeague} />} />
        <Route path="/league/:leagueId/*" element={<LeagueManager leagues={leagues} setLeagues={setLeagues} />} />
        {/* Fallback to Home */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </HashRouter>
  );
};

export default App;