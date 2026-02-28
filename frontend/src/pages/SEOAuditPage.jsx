import { useApi } from '../hooks/useApi';
import { CheckCircle, XCircle, AlertTriangle, Globe, FileText, Image, Link2, Code, Search, Gauge, Zap, Monitor } from 'lucide-react';
import Card, { CardBody } from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Loading from '../components/ui/Loading';
import ErrorState from '../components/ui/ErrorState';
import { useState } from 'react';

const statusIcon = {
  pass: <CheckCircle className="w-4 h-4 text-emerald-500" />,
  warn: <AlertTriangle className="w-4 h-4 text-amber-500" />,
  fail: <XCircle className="w-4 h-4 text-red-500" />,
};

const statusBadge = {
  pass: 'success',
  warn: 'warning',
  fail: 'danger',
};

function ScoreRing({ score, label, size = 80 }) {
  const radius = (size - 8) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;
  const color = score >= 90 ? '#10b981' : score >= 50 ? '#f59e0b' : '#ef4444';

  return (
    <div className="flex flex-col items-center">
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="#f3f4f6" strokeWidth="6" />
        <circle
          cx={size / 2} cy={size / 2} r={radius} fill="none"
          stroke={color} strokeWidth="6" strokeLinecap="round"
          strokeDasharray={circumference} strokeDashoffset={offset}
          className="transition-all duration-700"
        />
      </svg>
      <span className="text-2xl font-bold text-gray-900 -mt-14 mb-6">{score}</span>
      <span className="text-xs text-gray-500">{label}</span>
    </div>
  );
}

function WebVitalCard({ name, value, unit, rating, target, icon: Icon }) {
  const ratingColors = {
    good: 'bg-emerald-50 border-emerald-200 text-emerald-700',
    'needs-improvement': 'bg-amber-50 border-amber-200 text-amber-700',
    poor: 'bg-red-50 border-red-200 text-red-700',
  };

  return (
    <Card>
      <CardBody className="!p-4">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <Icon className="w-4 h-4 text-gray-400" />
            <span className="text-xs font-semibold text-gray-500 uppercase">{name}</span>
          </div>
          <span className={`text-xs font-medium px-2 py-0.5 rounded-full border ${ratingColors[rating]}`}>
            {rating}
          </span>
        </div>
        <p className="text-2xl font-bold text-gray-900">
          {value}{unit}
        </p>
        <p className="text-xs text-gray-400 mt-1">Target: {target}</p>
      </CardBody>
    </Card>
  );
}

export default function SEOAuditPage() {
  const { data: audit, loading, error, refetch } = useApi('/seo/audit');
  const [expandedPage, setExpandedPage] = useState(null);

  if (loading) return <Loading message="Running SEO audit..." />;
  if (error) return <ErrorState message={error} onRetry={refetch} />;

  const { overallScore, totalPages, pages, webVitals } = audit;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">SEO Audit Dashboard</h1>
        <p className="text-gray-600 mt-1">Real-time SEO validation across all pages with Core Web Vitals</p>
      </div>

      {/* Overall Score + Web Vitals */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-10">
        <Card className="lg:row-span-2">
          <CardBody className="flex flex-col items-center justify-center h-full">
            <ScoreRing score={overallScore} label="Overall SEO Score" size={120} />
            <p className="text-sm text-gray-500 mt-4">{totalPages} pages audited</p>
            <Badge variant={overallScore >= 90 ? 'success' : overallScore >= 70 ? 'warning' : 'danger'} className="mt-2">
              {overallScore >= 90 ? 'Excellent' : overallScore >= 70 ? 'Good' : 'Needs Work'}
            </Badge>
          </CardBody>
        </Card>

        <WebVitalCard name="LCP" value={webVitals.lcp.value} unit={webVitals.lcp.unit} rating={webVitals.lcp.rating} target={webVitals.lcp.target} icon={Gauge} />
        <WebVitalCard name="FID" value={webVitals.fid.value} unit={webVitals.fid.unit} rating={webVitals.fid.rating} target={webVitals.fid.target} icon={Zap} />
        <WebVitalCard name="CLS" value={webVitals.cls.value} unit={webVitals.cls.unit} rating={webVitals.cls.rating} target={webVitals.cls.target} icon={Monitor} />
        <WebVitalCard name="FCP" value={webVitals.fcp.value} unit={webVitals.fcp.unit} rating={webVitals.fcp.rating} target={webVitals.fcp.target} icon={Gauge} />
        <WebVitalCard name="TTFB" value={webVitals.ttfb.value} unit={webVitals.ttfb.unit} rating={webVitals.ttfb.rating} target={webVitals.ttfb.target} icon={Zap} />
      </div>

      {/* Per-Page Audit Results */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Page-Level Audit</h2>
        <div className="space-y-3">
          {pages.map((page, i) => (
            <Card key={i}>
              <button
                onClick={() => setExpandedPage(expandedPage === i ? null : i)}
                className="w-full text-left"
              >
                <div className="flex items-center gap-4 px-6 py-4">
                  <ScoreRing score={page.score} label="" size={48} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-gray-900 truncate">{page.title}</p>
                    <p className="text-xs text-gray-500 font-mono">{page.path}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    {page.checks.filter(c => c.status === 'pass').length}/{page.checks.length}
                    <Badge variant={page.score >= 90 ? 'success' : page.score >= 70 ? 'warning' : 'danger'}>
                      {page.score}%
                    </Badge>
                  </div>
                </div>
              </button>

              {expandedPage === i && (
                <div className="border-t border-gray-200 px-6 py-4">
                  <div className="space-y-3">
                    {page.checks.map((check, j) => (
                      <div key={j} className="flex items-start gap-3">
                        {statusIcon[check.status]}
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-900">{check.name}</p>
                          <p className="text-xs text-gray-500">{check.detail}</p>
                        </div>
                        <Badge variant={statusBadge[check.status]}>
                          {check.status}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </Card>
          ))}
        </div>
      </div>

      {/* SEO Features Checklist */}
      <Card>
        <CardBody>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Implementation Checklist</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { icon: Globe, label: 'SSR/SSG Artist Pages', desc: 'Pre-rendered with ISR for SEO crawlers', done: true },
              { icon: FileText, label: 'Dynamic Meta Tags', desc: 'Per-page title, description, canonical URL', done: true },
              { icon: Image, label: 'Open Graph Images', desc: '1200x630 OG images for social sharing', done: true },
              { icon: Code, label: 'JSON-LD Structured Data', desc: 'Person, FAQPage, WebApplication schemas', done: true },
              { icon: Search, label: 'Dynamic Sitemap', desc: 'Auto-generated XML sitemap from database', done: true },
              { icon: Link2, label: 'Robots.txt', desc: 'Proper crawl directives configured', done: true },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-gray-50">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${item.done ? 'bg-emerald-100' : 'bg-gray-200'}`}>
                  {item.done ? <CheckCircle className="w-4 h-4 text-emerald-600" /> : <item.icon className="w-4 h-4 text-gray-400" />}
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">{item.label}</p>
                  <p className="text-xs text-gray-500">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </CardBody>
      </Card>
    </div>
  );
}
