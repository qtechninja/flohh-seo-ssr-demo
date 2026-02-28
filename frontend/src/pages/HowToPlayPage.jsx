import { useState } from 'react';
import { Music, Users, Trophy, TrendingUp, ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';
import Card, { CardBody } from '../components/ui/Card';

const steps = [
  {
    icon: Music,
    title: 'Draft Your Artists',
    description: 'Browse our roster of artists across all genres. Pick up to 5 artists for your fantasy team based on streaming potential, chart momentum, and fan engagement.',
    color: 'bg-primary-50 text-primary-600',
  },
  {
    icon: TrendingUp,
    title: 'Earn Points from Streams',
    description: 'Your artists earn fantasy points based on real streaming data. Every million streams, chart climb, and viral moment translates to points for your team.',
    color: 'bg-emerald-50 text-emerald-600',
  },
  {
    icon: Users,
    title: 'Compete Against Others',
    description: 'Join leagues with friends or compete in the global rankings. Trade artists, make strategic picks, and outsmart other fantasy managers.',
    color: 'bg-amber-50 text-amber-600',
  },
  {
    icon: Trophy,
    title: 'Climb the Leaderboard',
    description: 'The manager with the highest total points across their artist roster wins. Weekly prizes, seasonal championships, and bragging rights await.',
    color: 'bg-purple-50 text-purple-600',
  },
];

const faqs = [
  {
    question: 'How are fantasy points calculated?',
    answer: 'Points are calculated based on real-time streaming data from major platforms. Each million streams earns base points, with bonuses for chart positions (top 10 = 2x multiplier), weekly growth rate, and viral moments on social media.'
  },
  {
    question: 'How many artists can I draft?',
    answer: 'Each manager can draft up to 5 artists for their active roster. You can also keep 3 artists on your bench for strategic swaps. Trades between managers are allowed once per week.'
  },
  {
    question: 'When do scores update?',
    answer: 'Streaming data and fantasy points are updated every 24 hours at midnight UTC. Chart positions update weekly on Fridays. Leaderboard rankings recalculate immediately after each score update.'
  },
  {
    question: 'Can I change my team after drafting?',
    answer: 'Yes! You can make one free swap per week. Additional swaps cost 50 points from your total score. During special "transfer windows" announced monthly, all swaps are free for 48 hours.'
  },
  {
    question: 'What genres are supported?',
    answer: 'FLOHH tracks artists across all major genres: Pop, Hip Hop, R&B, Rock, Country, Electronic, EDM, Latin Pop, Afrobeats, Jazz Fusion, Indie, and more. We add new genres as the music landscape evolves.'
  },
  {
    question: 'Is FLOHH free to play?',
    answer: 'The core fantasy league experience is completely free. Premium features like advanced analytics, historical data, and custom leagues are available with FLOHH Pro for dedicated managers.'
  },
];

const scoringRules = [
  { metric: '1M+ Streams (weekly)', points: '+100 pts', category: 'Streaming' },
  { metric: '10M+ Streams (weekly)', points: '+300 pts', category: 'Streaming' },
  { metric: 'Top 10 Chart Entry', points: '+200 pts', category: 'Charts' },
  { metric: '#1 Chart Position', points: '+500 pts', category: 'Charts' },
  { metric: 'New Release Week', points: '+150 pts', category: 'Releases' },
  { metric: 'Viral Moment (1M+ social)', points: '+250 pts', category: 'Social' },
  { metric: 'Award Nomination', points: '+300 pts', category: 'Awards' },
  { metric: 'Award Win', points: '+750 pts', category: 'Awards' },
];

function FAQItem({ question, answer }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-gray-100 last:border-0">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-4 px-1 text-left hover:text-primary-600 transition-colors duration-150"
      >
        <span className="text-sm font-semibold text-gray-900">{question}</span>
        {open ? <ChevronUp className="w-4 h-4 text-gray-400 flex-shrink-0" /> : <ChevronDown className="w-4 h-4 text-gray-400 flex-shrink-0" />}
      </button>
      {open && (
        <p className="text-sm text-gray-600 pb-4 px-1 leading-relaxed">{answer}</p>
      )}
    </div>
  );
}

export default function HowToPlayPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-3">How to Play FLOHH</h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Draft artists, earn points from real streaming data, and compete in the ultimate fantasy music league.
        </p>
      </div>

      {/* Steps */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        {steps.map((step, i) => (
          <Card key={i}>
            <CardBody>
              <div className="flex items-center gap-3 mb-3">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${step.color}`}>
                  <step.icon className="w-5 h-5" />
                </div>
                <span className="text-xs font-bold text-gray-400 uppercase">Step {i + 1}</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{step.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{step.description}</p>
            </CardBody>
          </Card>
        ))}
      </div>

      {/* Scoring Rules */}
      <div className="mb-16">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Scoring System</h2>
        <Card>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Category</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Metric</th>
                  <th className="px-6 py-3 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">Points</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {scoringRules.map((rule, i) => (
                  <tr key={i} className="hover:bg-gray-50 transition-colors duration-100">
                    <td className="px-6 py-3">
                      <span className="badge-primary">{rule.category}</span>
                    </td>
                    <td className="px-6 py-3 text-sm text-gray-700">{rule.metric}</td>
                    <td className="px-6 py-3 text-sm font-semibold text-emerald-600 text-right">{rule.points}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      {/* FAQ */}
      <div>
        <div className="flex items-center gap-2 mb-6">
          <HelpCircle className="w-6 h-6 text-primary-600" />
          <h2 className="text-2xl font-bold text-gray-900">Frequently Asked Questions</h2>
        </div>
        <Card>
          <CardBody>
            {faqs.map((faq, i) => (
              <FAQItem key={i} question={faq.question} answer={faq.answer} />
            ))}
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
