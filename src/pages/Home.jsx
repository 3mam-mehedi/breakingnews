import { useState, useEffect } from "react";
import { MdFullscreen } from "react-icons/md";

export default function Home() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showControls, setShowControls] = useState(true);
  const [channelTickers, setChannelTickers] = useState([
    {
      id: 1,
      channelName: "Jamuna TV",
      logoImg: "/assets/logo/Jamuna.jpg",
      glassBg: "bg-red-950/40 border-red-500/30",
      imgClass: "p-0.5 object-contain scale-105",
      headline: "লাইভ নিউজ আপডেট লোড হচ্ছে..."
    },
    {
      id: 2,
      channelName: "Somoy TV",
      logoImg: "/assets/logo/somoy.png",
      glassBg: "bg-rose-950/40 border-rose-500/30",
      imgClass: "p-0.5 object-contain scale-160",
      headline: "লাইভ নিউজ আপডেট লোড হচ্ছে..."
    },
    {
      id: 3,
      channelName: "Ekattor TV",
      logoImg: "/assets/logo/Ekattor.png",
      glassBg: "bg-indigo-950/40 border-indigo-500/30",
      imgClass: "p-0.5 object-contain scale-100",
      headline: "লাইভ নিউজ আপডেট লোড হচ্ছে..."
    }, 
    {
      id: 4,
      channelName: "Independent TV",
      logoImg: "/assets/logo/independent.png",
      glassBg: "bg-amber-950/40 border-amber-500/30",
      imgClass: "p-0.5 object-contain scale-105",
      headline: "লাইভ নিউজ আপডেট লোড হচ্ছে..."
    }, 
    {
      id: 5,
      channelName: "DBC News",
      logoImg: "/assets/logo/dbc.png",
      glassBg: "bg-teal-950/40 border-teal-500/30",
      imgClass: "p-0 object-contain scale-190",
      headline: "লাইভ নিউজ আপডেট লোড হচ্ছে..."
    },
    {
      id: 6,
      channelName: "News24",
      logoImg: "/assets/logo/news24.png",
      glassBg: "bg-emerald-950/40 border-emerald-500/30",
      imgClass: "p-1 object-contain scale-390",
      headline: "লাইভ নিউজ আপডেট লোড হচ্ছে..."
    },
    {
      id: 7,
      channelName: "ATN News",
      logoImg: "/assets/logo/Atn.png",
      glassBg: "bg-pink-950/40 border-pink-500/30",
      imgClass: "p-0.5 object-contain scale-160",
      headline: "লাইভ নিউজ আপডেট লোড হচ্ছে..."
    },
    {
      id: 8,
      channelName: "BTV",
      logoImg: "/assets/logo/btv.png",
      glassBg: "bg-cyan-950/40 border-cyan-500/30",
      imgClass: "p-1 object-contain scale-170",
      headline: "লাইভ নিউজ আপডেট লোড হচ্ছে..."
    }, 
    {
      id: 9,
      channelName: "Channel 24",
      logoImg: "/assets/logo/channel24.png",
      glassBg: "bg-blue-950/40 border-blue-500/30",
      imgClass: "p-0 object-contain scale-110",
      headline: "লাইভ নিউজ আপডেট লোড হচ্ছে..."
    },
    {
      id: 10,
      channelName: "BBC Bangla",
      logoImg: "/assets/logo/bbcnews.png",
      glassBg: "bg-purple-950/40 border-purple-500/30",
      imgClass: "p-0.5 object-contain scale-105",
      headline: "লাইভ নিউজ আপডেট লোড হচ্ছে..."
    }
  ]);

  // Fetch real Bangladeshi news from multiple RSS feed sources using round-robin rotation
  useEffect(() => {
    const rssFeeds = [
      "https://www.prothomalo.com/feed/",
      "https://www.thedailystar.net/bangla/rss.xml",
      "https://www.jagonews24.com/rss/rss.xml"
    ];

    const fetchMultiSourceNews = async () => {
      try {
        let allItems = [];

        // Fetch from all RSS sources concurrently
        for (const feedUrl of rssFeeds) {
          try {
            const res = await fetch(`https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(feedUrl)}`);
            const data = await res.json();
            if (data && data.items && data.items.length > 0) {
              allItems = [...allItems, ...data.items];
            }
          } catch (err) {
            console.error(`Failed to fetch from ${feedUrl}:`, err);
          }
        }

        if (allItems.length > 0) {
          setChannelTickers((prevTickers) =>
            prevTickers.map((ticker, index) => {
              const newsItem1 = allItems[index % allItems.length];
              const newsItem2 = allItems[(index + 2) % allItems.length];
              const combinedHeadline = `${newsItem1 ? newsItem1.title : ticker.headline}   •   ${newsItem2 ? newsItem2.title : ""}   •   `;
              return {
                ...ticker,
                headline: combinedHeadline
              };
            })
          );
        }
      } catch (error) {
        console.error("Error fetching multi-source live news:", error);
      }
    };

    fetchMultiSourceNews();
    const interval = setInterval(fetchMultiSourceNews, 300000);
    return () => clearInterval(interval);
  }, []);

  // Full Screen Toggle Handler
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

  // Mouse move timeout to hide/show full screen button automatically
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

  // Keyboard navigation & F for fullscreen
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "ArrowDown" || e.key === "PageDown") {
        setCurrentIndex((prev) => (prev + 1) % channelTickers.length);
      } else if (e.key === "ArrowUp" || e.key === "PageUp") {
        setCurrentIndex((prev) => (prev - 1 + channelTickers.length) % channelTickers.length);
      } else if (e.key === "f" || e.key === "F") {
        toggleFullScreen();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [channelTickers.length]);

  return (
    <div className="fixed inset-0 w-screen h-screen text-white font-sans flex flex-col overflow-hidden select-none bg-black">
      
      {/* Custom CSS for seamless infinite marquee loop */}
      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-marquee {
          display: flex;
          width: max-content;
          animation: marquee 35s linear infinite;
        }
      `}</style>

      {/* Floating Fullscreen Button with React Icon */}
      <div className={`absolute top-3 right-4 z-50 transition-opacity duration-300 ${showControls ? "opacity-100" : "opacity-0 pointer-events-none"}`}>
        <button
          onClick={toggleFullScreen}
          className="bg-neutral-900/80 hover:bg-neutral-800 text-white p-2.5 rounded-lg border border-neutral-700/50 shadow-lg backdrop-blur-md transition-colors cursor-pointer flex items-center justify-center"
          title="Toggle Fullscreen"
        >
          <MdFullscreen className="w-5 h-5 text-white" />
        </button>
      </div>

      {/* 10 Stacked Full Screen Ticker Rows with Strict Height Management */}
      <div className="w-full h-full grid grid-rows-10">
        {channelTickers.map((ticker, idx) => (
          <div 
            key={ticker.id} 
            onClick={() => setCurrentIndex(idx)}
            className={`w-full h-full flex items-center border-b border-white/10 backdrop-blur-md transition-all cursor-pointer overflow-hidden ${ticker.glassBg} ${
              currentIndex === idx ? "opacity-100 z-10 brightness-125" : "opacity-90 hover:opacity-100"
            }`}
          >
            {/* Channel Logo Container - Optimized width for mobile/tab and desktop */}
            <div className="w-28 sm:w-36 md:w-48 lg:w-64 h-full flex items-center justify-center px-1.5 sm:px-2 shrink-0 border-r border-white/10">
              {ticker.logoImg ? (
                <div className="bg-white/90 backdrop-blur-sm w-full h-[70%] sm:h-[75%] rounded flex items-center justify-center shadow-sm overflow-hidden border border-white/20">
                  <img 
                    src={ticker.logoImg} 
                    alt={ticker.channelName} 
                    className={`w-full h-full ${ticker.imgClass}`}
                  />
                </div>
              ) : (
                <span className="text-xs sm:text-sm md:text-base font-black tracking-wider text-white text-center">
                  {ticker.channelName}
                </span>
              )}
            </div>

            {/* Seamless Infinite Scrolling Headline Text Area - Larger text for mobile, tab, and desktop */}
            <div className="px-4 sm:px-6 w-full h-full overflow-hidden flex items-center relative">
              <div className="animate-marquee flex items-center">
                <span className="text-lg sm:text-2xl md:text-3xl lg:text-3xl font-bold text-gray-100 tracking-wide pr-12 drop-shadow-md whitespace-nowrap">
                  {ticker.headline}
                </span>
                <span className="text-lg sm:text-2xl md:text-3xl lg:text-3xl font-bold text-gray-100 tracking-wide pr-12 drop-shadow-md whitespace-nowrap">
                  {ticker.headline}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}