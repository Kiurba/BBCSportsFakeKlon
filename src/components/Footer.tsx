import { Share2, Rss, Podcast } from 'lucide-react';

interface FooterProps {
  onNavClick: (tab: string) => void;
}

export default function Footer({ onNavClick }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'BBC Sport World Cup Hub',
        url: window.location.href,
      }).catch(console.error);
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  return (
    <footer className="w-full py-12 px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-8 bg-[#0a0a0a] border-t border-outline-variant/30 mt-12">
      <div className="space-y-6">
        <div className="flex flex-col">
          <span className="font-headline text-2xl font-black text-on-surface">BBC SPORT</span>
          <p className="text-on-surface-variant text-sm max-w-sm mt-2 font-sans leading-relaxed">
            Bringing you every goal, every tackle, and every historic moment from the FIFA World Cup.
          </p>
        </div>
        <div className="flex gap-4">
          <button 
            onClick={handleShare}
            className="p-2.5 bg-surface-container hover:bg-primary-container hover:text-on-primary transition-all rounded-lg cursor-pointer"
            title="Share this Hub"
          >
            <Share2 className="w-4 h-4" />
          </button>
          <a 
            href="#" 
            onClick={(e) => { e.preventDefault(); alert("Subscribed to BBC World Cup podcasts!"); }}
            className="p-2.5 bg-surface-container hover:bg-primary-container hover:text-on-primary transition-all rounded-lg cursor-pointer"
            title="Podcasts"
          >
            <Podcast className="w-4 h-4" />
          </a>
          <a 
            href="#" 
            onClick={(e) => { e.preventDefault(); alert("Subscribed to RSS feed!"); }}
            className="p-2.5 bg-surface-container hover:bg-primary-container hover:text-on-primary transition-all rounded-lg cursor-pointer"
            title="RSS Feed"
          >
            <Rss className="w-4 h-4" />
          </a>
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-8">
        <div className="space-y-3">
          <h4 className="font-sans font-bold uppercase text-on-surface text-xs tracking-widest">Navigation</h4>
          <ul className="space-y-2">
            <li>
              <button onClick={() => onNavClick('Scores')} className="text-on-surface-variant hover:text-on-surface hover:underline transition-all font-sans text-sm text-left">
                Scores & Fixtures
              </button>
            </li>
            <li>
              <button onClick={() => onNavClick('Groups')} className="text-on-surface-variant hover:text-on-surface hover:underline transition-all font-sans text-sm text-left">
                Table Standings
              </button>
            </li>
            <li>
              <button onClick={() => onNavClick('Video')} className="text-on-surface-variant hover:text-on-surface hover:underline transition-all font-sans text-sm text-left">
                Video Highlights
              </button>
            </li>
            <li>
              <button onClick={() => onNavClick('Teams')} className="text-on-surface-variant hover:text-on-surface hover:underline transition-all font-sans text-sm text-left">
                Player Stats
              </button>
            </li>
          </ul>
        </div>
        <div className="space-y-3">
          <h4 className="font-sans font-bold uppercase text-on-surface text-xs tracking-widest">Help & Info</h4>
          <ul className="space-y-2">
            <li><a className="text-on-surface-variant hover:text-on-surface hover:underline transition-all font-sans text-sm" href="#" onClick={(e) => {e.preventDefault(); alert("BBC Accessibility help opened.");}}>Accessibility Help</a></li>
            <li><a className="text-on-surface-variant hover:text-on-surface hover:underline transition-all font-sans text-sm" href="#" onClick={(e) => {e.preventDefault(); alert("Contact BBC Sport Support.");}}>Contact the BBC</a></li>
            <li><a className="text-on-surface-variant hover:text-on-surface hover:underline transition-all font-sans text-sm" href="#" onClick={(e) => {e.preventDefault(); alert("BBC Privacy policy.");}}>Privacy Policy</a></li>
            <li><a className="text-on-surface-variant hover:text-on-surface hover:underline transition-all font-sans text-sm" href="#" onClick={(e) => {e.preventDefault(); alert("Cookies preferences.");}}>Cookies</a></li>
          </ul>
        </div>
      </div>

      <div className="col-span-1 md:col-span-2 pt-8 border-t border-outline-variant/30 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-on-surface-variant text-xs font-sans">
          © {currentYear} BBC. The BBC is not responsible for the content of external sites.
        </p>
        <div className="flex gap-6">
          <a className="text-on-surface-variant hover:text-[#ffd230] hover:underline transition-all text-xs font-sans font-bold uppercase" href="#" onClick={(e) => e.preventDefault()}>Terms of Use</a>
          <a className="text-on-surface-variant hover:text-[#ffd230] hover:underline transition-all text-xs font-sans font-bold uppercase" href="#" onClick={(e) => e.preventDefault()}>About the BBC</a>
        </div>
      </div>
    </footer>
  );
}
