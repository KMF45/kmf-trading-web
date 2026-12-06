import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { useLanguage } from '../i18n/LanguageContext';
import blogTranslations from '../i18n/blogTranslations';
import { revealProps } from './common/Reveal';

const MotionLink = motion.create(Link);

const highlights = [
  {
    slug: 'profit-factor-vs-win-rate',
    categoryColor: '#4FC3F7',
  },
  {
    slug: '1-percent-risk-rule',
    categoryColor: '#00C853',
  },
  {
    slug: 'revenge-trading',
    categoryColor: '#CE93D8',
  },
  {
    slug: 'pre-trade-checklist',
    categoryColor: '#FFB300',
  },
];

const BlogHighlights = () => {
  const { t, lang } = useLanguage();
  const posts = highlights.map((h, i) => ({ ...h, ...t('blogHighlights.posts')[i] }));

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden" aria-label="Featured blog articles">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-kmf-accent/[0.015] to-transparent" />

      <div className="container mx-auto relative z-10">
        <motion.div {...revealProps()} className="text-center mb-14">
          <div className="inline-block mb-4">
            <span className="px-4 py-2 bg-kmf-accent/10 text-kmf-accent rounded-full text-sm font-semibold border border-kmf-accent/25">
              ✦ {t('blogHighlights.badge')}
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4" style={{ letterSpacing: '-0.02em' }}>
            <span className="gradient-text">{t('blogHighlights.heading1')}</span>{' '}
            <span className="text-kmf-text-primary">{t('blogHighlights.heading2')}</span>
          </h2>
          <p className="text-lg text-kmf-text-tertiary max-w-xl mx-auto leading-relaxed">
            {t('blogHighlights.subtitle')}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-4xl mx-auto">
          {posts.map((post, i) => (
            <MotionLink
              key={post.slug}
              to={blogTranslations[post.slug]?.[lang] || `/blog/${post.slug}`}
              viewTransition
              {...revealProps(i * 0.07)}
              className="block rounded-2xl p-6 border transition-all duration-200 group"
              style={{
                background: 'rgba(26,29,36,0.85)',
                border: '1px solid rgba(255,255,255,0.07)',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'rgba(79,195,247,0.22)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'; }}
            >
              <span
                className="text-xs font-semibold px-2.5 py-0.5 rounded-full inline-block mb-3"
                style={{ background: `${post.categoryColor}14`, color: post.categoryColor, border: `1px solid ${post.categoryColor}25` }}
              >
                {post.category}
              </span>
              <h3 className="text-base font-bold text-kmf-text-primary mb-2 group-hover:text-kmf-accent transition-colors" style={{ letterSpacing: '-0.01em' }}>
                {post.title}
              </h3>
              <p className="text-sm text-kmf-text-tertiary leading-relaxed">{post.excerpt}</p>
              <p className="text-xs text-kmf-accent mt-3 font-semibold">{t('blogHighlights.readArticle')}</p>
            </MotionLink>
          ))}
        </div>

        <motion.div {...revealProps(0.1, 16)} className="text-center mt-10">
          <Link
            to="/blog"
            viewTransition
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-200 hover:scale-[1.02]"
            style={{ background: 'rgba(79,195,247,0.08)', border: '1px solid rgba(79,195,247,0.20)', color: '#4FC3F7' }}
          >
            {t('blogHighlights.viewAll')}
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default BlogHighlights;
