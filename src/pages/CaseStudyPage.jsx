import { useEffect, useMemo, useRef } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import Layout from '../components/Layout';
import '../styles/case-study.css';
import caseStudiesData from '../data/caseStudiesData.json';
import { initPageEffects } from '../lib/siteEffects';
import { initHeroParticlesPage } from '../lib/heroParticles';
import { initCaseStudyEffects } from '../lib/caseStudyEffects';
import NotFoundPage from './NotFoundPage';

function parseCssVars(styleStr) {
  const obj = {};
  if (!styleStr) return obj;
  styleStr.split(';').forEach((part) => {
    const idx = part.indexOf(':');
    if (idx === -1) return;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    if (key && val) obj[key] = val;
  });
  return obj;
}

export default function CaseStudyPage({ studyKey = 'default' }) {
  const { slug } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const containerRef = useRef(null);

  const projectParam = searchParams.get('project');
  const resolvedKey = projectParam || slug || studyKey || 'default';
  const study = caseStudiesData[resolvedKey] || null;
  const styleObj = useMemo(() => parseCssVars(study ? study.style : ''), [study]);

  useEffect(() => {
    if (!study) return;
    document.title = study.title;
    const c1 = initCaseStudyEffects();
    const c2 = initPageEffects();
    const c3 = initHeroParticlesPage();

    const container = containerRef.current;
    const onClick = (e) => {
      const a = e.target.closest && e.target.closest('a[href]');
      if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const href = a.getAttribute('href');
      if (href && href.startsWith('/') && !href.startsWith('//')) {
        e.preventDefault();
        navigate(href);
      }
    };
    if (container) container.addEventListener('click', onClick);

    return () => {
      if (container) container.removeEventListener('click', onClick);
      c3();
      c2();
      c1();
    };
  }, [study, navigate]);

  if (!study) return <NotFoundPage />;

  return (
    <Layout>
      <div
        key={study.slug}
        ref={containerRef}
        className="cs"
        style={styleObj}
        dangerouslySetInnerHTML={{ __html: study.html }}
      />
    </Layout>
  );
}

