import React, { useState, useEffect, useRef } from 'react';
import {
  Music,
  User,
  Sparkles,
  Rocket,
  Plus,
  Compass,
  Play,
  X,
  Edit3,
  Wand2,
  ChevronLeft,
  Shuffle,
  Clock,
  ChevronRight,
  LogOut,
  Trash2,
  Monitor,
  MessageSquare,
  Info,
  Dices,
  Settings
} from 'lucide-react';

// Removed aistudio global

interface Track {
  id: string;
  title: string;
  image: string;
  audioUrl: string;
}

const INITIAL_TRACKS: Record<string, Track> = {
  't1': { id: 't1', title: 'Galiyon Mein ...', image: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&w=400&q=80', audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' },
  't2': { id: 't2', title: 'Chutki Kali', image: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=400&q=80', audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3' },
  't3': { id: 't3', title: 'Payal Ki Jhankar', image: 'https://images.unsplash.com/photo-1500964757637-c85e8a162699?auto=format&fit=crop&w=400&q=80', audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3' },
  't4': { id: 't4', title: 'Stormy Nights', image: 'https://images.unsplash.com/photo-1605806616949-1e87b487cb2a?auto=format&fit=crop&w=400&q=80', audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3' },
  't5': { id: 't5', title: 'Electric Dreams', image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=400&q=80', audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3' },
  't6': { id: 't6', title: 'Cosmic Journey', image: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=400&q=80', audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3' },
};

// --- Components ---

const BottomPlayer = ({ currentTrack, isPlaying, togglePlay }: { currentTrack: Track, isPlaying: boolean, togglePlay: () => void }) => (
  <div className="fixed bottom-4 left-4 right-4 bg-black/60 backdrop-blur-xl border border-neutral-800/50 rounded-2xl p-3 flex items-center gap-3 shadow-2xl z-50">
    <div className="w-12 h-12 rounded-xl overflow-hidden flex-shrink-0">
      <img
        src={currentTrack.image}
        alt="Thumbnail"
        className="w-full h-full object-cover"
      />
    </div>
    <div className="flex-1 min-w-0">
      <h4 className="text-white font-semibold truncate text-base">{currentTrack.title}</h4>
      <p className="text-neutral-400 text-sm">{isPlaying ? 'Playing...' : 'Paused'}</p>
    </div>
    <button 
      onClick={togglePlay}
      className="w-12 h-12 bg-[#9b87f5] hover:bg-[#8b77e5] rounded-full flex items-center justify-center text-white flex-shrink-0 transition-colors shadow-lg shadow-purple-500/20"
    >
      {isPlaying ? <div className="w-4 h-4 bg-white rounded-sm" /> : <Play className="w-5 h-5 ml-1 fill-current" />}
    </button>
  </div>
);

const TrackCard = ({ track, onPlay, isPlaying }: { track: Track, onPlay: () => void, isPlaying: boolean }) => (
  <div className="min-w-[160px] w-[160px] flex flex-col gap-2 snap-start">
    <div className="relative aspect-square rounded-2xl overflow-hidden group cursor-pointer" onClick={onPlay}>
      <img src={track.image} alt={track.title} className="w-full h-full object-cover" />
      <div className={`absolute inset-0 transition-colors flex items-center justify-center ${isPlaying ? 'bg-black/40' : 'bg-black/20 group-hover:bg-black/40'}`}>
        <div className={`w-12 h-12 bg-[#9b87f5]/90 backdrop-blur-sm rounded-full flex items-center justify-center text-white shadow-lg transition-transform ${isPlaying ? 'scale-100' : 'transform scale-90 group-hover:scale-100'}`}>
          {isPlaying ? <div className="w-4 h-4 bg-white rounded-sm" /> : <Play className="w-5 h-5 ml-1 fill-current" />}
        </div>
      </div>
    </div>
    <div className="bg-black/40 backdrop-blur-md border border-neutral-800/50 rounded-2xl p-3 flex flex-col gap-2">
      <h4 className="text-white font-semibold truncate text-sm">{track.title}</h4>
      <div className="flex gap-2">
        <button className="flex-1 flex items-center justify-center gap-1.5 text-[11px] font-medium text-neutral-300 bg-neutral-800/50 hover:bg-neutral-700 py-1.5 rounded-lg transition-colors border border-neutral-700/50">
          <Edit3 className="w-3 h-3" /> Prompt
        </button>
        <button className="flex-1 flex items-center justify-center gap-1.5 text-[11px] font-medium text-neutral-300 bg-neutral-800/50 hover:bg-neutral-700 py-1.5 rounded-lg transition-colors border border-neutral-700/50">
          <Sparkles className="w-3 h-3" /> Similar
        </button>
      </div>
    </div>
  </div>
);

// --- Views ---

const HERO_IMAGES = [
  { url: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=800&q=80", name: "Live Concerts" },
  { url: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=800&q=80", name: "Studio Sessions" },
  { url: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=800&q=80", name: "Electronic Beats" },
  { url: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80", name: "Festival Vibes" },
  { url: "https://images.unsplash.com/photo-1493225457124-a1a2a5bf994e?auto=format&fit=crop&w=800&q=80", name: "Acoustic Melodies" }
];

const HomeView = ({ setView }: { setView: (v: string) => void }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % HERO_IMAGES.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
  <div className="flex flex-col gap-8 pb-28 animate-in fade-in duration-300">
    {/* Header */}
    <header className="flex justify-between items-center py-4 px-5">
      <div className="flex items-center text-white font-bold text-2xl tracking-tighter">
        <Music className="w-6 h-6 mr-2 text-[#9b87f5]" /> Ai Dhareswh
      </div>
      <button 
        onClick={() => setView('profile')}
        className="p-2.5 bg-neutral-800/80 rounded-full text-neutral-300 hover:text-white transition-colors border border-neutral-700/50"
      >
        <User className="w-5 h-5" />
      </button>
    </header>

    {/* Hero Card */}
    <div className="px-5">
      <div className="relative rounded-[2rem] overflow-hidden h-64 shadow-2xl border border-neutral-800/50">
        {HERO_IMAGES.map((img, index) => (
          <img
            key={img.url}
            src={img.url}
            alt={img.name}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
              index === currentImageIndex ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent pointer-events-none" />
        <div className="absolute inset-0 p-6 flex flex-col justify-end">
          <button 
            onClick={() => setView('generate')}
            className="bg-[#9b87f5] hover:bg-[#8b77e5] transition-colors text-white text-sm font-semibold px-3.5 py-1.5 rounded-xl w-fit flex items-center gap-1.5 mb-3 shadow-lg shadow-purple-500/20 active:scale-95 relative z-10"
          >
            <Sparkles className="w-4 h-4" /> AI-Powered
          </button>
          
          <div className="relative h-[2.2rem] mb-2 w-full">
            {HERO_IMAGES.map((img, index) => (
              <h1 
                key={img.url}
                className={`absolute bottom-0 left-0 text-[2rem] font-bold text-white leading-[1.1] tracking-tight transition-opacity duration-1000 whitespace-nowrap ${
                  index === currentImageIndex ? 'opacity-100' : 'opacity-0'
                }`}
              >
                {img.name}
              </h1>
            ))}
          </div>
          
          <p className="text-neutral-300 text-[15px] max-w-[85%] leading-snug relative z-10">
            Turn your ideas into beautiful melodies
          </p>
        </div>
      </div>
    </div>

    {/* Get Started Section */}
    <div className="px-5">
      <h2 className="text-[22px] font-bold text-white flex items-center gap-2.5 mb-5 tracking-tight">
        <Rocket className="w-5 h-5 text-neutral-400" /> Get started
      </h2>
      <div className="grid grid-cols-2 gap-4">
        {/* Generate Button */}
        <button
          onClick={() => setView('generate')}
          className="bg-black/40 backdrop-blur-md border border-[#3b2d4a] rounded-[2rem] p-6 flex flex-col items-center justify-center gap-4 hover:bg-black/60 transition-colors aspect-square shadow-lg"
        >
          <div className="w-14 h-14 bg-[#9b87f5]/20 rounded-2xl flex items-center justify-center text-[#9b87f5]">
            <Plus className="w-7 h-7" />
          </div>
          <div className="text-center">
            <div className="text-white font-bold text-lg leading-tight">Generate</div>
            <div className="text-white font-bold text-lg leading-tight">Music</div>
          </div>
        </button>

        {/* Discover Button */}
        <button
          onClick={() => setView('discover')}
          className="bg-black/40 backdrop-blur-md border border-[#2d3b5a] rounded-[2rem] p-6 flex flex-col items-center justify-center gap-4 hover:bg-black/60 transition-colors aspect-square shadow-lg"
        >
          <div className="w-14 h-14 bg-[#3b82f6]/20 rounded-2xl flex items-center justify-center text-[#3b82f6]">
            <Compass className="w-7 h-7" />
          </div>
          <div className="text-center">
            <div className="text-white font-bold text-lg leading-tight">Discover</div>
            <div className="text-white font-bold text-lg leading-tight">Music</div>
          </div>
        </button>
      </div>
    </div>
  </div>
  );
};

const GenerateView = ({ 
  setView, 
  onGenerated,
  sunoKey,
  sunoUrl
}: { 
  setView: (v: string) => void, 
  onGenerated: (track: Track) => void,
  sunoKey: string,
  sunoUrl: string
}) => {
  const [prompt, setPrompt] = useState('');
  const [styles, setStyles] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (prompt.length === 0 || isGenerating) return;
    setIsGenerating(true);
    setError(null);
    setStatus("Connecting to Suno AI...");
    
    try {
      const fullPrompt = styles ? `${prompt}. Styles: ${styles}` : prompt;
      
      setStatus("Generating music (this usually takes 1-2 minutes)...");
      
      const response = await fetch(sunoUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${sunoKey}`
        },
        body: JSON.stringify({
          prompt: prompt,
          tags: styles || "pop",
          title: prompt.split(' ').slice(0, 3).join(' '),
          customMode: true,
          custom_mode: true,
          instrumental: false,
          make_instrumental: false,
          wait_audio: true,
          callBackUrl: "https://example.com/callback",
          model: "V3_5"
        })
      });

      if (!response.ok) {
        const errText = await response.text();
        throw new Error(`API Error ${response.status}: ${errText}`);
      }

      setStatus("Processing response...");
      const data = await response.json();

      let trackData = null;
      
      // Check if we received a taskId for async processing
      if (data.data?.taskId || data.taskId) {
        const taskId = data.data?.taskId || data.taskId;
        setStatus("Task submitted. Waiting for audio to be generated...");
        
        const pollUrl = sunoUrl.includes('/generate') 
          ? sunoUrl.replace('/generate', '/generate/record-info') + `?taskId=${taskId}`
          : `${sunoUrl}/record-info?taskId=${taskId}`;

        let attempts = 0;
        const maxAttempts = 60; // 5 minutes max
        
        while (attempts < maxAttempts) {
          await new Promise(resolve => setTimeout(resolve, 5000));
          attempts++;
          
          setStatus(`Generating audio... (Attempt ${attempts}/${maxAttempts})`);
          
          try {
            const pollRes = await fetch(pollUrl, {
              method: 'GET',
              headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${sunoKey}`
              }
            });
            
            if (pollRes.ok) {
              const pollData = await pollRes.json();
              
              // Find tracks in the response
              const pollTracks = pollData.data?.data || pollData.data || pollData.clips || [];
              const tracksArray = Array.isArray(pollTracks) ? pollTracks : [pollTracks];
              
              // Look for a completed track
              const readyTrack = tracksArray.find((t: any) => 
                t && (t.audio_url || t.url || t.audio) && 
                (t.status === 'SUCCESS' || t.status === 'complete' || !t.status)
              );
              
              if (readyTrack) {
                trackData = readyTrack;
                break;
              } else if (tracksArray.some((t: any) => t && (t.status === 'FAILED' || t.status === 'error'))) {
                throw new Error("Generation failed on the server.");
              } else if (tracksArray.length > 0) {
                // Show the current status of the first track
                const currentStatus = tracksArray[0]?.status || 'processing';
                setStatus(`Generating audio... Status: ${currentStatus} (Attempt ${attempts}/${maxAttempts})`);
              }
            } else {
              const errText = await pollRes.text();
              console.error("Polling error response:", errText);
              if (pollRes.status === 401) {
                throw new Error("Authentication failed during polling. Check API key.");
              }
            }
          } catch (e: any) {
            if (e.message === "Generation failed on the server.") throw e;
            console.error("Polling error:", e);
          }
        }
        
        if (!trackData) {
          throw new Error("Generation timed out. Please try again.");
        }
      } else {
        // Try to find the track data in various common synchronous API response formats
        const possibleArrays = [
          data, 
          data.data, 
          data.clips, 
          data.tracks,
          data.data?.clips,
          data.data?.data
        ];

        for (const arr of possibleArrays) {
          if (Array.isArray(arr) && arr.length > 0) {
            // Find the first item that has an audio URL
            const validTrack = arr.find(item => item && (item.audio_url || item.url || item.audio));
            if (validTrack) {
              trackData = validTrack;
              break;
            }
            // If no audio_url found but array has items, just take the first one and hope we can extract something
            if (!trackData && arr[0]) {
              trackData = arr[0];
            }
          }
        }

        // Fallback if it's a single object
        if (!trackData && data && typeof data === 'object' && !Array.isArray(data)) {
          trackData = data;
        }
      }

      const finalAudioUrl = trackData?.audio_url || trackData?.url || trackData?.audio;

      if (trackData && finalAudioUrl) {
        const newTrack: Track = {
          id: trackData.id || Date.now().toString(),
          title: trackData.title || prompt.split(' ').slice(0, 3).join(' ') + '...',
          image: trackData.image_url || trackData.image || trackData.cover_url || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=400&q=80',
          audioUrl: finalAudioUrl
        };
        
        onGenerated(newTrack);
        setView('discover');
      } else {
        console.error("Unexpected API response:", data);
        const errorDetails = JSON.stringify(data).substring(0, 250);
        setError(`API returned unexpected format: ${errorDetails}`);
      }
    } catch (err: any) {
      console.error("Generation failed:", err);
      setError(`Error: ${err.message || "Generation failed. Please try again."}`);
    } finally {
      setIsGenerating(false);
      setStatus(null);
    }
  };

  const handlePromptDice = () => {
    const randomPrompts = [
      "A catchy pop song about finding love in the city, upbeat tempo, bright synths",
      "An epic orchestral soundtrack for a fantasy battle, heavy brass, dramatic choir",
      "A sad acoustic ballad about lost love, slow tempo, emotional vocals",
      "High energy workout track with heavy bass, electronic dance music, fast paced",
      "A chill lo-fi hip hop beat for studying, relaxing piano, smooth vinyl crackle"
    ];
    let newPrompt = randomPrompts[Math.floor(Math.random() * randomPrompts.length)];
    while (newPrompt === prompt && randomPrompts.length > 1) {
      newPrompt = randomPrompts[Math.floor(Math.random() * randomPrompts.length)];
    }
    setPrompt(newPrompt);
  };

  const handleMagicWand = () => {
    if (!styles) {
      setStyles('Cinematic, Epic, Orchestral, High Quality, Masterpiece');
    } else {
      if (!styles.includes('High Quality')) {
        setStyles(prev => prev + ', High Quality, Masterpiece, Trending');
      }
    }
  };

  const handleDiceClick = () => {
    const randomStyles = [
      'Acoustic pop, female vocals, upbeat',
      'Dark synthwave, cyberpunk, heavy bass',
      'Lo-fi hip hop, chill beats, relaxing',
      'Epic orchestral, cinematic, dramatic',
      'Classic rock, guitar solo, energetic',
      'Smooth jazz, saxophone, late night',
      'Electronic dance, house, club',
      'R&B, soulful vocals, smooth',
      'Heavy metal, aggressive, fast tempo',
      'Indie folk, acoustic guitar, warm'
    ];
    let newStyle = randomStyles[Math.floor(Math.random() * randomStyles.length)];
    while (newStyle === styles && randomStyles.length > 1) {
      newStyle = randomStyles[Math.floor(Math.random() * randomStyles.length)];
    }
    setStyles(newStyle);
  };

  return (
    <div className="flex flex-col h-[100dvh] animate-in slide-in-from-bottom-4 duration-300">
      {/* Header */}
      <header className="flex justify-between items-center py-4 px-5">
        <div className="flex items-center text-white font-bold text-xl gap-2 tracking-tight">
          <Sparkles className="w-5 h-5 text-[#9b87f5]" /> Create Music
        </div>
        <button
          onClick={() => setView('home')}
          className="p-2 bg-neutral-800/80 rounded-full text-neutral-400 hover:text-white transition-colors border border-neutral-700/50"
        >
          <X className="w-5 h-5" />
        </button>
      </header>

      <div className="flex-1 p-5 flex flex-col gap-8 overflow-y-auto">
        {/* Describe Section */}
        <div>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-white font-bold text-lg flex items-center gap-2.5 tracking-tight">
              <div className="p-1.5 bg-black/40 backdrop-blur-md rounded-lg text-[#9b87f5] border border-neutral-800/50">
                <Edit3 className="w-4 h-4" />
              </div>
              New Lyrics Song
            </h2>
            <button 
              type="button"
              onClick={handlePromptDice}
              className="p-2 bg-black/40 backdrop-blur-md rounded-full text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors border border-neutral-800/50"
            >
              <Dices className="w-4 h-4" />
            </button>
          </div>
          <div className="relative">
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g. Upbeat summer pop with catchy hooks and bright synths..."
              className="w-full h-56 bg-black/40 backdrop-blur-md border border-neutral-800/80 rounded-3xl p-5 text-white placeholder-neutral-500 focus:outline-none focus:border-[#9b87f5]/50 resize-none text-[15px] shadow-inner"
            />
            <div className="absolute bottom-5 left-5 flex items-center gap-2 text-sm text-neutral-500">
              <span className="bg-neutral-800/80 px-2.5 py-1 rounded-md text-neutral-300 font-medium">
                {prompt.length}
              </span>
              characters
            </div>
          </div>
        </div>

        {/* Styles Section */}
        <div className="bg-black/40 backdrop-blur-md border border-neutral-800/80 rounded-3xl p-5 flex flex-col gap-4">
          <div className="flex justify-between items-center">
            <h3 className="text-white font-semibold text-2xl tracking-tight">Styles</h3>
            <button 
              type="button"
              onClick={handleMagicWand}
              className="w-11 h-11 bg-[#ff523b] hover:bg-[#ff3b21] rounded-full flex items-center justify-center text-white transition-colors shadow-lg shadow-[#ff523b]/20"
            >
              <Wand2 className="w-5 h-5" />
            </button>
          </div>
          
          <div className="flex flex-col gap-2">
            <textarea
              value={styles}
              onChange={(e) => setStyles(e.target.value)}
              placeholder="Enter your own styles"
              className="w-full h-20 bg-transparent text-white placeholder-neutral-500 focus:outline-none resize-none text-[17px]"
              maxLength={1000}
            />
            
            <div className="flex items-center gap-3 overflow-x-auto snap-x snap-mandatory [&::-webkit-scrollbar]:hidden pb-2">
              <button 
                type="button"
                onClick={handleDiceClick}
                className="flex-shrink-0 w-10 h-10 rounded-full border border-neutral-600/60 flex items-center justify-center text-neutral-300 hover:bg-neutral-800 transition-colors"
              >
                <Dices className="w-5 h-5" />
              </button>
              {['disco', 'dance', 'jazz', 'pop'].map(style => (
                <button 
                  key={style}
                  type="button"
                  onClick={() => setStyles(prev => prev ? `${prev}, ${style}` : style)}
                  className="flex-shrink-0 px-5 py-2 rounded-full border border-neutral-600/60 text-neutral-300 hover:bg-neutral-800 hover:text-white transition-colors text-[16px]"
                >
                  + {style}
                </button>
              ))}
            </div>
            <div className="text-neutral-500 text-[16px] text-right mt-1">
              {styles.length} / 1000
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Action */}
      <div className="p-5 mt-auto bg-gradient-to-t from-black/80 to-transparent pt-8 flex flex-col gap-3">
        {error && (
          <div className="text-red-400 text-sm text-center bg-red-500/10 p-3 rounded-xl border border-red-500/20">
            {error}
          </div>
        )}
        {status && !error && (
          <div className="text-[#9b87f5] text-sm text-center font-medium animate-pulse">
            {status}
          </div>
        )}
        <button
          onClick={handleGenerate}
          disabled={prompt.length === 0 || isGenerating}
          className={`w-full py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 transition-all duration-300 ${
            prompt.length > 0
              ? 'bg-[#9b87f5] text-white hover:bg-[#8b77e5] shadow-lg shadow-purple-500/20'
              : 'bg-[#1c1c24] text-neutral-500 border border-neutral-800/50'
          } ${isGenerating ? 'opacity-80 cursor-not-allowed' : ''}`}
        >
          {isGenerating ? (
            <>
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5" /> Generate Music
            </>
          )}
        </button>
      </div>
    </div>
  );
};

const DISCOVER_HERO_IMAGES = [
  { url: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?auto=format&fit=crop&w=800&q=80", name: "Global Hits" },
  { url: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=800&q=80", name: "Trending Now" },
  { url: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80", name: "Community Picks" },
  { url: "https://images.unsplash.com/photo-1493225457124-a1a2a5bf994e?auto=format&fit=crop&w=800&q=80", name: "Top Remixes" },
  { url: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=800&q=80", name: "Weekly Charts" }
];

const DiscoverView = ({ 
  setView, 
  onPlayTrack, 
  currentTrack, 
  isPlaying,
  tracks
}: { 
  setView: (v: string) => void, 
  onPlayTrack: (t: Track) => void, 
  currentTrack: Track | null, 
  isPlaying: boolean,
  tracks: Record<string, Track>
}) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % DISCOVER_HERO_IMAGES.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
  <div className="flex flex-col gap-8 pb-28 animate-in slide-in-from-right-8 duration-300">
    {/* Header */}
    <header className="flex items-center py-4 px-5 sticky top-0 bg-black/40 backdrop-blur-xl z-10">
      <button
        onClick={() => setView('home')}
        className="p-2.5 bg-neutral-800/80 rounded-full text-neutral-400 hover:text-white transition-colors border border-neutral-700/50 absolute left-5"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <h1 className="text-white font-bold text-xl mx-auto tracking-tight">Discover Music</h1>
    </header>

    {/* Hero Card */}
    <div className="px-5">
      <div className="relative rounded-[2rem] overflow-hidden h-48 shadow-2xl border border-neutral-800/50">
        {DISCOVER_HERO_IMAGES.map((img, index) => (
          <img
            key={img.url}
            src={img.url}
            alt={img.name}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
              index === currentImageIndex ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}
        <div className="absolute inset-0 bg-black/40 pointer-events-none" />
        <div className="absolute inset-0 p-6 flex items-center justify-center text-center">
          <div className="relative w-full h-[30px] flex items-center justify-center">
            {DISCOVER_HERO_IMAGES.map((img, index) => (
              <h2 
                key={img.url}
                className={`absolute text-[26px] font-bold text-white leading-[1.15] tracking-tight transition-opacity duration-1000 w-full ${
                  index === currentImageIndex ? 'opacity-100' : 'opacity-0'
                }`}
              >
                {img.name}
              </h2>
            ))}
          </div>
        </div>
      </div>
    </div>

    {/* Explore Section */}
    <div className="pl-5">
      <div className="flex justify-between items-center pr-5 mb-5">
        <h3 className="text-[22px] font-bold text-white flex items-center gap-2.5 tracking-tight">
          <div className="p-1.5 bg-black/40 backdrop-blur-md rounded-lg text-[#9b87f5] border border-neutral-800/50">
            <Compass className="w-5 h-5" />
          </div>
          Explore
        </h3>
        <button className="flex items-center gap-2 text-sm font-semibold text-white bg-black/40 backdrop-blur-md hover:bg-neutral-800 px-3.5 py-2 rounded-xl transition-colors border border-neutral-800/80">
          <Shuffle className="w-4 h-4" /> Remix
        </button>
      </div>
      <div className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory [&::-webkit-scrollbar]:hidden pr-5">
        <TrackCard
          track={tracks['t1']}
          onPlay={() => onPlayTrack(tracks['t1'])}
          isPlaying={currentTrack?.id === 't1' && isPlaying}
        />
        <TrackCard
          track={tracks['t2']}
          onPlay={() => onPlayTrack(tracks['t2'])}
          isPlaying={currentTrack?.id === 't2' && isPlaying}
        />
        <TrackCard
          track={tracks['t3']}
          onPlay={() => onPlayTrack(tracks['t3'])}
          isPlaying={currentTrack?.id === 't3' && isPlaying}
        />
      </div>
    </div>

    {/* Recently Created Section */}
    <div className="pl-5">
      <div className="flex justify-between items-center pr-5 mb-5">
        <h3 className="text-[22px] font-bold text-white flex items-center gap-2.5 tracking-tight">
          <div className="p-1.5 bg-black/40 backdrop-blur-md rounded-lg text-[#9b87f5] border border-neutral-800/50">
            <Clock className="w-5 h-5" />
          </div>
          Recently Created
        </h3>
        <button className="flex items-center gap-2 text-sm font-semibold text-white bg-black/40 backdrop-blur-md hover:bg-neutral-800 px-3.5 py-2 rounded-xl transition-colors border border-neutral-800/80">
          <Shuffle className="w-4 h-4" /> Remix
        </button>
      </div>
      <div className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory [&::-webkit-scrollbar]:hidden pr-5">
        {Object.values(tracks).filter(t => !['t1', 't2', 't3'].includes(t.id)).reverse().map(track => (
          <TrackCard
            key={track.id}
            track={track}
            onPlay={() => onPlayTrack(track)}
            isPlaying={currentTrack?.id === track.id && isPlaying}
          />
        ))}
        {Object.values(tracks).filter(t => !['t1', 't2', 't3'].includes(t.id)).length === 0 && (
          <div className="text-neutral-500 text-sm italic py-4">No recently created tracks yet.</div>
        )}
      </div>
    </div>
  </div>
  );
};

const SettingItem = ({ icon, title }: { icon: React.ReactNode, title: string }) => (
  <button className="p-4 flex items-center justify-between hover:bg-white/5 transition-colors first:rounded-t-2xl last:rounded-b-2xl w-full">
    <div className="flex items-center gap-4">
      <div className="w-10 h-10 bg-[#9b87f5]/10 rounded-xl flex items-center justify-center text-[#9b87f5]">
        {icon}
      </div>
      <span className="text-white font-semibold text-lg">{title}</span>
    </div>
    <ChevronRight className="w-5 h-5 text-neutral-500" />
  </button>
);

const ProfileView = ({ setView, onResetConfig }: { setView: (v: string) => void, onResetConfig: () => void }) => (
  <div className="flex flex-col h-[100dvh] animate-in slide-in-from-bottom-4 duration-300 overflow-y-auto">
    {/* Header */}
    <header className="flex items-center py-4 px-5 sticky top-0 bg-black/40 backdrop-blur-xl z-10">
      <button
        onClick={() => setView('home')}
        className="p-2.5 bg-neutral-800/80 rounded-full text-neutral-400 hover:text-white transition-colors border border-neutral-700/50 absolute left-5"
      >
        <X className="w-5 h-5" />
      </button>
      <h1 className="text-white font-bold text-xl mx-auto tracking-tight">My Profile</h1>
    </header>

    <div className="p-5 flex flex-col gap-6">
      {/* Profile Card */}
      <div className="bg-black/40 backdrop-blur-md border border-neutral-800/50 rounded-2xl p-5 flex items-center gap-4">
        <div className="w-14 h-14 bg-[#9b87f5]/20 rounded-full flex items-center justify-center text-[#9b87f5] flex-shrink-0">
          <User className="w-6 h-6" />
        </div>
        <div className="flex flex-col min-w-0">
          <div className="text-white font-bold text-xl truncate">Dharmeswar</div>
          <div className="text-neutral-400 text-sm truncate">dharmeswarrabha87@gmail.com</div>
        </div>
      </div>

      {/* Settings */}
      <div>
        <h3 className="text-neutral-400 font-semibold mb-3 px-1 text-[15px]">Settings</h3>
        <div className="bg-black/40 backdrop-blur-md border border-neutral-800/50 rounded-2xl flex flex-col">
          <SettingItem icon={<Monitor className="w-5 h-5" />} title="My Subscription" />
          <div className="h-[1px] bg-neutral-800/50 mx-4" />
          <SettingItem icon={<MessageSquare className="w-5 h-5" />} title="Send Feedback" />
          <div className="h-[1px] bg-neutral-800/50 mx-4" />
          <SettingItem icon={<Info className="w-5 h-5" />} title="About" />
        </div>
      </div>

      {/* Reset API Config */}
      <button 
        onClick={onResetConfig}
        className="bg-black/40 backdrop-blur-md border border-blue-900/30 rounded-2xl p-4 flex items-center justify-between hover:bg-neutral-800 transition-colors w-full"
      >
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-blue-500/10 rounded-xl flex items-center justify-center text-blue-500">
            <Settings className="w-5 h-5" />
          </div>
          <span className="text-blue-500 font-semibold text-lg">Reset API Config</span>
        </div>
        <ChevronRight className="w-5 h-5 text-blue-700" />
      </button>

      {/* Logout */}
      <button className="bg-black/40 backdrop-blur-md border border-orange-900/30 rounded-2xl p-4 flex items-center justify-between hover:bg-neutral-800 transition-colors w-full">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-orange-500/10 rounded-xl flex items-center justify-center text-orange-500">
            <LogOut className="w-5 h-5" />
          </div>
          <span className="text-orange-500 font-semibold text-lg">Logout</span>
        </div>
        <ChevronRight className="w-5 h-5 text-orange-700" />
      </button>

      {/* Delete Account */}
      <button className="bg-black/40 backdrop-blur-md border border-red-900/30 rounded-2xl p-4 flex items-center justify-between hover:bg-neutral-800 transition-colors w-full">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-red-500/10 rounded-xl flex items-center justify-center text-red-500">
            <Trash2 className="w-5 h-5" />
          </div>
          <span className="text-red-500 font-semibold text-lg">Delete Account</span>
        </div>
        <ChevronRight className="w-5 h-5 text-red-700" />
      </button>

      {/* Footer */}
      <div className="text-center text-neutral-500 text-sm mt-4 font-medium leading-loose">
        Privacy policy &bull; Terms of Service &bull; <br/> Refund Policy
      </div>
    </div>
  </div>
);

// --- Main App ---

export default function App() {
  const [sunoKey, setSunoKey] = useState(localStorage.getItem('suno_api_key') || '');
  const [sunoUrl, setSunoUrl] = useState(localStorage.getItem('suno_api_url') || 'https://api.sunoapi.org/api/v1/generate');
  const [isConfigured, setIsConfigured] = useState(!!localStorage.getItem('suno_api_key'));
  
  const [tempKey, setTempKey] = useState(sunoKey);
  const [tempUrl, setTempUrl] = useState(sunoUrl);

  const [currentView, setCurrentView] = useState('home');
  const [tracks, setTracks] = useState<Record<string, Track>>(INITIAL_TRACKS);
  const [currentTrack, setCurrentTrack] = useState<Track | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const handleSaveConfig = () => {
    if (!tempKey.trim()) return;
    localStorage.setItem('suno_api_key', tempKey.trim());
    localStorage.setItem('suno_api_url', tempUrl.trim());
    setSunoKey(tempKey.trim());
    setSunoUrl(tempUrl.trim());
    setIsConfigured(true);
  };

  const handleResetConfig = () => {
    localStorage.removeItem('suno_api_key');
    localStorage.removeItem('suno_api_url');
    setSunoKey('');
    setSunoUrl('https://api.sunoapi.org/api/v1/generate');
    setTempKey('');
    setTempUrl('https://api.sunoapi.org/api/v1/generate');
    setIsConfigured(false);
    setCurrentView('home');
  };

  useEffect(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio();
      audioRef.current.addEventListener('ended', () => setIsPlaying(false));
    }
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = '';
      }
    };
  }, []);

  const handlePlayTrack = (track: Track) => {
    if (currentTrack?.id === track.id) {
      togglePlay();
    } else {
      setCurrentTrack(track);
      setIsPlaying(true);
      if (audioRef.current) {
        audioRef.current.src = track.audioUrl;
        audioRef.current.play().catch(e => console.error("Audio play failed:", e));
      }
    }
  };

  const togglePlay = () => {
    if (!audioRef.current || !currentTrack) return;
    
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().catch(e => console.error("Audio play failed:", e));
      setIsPlaying(true);
    }
  };

  const handleGenerated = (track: Track) => {
    setTracks(prev => ({ ...prev, [track.id]: track }));
    handlePlayTrack(track);
  };

  if (!isConfigured) {
    return (
      <div className="min-h-[100dvh] flex flex-col items-center justify-center bg-black p-5 text-center relative z-50">
        <div className="w-full max-w-md bg-neutral-900/80 backdrop-blur-xl border border-neutral-800 p-8 rounded-3xl shadow-2xl">
          <Sparkles className="w-12 h-12 text-[#9b87f5] mb-6 mx-auto" />
          <h1 className="text-white text-2xl font-bold mb-2">Connect Suno AI</h1>
          <p className="text-neutral-400 mb-8 text-sm">
            Enter your Suno API key and endpoint URL to start generating music.
          </p>
          
          <div className="flex flex-col gap-4 text-left mb-8">
            <div>
              <label className="text-neutral-300 text-sm font-medium mb-1.5 block">API Key</label>
              <input 
                type="password" 
                value={tempKey}
                onChange={(e) => setTempKey(e.target.value)}
                placeholder="Enter your API key"
                className="w-full bg-black/50 border border-neutral-700 rounded-xl px-4 py-3 text-white placeholder-neutral-500 focus:outline-none focus:border-[#9b87f5] transition-colors"
              />
            </div>
            <div>
              <label className="text-neutral-300 text-sm font-medium mb-1.5 block">API Endpoint URL</label>
              <input 
                type="text" 
                value={tempUrl}
                onChange={(e) => setTempUrl(e.target.value)}
                placeholder="https://api.sunoapi.org/api/v1/generate"
                className="w-full bg-black/50 border border-neutral-700 rounded-xl px-4 py-3 text-white placeholder-neutral-500 focus:outline-none focus:border-[#9b87f5] transition-colors"
              />
            </div>
          </div>

          <button
            onClick={handleSaveConfig}
            disabled={!tempKey.trim()}
            className="w-full bg-[#9b87f5] hover:bg-[#8b77e5] disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-3.5 px-8 rounded-xl shadow-lg shadow-purple-500/20 transition-all active:scale-95 flex items-center justify-center gap-2"
          >
            <Wand2 className="w-5 h-5" /> Save & Continue
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[100dvh] bg-black font-sans selection:bg-[#9b87f5]/30 overflow-x-hidden relative">
      {/* Video Background */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none opacity-80 bg-black">
        <iframe
          src="https://www.youtube.com/embed/QPPFM8NyuaQ?autoplay=1&mute=1&controls=0&showinfo=0&rel=0&playsinline=1&loop=1&playlist=QPPFM8NyuaQ"
          className="absolute top-1/2 left-1/2 w-[100vw] h-[56.25vw] min-h-[100dvh] min-w-[177.77dvh] -translate-x-1/2 -translate-y-1/2 scale-[1.5] border-0 pointer-events-none"
          allow="autoplay; encrypted-media"
        />
      </div>
      <div className="fixed inset-0 bg-black/30 backdrop-blur-[1px] z-0 pointer-events-none" />

      {/* Main Content */}
      <div className="relative z-10 min-h-[100dvh]">
        {currentView === 'home' && <HomeView setView={setCurrentView} />}
        {currentView === 'generate' && <GenerateView setView={setCurrentView} onGenerated={handleGenerated} sunoKey={sunoKey} sunoUrl={sunoUrl} />}
        {currentView === 'discover' && <DiscoverView setView={setCurrentView} onPlayTrack={handlePlayTrack} currentTrack={currentTrack} isPlaying={isPlaying} tracks={tracks} />}
        {currentView === 'profile' && <ProfileView setView={setCurrentView} onResetConfig={handleResetConfig} />}

        {(currentView === 'home' || currentView === 'discover') && currentTrack && (
          <BottomPlayer currentTrack={currentTrack} isPlaying={isPlaying} togglePlay={togglePlay} />
        )}
      </div>
    </div>
  );
}
