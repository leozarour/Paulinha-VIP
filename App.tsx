import React, { useState, useEffect } from 'react';
import { MOCK_VIDEOS } from './constants';
import { UserState, VideoContent } from './types';
import VideoCard from './components/VideoCard';
import ChatWidget from './components/ChatWidget';
import Button from './components/Button';

const App: React.FC = () => {
  // --- State ---
  const [userState, setUserState] = useState<UserState>({
    isVip: false,
    unlockedVideos: []
  });
  
  const [showModal, setShowModal] = useState<VideoContent | null>(null);
  const [activeTab, setActiveTab] = useState<'all' | 'premium' | 'free'>('all');
  const [isPlaying, setIsPlaying] = useState<VideoContent | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // --- Persistence ---
  useEffect(() => {
    const saved = localStorage.getItem('paulinha_app_state');
    if (saved) {
      setUserState(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('paulinha_app_state', JSON.stringify(userState));
  }, [userState]);

  // --- Handlers ---
  const handleUnlock = (video: VideoContent) => {
    if (!video.price) return;
    setShowModal(video);
  };

  const confirmPurchase = () => {
    if (showModal) {
      setUserState(prev => ({
        ...prev,
        isVip: true, // Simplified: buying one makes you VIP for this demo
        unlockedVideos: [...prev.unlockedVideos, showModal.id]
      }));
      setShowModal(null);
      // Optional: Auto play after purchase
      setIsPlaying(showModal);
    }
  };

  const handlePlay = (video: VideoContent) => {
    setIsPlaying(video);
  };

  const filteredVideos = MOCK_VIDEOS.filter(v => {
    if (activeTab === 'premium') return v.isPremium;
    if (activeTab === 'free') return !v.isPremium;
    return true;
  });

  // --- UI Components ---
  
  return (
    <div className="min-h-screen bg-black font-sans selection:bg-brand-gold selection:text-black pb-20">
      
      {/* Navbar */}
      <nav className="fixed w-full z-40 bg-black/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center gap-2">
               <span className="text-3xl font-serif font-bold bg-gradient-to-r from-brand-gold to-white bg-clip-text text-transparent">
                 Paulinha<span className="text-brand-gold italic">VIP</span>
               </span>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#" className="text-zinc-300 hover:text-brand-gold transition-colors text-sm uppercase tracking-widest">Início</a>
              <a href="#gallery" className="text-zinc-300 hover:text-brand-gold transition-colors text-sm uppercase tracking-widest">Vídeos</a>
              <a href="#" className="text-zinc-300 hover:text-brand-gold transition-colors text-sm uppercase tracking-widest">Sobre</a>
              
              {userState.isVip ? (
                 <div className="px-4 py-1 border border-brand-gold/50 rounded-full text-brand-gold text-xs font-bold tracking-widest uppercase">
                   Membro VIP Ativo
                 </div>
              ) : (
                <Button variant="gold" className="px-6 py-2 text-sm">
                  Assinar VIP
                </Button>
              )}
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-white p-2">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMenuOpen && (
           <div className="md:hidden bg-zinc-900 border-b border-white/10 absolute w-full">
             <div className="px-4 pt-2 pb-6 space-y-2 flex flex-col items-center">
                <a href="#" className="block px-3 py-2 text-white font-bold" onClick={() => setIsMenuOpen(false)}>Início</a>
                <a href="#gallery" className="block px-3 py-2 text-zinc-300" onClick={() => setIsMenuOpen(false)}>Vídeos</a>
                <Button variant="gold" fullWidth onClick={() => setIsMenuOpen(false)}>Assinar VIP</Button>
             </div>
           </div>
        )}
      </nav>

      {/* Hero Section */}
      <div className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0">
          <img 
            src="https://picsum.photos/id/129/1920/1080" 
            alt="Background" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-transparent"></div>
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <p className="text-brand-gold uppercase tracking-[0.3em] text-sm mb-4 animate-pulse">Conteúdo Exclusivo & Premium</p>
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 leading-tight drop-shadow-2xl">
            Descubra o meu lado <br/> <span className="italic text-brand-gold">mais íntimo</span>.
          </h1>
          <p className="text-zinc-300 text-lg md:text-xl mb-10 max-w-2xl mx-auto font-light">
            Tenha acesso ilimitado a vídeos exclusivos, ensaios fotográficos e converse comigo diretamente. A experiência completa que você merece.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="gold" className="text-lg px-10 py-4 shadow-brand-gold/20" onClick={() => window.location.href = '#gallery'}>
              Ver Conteúdos
            </Button>
            <Button variant="outline" className="text-lg px-10 py-4">
              Saiba Mais
            </Button>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="max-w-7xl mx-auto px-4 mt-12 mb-8" id="gallery">
        <div className="flex justify-center gap-4 mb-8">
          {(['all', 'premium', 'free'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2 rounded-full text-sm uppercase tracking-widest transition-all ${
                activeTab === tab 
                  ? 'bg-white text-black font-bold' 
                  : 'bg-zinc-900 text-zinc-400 hover:bg-zinc-800'
              }`}
            >
              {tab === 'all' ? 'Todos' : tab === 'premium' ? 'VIP' : 'Gratuito'}
            </button>
          ))}
        </div>

        {/* Video Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredVideos.map((video) => (
            <VideoCard
              key={video.id}
              video={video}
              isUnlocked={!video.isPremium || userState.unlockedVideos.includes(video.id) || userState.isVip}
              onUnlock={handleUnlock}
              onPlay={handlePlay}
            />
          ))}
        </div>
      </div>

      {/* Footer CTA */}
      <div className="bg-zinc-900 py-20 mt-20 border-t border-zinc-800">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-serif font-bold text-white mb-6">Pronto para subir de nível?</h2>
          <p className="text-zinc-400 mb-8">
            Torne-se um membro VIP hoje e desbloqueie todo o catálogo, receba prioridade no chat e veja conteúdos que não posto em nenhum outro lugar.
          </p>
          <Button variant="gold" className="px-12 py-4 text-xl w-full sm:w-auto">
            Quero ser VIP
          </Button>
        </div>
      </div>

      {/* Purchase Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm animate-fade-in">
          <div className="bg-zinc-900 border border-zinc-700 rounded-2xl p-8 max-w-md w-full relative shadow-2xl">
            <button 
              onClick={() => setShowModal(null)}
              className="absolute top-4 right-4 text-zinc-500 hover:text-white"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <div className="text-center">
              <div className="w-16 h-16 bg-brand-gold/20 rounded-full flex items-center justify-center mx-auto mb-4">
                 <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8 text-brand-gold">
                  <path fillRule="evenodd" d="M12 1.5a5.25 5.25 0 00-5.25 5.25v3a3 3 0 00-3 3v6.75a3 3 0 003 3h10.5a3 3 0 003-3v-6.75a3 3 0 00-3-3v-3c0-2.9-2.35-5.25-5.25-5.25zm3.75 8.25v-3a3.75 3.75 0 10-7.5 0v3h7.5z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="text-2xl font-serif font-bold text-white mb-2">Desbloquear Conteúdo</h3>
              <p className="text-zinc-400 mb-6">
                Você está prestes a liberar <strong className="text-white">{showModal.title}</strong>.
              </p>
              
              <div className="bg-zinc-800 rounded-lg p-4 mb-6 flex justify-between items-center border border-zinc-700">
                <span className="text-zinc-300">Valor Único</span>
                <span className="text-2xl font-bold text-brand-gold">R$ {showModal.price?.toFixed(2)}</span>
              </div>

              <Button variant="gold" fullWidth onClick={confirmPurchase}>
                Confirmar Compra
              </Button>
              <p className="mt-4 text-xs text-zinc-500">
                Acesso imediato. Pagamento seguro e discreto.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Video Player Overlay */}
      {isPlaying && (
        <div className="fixed inset-0 z-50 bg-black flex flex-col">
          <div className="flex justify-between items-center p-4 bg-black/50 absolute top-0 w-full z-10">
            <h3 className="text-white font-bold">{isPlaying.title}</h3>
            <button onClick={() => setIsPlaying(null)} className="text-white hover:text-brand-gold">
               <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <div className="flex-1 flex items-center justify-center bg-black">
             {/* Mock Player */}
             <div className="w-full max-w-5xl aspect-video bg-zinc-900 relative group">
                <img src={isPlaying.thumbnailUrl} className="w-full h-full object-cover opacity-50" />
                <div className="absolute inset-0 flex items-center justify-center">
                   <div className="w-16 h-16 border-4 border-white/20 border-t-brand-gold rounded-full animate-spin"></div>
                </div>
                <div className="absolute bottom-10 left-0 w-full text-center text-white font-mono">
                  Simulando reprodução de vídeo...
                </div>
             </div>
          </div>
        </div>
      )}

      <ChatWidget />
    </div>
  );
};

export default App;