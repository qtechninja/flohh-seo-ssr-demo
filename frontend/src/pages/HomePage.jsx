import { Link } from 'react-router-dom';
import { useApi } from '../hooks/useApi';
import { Music, TrendingUp, BarChart3, ArrowRight, Globe, Code, Zap } from 'lucide-react';
import Card, { CardBody } from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import Loading from '../components/ui/Loading';
import ErrorState from '../components/ui/ErrorState';

function formatStreams(num) {
  if (num >= 1_000_000_000) return (num / 1_000_000_000).toFixed(1) + 'B';
  if (num >= 1_000_000) return (num / 1_000_000).toFixed(1) + 'M';
  if (num >= 1_000) return (num / 1_000).toFixed(1) + 'K';
  return num.toString();
}

export default function HomePage() {
  const { data: artists, loading, error, refetch } = useApi('/artists');
  const { data: leaderboard } = useApi('/leaderboard');

  if (loading) return <Loading message="Loading FLOHH..." />;
  if (error) return <ErrorState message={error} onRetry={refetch} />;

  const totalStreams = artists?.reduce((sum, a) => sum + a.streamCount, 0) || 0;
  const topArtists = artists?.slice(0, 6) || [];
  const topLeaderboard = leaderboard?.slice(0, 5) || [];

  return (
    <div>
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-primary-600 via-primary-700 to-primary-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="max-w-3xl">
            <Badge variant="primary" className="bg-white/20 text-white border-0 mb-4">
              Fantasy Music League
            </Badge>
            <h1 className="text-4xl sm:text-5xl font-bold mb-4 leading-tight">
              Pick Artists. Earn Points. Climb the Leaderboard.
            </h1>
            <p className="text-lg text-primary-100 mb-8 max-w-2xl">
              FLOHH is the ultimate fantasy music league — draft your favorite artists, earn points from real streaming data, and compete against fans worldwide.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/how-to-play">
                <Button className="bg-white text-primary-700 hover:bg-primary-50">
                  How to Play <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link to="/leaderboard">
                <Button className="bg-primary-500 text-white hover:bg-primary-400 border border-primary-400">
                  View Leaderboard
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 -mt-20 relative z-10 mb-12">
          <Card>
            <CardBody>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary-50 rounded-lg flex items-center justify-center">
                  <Music className="w-5 h-5 text-primary-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">{artists?.length || 0}</p>
                  <p className="text-sm text-gray-500">Active Artists</p>
                </div>
              </div>
            </CardBody>
          </Card>
          <Card>
            <CardBody>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-emerald-50 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-emerald-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">{formatStreams(totalStreams)}</p>
                  <p className="text-sm text-gray-500">Total Streams</p>
                </div>
              </div>
            </CardBody>
          </Card>
          <Card>
            <CardBody>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-amber-50 rounded-lg flex items-center justify-center">
                  <BarChart3 className="w-5 h-5 text-amber-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">12</p>
                  <p className="text-sm text-gray-500">Genres Tracked</p>
                </div>
              </div>
            </CardBody>
          </Card>
        </div>

        {/* SEO Features Section */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">SEO Engineering Demo</h2>
          <p className="text-gray-600 mb-6">This demo showcases production-ready SEO implementation techniques.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardBody>
                <div className="w-10 h-10 bg-purple-50 rounded-lg flex items-center justify-center mb-3">
                  <Globe className="w-5 h-5 text-purple-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-1">SSR & Meta Tags</h3>
                <p className="text-sm text-gray-600">
                  Dynamic per-page title, description, Open Graph tags, and Twitter Cards for every artist page.
                </p>
              </CardBody>
            </Card>
            <Card>
              <CardBody>
                <div className="w-10 h-10 bg-teal-50 rounded-lg flex items-center justify-center mb-3">
                  <Code className="w-5 h-5 text-teal-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-1">Structured Data</h3>
                <p className="text-sm text-gray-600">
                  JSON-LD schemas — Person for artists, FAQPage for How to Play, WebApplication for homepage.
                </p>
              </CardBody>
            </Card>
            <Card>
              <CardBody>
                <div className="w-10 h-10 bg-orange-50 rounded-lg flex items-center justify-center mb-3">
                  <Zap className="w-5 h-5 text-orange-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-1">Core Web Vitals</h3>
                <p className="text-sm text-gray-600">
                  Optimized LCP, CLS, and FID metrics with lazy images, efficient bundles, and caching.
                </p>
              </CardBody>
            </Card>
          </div>
        </div>

        {/* Top Artists Grid */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Top Artists</h2>
            <Link to="/leaderboard" className="text-sm font-medium text-primary-600 hover:text-primary-700 flex items-center gap-1">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {topArtists.map(artist => (
              <Link key={artist.id} to={`/artists/${artist.slug}`}>
                <Card hover>
                  <div className="aspect-[4/3] overflow-hidden rounded-t-xl">
                    <img
                      src={artist.image}
                      alt={artist.name}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <CardBody>
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">{artist.name}</h3>
                        <p className="text-sm text-gray-500">{artist.genre}</p>
                      </div>
                      <Badge variant={artist.chartPosition <= 3 ? 'success' : 'primary'}>
                        #{artist.chartPosition}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
                      <div className="flex items-center gap-1 text-sm text-gray-500">
                        <TrendingUp className="w-4 h-4" />
                        {formatStreams(artist.streamCount)} streams
                      </div>
                      <span className="text-sm font-semibold text-primary-600">{artist.fantasyPoints} pts</span>
                    </div>
                  </CardBody>
                </Card>
              </Link>
            ))}
          </div>
        </div>

        {/* Leaderboard Preview */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Leaderboard</h2>
            <Link to="/leaderboard" className="text-sm font-medium text-primary-600 hover:text-primary-700 flex items-center gap-1">
              Full Rankings <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <Card>
            <div className="divide-y divide-gray-100">
              {topLeaderboard.map(entry => (
                <Link key={entry.id} to={`/artists/${entry.artistSlug}`} className="flex items-center gap-4 px-6 py-4 hover:bg-gray-50 transition-colors duration-100">
                  <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                    entry.rank === 1 ? 'bg-amber-100 text-amber-700' :
                    entry.rank === 2 ? 'bg-gray-100 text-gray-700' :
                    entry.rank === 3 ? 'bg-orange-100 text-orange-700' :
                    'bg-gray-50 text-gray-500'
                  }`}>
                    {entry.rank}
                  </span>
                  <img src={entry.artistImage} alt={entry.artistName} className="w-10 h-10 rounded-full object-cover" loading="lazy" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-gray-900 truncate">{entry.artistName}</p>
                    <p className="text-xs text-gray-500">{entry.artistGenre}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-gray-900">{entry.totalPoints.toLocaleString()} pts</p>
                    <p className={`text-xs font-medium ${entry.weeklyChange >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                      {entry.weeklyChange >= 0 ? '+' : ''}{entry.weeklyChange}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
