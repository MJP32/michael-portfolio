import React, { useEffect, useRef, useState } from 'react';
import mermaid from 'mermaid';

// Initialize mermaid once
mermaid.initialize({
  startOnLoad: false,
  theme: 'dark',
  securityLevel: 'loose',
  fontFamily: 'Inter, system-ui, sans-serif',
  themeVariables: {
    primaryColor: '#6366f1',
    primaryTextColor: '#f8fafc',
    primaryBorderColor: '#475569',
    lineColor: '#94a3b8',
    secondaryColor: '#1e293b',
    tertiaryColor: '#0f172a',
  }
});

const normalize = (str) =>
  (str || '')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();

const MermaidDiagram = ({ chart, nodeDetails }) => {
  const containerRef = useRef(null);
  const [svg, setSvg] = useState('');
  const [error, setError] = useState(null);
  const [activeDetail, setActiveDetail] = useState(null);

  useEffect(() => {
    const renderDiagram = async () => {
      try {
        setError(null);
        const id = `mermaid-${Math.random().toString(36).substr(2, 9)}`;
        const commonStyles = `
          classDef primary fill:#4f46e5,stroke:#818cf8,stroke-width:2px,color:#ffffff;
          classDef secondary fill:#1e293b,stroke:#475569,stroke-width:2px,color:#e2e8f0;
          classDef accent fill:#059669,stroke:#34d399,stroke-width:2px,color:#ffffff;
          classDef highlight fill:#d97706,stroke:#fbbf24,stroke-width:2px,color:#ffffff;
          classDef danger fill:#dc2626,stroke:#f87171,stroke-width:2px,color:#ffffff;
          classDef database fill:#0891b2,stroke:#22d3ee,stroke-width:2px,color:#ffffff;
          classDef external fill:#334155,stroke:#94a3b8,stroke-width:2px,stroke-dasharray: 5 5,color:#cbd5e1;
        `;

        let code = chart;
        const isSequence = /^\s*sequenceDiagram/.test(code);

        if (!isSequence) {
          code = `${chart}\n${commonStyles}`;
        } else {
          code = chart;
        }

        const { svg } = await mermaid.render(id, code);
        setSvg(svg);
      } catch (err) {
        console.error('Mermaid render error:', err);
        setError('Failed to render diagram');
      }
    };

    if (chart) {
      renderDiagram();
    }
  }, [chart]);

  useEffect(() => {
    if (!svg || !containerRef.current || !nodeDetails) return;

    const detailLookup = {};
    Object.keys(nodeDetails).forEach((key) => {
      detailLookup[normalize(key)] = nodeDetails[key];
    });

    const nodes = containerRef.current.querySelectorAll('.node');
    const cleanups = [];

    nodes.forEach((node) => {
      const label = node.textContent || '';
      const detail = detailLookup[normalize(label)];
      if (!detail) return;

      node.style.cursor = 'pointer';
      node.classList.add('clickable-node');

      const handleClick = (e) => {
        e.stopPropagation();
        setActiveDetail({ label: label.trim(), ...detail });
      };
      const handleEnter = () => {
        node.style.filter = 'brightness(1.25) drop-shadow(0 0 6px rgba(99, 102, 241, 0.8))';
      };
      const handleLeave = () => {
        node.style.filter = '';
      };

      node.addEventListener('click', handleClick);
      node.addEventListener('mouseenter', handleEnter);
      node.addEventListener('mouseleave', handleLeave);

      cleanups.push(() => {
        node.removeEventListener('click', handleClick);
        node.removeEventListener('mouseenter', handleEnter);
        node.removeEventListener('mouseleave', handleLeave);
      });
    });

    return () => cleanups.forEach((fn) => fn());
  }, [svg, nodeDetails]);

  useEffect(() => {
    if (!activeDetail) return;
    const handleEsc = (e) => {
      if (e.key === 'Escape') setActiveDetail(null);
    };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [activeDetail]);

  if (error) {
    return <div style={{ color: '#ef4444', padding: '1rem', textAlign: 'center' }}>{error}</div>;
  }

  const hint = nodeDetails && Object.keys(nodeDetails).length > 0;

  return (
    <>
      {hint && (
        <div style={{
          fontSize: '0.8rem',
          color: '#94a3b8',
          marginBottom: '0.5rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.4rem'
        }}>
          <span role="img" aria-label="pointer">👆</span>
          <span>Click a highlighted node to see implementation details.</span>
        </div>
      )}
      <div
        ref={containerRef}
        className="mermaid-diagram"
        dangerouslySetInnerHTML={{ __html: svg }}
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          padding: '1.5rem',
          background: '#0d1117',
          borderRadius: '12px',
          overflowX: 'auto',
          border: '1px solid #30363d',
          minHeight: '200px'
        }}
      />

      {activeDetail && (
        <div
          onClick={() => setActiveDetail(null)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0, 0, 0, 0.75)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 10000,
            padding: '1rem'
          }}
          role="dialog"
          aria-modal="true"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: '#0f172a',
              border: '1px solid #334155',
              borderRadius: '14px',
              maxWidth: '640px',
              width: '100%',
              maxHeight: '85vh',
              overflowY: 'auto',
              padding: '1.75rem',
              boxShadow: '0 20px 60px rgba(0, 0, 0, 0.5)',
              position: 'relative',
              color: '#e2e8f0'
            }}
          >
            <button
              onClick={() => setActiveDetail(null)}
              aria-label="Close details"
              style={{
                position: 'absolute',
                top: '0.75rem',
                right: '0.75rem',
                background: 'transparent',
                border: 'none',
                color: '#94a3b8',
                fontSize: '1.5rem',
                cursor: 'pointer',
                lineHeight: 1,
                padding: '0.25rem 0.5rem'
              }}
            >
              ×
            </button>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.5rem' }}>
              {activeDetail.icon && (
                <span style={{ fontSize: '1.5rem' }}>{activeDetail.icon}</span>
              )}
              <h3 style={{
                margin: 0,
                fontSize: '1.25rem',
                fontWeight: 700,
                color: '#f8fafc'
              }}>
                {activeDetail.title || activeDetail.label}
              </h3>
            </div>

            {activeDetail.subtitle && (
              <p style={{
                margin: '0 0 1rem',
                fontSize: '0.85rem',
                color: '#6366f1',
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '0.05em'
              }}>
                {activeDetail.subtitle}
              </p>
            )}

            {activeDetail.description && (
              <p style={{
                margin: '0 0 1rem',
                lineHeight: 1.6,
                color: '#cbd5e1',
                fontSize: '0.95rem'
              }}>
                {activeDetail.description}
              </p>
            )}

            {activeDetail.tech && activeDetail.tech.length > 0 && (
              <div style={{ marginBottom: '1rem' }}>
                <div style={{
                  fontSize: '0.75rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  color: '#94a3b8',
                  marginBottom: '0.5rem',
                  fontWeight: 600
                }}>
                  Technologies
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                  {activeDetail.tech.map((t) => (
                    <span
                      key={t}
                      style={{
                        fontSize: '0.75rem',
                        padding: '0.25rem 0.65rem',
                        background: 'rgba(99, 102, 241, 0.15)',
                        color: '#a5b4fc',
                        border: '1px solid rgba(99, 102, 241, 0.35)',
                        borderRadius: '9999px'
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {activeDetail.highlights && activeDetail.highlights.length > 0 && (
              <div style={{ marginBottom: '1rem' }}>
                <div style={{
                  fontSize: '0.75rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  color: '#94a3b8',
                  marginBottom: '0.5rem',
                  fontWeight: 600
                }}>
                  What I built / delivered
                </div>
                <ul style={{ margin: 0, paddingLeft: '1.2rem', lineHeight: 1.6 }}>
                  {activeDetail.highlights.map((h, i) => (
                    <li key={i} style={{ color: '#cbd5e1', fontSize: '0.9rem', marginBottom: '0.35rem' }}>
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {activeDetail.metrics && activeDetail.metrics.length > 0 && (
              <div>
                <div style={{
                  fontSize: '0.75rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  color: '#94a3b8',
                  marginBottom: '0.5rem',
                  fontWeight: 600
                }}>
                  Key metrics
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '0.5rem' }}>
                  {activeDetail.metrics.map((m, i) => (
                    <div
                      key={i}
                      style={{
                        background: '#1e293b',
                        border: '1px solid #334155',
                        borderRadius: '8px',
                        padding: '0.6rem 0.75rem'
                      }}
                    >
                      <div style={{ fontSize: '1.1rem', fontWeight: 700, color: '#34d399' }}>{m.value}</div>
                      <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>{m.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default MermaidDiagram;
