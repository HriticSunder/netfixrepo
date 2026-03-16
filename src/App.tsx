/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Play, 
  Info, 
  ChevronRight, 
  ChevronLeft, 
  Search, 
  Bell, 
  User, 
  Download, 
  Smartphone, 
  Tv, 
  Monitor,
  Star,
  Check,
  Facebook,
  Twitter,
  Instagram,
  Youtube
} from 'lucide-react';

// --- Mock Data ---

const CATEGORIES = [
  "Action", "Comedy", "Drama", "Sci-Fi", "Thriller", "Documentary"
];

const MOVIES = {
  Trending: [
    { id: 1, title: "The Last Horizon", rating: 4.8, image: "https://picsum.photos/seed/movie1/400/600" },
    { id: 2, title: "Neon Nights", rating: 4.5, image: "https://picsum.photos/seed/movie2/400/600" },
    { id: 3, title: "Shadow Protocol", rating: 4.9, image: "https://picsum.photos/seed/movie3/400/600" },
    { id: 4, title: "Echoes of Time", rating: 4.2, image: "https://picsum.photos/seed/movie4/400/600" },
    { id: 5, title: "Cyber City", rating: 4.7, image: "https://picsum.photos/seed/movie5/400/600" },
    { id: 6, title: "Frozen Silence", rating: 4.4, image: "https://picsum.photos/seed/movie6/400/600" },
    { id: 7, title: "Desert Storm", rating: 4.6, image: "https://picsum.photos/seed/movie7/400/600" },
  ],
  Popular: [
    { id: 8, title: "The Great Escape", rating: 4.7, image: "https://picsum.photos/seed/movie8/400/600" },
    { id: 9, title: "Midnight Sun", rating: 4.3, image: "https://picsum.photos/seed/movie9/400/600" },
    { id: 10, title: "Iron Heart", rating: 4.8, image: "https://picsum.photos/seed/movie10/400/600" },
    { id: 11, title: "Lost in Space", rating: 4.1, image: "https://picsum.photos/seed/movie11/400/600" },
    { id: 12, title: "Urban Jungle", rating: 4.5, image: "https://picsum.photos/seed/movie12/400/600" },
    { id: 13, title: "The Alchemist", rating: 4.9, image: "https://picsum.photos/seed/movie13/400/600" },
  ],
  Action: [
    { id: 14, title: "Bullet Train", rating: 4.5, image: "https://picsum.photos/seed/action1/400/600" },
    { id: 15, title: "Fury Road", rating: 4.8, image: "https://picsum.photos/seed/action2/400/600" },
    { id: 16, title: "John Wick", rating: 4.9, image: "https://picsum.photos/seed/action3/400/600" },
    { id: 17, title: "The Raid", rating: 4.7, image: "https://picsum.photos/seed/action4/400/600" },
    { id: 18, title: "Extraction", rating: 4.4, image: "https://picsum.photos/seed/action5/400/600" },
  ],
  Comedy: [
    { id: 19, title: "The Hangover", rating: 4.2, image: "https://picsum.photos/seed/comedy1/400/600" },
    { id: 20, title: "Superbad", rating: 4.5, image: "https://picsum.photos/seed/comedy2/400/600" },
    { id: 21, title: "Step Brothers", rating: 4.3, image: "https://picsum.photos/seed/comedy3/400/600" },
    { id: 22, title: "Booksmart", rating: 4.6, image: "https://picsum.photos/seed/comedy4/400/600" },
  ]
};

