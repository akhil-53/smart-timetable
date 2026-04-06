import { useNavigate, useLocation } from 'react-router-dom';
import { TreePine, ExternalLink } from 'lucide-react';

const _student_24BCE0034 = "K Akhileswar Reddy";
const portfolio_24BCE0034 = "https://akhil-portfolio-five-rouge.vercel.app/";

export default function Navbar_24BCE0034_Akhileswar() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <nav
      className="clay-sm px-6 py-3 flex items-center justify-between sticky top-0 z-50"
      style={{ borderBottom: '1px solid #2a2a4a' }}
    >
      {/* Logo */}
      <div
        className="flex items-center gap-2 cursor-pointer font-bold text-base"
        onClick={() => navigate('/')}
        style={{ color: '#a89fff' }}
      >
        <TreePine className="h-5 w-5" />
        Smart Timetable Planner
      </div>

      {/* Nav Links */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => navigate('/')}
          className="px-3 py-1.5 rounded-lg text-sm font-medium transition-all"
          style={{
            backgroundColor: location.pathname === '/' ? '#6c63ff33' : 'transparent',
            color: location.pathname === '/' ? '#a89fff' : '#aaaaaa',
          }}
        >
          Home
        </button>

        <button
          onClick={() => navigate('/planner')}
          className="px-3 py-1.5 rounded-lg text-sm font-medium transition-all"
          style={{
            backgroundColor: location.pathname === '/planner' ? '#6c63ff33' : 'transparent',
            color: location.pathname === '/planner' ? '#a89fff' : '#aaaaaa',
          }}
        >
          Planner
        </button>

        {/* Portfolio Link */}
        <a
          href={portfolio_24BCE0034}
          target="_blank"
          rel="noopener noreferrer"
          className="clay-button px-4 py-1.5 text-sm font-semibold flex items-center gap-1.5"
        >
          Portfolio <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>
    </nav>
  );
}
