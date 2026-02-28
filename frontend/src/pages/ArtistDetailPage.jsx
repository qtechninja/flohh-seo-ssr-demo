import { useParams, Link } from 'react-router-dom';
import { useApi } from '../hooks/useApi';
import { ArrowLeft, TrendingUp, Music, BarChart3, Trophy, ExternalLink, Share2 } from 'lucide-react';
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

function MiniBarChart({ data }) {
  if (!data || !data.length) return null;
  const max = Math.max(...data.map(d => d.streams));

  return (
    <div className="flex items-end gap-1.5 h-32">
      {data.map((d, i) => (
        <div key={i} className="flex-1 flex flex-col items-center gap-1">
          <div
            className="w-full bg-primary-500 rounded-t hover:bg-primary-600 transition-colors duration-150"
            style={{ height: `${(d.streams / max) * 100}%`, minHeight: '4px' }}
            title={`${d.month}: ${formatStreams(d.streams)}`}
          />
          <span className="text-[10px] text-gray-400">{d.month.substring(0, 1)}</span>
        </div>
      ))}
    </div>
  );
}

function JsonLdPreview({ artist }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": artist.name,
    "url": `https://flohh.io/artists/${artist.slug}`,
    "image": artist.image,
    "genre": artist.genre,
    "description": artist.bio,
  };

  return (
    <pre className="text-xs bg-gray-900 text-green-400 rounded-lg p-4 overflow-x-auto">
      <code>{JSON.stringify(schema, null, 2)}</code>
    </pre>
  );
}

export default function ArtistDetailPage() {
  const { slug } = useParams();
  const { data: artist, loading, error, refetch } = useApi(`/artists/${slug}`);

  if (loading) return <Loading message="Loading artist..." />;
  if (error) return <ErrorState message={error} onRetry={refetch} />;
  if (!artist) return <ErrorState message="Artist not found" />;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Back link */}
      <Link to="/leaderboard" className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700 mb-6 transition-colors duration-150">
        <ArrowLeft className="w-4 h-4" /> Back to Leaderboard
      </Link>

      {/* Hero */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        <div className="lg:col-span-1">
          <div className="aspect-square rounded-2xl overflow-hidden shadow-lg">
            <img
              src={artist.image}
              alt={artist.name}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        <div className="lg:col-span-2">
          <div className="flex items-start justify-between mb-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-3xl font-bold text-gray-900">{artist.name}</h1>
                <Badge variant={artist.chartPosition <= 3 ? 'success' : 'primary'}>
                  #{artist.chartPosition}
                </Badge>
              </div>
              <Badge variant="primary">{artist.genre}</Badge>
            </div>
            <Button variant="secondary" className="hidden sm:flex items-center gap-2">
              <Share2 className="w-4 h-4" /> Share
            </Button>
          </div>

          <p className="text-gray-600 leading-relaxed mt-4 mb-6">{artist.bio}</p>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <Card>
              <CardBody className="!p-4 text-center">
                <TrendingUp className="w-5 h-5 text-primary-600 mx-auto mb-1" />
                <p className="text-xl font-bold text-gray-900">{formatStreams(artist.streamCount)}</p>
                <p className="text-xs text-gray-500">Total Streams</p>
              </CardBody>
            </Card>
            <Card>
              <CardBody className="!p-4 text-center">
                <BarChart3 className="w-5 h-5 text-emerald-600 mx-auto mb-1" />
                <p className="text-xl font-bold text-gray-900">#{artist.chartPosition}</p>
                <p className="text-xs text-gray-500">Chart Position</p>
              </CardBody>
            </Card>
            <Card>
              <CardBody className="!p-4 text-center">
                <Trophy className="w-5 h-5 text-amber-600 mx-auto mb-1" />
                <p className="text-xl font-bold text-gray-900">{artist.fantasyPoints.toLocaleString()}</p>
                <p className="text-xs text-gray-500">Fantasy Points</p>
              </CardBody>
            </Card>
            <Card>
              <CardBody className="!p-4 text-center">
                <Music className="w-5 h-5 text-purple-600 mx-auto mb-1" />
                <p className="text-xl font-bold text-gray-900">{artist.genre}</p>
                <p className="text-xs text-gray-500">Genre</p>
              </CardBody>
            </Card>
          </div>
        </div>
      </div>

      {/* Streaming Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <Card>
          <CardBody>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Monthly Streaming Performance</h2>
            <MiniBarChart data={artist.chartData} />
            <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
              <span className="text-xs text-gray-500">Jan - Dec</span>
              <span className="text-xs text-gray-500">Based on streaming data</span>
            </div>
          </CardBody>
        </Card>

        {/* SEO Preview */}
        <Card>
          <CardBody>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">SEO Meta Preview</h2>
            <div className="bg-gray-50 rounded-lg p-4 mb-4">
              <p className="text-primary-700 text-base font-medium mb-1 truncate">
                {artist.name} | {artist.genre} Artist on FLOHH
              </p>
              <p className="text-emerald-700 text-xs mb-1 truncate">
                https://flohh.io/artists/{artist.slug}
              </p>
              <p className="text-sm text-gray-600 line-clamp-2">
                {artist.bio}
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <ExternalLink className="w-3 h-3" />
              <span>Google Search Result Preview</span>
            </div>
          </CardBody>
        </Card>
      </div>

      {/* JSON-LD Preview */}
      <Card>
        <CardBody>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Structured Data (JSON-LD)</h2>
          <p className="text-sm text-gray-600 mb-4">
            This Person schema would be embedded in the page's HTML for search engines to understand the content.
          </p>
          <JsonLdPreview artist={artist} />
        </CardBody>
      </Card>
    </div>
  );
}
