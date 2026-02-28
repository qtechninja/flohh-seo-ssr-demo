import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApi } from '../hooks/useApi';
import { Trophy, TrendingUp, TrendingDown, Search, ArrowUpRight } from 'lucide-react';
import Card, { CardBody } from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Loading from '../components/ui/Loading';
import ErrorState from '../components/ui/ErrorState';
import EmptyState from '../components/ui/EmptyState';

function formatStreams(num) {
  if (num >= 1_000_000_000) return (num / 1_000_000_000).toFixed(1) + 'B';
  if (num >= 1_000_000) return (num / 1_000_000).toFixed(1) + 'M';
  if (num >= 1_000) return (num / 1_000).toFixed(1) + 'K';
  return num.toString();
}

function RankBadge({ rank }) {
  if (rank === 1) return <div className="w-10 h-10 bg-amber-400 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-sm">1</div>;
  if (rank === 2) return <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-sm">2</div>;
  if (rank === 3) return <div className="w-10 h-10 bg-orange-400 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-sm">3</div>;
  return <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-500 font-semibold text-sm">{rank}</div>;
}

export default function LeaderboardPage() {
  const { data: entries, loading, error, refetch } = useApi('/leaderboard');
  const [searchQuery, setSearchQuery] = useState('');

  if (loading) return <Loading message="Loading leaderboard..." />;
  if (error) return <ErrorState message={error} onRetry={refetch} />;
  if (!entries?.length) return <EmptyState title="No rankings yet" message="The leaderboard will populate once artists start earning points." icon={Trophy} />;

  const filtered = searchQuery
    ? entries.filter(e => e.artistName.toLowerCase().includes(searchQuery.toLowerCase()) || e.artistGenre.toLowerCase().includes(searchQuery.toLowerCase()))
    : entries;

  const topThree = filtered.slice(0, 3);
  const rest = filtered.slice(3);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Leaderboard</h1>
          <p className="text-gray-600 mt-1">Fantasy music rankings based on real streaming data</p>
        </div>
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search artists..."
            className="input-field pl-9 w-full sm:w-64"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Top 3 Podium */}
      {topThree.length >= 3 && !searchQuery && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {[topThree[1], topThree[0], topThree[2]].map((entry, i) => {
            const isFirst = i === 1;
            return (
              <Link key={entry.id} to={`/artists/${entry.artistSlug}`} className={`${isFirst ? 'md:-mt-4' : 'md:mt-4'}`}>
                <Card hover className={isFirst ? 'ring-2 ring-amber-400' : ''}>
                  <CardBody className="text-center">
                    <RankBadge rank={entry.rank} />
                    <img
                      src={entry.artistImage}
                      alt={entry.artistName}
                      className="w-20 h-20 rounded-full mx-auto mt-4 mb-3 object-cover"
                      loading="lazy"
                    />
                    <h3 className="text-lg font-bold text-gray-900">{entry.artistName}</h3>
                    <p className="text-sm text-gray-500 mb-3">{entry.artistGenre}</p>
                    <p className="text-2xl font-bold text-primary-600">{entry.totalPoints.toLocaleString()}</p>
                    <p className="text-xs text-gray-500">fantasy points</p>
                    <div className={`flex items-center justify-center gap-1 mt-2 text-sm font-medium ${entry.weeklyChange >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                      {entry.weeklyChange >= 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                      {entry.weeklyChange >= 0 ? '+' : ''}{entry.weeklyChange} this week
                    </div>
                  </CardBody>
                </Card>
              </Link>
            );
          })}
        </div>
      )}

      {/* Full Rankings Table */}
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider w-16">Rank</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Artist</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider hidden sm:table-cell">Genre</th>
                <th className="px-6 py-3 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider hidden md:table-cell">Streams</th>
                <th className="px-6 py-3 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">Points</th>
                <th className="px-6 py-3 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider w-24">Change</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.map(entry => (
                <tr key={entry.id} className="hover:bg-gray-50 transition-colors duration-100">
                  <td className="px-6 py-4">
                    <RankBadge rank={entry.rank} />
                  </td>
                  <td className="px-6 py-4">
                    <Link to={`/artists/${entry.artistSlug}`} className="flex items-center gap-3 group">
                      <img src={entry.artistImage} alt={entry.artistName} className="w-10 h-10 rounded-full object-cover" loading="lazy" />
                      <div>
                        <p className="text-sm font-semibold text-gray-900 group-hover:text-primary-600 transition-colors duration-150">{entry.artistName}</p>
                        <p className="text-xs text-gray-500 sm:hidden">{entry.artistGenre}</p>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Link>
                  </td>
                  <td className="px-6 py-4 hidden sm:table-cell">
                    <Badge variant="primary">{entry.artistGenre}</Badge>
                  </td>
                  <td className="px-6 py-4 text-right text-sm text-gray-600 hidden md:table-cell">
                    {formatStreams(entry.artistStreamCount)}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className="text-sm font-bold text-gray-900">{entry.totalPoints.toLocaleString()}</span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className={`inline-flex items-center gap-1 text-sm font-medium ${entry.weeklyChange >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                      {entry.weeklyChange >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                      {entry.weeklyChange >= 0 ? '+' : ''}{entry.weeklyChange}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <div className="py-12 text-center">
            <p className="text-sm text-gray-500">No artists match your search.</p>
          </div>
        )}
      </Card>
    </div>
  );
}
