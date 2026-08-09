import { useState, useEffect } from "react";
import { MdFullscreen, MdFullscreenExit } from "react-icons/md";

export default function Home() {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showControls, setShowControls] = useState(true);

  const [channelTickers, setChannelTickers] = useState([
    {
      id: 1,
      channelName: "Jago News 24",
      logoImg: "/assets/logo/jago.jpg",
      borderGlow: "border-emerald-500/40 hover:border-emerald-500 shadow-[0_0_30px_rgba(16,185,129,0.15)]",
      headline: "জাগো নিউজের লাইভ নিউজ আপডেট লোড হচ্ছে...",
      duration: 90,
      rssUrl: "https://www.jagonews24.com/rss/rss.xml"
    },
    {
      id: 2,
      channelName: "Prothom Alo",
      logoImg: "/assets/logo/pr.png",
      borderGlow: "border-rose-500/40 hover:border-rose-500 shadow-[0_0_30px_rgba(225,29,72,0.15)]",
      headline: "প্রথম আলোর লাইভ নিউজ আপডেট লোড হচ্ছে...",
      duration: 90,
      rssUrl: "https://www.prothomalo.com/feed/"
    },
    {
      id: 3,
      channelName: "The Daily Star",
      logoImg: "/assets/logo/star.png",
      borderGlow: "border-cyan-500/40 hover:border-cyan-500 shadow-[0_0_30px_rgba(6,182,212,0.15)]",
      headline: "দ্য ডেইলি স্টারের লাইভ নিউজ আপডেট লোড হচ্ছে...",
      duration: 90,
      rssUrl: "https://www.thedailystar.net/bangla/rss.xml"
    }
  ]);

  useEffect(() => {
    const fetchChannelNews = async () => {
      const updatedTickers = await Promise.all(
        channelTickers.map(async (ticker) => {
          try {
            const res = await fetch(`https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(ticker.rssUrl)}`);
            const data = await res.json();
            
            if (data && data.items && data.items.length > 0) {
              const titles = data.items.map(item => item.title).filter(Boolean);
              if (titles.length > 0) {
                const joinedText = titles.join("   ❖   ");
                const combinedHeadline = `${joinedText}   ❖   ${joinedText}   ❖   `;
                
                const charCount = combinedHeadline.length;
                const calculatedDuration = Math.max(50, charCount * 0.35);

                return { ...ticker, headline: combinedHeadline, duration: calculatedDuration };
              }
            }
          } catch (err) {
            console.error(`Failed to fetch for ${ticker.channelName}:`, err);
          }
          return ticker;
        })
      );
      setChannelTickers(updatedTickers);
    };

    fetchChannelNews();
    const interval = setInterval(fetchChannelNews, 300000);
    return () => clearInterval(interval);
  }, []);

  const toggleFullScreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch((err) => {
        console.error(`Error attempting to enable fullscreen: ${err.message}`);
      });
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    }
  };

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", handleFullscreenChange);
  }, []);

  useEffect(() => {
    let timeout;
    const handleMouseMove = () => {
      setShowControls(true);
      clearTimeout(timeout);
      timeout = setTimeout(() => {
        setShowControls(false);
      }, 2500);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      clearTimeout(timeout);
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "f" || e.key === "F") {
        toggleFullScreen();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className="fixed inset-0 w-screen h-screen bg-transparent text-white font-sans flex flex-col overflow-hidden select-none">
      
      <style jsx>{`
        @keyframes matrixMarquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .matrix-ticker {
          display: flex;
          width: max-content;
          will-change: transform;
          animation-name: matrixMarquee;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
        }
        .matrix-ticker:hover {
          animation-play-state: paused;
        }
      `}</style>

      {/* ফুলস্ক্রিন টগল ফ্লোটিং বাটন */}
      <div className={`absolute top-4 right-4 z-50 transition-opacity duration-300 ${showControls ? "opacity-100" : "opacity-0 pointer-events-none"}`}>
        <button
          onClick={toggleFullScreen}
          className="  text-white p-3 rounded-lg border border-white/10 shadow-2xl transition-all cursor-pointer flex items-center justify-center group"
          title="Toggle Fullscreen (or Press F)"
        >
          {isFullscreen ? <MdFullscreenExit className="w-5 h-5 text-gray-300 group-hover:text-white" /> : <MdFullscreen className="w-3 h-3 text-gray-300 group-hover:text-white" />}
        </button>
      </div>

      {/* সাইবার-ম্যাট্রিক্স গ্রিড লেআউট */}
      <main className="w-full h-full grid grid-rows-3 z-10 p-2 sm:p-3 md:p-5 gap-2 sm:gap-3.5 bg-transparent overflow-hidden">
        {channelTickers.map((ticker) => (
          <div 
            key={ticker.id} 
            className={`w-full h-full rounded-2xl border ${ticker.borderGlow} backdrop-blur-[6px] flex flex-col md:flex-row items-center p-2 md:p-3 relative overflow-hidden bg-white/[0.03] transition-all duration-500`}
          >
            {/* ১. লোগো সাইড: সব ডিভাইসেই (মোবাইল, ট্যাব, ডেস্কটপ) সার্কেল শেপ করা হয়েছে */}
            <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-30 md:h-30 flex items-center justify-center shrink-0 my-1 md:my-0 md:ml-2">
              <div className="w-full h-full flex items-center justify-center p-2 z-10 rounded-full bg-black/30  shadow-lg">
                <img 
                  src={ticker.logoImg} 
                  alt={ticker.channelName} 
                  className="w-full h-full object-contain rounded-full filter drop-shadow-[0_0_12px_rgba(255,255,255,0.25)]"
                />
              </div>
            </div>

            {/* ২. নিউজ টিকার স্ট্রিপ */}
            <div className="w-full flex-1 h-[60%] md:h-full overflow-hidden flex items-center pt-1 md:pt-0 md:pl-3">
              <div className="w-full flex items-center bg-black/10 rounded-xl border border-white/10 h-full overflow-hidden shadow-2xl px-3 sm:px-6 relative backdrop-blur-md">
                
                {/* স্মুথ রানিং টেক্সট */}
                <div className="overflow-hidden relative w-full flex items-center h-full">
                  <div 
                    className="matrix-ticker flex items-center h-full" 
                    style={{ animationDuration: `${ticker.duration}s` }}
                  >
                    <span className="text-base sm:text-xl md:text-3xl font-bold text-gray-100 tracking-wide pr-16 whitespace-nowrap flex items-center h-full drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]">
                      {ticker.headline}
                    </span>
                    <span className="text-base sm:text-xl md:text-3xl font-bold text-gray-100 tracking-wide pr-16 whitespace-nowrap flex items-center h-full drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]">
                      {ticker.headline}
                    </span>
                  </div>
                </div>

              </div>
            </div>

          </div>
        ))}
      </main>

    </div>
  );
}