const TESTIMONIALS = [
  { name: "Sarah J.", text: "The streaming quality is unmatched. 4K HDR looks incredible on my OLED TV!", rating: 5 },
  { name: "Michael R.", text: "I love the personalized recommendations. It always knows exactly what I want to watch.", rating: 5 },
  { name: "David K.", text: "Offline downloads are a lifesaver for my long commutes. Best streaming app ever.", rating: 4 },
];

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 px-4 md:px-12 py-4 flex items-center justify-between ${isScrolled ? 'bg-netflix-black shadow-lg' : 'bg-gradient-to-b from-black/80 to-transparent'}`}>
      <div className="flex items-center gap-8">
        <h1 className="text-netflix-red text-2xl md:text-3xl font-black tracking-tighter uppercase">StreamFlix</h1>
        <div className="hidden lg:flex items-center gap-6 text-sm font-medium text-gray-300">
          <a href="#" className="hover:text-white transition-colors">Home</a>
          <a href="#" className="hover:text-white transition-colors">TV Shows</a>
          <a href="#" className="hover:text-white transition-colors">Movies</a>
          <a href="#" className="hover:text-white transition-colors">New & Popular</a>
          <a href="#" className="hover:text-white transition-colors">My List</a>
        </div>
      </div>
      <div className="flex items-center gap-4 md:gap-6">
        <Search className="w-5 h-5 cursor-pointer hover:text-gray-400 transition-colors" />
        <Bell className="w-5 h-5 cursor-pointer hover:text-gray-400 transition-colors" />
        <div className="flex items-center gap-2 cursor-pointer group">
          <div className="w-8 h-8 bg-netflix-red rounded overflow-hidden">
            <img src="https://picsum.photos/seed/avatar/100/100" alt="User" referrerPolicy="no-referrer" />
          </div>
          <ChevronRight className="w-4 h-4 transition-transform group-hover:rotate-90" />
        </div>
      </div>
    </nav>
  );
};

interface Movie {
  id: number;
  title: string;
  rating: number;
  image: string;
}

const MovieCard: React.FC<{ movie: Movie }> = ({ movie }) => {
  return (
    <motion.div 
      whileHover={{ scale: 1.05, zIndex: 10 }}
      className="relative flex-none w-40 md:w-56 aspect-[2/3] rounded-md overflow-hidden cursor-pointer group shadow-xl"
    >
      <img 
        src={movie.image} 
        alt={movie.title} 
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 movie-card-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
        <h3 className="text-sm md:text-base font-bold leading-tight mb-1">{movie.title}</h3>
        <div className="flex items-center gap-2">
          <div className="flex items-center text-yellow-400">
            <Star className="w-3 h-3 fill-current" />
            <span className="text-xs font-bold ml-1">{movie.rating}</span>
          </div>
          <span className="text-[10px] px-1.5 py-0.5 border border-gray-500 rounded text-gray-300">HD</span>
        </div>
        <div className="mt-3 flex gap-2">
          <button className="p-2 bg-white text-black rounded-full hover:bg-gray-200 transition-colors">
            <Play className="w-3 h-3 fill-current" />
          </button>
          <button className="p-2 bg-gray-600/80 text-white rounded-full hover:bg-gray-500 transition-colors">
            <Check className="w-3 h-3" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

const MovieRow: React.FC<{ title: string, movies: Movie[] }> = ({ title, movies }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth : scrollLeft + clientWidth;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-6 px-4 md:px-12 group/row">
      <h2 className="text-xl md:text-2xl font-bold mb-4 flex items-center gap-2">
        {title}
        <ChevronRight className="w-5 h-5 text-netflix-red opacity-0 group-hover/row:opacity-100 transition-opacity" />
      </h2>
      <div className="relative">
        <button 
          onClick={() => scroll('left')}
          className="absolute left-0 top-0 bottom-0 z-20 bg-black/50 px-2 opacity-0 group-hover/row:opacity-100 transition-opacity hover:bg-black/70"
        >
          <ChevronLeft className="w-8 h-8" />
        </button>
        <div 
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto hide-scrollbar pb-4 scroll-smooth"
        >
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
        <button 
          onClick={() => scroll('right')}
          className="absolute right-0 top-0 bottom-0 z-20 bg-black/50 px-2 opacity-0 group-hover/row:opacity-100 transition-opacity hover:bg-black/70"
        >
          <ChevronRight className="w-8 h-8" />
        </button>
      </div>
    </section>
  );
};

const FeatureItem = ({ icon: Icon, title, desc }: { icon: any, title: string, desc: string }) => (
  <div className="flex flex-col items-center text-center p-6 bg-white/5 rounded-2xl border border-white/10 hover:border-netflix-red/50 transition-colors group">
    <div className="w-16 h-16 bg-netflix-red/10 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
      <Icon className="w-8 h-8 text-netflix-red" />
    </div>
    <h3 className="text-xl font-bold mb-3">{title}</h3>
    <p className="text-gray-400 text-sm leading-relaxed">{desc}</p>
  </div>
);

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <header className="relative h-[85vh] md:h-screen w-full overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://picsum.photos/seed/hero/1920/1080" 
            alt="Hero Movie" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/40" />
          <div className="absolute inset-0 hero-gradient" />
        </div>
        
        <div className="relative h-full flex flex-col justify-center px-4 md:px-12 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-2 mb-4">
              <span className="bg-netflix-red text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-widest">Original</span>
              <span className="text-sm font-medium text-gray-300">New Release</span>
            </div>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 leading-[0.9] tracking-tighter uppercase">
              Unlimited <br /> <span className="text-netflix-red">Entertainment</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl leading-relaxed">
              Watch thousands of movies, TV shows, and exclusive content anywhere, anytime. Stream in stunning 4K HDR and enjoy personalized recommendations just for you.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="flex items-center gap-2 bg-white text-black px-8 py-3 rounded font-bold hover:bg-gray-200 transition-all transform hover:scale-105">
                <Play className="w-5 h-5 fill-current" />
                Watch Now
              </button>
              <button className="flex items-center gap-2 bg-gray-500/50 text-white px-8 py-3 rounded font-bold hover:bg-gray-500/70 transition-all backdrop-blur-md">
                <Info className="w-5 h-5" />
                Explore Library
              </button>
            </div>
          </motion.div>
        </div>
      </header>

      {/* Movie Rows */}
      <main className="-mt-32 relative z-10 space-y-8 pb-20">
        <MovieRow title="Trending Now" movies={MOVIES.Trending} />
        <MovieRow title="Popular on StreamFlix" movies={MOVIES.Popular} />
        
        {/* Categories Section */}
        <section className="py-12 px-4 md:px-12">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-black uppercase tracking-tight">Browse Categories</h2>
            <div className="hidden md:flex gap-2">
              {CATEGORIES.map(cat => (
                <button key={cat} className="px-4 py-1.5 rounded-full border border-white/20 text-sm hover:bg-white hover:text-black transition-all">
                  {cat}
                </button>
              ))}
            </div>
          </div>
          <div className="space-y-12">
            <MovieRow title="Action Packed" movies={MOVIES.Action} />
            <MovieRow title="Laugh Out Loud" movies={MOVIES.Comedy} />
          </div>
        </section>

        {/* Features Section */}
        <section className="py-24 px-4 md:px-12 bg-gradient-to-b from-transparent to-black/50">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-black mb-4 uppercase">Why Choose StreamFlix?</h2>
              <p className="text-gray-400 max-w-2xl mx-auto">Experience entertainment like never before with our cutting-edge streaming technology and massive library.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <FeatureItem 
                icon={Smartphone} 
                title="Watch Anywhere" 
                desc="Stream on your phone, tablet, laptop, and TV without extra cost."
              />
              <FeatureItem 
                icon={Download} 
                title="Offline Viewing" 
                desc="Download your favorites and watch them on the go, even without internet."
              />
              <FeatureItem 
                icon={Tv} 
                title="4K Ultra HD" 
                desc="Immerse yourself in stunning resolution with HDR10 and Dolby Vision support."
              />
              <FeatureItem 
                icon={Monitor} 
                title="Multi-Device" 
                desc="Connect up to 5 devices simultaneously on a single premium account."
              />
            </div>
          </div>
        </section>

        {/* About Section */}
        <section className="py-20 px-4 md:px-12 border-y border-white/5">
          <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-12">
            <div className="flex-1">
              <img 
                src="https://picsum.photos/seed/about/800/600" 
                alt="About StreamFlix" 
                className="rounded-2xl shadow-2xl border border-white/10"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex-1 space-y-6">
              <h2 className="text-4xl font-black uppercase leading-tight">Our Mission: <br /><span className="text-netflix-red">Entertainment for All</span></h2>
              <p className="text-gray-300 leading-relaxed">
                StreamFlix was founded with a simple goal: to bring the magic of cinema to every screen in the world. We believe that great stories should be accessible to everyone, regardless of where they are.
              </p>
              <div className="grid grid-cols-2 gap-8 pt-4">
                <div>
                  <div className="text-3xl font-black text-netflix-red">1M+</div>
                  <div className="text-sm text-gray-400 uppercase tracking-widest">Active Users</div>
                </div>
                <div>
                  <div className="text-3xl font-black text-netflix-red">5000+</div>
                  <div className="text-sm text-gray-400 uppercase tracking-widest">Movies & Shows</div>
                </div>
                <div>
                  <div className="text-3xl font-black text-netflix-red">30+</div>
                  <div className="text-sm text-gray-400 uppercase tracking-widest">Countries</div>
                </div>
                <div>
                  <div className="text-3xl font-black text-netflix-red">24/7</div>
                  <div className="text-sm text-gray-400 uppercase tracking-widest">Availability</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-24 px-4 md:px-12">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-black mb-12 text-center uppercase">What Our Streamers Say</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {TESTIMONIALS.map((t, i) => (
                <div key={i} className="p-8 bg-white/5 rounded-2xl border border-white/10 relative">
                  <div className="flex gap-1 mb-4">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-500 fill-current" />
                    ))}
                  </div>
                  <p className="text-gray-300 italic mb-6">"{t.text}"</p>
                  <div className="font-bold text-netflix-red">— {t.name}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4 md:px-12">
          <div className="max-w-5xl mx-auto bg-netflix-red rounded-3xl p-12 md:p-20 text-center relative overflow-hidden group">
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
            <div className="relative z-10">
              <h2 className="text-4xl md:text-6xl font-black mb-6 uppercase tracking-tighter">Ready to start watching?</h2>
              <p className="text-xl mb-10 text-white/90 max-w-2xl mx-auto">Join millions of users and get unlimited access to the world's best entertainment platform.</p>
              <div className="flex flex-col md:flex-row items-center justify-center gap-4">
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="w-full md:w-96 px-6 py-4 rounded-full bg-white text-black font-medium focus:outline-none focus:ring-4 focus:ring-white/30"
                />
                <button className="w-full md:w-auto px-10 py-4 bg-black text-white rounded-full font-black uppercase tracking-widest hover:bg-gray-900 transition-all transform hover:scale-105">
                  Get Started
                </button>
              </div>
              <p className="mt-6 text-sm text-white/70">Cancel anytime. No hidden fees.</p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-black py-20 px-4 md:px-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 mb-16">
            <div className="col-span-2 lg:col-span-2">
              <h2 className="text-netflix-red text-3xl font-black mb-6 uppercase">StreamFlix</h2>
              <p className="text-gray-500 max-w-xs mb-8">
                The world's leading entertainment platform. Bringing stories to life on every screen.
              </p>
              <div className="flex gap-4">
                <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-netflix-red transition-colors"><Facebook className="w-5 h-5" /></a>
                <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-netflix-red transition-colors"><Twitter className="w-5 h-5" /></a>
                <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-netflix-red transition-colors"><Instagram className="w-5 h-5" /></a>
                <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-netflix-red transition-colors"><Youtube className="w-5 h-5" /></a>
              </div>
            </div>
            <div>
              <h4 className="font-bold mb-6 uppercase text-sm tracking-widest">Platform</h4>
              <ul className="space-y-4 text-gray-500 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Browse Movies</a></li>
                <li><a href="#" className="hover:text-white transition-colors">TV Shows</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Categories</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Watchlist</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6 uppercase text-sm tracking-widest">Support</h4>
              <ul className="space-y-4 text-gray-500 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Account</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6 uppercase text-sm tracking-widest">Legal</h4>
              <ul className="space-y-4 text-gray-500 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms of Use</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Cookie Prefs</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Corporate Info</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-600 text-xs">
            <p>© 2026 StreamFlix Entertainment Inc. All rights reserved.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-white transition-colors">English (US)</a>
              <a href="#" className="hover:text-white transition-colors">Service Code</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
