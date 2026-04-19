import { useState } from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import MermaidDiagram from './MermaidDiagram';

const colors = {
  bgPrimary: '#0f172a',
  bgSecondary: '#1e293b',
  bgCard: '#334155',
  textPrimary: '#f8fafc',
  textSecondary: '#94a3b8',
  accent: '#003087',
  accentSecondary: '#0d6efd',
  border: '#475569'
};

const styles = {
  container: {
    minHeight: '100%',
    backgroundColor: colors.bgPrimary,
    padding: '1.5rem',
    color: colors.textPrimary
  },
  header: {
    backgroundColor: colors.bgSecondary,
    borderLeft: '6px solid #003087',
    borderRadius: '16px',
    padding: '1.5rem',
    marginBottom: '1.5rem'
  },
  backButton: {
    backgroundColor: colors.bgCard,
    color: colors.textPrimary,
    padding: '0.5rem 1rem',
    borderRadius: '8px',
    border: 'none',
    cursor: 'pointer',
    fontWeight: '500',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    transition: 'all 0.2s',
    fontSize: '0.9rem'
  },
  title: {
    fontSize: '1.75rem',
    fontWeight: '700',
    background: 'linear-gradient(135deg, #003087, #0d6efd, #4da3ff)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    margin: '1rem 0 0.5rem'
  },
  subtitle: {
    color: colors.textSecondary,
    fontSize: '0.95rem',
    lineHeight: '1.6'
  },
  tabContainer: {
    display: 'flex',
    gap: '0.5rem',
    marginBottom: '1.5rem',
    borderBottom: `2px solid ${colors.border}`,
    overflowX: 'auto',
    paddingBottom: '0'
  },
  tab: (isActive) => ({
    padding: '0.75rem 1.25rem',
    fontWeight: '600',
    fontSize: '0.9rem',
    cursor: 'pointer',
    border: 'none',
    borderRadius: '8px 8px 0 0',
    transition: 'all 0.2s',
    whiteSpace: 'nowrap',
    backgroundColor: isActive ? 'rgba(0, 48, 135, 0.2)' : 'transparent',
    color: isActive ? '#0d6efd' : colors.textSecondary,
    borderBottom: isActive ? '3px solid #003087' : '3px solid transparent',
    marginBottom: '-2px'
  }),
  card: {
    backgroundColor: colors.bgSecondary,
    borderRadius: '12px',
    padding: '1.5rem',
    marginBottom: '1.5rem',
    border: `1px solid ${colors.border}`
  },
  cardTitle: {
    fontSize: '1.25rem',
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: '1rem',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem'
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '1rem'
  },
  listItem: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '0.5rem',
    marginBottom: '0.75rem',
    color: colors.textSecondary,
    fontSize: '0.9rem',
    lineHeight: '1.5'
  },
  bullet: (color) => ({
    color: color || '#0d6efd',
    marginTop: '0.25rem',
    flexShrink: 0
  }),
  badge: (color) => ({
    display: 'inline-block',
    padding: '0.25rem 0.75rem',
    borderRadius: '9999px',
    fontSize: '0.75rem',
    fontWeight: '600',
    backgroundColor: `${color}20`,
    color: color,
    marginRight: '0.5rem',
    marginBottom: '0.5rem'
  }),
  metric: {
    backgroundColor: colors.bgCard,
    borderRadius: '12px',
    padding: '1.25rem',
    textAlign: 'center',
    border: `1px solid ${colors.border}`
  },
  metricValue: {
    fontSize: '2rem',
    fontWeight: '700',
    background: 'linear-gradient(135deg, #003087, #0d6efd)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text'
  },
  metricLabel: {
    fontSize: '0.85rem',
    color: colors.textSecondary,
    marginTop: '0.25rem'
  },
  diagramBox: {
    backgroundColor: colors.bgCard,
    borderRadius: '8px',
    padding: '1rem',
    textAlign: 'center',
    border: `2px solid ${colors.border}`,
    margin: '0.5rem'
  }
};

export default function JPMorganMicroservices({ onBack }) {
  const [activeTab, setActiveTab] = useState('overview');

  const tabs = [
    { id: 'overview', label: '📋 Overview' },
    { id: 'strategy', label: '🎯 Strategy' },
    { id: 'diagram', label: '🏗️ System Diagram' },
    { id: 'implementation', label: '⚙️ Implementation' },
    { id: 'results', label: '📊 Results' },
    { id: 'interview', label: '🎯 Interview Q&A' },
    { id: 'technical', label: '💻 Technical Q&A' }
  ];

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <button onClick={onBack} style={styles.backButton}>
          <span>←</span>
          <span>Back to Projects</span>
        </button>
        <h1 style={styles.title}>🔐 Microservices Auth Platform — JP Morgan</h1>
        <p style={styles.subtitle}>
          Enterprise authentication and authorization platform built on microservices architecture.
          Spring Boot, Spring Security, OAuth2/JWT, Kafka event bus, hybrid persistence with PostgreSQL and MongoDB,
          and full observability with Prometheus metrics, Grafana dashboards, and Splunk log analytics.
        </p>
      </div>

      {/* Tabs */}
      <div style={styles.tabContainer}>
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={styles.tab(activeTab === tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div>
          <div style={styles.card}>
            <h2 style={styles.cardTitle}>
              <span>📝</span> Project Context
            </h2>
            <div style={styles.grid}>
              <div>
                <h3 style={{ color: '#ef4444', fontWeight: '600', marginBottom: '0.75rem' }}>🏢 Business Challenge</h3>
                <div style={styles.listItem}>
                  <span style={styles.bullet('#ef4444')}>•</span>
                  <span><strong>Fragmented Auth:</strong> Multiple legacy authentication systems across business units</span>
                </div>
                <div style={styles.listItem}>
                  <span style={styles.bullet('#ef4444')}>•</span>
                  <span><strong>Security Gaps:</strong> Inconsistent token management and session handling</span>
                </div>
                <div style={styles.listItem}>
                  <span style={styles.bullet('#ef4444')}>•</span>
                  <span><strong>Scalability Limits:</strong> Monolithic auth couldn't handle peak trading-hour loads</span>
                </div>
                <div style={styles.listItem}>
                  <span style={styles.bullet('#ef4444')}>•</span>
                  <span><strong>Audit Compliance:</strong> Insufficient audit trail for regulatory requirements</span>
                </div>
              </div>
              <div>
                <h3 style={{ color: '#10b981', fontWeight: '600', marginBottom: '0.75rem' }}>✅ Solution Delivered</h3>
                <div style={styles.listItem}>
                  <span style={styles.bullet('#10b981')}>•</span>
                  <span><strong>Unified Auth Platform:</strong> Centralized OAuth2/JWT-based authentication</span>
                </div>
                <div style={styles.listItem}>
                  <span style={styles.bullet('#10b981')}>•</span>
                  <span><strong>Event-Driven Audit:</strong> Kafka-powered real-time audit logging</span>
                </div>
                <div style={styles.listItem}>
                  <span style={styles.bullet('#10b981')}>•</span>
                  <span><strong>Hybrid Persistence:</strong> PostgreSQL for users, MongoDB for sessions/audit</span>
                </div>
                <div style={styles.listItem}>
                  <span style={styles.bullet('#10b981')}>•</span>
                  <span><strong>Comprehensive Testing:</strong> JUnit/Mockito with 90%+ code coverage</span>
                </div>
                <div style={styles.listItem}>
                  <span style={styles.bullet('#10b981')}>•</span>
                  <span><strong>Full Observability:</strong> Prometheus metrics, Grafana dashboards, and Splunk log analytics</span>
                </div>
              </div>
            </div>
          </div>

          <div style={styles.card}>
            <h2 style={styles.cardTitle}>
              <span>📊</span> Key Metrics
            </h2>
            <div style={styles.grid}>
              {[
                { value: '6', label: 'Microservices' },
                { value: '10K+', label: 'Auth Requests/sec' },
                { value: '92%', label: 'Test Coverage' },
                { value: '<50ms', label: 'Token Validation P99' },
                { value: '99.99%', label: 'Uptime SLA' },
                { value: '0', label: 'Security Incidents' }
              ].map(metric => (
                <div key={metric.label} style={styles.metric}>
                  <div style={styles.metricValue}>{metric.value}</div>
                  <div style={styles.metricLabel}>{metric.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div style={styles.card}>
            <h2 style={styles.cardTitle}>
              <span>👨‍💻</span> My Contributions
            </h2>
            <div style={{ marginBottom: '1rem', padding: '1rem', backgroundColor: colors.bgCard, borderRadius: '8px', borderLeft: '4px solid #003087' }}>
              <div style={{ color: colors.textSecondary, fontSize: '0.9rem', marginBottom: '0.5rem' }}>
                <strong style={{ color: colors.textPrimary }}>Role:</strong> Senior Java Developer | <strong style={{ color: colors.textPrimary }}>Focus:</strong> Authentication & Security Services
              </div>
            </div>
            <div style={styles.grid}>
              <div>
                {[
                  'Designed and implemented OAuth2 Authorization Server with Spring Security',
                  'Built JWT token service with asymmetric key rotation and refresh token flow',
                  'Integrated Kafka for event-driven audit logging across all auth events'
                ].map((item, i) => (
                  <div key={i} style={styles.listItem}>
                    <span style={styles.bullet('#0d6efd')}>✓</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <div>
                {[
                  'Implemented hybrid persistence layer with Spring Data JPA and MongoDB',
                  'Achieved 92% test coverage with JUnit 5, Mockito, and integration tests',
                  'Set up CI/CD pipelines with automated security scanning',
                  'Built Prometheus metrics, Grafana dashboards, and Splunk log pipelines for full observability'
                ].map((item, i) => (
                  <div key={i} style={styles.listItem}>
                    <span style={styles.bullet('#0d6efd')}>✓</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div style={styles.card}>
            <h2 style={styles.cardTitle}>
              <span>🛠️</span> Technology Stack
            </h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {['Spring Boot', 'Spring Security', 'OAuth2', 'JWT', 'Kafka', 'PostgreSQL', 'MongoDB', 'Prometheus', 'Grafana', 'Splunk', 'JUnit 5', 'Mockito', 'Docker', 'Kubernetes'].map(tech => (
                <span key={tech} style={styles.badge('#0d6efd')}>{tech}</span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Strategy Tab */}
      {activeTab === 'strategy' && (
        <div>
          <div style={styles.card}>
            <h2 style={styles.cardTitle}>
              <span>🎯</span> Why Microservices for Auth
            </h2>
            <p style={{ ...styles.subtitle, marginBottom: '1rem' }}>
              Authentication and authorization are cross-cutting concerns that every service depends on.
              A microservices approach allows independent scaling, isolated failure domains, and dedicated
              teams for each security component.
            </p>
            <div style={styles.grid}>
              <div style={{ ...styles.diagramBox, borderColor: '#0d6efd' }}>
                <div style={{ fontSize: '1.5rem' }}>🔐</div>
                <div style={{ fontWeight: '600', color: '#0d6efd', marginBottom: '0.5rem' }}>Independent Scaling</div>
                <div style={{ fontSize: '0.85rem', color: colors.textSecondary }}>Scale token validation independently from user management during peak loads</div>
              </div>
              <div style={{ ...styles.diagramBox, borderColor: '#10b981' }}>
                <div style={{ fontSize: '1.5rem' }}>🛡️</div>
                <div style={{ fontWeight: '600', color: '#10b981', marginBottom: '0.5rem' }}>Isolated Failure</div>
                <div style={{ fontSize: '0.85rem', color: colors.textSecondary }}>Token service failure doesn't bring down user registration or audit logging</div>
              </div>
              <div style={{ ...styles.diagramBox, borderColor: '#f59e0b' }}>
                <div style={{ fontSize: '1.5rem' }}>🔄</div>
                <div style={{ fontWeight: '600', color: '#f59e0b', marginBottom: '0.5rem' }}>Independent Deployment</div>
                <div style={{ fontSize: '0.85rem', color: colors.textSecondary }}>Update security policies without redeploying the entire platform</div>
              </div>
              <div style={{ ...styles.diagramBox, borderColor: '#8b5cf6' }}>
                <div style={{ fontSize: '1.5rem' }}>📋</div>
                <div style={{ fontWeight: '600', color: '#8b5cf6', marginBottom: '0.5rem' }}>Compliance Separation</div>
                <div style={{ fontSize: '0.85rem', color: colors.textSecondary }}>Audit service meets regulatory requirements independently</div>
              </div>
            </div>
          </div>

          <div style={styles.card}>
            <h2 style={styles.cardTitle}>
              <span>🛡️</span> Security-First Design Principles
            </h2>
            <div style={styles.grid}>
              <div>
                <h3 style={{ color: '#ef4444', fontWeight: '600', marginBottom: '0.75rem' }}>Zero Trust Architecture</h3>
                {[
                  'Every request authenticated and authorized, even internal service-to-service',
                  'JWT tokens with short TTL (15 min access, 7 day refresh)',
                  'Asymmetric key pairs (RSA-256) for token signing — public keys shared, private keys isolated',
                  'mTLS for inter-service communication'
                ].map((item, i) => (
                  <div key={i} style={styles.listItem}>
                    <span style={styles.bullet('#ef4444')}>•</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <div>
                <h3 style={{ color: '#10b981', fontWeight: '600', marginBottom: '0.75rem' }}>Defense in Depth</h3>
                {[
                  'Rate limiting at API Gateway (Spring Cloud Gateway)',
                  'Input validation with Bean Validation API at every layer',
                  'Password hashing with BCrypt (cost factor 12)',
                  'CORS, CSRF, and Content Security Policy headers enforced'
                ].map((item, i) => (
                  <div key={i} style={styles.listItem}>
                    <span style={styles.bullet('#10b981')}>•</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div style={styles.card}>
            <h2 style={styles.cardTitle}>
              <span>📡</span> Event-Driven Architecture Rationale
            </h2>
            <p style={{ ...styles.subtitle, marginBottom: '1rem' }}>
              Kafka was chosen as the event bus for auth events to decouple security actions from
              their downstream effects — audit logging, alerting, and analytics can consume events
              independently without impacting auth latency.
            </p>
            <div style={styles.grid}>
              {[
                { name: 'auth.login.success', desc: 'Triggers session creation, audit log, and analytics', color: '#10b981' },
                { name: 'auth.login.failure', desc: 'Triggers brute-force detection, alerting, and lockout check', color: '#ef4444' },
                { name: 'auth.token.refresh', desc: 'Updates session expiry and tracks token rotation', color: '#f59e0b' },
                { name: 'auth.permission.change', desc: 'Propagates role/permission updates across services', color: '#8b5cf6' }
              ].map(event => (
                <div key={event.name} style={{ ...styles.diagramBox, borderColor: event.color }}>
                  <div style={{ fontWeight: '600', color: event.color, fontFamily: 'monospace', fontSize: '0.85rem' }}>{event.name}</div>
                  <div style={{ fontSize: '0.8rem', color: colors.textSecondary, marginTop: '0.5rem' }}>{event.desc}</div>
                </div>
              ))}
            </div>
          </div>

          <div style={styles.card}>
            <h2 style={styles.cardTitle}>
              <span>🗄️</span> Hybrid Persistence Strategy
            </h2>
            <div style={styles.grid}>
              <div>
                <h3 style={{ color: '#0d6efd', fontWeight: '600', marginBottom: '0.75rem' }}>PostgreSQL — Structured Data</h3>
                {[
                  'User accounts, roles, and permissions (relational integrity)',
                  'OAuth2 client registrations and authorization grants',
                  'ACID transactions for credential updates',
                  'Foreign key constraints for role-permission mappings'
                ].map((item, i) => (
                  <div key={i} style={styles.listItem}>
                    <span style={styles.bullet('#0d6efd')}>•</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <div>
                <h3 style={{ color: '#10b981', fontWeight: '600', marginBottom: '0.75rem' }}>MongoDB — Flexible Data</h3>
                {[
                  'Session tokens with TTL indexes for automatic expiry',
                  'Audit logs with flexible schema for varying event types',
                  'Login attempt tracking with geo-location metadata',
                  'High-write throughput for event-driven audit ingestion'
                ].map((item, i) => (
                  <div key={i} style={styles.listItem}>
                    <span style={styles.bullet('#10b981')}>•</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div style={styles.card}>
            <h2 style={styles.cardTitle}>
              <span>📊</span> Observability Strategy — Prometheus, Grafana & Splunk
            </h2>
            <p style={{ ...styles.subtitle, marginBottom: '1rem' }}>
              Three pillars of observability — metrics, visualization, and log analytics — provide end-to-end
              visibility into every auth event, from login request to audit trail persistence.
            </p>
            <div style={styles.grid}>
              <div style={{ ...styles.diagramBox, borderColor: '#e6522c' }}>
                <div style={{ fontSize: '1.5rem' }}>🔥</div>
                <div style={{ fontWeight: '600', color: '#e6522c', marginBottom: '0.5rem' }}>Prometheus — Metrics</div>
                <div style={{ fontSize: '0.85rem', color: colors.textSecondary }}>Spring Boot Actuator exposes Micrometer metrics scraped by Prometheus every 15s. Custom counters for auth success/failure rates, token generation latency histograms, and Kafka consumer lag gauges.</div>
              </div>
              <div style={{ ...styles.diagramBox, borderColor: '#f2a626' }}>
                <div style={{ fontSize: '1.5rem' }}>📈</div>
                <div style={{ fontWeight: '600', color: '#f2a626', marginBottom: '0.5rem' }}>Grafana — Dashboards</div>
                <div style={{ fontSize: '0.85rem', color: colors.textSecondary }}>Real-time dashboards for auth throughput, P50/P95/P99 latencies, error rates, and Kafka event pipeline health. PagerDuty alerts on SLA breaches (P99 > 200ms, error rate > 0.1%).</div>
              </div>
              <div style={{ ...styles.diagramBox, borderColor: '#65a637' }}>
                <div style={{ fontSize: '1.5rem' }}>🔍</div>
                <div style={{ fontWeight: '600', color: '#65a637', marginBottom: '0.5rem' }}>Splunk — Log Analytics</div>
                <div style={{ fontSize: '0.85rem', color: colors.textSecondary }}>Structured JSON logs forwarded via Splunk Universal Forwarder. Correlation IDs trace requests across all microservices. Security dashboards for failed login patterns, brute-force detection, and compliance audit reports.</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* System Diagram Tab */}
      {activeTab === 'diagram' && (
        <div>
          <div style={styles.card}>
            <h2 style={styles.cardTitle}>
              <span>🏗️</span> Microservices Architecture
            </h2>
            <MermaidDiagram
              chart={`
flowchart TB
    subgraph Clients["🌐 Clients"]
        WEB[Web App]:::external
        MOB[Mobile App]:::external
        SVC[Internal Services]:::external
    end

    subgraph Gateway["🔀 API Gateway"]
        GW[Spring Cloud Gateway]:::secondary
    end

    subgraph Auth["🔐 Auth Services"]
        AS[Auth Service]:::primary
        TS[Token Service]:::primary
        US[User Service]:::primary
    end

    subgraph Events["📫 Kafka Event Bus"]
        K1[auth.events]:::highlight
        K2[audit.events]:::highlight
        K3[user.events]:::highlight
    end

    subgraph Support["📊 Support Services"]
        AUD[Audit Service]:::accent
        NOT[Notification Service]:::accent
    end

    subgraph Data["🗄️ Data Stores"]
        PG[(PostgreSQL)]:::database
        MDB[(MongoDB)]:::database
    end

    WEB --> GW
    MOB --> GW
    SVC --> GW

    GW --> AS
    GW --> US

    AS --> TS
    AS --> K1
    US --> K3
    US --> PG

    TS --> PG

    K1 --> AUD
    K2 --> NOT
    K3 --> AUD

    AUD --> MDB
    AUD --> K2
`}
              nodeDetails={{
                'Spring Cloud Gateway': {
                  icon: '🔀',
                  title: 'Spring Cloud Gateway',
                  subtitle: 'Edge routing and rate limiting',
                  description: 'Single entry point for web, mobile, and internal service traffic. Applies rate limiting, CORS/CSRF enforcement, and routes to downstream auth microservices.',
                  tech: ['Spring Cloud Gateway', 'Redis (rate limiter)', 'mTLS'],
                  highlights: [
                    'Rate limiting tuned for peak trading-hour traffic',
                    'CORS, CSRF, and CSP headers enforced at the edge',
                    'mTLS to every downstream service for zero-trust routing'
                  ]
                },
                'Auth Service': {
                  icon: '🔐',
                  title: 'Auth Service',
                  subtitle: 'OAuth2 Authorization Server',
                  description: 'Handles login, credential validation, and OAuth2 flows. Issues access and refresh tokens via the Token Service and publishes auth events to Kafka.',
                  tech: ['Spring Security', 'OAuth2', 'BCrypt (cost 12)', 'Spring Boot'],
                  highlights: [
                    'OAuth2 Authorization Server with password + client-credentials flows',
                    'Publishes auth.login.success / failure events for audit and brute-force detection',
                    'Independently scalable from user management during peak loads'
                  ],
                  metrics: [
                    { value: '10K+', label: 'auth requests/sec' },
                    { value: '99.99%', label: 'uptime SLA' }
                  ]
                },
                'Token Service': {
                  icon: '🔑',
                  title: 'Token Service',
                  subtitle: 'JWT issuance and validation',
                  description: 'Issues, signs, and validates JWT access and refresh tokens. Uses asymmetric RSA-256 keys so public keys can be distributed while private keys stay isolated.',
                  tech: ['JWT', 'RSA-256', 'Spring Security', 'Key rotation'],
                  highlights: [
                    'Short-lived access tokens (15 min) with 7-day refresh token rotation',
                    'Asymmetric key rotation — public keys shared, private keys isolated',
                    'Stateless validation enables horizontal scaling of resource servers'
                  ],
                  metrics: [
                    { value: '<50ms', label: 'P99 token validation' }
                  ]
                },
                'User Service': {
                  icon: '👤',
                  title: 'User Service',
                  subtitle: 'User, role, and permission management',
                  description: 'Owns the canonical user record: accounts, roles, permissions, and OAuth2 client registrations. Backed by PostgreSQL for relational integrity.',
                  tech: ['Spring Data JPA', 'PostgreSQL', 'Bean Validation'],
                  highlights: [
                    'ACID transactions for credential and role updates',
                    'Foreign key constraints on role-permission mappings',
                    'Publishes user.events for downstream propagation of permission changes'
                  ]
                },
                'Audit Service': {
                  icon: '📋',
                  title: 'Audit Service',
                  subtitle: 'Regulatory audit trail',
                  description: 'Kafka consumer that persists every auth and user event to MongoDB with correlation IDs, producing the regulator-ready audit trail.',
                  tech: ['Spring Kafka', 'MongoDB', 'Structured JSON logs'],
                  highlights: [
                    'Consumes auth.events and user.events end-to-end',
                    'Flexible MongoDB schema accommodates varying event shapes',
                    'Emits enriched audit.events for downstream alerting'
                  ]
                },
                'Notification Service': {
                  icon: '📨',
                  title: 'Notification Service',
                  subtitle: 'Event-driven user notifications',
                  description: 'Subscribes to audit.events and user.events to send email / push notifications on sensitive actions like password resets and suspicious logins.',
                  tech: ['Spring Kafka', 'Async messaging'],
                  highlights: [
                    'Decoupled from auth hot path — no latency impact on login flows',
                    'Triggers alerts on auth.login.failure spikes'
                  ]
                },
                'auth.events': {
                  icon: '📫',
                  title: 'auth.events (Kafka topic)',
                  subtitle: 'Authentication event stream',
                  description: 'Every login, logout, and token refresh is published here. Partitioned by user ID to preserve per-user ordering for audit.',
                  tech: ['Apache Kafka', 'Avro / JSON'],
                  highlights: [
                    'auth.login.success — session creation, audit log, analytics',
                    'auth.login.failure — brute-force detection, alerting, lockout',
                    'auth.token.refresh — session expiry and rotation tracking'
                  ]
                },
                'audit.events': {
                  icon: '📜',
                  title: 'audit.events (Kafka topic)',
                  subtitle: 'Enriched audit stream',
                  description: 'Published by the Audit Service after enrichment (geo, device, correlation IDs) and consumed by notifications, alerting, and compliance reporting.',
                  tech: ['Apache Kafka'],
                  highlights: [
                    'Fan-out to notifications and SIEM without touching auth latency'
                  ]
                },
                'user.events': {
                  icon: '👥',
                  title: 'user.events (Kafka topic)',
                  subtitle: 'User lifecycle changes',
                  description: 'Propagates role and permission changes across services so token claims and authorization caches stay in sync.',
                  tech: ['Apache Kafka'],
                  highlights: [
                    'auth.permission.change drives cache invalidation across consumers'
                  ]
                },
                'PostgreSQL': {
                  icon: '🐘',
                  title: 'PostgreSQL',
                  subtitle: 'Relational system of record',
                  description: 'Stores structured, transactional data: user accounts, OAuth2 clients, roles, permissions, and signing key metadata.',
                  tech: ['PostgreSQL', 'Spring Data JPA'],
                  highlights: [
                    'ACID transactions for credential updates',
                    'Foreign-key integrity on role-permission mappings'
                  ]
                },
                'MongoDB': {
                  icon: '🍃',
                  title: 'MongoDB',
                  subtitle: 'High-write audit + session store',
                  description: 'Flexible schema store for session tokens, audit logs, and login attempt metadata. TTL indexes expire sessions automatically.',
                  tech: ['MongoDB', 'TTL indexes'],
                  highlights: [
                    'High-write throughput for event-driven audit ingestion',
                    'Automatic session expiry via TTL indexes'
                  ]
                }
              }}
            />
          </div>

          <div style={styles.card}>
            <h2 style={styles.cardTitle}>
              <span>🔐</span> OAuth2 Authentication Flow
            </h2>
            <MermaidDiagram
              chart={`
flowchart LR
    subgraph Client["📱 Client"]
        APP[Application]:::external
    end

    subgraph Auth["🔐 Auth"]
        GW[API Gateway]:::secondary
        AS[Auth Service]:::primary
        TS[Token Service]:::primary
    end

    subgraph Verify["✅ Validation"]
        FIL[JWT Filter]:::accent
        RES[Resource Server]:::accent
    end

    APP -->|1. Login Request| GW
    GW -->|2. Authenticate| AS
    AS -->|3. Validate Credentials| TS
    TS -->|4. Issue JWT + Refresh| AS
    AS -->|5. Return Tokens| APP
    APP -->|6. API Request + JWT| GW
    GW -->|7. Validate Token| FIL
    FIL -->|8. Authorized| RES
`}
              nodeDetails={{
                'API Gateway': {
                  icon: '🔀',
                  title: 'Spring Cloud Gateway',
                  description: 'Routes login and authenticated API traffic. Applies rate limiting and strips internal headers before forwarding.',
                  tech: ['Spring Cloud Gateway', 'mTLS']
                },
                'Auth Service': {
                  icon: '🔐',
                  title: 'Auth Service',
                  description: 'Validates credentials against the User Service (BCrypt cost 12), then requests token issuance from the Token Service.',
                  tech: ['Spring Security', 'OAuth2', 'BCrypt']
                },
                'Token Service': {
                  icon: '🔑',
                  title: 'Token Service',
                  description: 'Issues signed JWT access + refresh tokens using asymmetric RSA-256 keys. Access tokens expire in 15 min; refresh in 7 days.',
                  tech: ['JWT', 'RSA-256', 'Key rotation']
                },
                'JWT Filter': {
                  icon: '🛂',
                  title: 'JWT Filter',
                  description: 'Stateless filter on every protected request. Verifies signature, expiry, and claims using cached public keys before forwarding to the resource server.',
                  tech: ['Spring Security', 'Nimbus JOSE+JWT'],
                  highlights: ['<50ms P99 token validation']
                },
                'Resource Server': {
                  icon: '🛡️',
                  title: 'Resource Server',
                  description: 'Downstream business service that consumes validated JWT claims for authorization decisions.',
                  tech: ['Spring Security', 'Method-level @PreAuthorize']
                }
              }}
            />
          </div>

          <div style={styles.card}>
            <h2 style={styles.cardTitle}>
              <span>📡</span> Event-Driven Audit Pipeline
            </h2>
            <MermaidDiagram
              chart={`
flowchart LR
    subgraph Producers["📤 Event Producers"]
        AS[Auth Service]:::primary
        US[User Service]:::primary
        TS[Token Service]:::primary
    end

    subgraph Kafka["📫 Kafka Topics"]
        T1[auth.login]:::highlight
        T2[auth.token]:::highlight
        T3[user.changes]:::highlight
    end

    subgraph Consumers["📥 Consumers"]
        AUD[Audit Service]:::accent
        ALERT[Alert Service]:::accent
        ANAL[Analytics]:::accent
    end

    subgraph Storage["🗄️ Storage"]
        MDB[(MongoDB)]:::database
    end

    AS --> T1
    TS --> T2
    US --> T3

    T1 --> AUD
    T1 --> ALERT
    T2 --> AUD
    T3 --> AUD
    T3 --> ANAL

    AUD --> MDB
`}
              nodeDetails={{
                'Auth Service': {
                  icon: '🔐',
                  title: 'Auth Service (producer)',
                  description: 'Publishes auth.login.success and auth.login.failure events for every credential check.',
                  tech: ['Spring Kafka', 'Transactional outbox']
                },
                'User Service': {
                  icon: '👤',
                  title: 'User Service (producer)',
                  description: 'Publishes user.changes — profile updates, role changes, password resets.',
                  tech: ['Spring Kafka']
                },
                'Token Service': {
                  icon: '🔑',
                  title: 'Token Service (producer)',
                  description: 'Publishes auth.token.refresh whenever a refresh token is rotated.',
                  tech: ['Spring Kafka']
                },
                'auth.login': {
                  icon: '📫',
                  title: 'auth.login topic',
                  description: 'Partitioned by user id so audit logs and alerts see per-user events in order.',
                  tech: ['Apache Kafka']
                },
                'auth.token': {
                  icon: '📫',
                  title: 'auth.token topic',
                  description: 'Token issuance and rotation stream — fuels session lifecycle tracking.',
                  tech: ['Apache Kafka']
                },
                'user.changes': {
                  icon: '📫',
                  title: 'user.changes topic',
                  description: 'Role and permission updates consumed by audit and analytics pipelines.',
                  tech: ['Apache Kafka']
                },
                'Audit Service': {
                  icon: '📋',
                  title: 'Audit Service',
                  description: 'Persists every security-relevant event to MongoDB with correlation IDs for compliance.',
                  tech: ['Spring Kafka', 'MongoDB'],
                  highlights: ['Flexible schema for varying event types', 'Geo + device enrichment per event']
                },
                'Alert Service': {
                  icon: '🚨',
                  title: 'Alert Service',
                  description: 'Detects brute-force patterns on failed logins and fires PagerDuty alerts.',
                  tech: ['Kafka Streams', 'PagerDuty']
                },
                'Analytics': {
                  icon: '📈',
                  title: 'Analytics',
                  description: 'Aggregates login and user-change events for security and business dashboards.',
                  tech: ['Kafka Streams']
                },
                'MongoDB': {
                  icon: '🍃',
                  title: 'MongoDB',
                  description: 'Immutable audit store with TTL indexes on operational collections and hot indexes on userId + timestamp.',
                  tech: ['MongoDB', 'TTL indexes']
                }
              }}
            />
          </div>

          <div style={styles.card}>
            <h2 style={styles.cardTitle}>
              <span>📊</span> Observability Stack — Prometheus, Grafana & Splunk
            </h2>
            <MermaidDiagram
              chart={`
flowchart TB
    subgraph Services["🔐 Microservices"]
        AS[Auth Service]:::primary
        TS[Token Service]:::primary
        US[User Service]:::primary
        AUD[Audit Service]:::primary
    end

    subgraph Metrics["🔥 Metrics Pipeline"]
        ACT[Spring Actuator + Micrometer]:::secondary
        PROM[Prometheus]:::highlight
        GRAF[Grafana Dashboards]:::accent
    end

    subgraph Logs["🔍 Log Pipeline"]
        SLF[SLF4J + Logback JSON]:::secondary
        UF[Splunk Universal Forwarder]:::highlight
        SPL[Splunk Enterprise]:::accent
    end

    subgraph Alerting["🚨 Alerting"]
        AM[Alertmanager]:::danger
        PD[PagerDuty]:::danger
    end

    AS --> ACT
    TS --> ACT
    US --> ACT
    AUD --> ACT

    ACT -->|/actuator/prometheus| PROM
    PROM --> GRAF
    PROM --> AM
    AM --> PD

    AS --> SLF
    TS --> SLF
    US --> SLF
    AUD --> SLF

    SLF --> UF
    UF --> SPL
`}
              nodeDetails={{
                'Spring Actuator + Micrometer': {
                  icon: '🩺',
                  title: 'Spring Actuator + Micrometer',
                  description: 'Exposes /actuator/prometheus on every microservice. Custom counters for auth success/failure rate, histograms for token-generation latency, and gauges for Kafka consumer lag.',
                  tech: ['Spring Boot Actuator', 'Micrometer']
                },
                'Prometheus': {
                  icon: '🔥',
                  title: 'Prometheus',
                  description: 'Scrapes metrics every 15s across all auth microservices. Backs both Grafana dashboards and Alertmanager alerting rules.',
                  tech: ['Prometheus', 'PromQL'],
                  highlights: ['15s scrape interval', 'Histogram-based P50/P95/P99 SLOs']
                },
                'Grafana Dashboards': {
                  icon: '📈',
                  title: 'Grafana Dashboards',
                  description: 'Real-time dashboards for auth throughput, latency percentiles, error rates, and Kafka pipeline health.',
                  tech: ['Grafana'],
                  highlights: ['P50/P95/P99 latency panels per service', 'SLA burn-rate dashboards']
                },
                'SLF4J + Logback JSON': {
                  icon: '🧾',
                  title: 'SLF4J + Logback (JSON)',
                  description: 'Every service logs structured JSON with correlation IDs, so a single login can be traced across gateway, auth, token, and audit services.',
                  tech: ['SLF4J', 'Logback', 'MDC correlation IDs']
                },
                'Splunk Universal Forwarder': {
                  icon: '📤',
                  title: 'Splunk Universal Forwarder',
                  description: 'Sidecar that tails JSON log files and ships them to Splunk Enterprise with minimal overhead.',
                  tech: ['Splunk UF']
                },
                'Splunk Enterprise': {
                  icon: '🔍',
                  title: 'Splunk Enterprise',
                  description: 'Security dashboards for failed-login patterns, brute-force detection, and regulator-ready compliance reports.',
                  tech: ['Splunk'],
                  highlights: ['Correlation-ID tracing across microservices', 'Compliance audit reports']
                },
                'Alertmanager': {
                  icon: '🚨',
                  title: 'Alertmanager',
                  description: 'Routes Prometheus alerts with deduplication and silencing. Fires on SLA breaches (P99 > 200ms, error rate > 0.1%).',
                  tech: ['Alertmanager']
                },
                'PagerDuty': {
                  icon: '📟',
                  title: 'PagerDuty',
                  description: 'On-call pager for SLA breaches and brute-force detections escalated from Alertmanager.',
                  tech: ['PagerDuty']
                }
              }}
            />
          </div>
        </div>
      )}

      {/* Implementation Tab */}
      {activeTab === 'implementation' && (
        <div>
          <div style={styles.card}>
            <h2 style={styles.cardTitle}>
              <span>🔐</span> Spring Security + OAuth2 Configuration
            </h2>
            <p style={{ ...styles.subtitle, marginBottom: '1rem' }}>
              Authorization Server configuration using Spring Security OAuth2 with custom user details service.
            </p>
            <SyntaxHighlighter
              language="java"
              style={oneDark}
              customStyle={{
                borderRadius: '8px',
                fontSize: '0.85rem',
                margin: 0
              }}
            >
              {`@Configuration
@EnableWebSecurity
public class SecurityConfig {

    private final JwtAuthenticationFilter jwtAuthFilter;
    private final CustomUserDetailsService userDetailsService;

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http)
            throws Exception {
        return http
            .csrf(csrf -> csrf.disable())
            .sessionManagement(session ->
                session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .authorizeHttpRequests(auth -> auth
                .requestMatchers("/api/auth/**").permitAll()
                .requestMatchers("/api/admin/**").hasRole("ADMIN")
                .requestMatchers("/api/users/**").hasAnyRole("USER", "ADMIN")
                .anyRequest().authenticated())
            .authenticationProvider(authenticationProvider())
            .addFilterBefore(jwtAuthFilter,
                UsernamePasswordAuthenticationFilter.class)
            .build();
    }

    @Bean
    public AuthenticationProvider authenticationProvider() {
        DaoAuthenticationProvider provider =
            new DaoAuthenticationProvider();
        provider.setUserDetailsService(userDetailsService);
        provider.setPasswordEncoder(passwordEncoder());
        return provider;
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder(12);
    }
}`}
            </SyntaxHighlighter>
          </div>

          <div style={styles.card}>
            <h2 style={styles.cardTitle}>
              <span>🔑</span> JWT Token Generation & Validation
            </h2>
            <SyntaxHighlighter
              language="java"
              style={oneDark}
              customStyle={{
                borderRadius: '8px',
                fontSize: '0.85rem',
                margin: 0
              }}
            >
              {`@Service
public class JwtTokenService {

    @Value("\${jwt.private-key-path}")
    private String privateKeyPath;

    @Value("\${jwt.expiration-ms:900000}") // 15 minutes
    private long accessTokenExpiration;

    @Value("\${jwt.refresh-expiration-ms:604800000}") // 7 days
    private long refreshTokenExpiration;

    private final KeyPair keyPair;

    public JwtTokenService() {
        this.keyPair = generateRSAKeyPair();
    }

    public TokenResponse generateTokenPair(UserDetails user) {
        String accessToken = Jwts.builder()
            .setSubject(user.getUsername())
            .claim("roles", user.getAuthorities().stream()
                .map(GrantedAuthority::getAuthority)
                .collect(Collectors.toList()))
            .claim("type", "access")
            .setIssuedAt(new Date())
            .setExpiration(new Date(
                System.currentTimeMillis() + accessTokenExpiration))
            .signWith(keyPair.getPrivate(), SignatureAlgorithm.RS256)
            .compact();

        String refreshToken = Jwts.builder()
            .setSubject(user.getUsername())
            .claim("type", "refresh")
            .setIssuedAt(new Date())
            .setExpiration(new Date(
                System.currentTimeMillis() + refreshTokenExpiration))
            .signWith(keyPair.getPrivate(), SignatureAlgorithm.RS256)
            .compact();

        return new TokenResponse(accessToken, refreshToken,
            accessTokenExpiration / 1000);
    }

    public Claims validateToken(String token) {
        return Jwts.parserBuilder()
            .setSigningKey(keyPair.getPublic())
            .build()
            .parseClaimsJws(token)
            .getBody();
    }
}`}
            </SyntaxHighlighter>
          </div>

          <div style={styles.card}>
            <h2 style={styles.cardTitle}>
              <span>📡</span> Kafka Producer & Consumer
            </h2>
            <SyntaxHighlighter
              language="java"
              style={oneDark}
              customStyle={{
                borderRadius: '8px',
                fontSize: '0.85rem',
                margin: 0
              }}
            >
              {`// Auth Event Publisher
@Service
@RequiredArgsConstructor
public class AuthEventPublisher {

    private final KafkaTemplate<String, AuthEvent> kafkaTemplate;

    public void publishLoginSuccess(String userId, String ipAddress) {
        AuthEvent event = AuthEvent.builder()
            .eventId(UUID.randomUUID().toString())
            .eventType("LOGIN_SUCCESS")
            .userId(userId)
            .ipAddress(ipAddress)
            .timestamp(Instant.now())
            .metadata(Map.of("source", "web", "mfa", "true"))
            .build();

        kafkaTemplate.send("auth.login", userId, event);
    }

    public void publishLoginFailure(String username, String reason) {
        AuthEvent event = AuthEvent.builder()
            .eventId(UUID.randomUUID().toString())
            .eventType("LOGIN_FAILURE")
            .userId(username)
            .timestamp(Instant.now())
            .metadata(Map.of("reason", reason))
            .build();

        kafkaTemplate.send("auth.login", username, event);
    }
}

// Audit Event Consumer
@Service
@RequiredArgsConstructor
public class AuditEventConsumer {

    private final AuditLogRepository auditLogRepository;
    private final AlertService alertService;

    @KafkaListener(topics = "auth.login",
                   groupId = "audit-service")
    public void handleAuthEvent(AuthEvent event) {
        AuditLog log = AuditLog.builder()
            .eventId(event.getEventId())
            .eventType(event.getEventType())
            .userId(event.getUserId())
            .timestamp(event.getTimestamp())
            .metadata(event.getMetadata())
            .build();

        auditLogRepository.save(log);  // MongoDB

        if ("LOGIN_FAILURE".equals(event.getEventType())) {
            alertService.checkBruteForce(event.getUserId());
        }
    }
}`}
            </SyntaxHighlighter>
          </div>

          <div style={styles.card}>
            <h2 style={styles.cardTitle}>
              <span>🗄️</span> Repository Layer — JPA + MongoDB
            </h2>
            <SyntaxHighlighter
              language="java"
              style={oneDark}
              customStyle={{
                borderRadius: '8px',
                fontSize: '0.85rem',
                margin: 0
              }}
            >
              {`// PostgreSQL — User Repository (Spring Data JPA)
@Repository
public interface UserRepository extends JpaRepository<User, Long> {

    Optional<User> findByUsername(String username);

    Optional<User> findByEmail(String email);

    @Query("SELECT u FROM User u JOIN FETCH u.roles WHERE u.username = :username")
    Optional<User> findByUsernameWithRoles(
        @Param("username") String username);

    boolean existsByUsername(String username);

    @Modifying
    @Query("UPDATE User u SET u.failedAttempts = :attempts WHERE u.id = :id")
    void updateFailedAttempts(@Param("id") Long id,
                              @Param("attempts") int attempts);
}

// MongoDB — Audit Log Repository
@Repository
public interface AuditLogRepository
        extends MongoRepository<AuditLog, String> {

    List<AuditLog> findByUserIdOrderByTimestampDesc(String userId);

    List<AuditLog> findByEventTypeAndTimestampBetween(
        String eventType, Instant start, Instant end);

    @Aggregation(pipeline = {
        "{ '$match': { 'eventType': 'LOGIN_FAILURE', "
            + "'userId': ?0, "
            + "'timestamp': { '$gte': ?1 } } }",
        "{ '$count': 'failedAttempts' }"
    })
    Long countRecentFailedAttempts(String userId, Instant since);
}`}
            </SyntaxHighlighter>
          </div>

          <div style={styles.card}>
            <h2 style={styles.cardTitle}>
              <span>🔥</span> Prometheus Metrics with Micrometer
            </h2>
            <p style={{ ...styles.subtitle, marginBottom: '1rem' }}>
              Custom Micrometer metrics exposed via Spring Boot Actuator and scraped by Prometheus for real-time monitoring.
            </p>
            <SyntaxHighlighter
              language="java"
              style={oneDark}
              customStyle={{
                borderRadius: '8px',
                fontSize: '0.85rem',
                margin: 0
              }}
            >
              {`@Component
@RequiredArgsConstructor
public class AuthMetrics {

    private final MeterRegistry meterRegistry;

    private Counter loginSuccessCounter;
    private Counter loginFailureCounter;
    private Timer tokenGenerationTimer;
    private Timer tokenValidationTimer;
    private AtomicInteger activeSessionsGauge;

    @PostConstruct
    public void init() {
        loginSuccessCounter = Counter.builder("auth.login.success")
            .description("Total successful logins")
            .tag("service", "auth-service")
            .register(meterRegistry);

        loginFailureCounter = Counter.builder("auth.login.failure")
            .description("Total failed login attempts")
            .tag("service", "auth-service")
            .register(meterRegistry);

        tokenGenerationTimer = Timer.builder("auth.token.generation")
            .description("JWT token generation latency")
            .publishPercentiles(0.5, 0.95, 0.99)
            .register(meterRegistry);

        tokenValidationTimer = Timer.builder("auth.token.validation")
            .description("JWT token validation latency")
            .publishPercentiles(0.5, 0.95, 0.99)
            .register(meterRegistry);

        activeSessionsGauge = meterRegistry.gauge(
            "auth.sessions.active",
            new AtomicInteger(0));
    }

    public void recordLoginSuccess() {
        loginSuccessCounter.increment();
        activeSessionsGauge.incrementAndGet();
    }

    public void recordLoginFailure(String reason) {
        loginFailureCounter.increment();
        Counter.builder("auth.login.failure.reason")
            .tag("reason", reason)
            .register(meterRegistry)
            .increment();
    }

    public Timer.Sample startTokenTimer() {
        return Timer.start(meterRegistry);
    }

    public void stopTokenGeneration(Timer.Sample sample) {
        sample.stop(tokenGenerationTimer);
    }

    public void stopTokenValidation(Timer.Sample sample) {
        sample.stop(tokenValidationTimer);
    }
}`}
            </SyntaxHighlighter>
          </div>

          <div style={styles.card}>
            <h2 style={styles.cardTitle}>
              <span>🔍</span> Splunk Structured Logging
            </h2>
            <p style={{ ...styles.subtitle, marginBottom: '1rem' }}>
              Structured JSON logging with correlation IDs for distributed tracing, forwarded to Splunk for search, alerting, and compliance dashboards.
            </p>
            <SyntaxHighlighter
              language="java"
              style={oneDark}
              customStyle={{
                borderRadius: '8px',
                fontSize: '0.85rem',
                margin: 0
              }}
            >
              {`// MDC-based Correlation ID Filter
@Component
public class CorrelationIdFilter extends OncePerRequestFilter {

    @Override
    protected void doFilterInternal(HttpServletRequest request,
            HttpServletResponse response, FilterChain chain)
            throws ServletException, IOException {
        String correlationId = request.getHeader("X-Correlation-ID");
        if (correlationId == null) {
            correlationId = UUID.randomUUID().toString();
        }
        MDC.put("correlationId", correlationId);
        MDC.put("service", "auth-service");
        response.setHeader("X-Correlation-ID", correlationId);
        try {
            chain.doFilter(request, response);
        } finally {
            MDC.clear();
        }
    }
}

// Structured Auth Event Logger for Splunk
@Slf4j
@Component
public class AuthAuditLogger {

    public void logLoginAttempt(String userId, String ip,
            boolean success, String reason) {
        log.info("auth_event=LOGIN userId={} ip={} success={} "
            + "reason={} timestamp={}",
            userId, ip, success,
            reason != null ? reason : "N/A",
            Instant.now().toString());
    }

    public void logTokenIssued(String userId, String tokenType,
            long expiresInSec) {
        log.info("auth_event=TOKEN_ISSUED userId={} type={} "
            + "expiresIn={}s timestamp={}",
            userId, tokenType, expiresInSec,
            Instant.now().toString());
    }

    public void logSecurityAlert(String userId, String alertType,
            Map<String, String> details) {
        log.warn("auth_event=SECURITY_ALERT userId={} alert={} "
            + "details={} timestamp={}",
            userId, alertType, details,
            Instant.now().toString());
    }
}`}
            </SyntaxHighlighter>
          </div>

          <div style={styles.card}>
            <h2 style={styles.cardTitle}>
              <span>📈</span> Grafana Dashboard Configuration
            </h2>
            <SyntaxHighlighter
              language="yaml"
              style={oneDark}
              customStyle={{
                borderRadius: '8px',
                fontSize: '0.85rem',
                margin: 0
              }}
            >
              {`# Prometheus Alert Rules for Auth Service
groups:
  - name: auth-service-alerts
    rules:
      - alert: HighAuthFailureRate
        expr: |
          rate(auth_login_failure_total[5m])
          / rate(auth_login_success_total[5m]) > 0.1
        for: 2m
        labels:
          severity: warning
          team: security
        annotations:
          summary: "Auth failure rate above 10%"
          dashboard: "grafana.internal/d/auth-overview"

      - alert: TokenValidationLatencyHigh
        expr: |
          histogram_quantile(0.99,
            rate(auth_token_validation_seconds_bucket[5m])
          ) > 0.05
        for: 5m
        labels:
          severity: critical
          team: platform
        annotations:
          summary: "Token validation P99 > 50ms"

      - alert: KafkaConsumerLagHigh
        expr: |
          kafka_consumer_group_lag{
            group="audit-service",
            topic="auth.login"
          } > 1000
        for: 3m
        labels:
          severity: warning
        annotations:
          summary: "Audit consumer lag exceeding 1000"

# Splunk saved search for brute-force detection
# index=auth_logs auth_event=LOGIN
#   | stats count by userId, ip
#   | where count > 5
#   | sort -count`}
            </SyntaxHighlighter>
          </div>
        </div>
      )}

      {/* Results Tab */}
      {activeTab === 'results' && (
        <div>
          <div style={styles.card}>
            <h2 style={styles.cardTitle}>
              <span>📊</span> Performance Metrics
            </h2>
            <div style={styles.grid}>
              {[
                { value: '10K+', label: 'Auth Requests/sec Sustained' },
                { value: '<50ms', label: 'Token Validation P99 Latency' },
                { value: '<200ms', label: 'Login Flow End-to-End P99' },
                { value: '99.99%', label: 'Platform Uptime' },
                { value: '6', label: 'Independent Microservices' },
                { value: '3x', label: 'Throughput vs Legacy System' }
              ].map(metric => (
                <div key={metric.label} style={styles.metric}>
                  <div style={styles.metricValue}>{metric.value}</div>
                  <div style={styles.metricLabel}>{metric.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div style={styles.card}>
            <h2 style={styles.cardTitle}>
              <span>🛡️</span> Security Audit Results
            </h2>
            <div style={styles.grid}>
              <div>
                <h3 style={{ color: '#10b981', fontWeight: '600', marginBottom: '0.75rem' }}>Passed</h3>
                {[
                  'OWASP Top 10 security assessment — zero critical findings',
                  'Penetration testing — no exploitable vulnerabilities',
                  'Token security audit — proper rotation, expiry, and revocation',
                  'Data encryption — at rest (AES-256) and in transit (TLS 1.3)',
                  'Access control review — principle of least privilege enforced'
                ].map((item, i) => (
                  <div key={i} style={styles.listItem}>
                    <span style={styles.bullet('#10b981')}>✓</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <div>
                <h3 style={{ color: '#0d6efd', fontWeight: '600', marginBottom: '0.75rem' }}>Compliance</h3>
                {[
                  'SOC 2 Type II audit trail requirements met',
                  'GDPR-compliant user data handling and consent management',
                  'Complete audit log for every auth event (login, logout, token refresh)',
                  'Automated compliance reporting via Kafka event stream',
                  'Data retention policies enforced with MongoDB TTL indexes'
                ].map((item, i) => (
                  <div key={i} style={styles.listItem}>
                    <span style={styles.bullet('#0d6efd')}>✓</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div style={styles.card}>
            <h2 style={styles.cardTitle}>
              <span>📈</span> Scalability Achievements
            </h2>
            <div style={styles.grid}>
              {[
                { title: 'Horizontal Scaling', desc: 'Token service scales to 12 pods during peak trading hours, scales back to 3 off-peak', color: '#0d6efd' },
                { title: 'Event Throughput', desc: 'Kafka handles 50K+ auth events/sec with 3 broker cluster and 12 partitions', color: '#10b981' },
                { title: 'Database Performance', desc: 'PostgreSQL read replicas handle 80% of auth queries; MongoDB sharding for audit data', color: '#f59e0b' },
                { title: 'Zero-Downtime Deploys', desc: 'Rolling updates with health checks — no auth disruption during deployments', color: '#8b5cf6' },
                { title: 'Observability Coverage', desc: 'Prometheus + Grafana dashboards reduced MTTR from 45 min to 8 min; Splunk catches security anomalies in real time', color: '#e6522c' }
              ].map(item => (
                <div key={item.title} style={{ ...styles.diagramBox, borderColor: item.color }}>
                  <div style={{ fontWeight: '600', color: item.color, marginBottom: '0.5rem' }}>{item.title}</div>
                  <div style={{ fontSize: '0.85rem', color: colors.textSecondary }}>{item.desc}</div>
                </div>
              ))}
            </div>
          </div>

          <div style={styles.card}>
            <h2 style={styles.cardTitle}>
              <span>📚</span> Lessons Learned
            </h2>
            <div style={styles.grid}>
              {[
                { title: 'Token TTL Matters', desc: 'Short-lived access tokens (15 min) with refresh flow balances security and UX' },
                { title: 'Async Audit is Key', desc: 'Decoupling audit logging from auth flow via Kafka eliminated latency spikes' },
                { title: 'Test Security Early', desc: 'Security-focused integration tests caught 90% of auth bugs before staging' },
                { title: 'Monitor Everything', desc: 'Prometheus + Grafana + Splunk gave full visibility — caught a token leak within minutes via Grafana alerts and traced root cause in Splunk' }
              ].map(lesson => (
                <div key={lesson.title} style={{ ...styles.diagramBox, borderColor: '#003087' }}>
                  <div style={{ fontWeight: '600', color: '#0d6efd', marginBottom: '0.5rem' }}>{lesson.title}</div>
                  <div style={{ fontSize: '0.85rem', color: colors.textSecondary }}>{lesson.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Interview Q&A Tab */}
      {activeTab === 'interview' && (
        <div>
          <div style={styles.card}>
            <h2 style={styles.cardTitle}>
              <span>🔐</span> Authentication & Authorization Questions
            </h2>
            {[
              {
                q: 'Why did you choose OAuth2 with JWT for this platform?',
                a: 'OAuth2 provides a standardized authorization framework that supports multiple grant types (authorization code, client credentials) for different consumers — web apps, mobile, and internal services. JWT tokens are stateless, eliminating server-side session storage and enabling any service to validate tokens independently using the public key. This combination scales horizontally without shared state.'
              },
              {
                q: 'How do you handle token revocation with stateless JWTs?',
                a: 'JWTs are inherently stateless, so revocation requires a hybrid approach. We maintain a short-lived token blacklist in Redis (checked on critical operations) and keep access token TTL short (15 minutes). Refresh tokens are stored in PostgreSQL and can be immediately revoked. On security events (password change, account lock), we publish a Kafka event that invalidates all active sessions.'
              },
              {
                q: 'What is the difference between authentication and authorization, and how did your platform handle each?',
                a: 'Authentication verifies identity ("who are you?") — handled by our Auth Service validating credentials against PostgreSQL with BCrypt. Authorization determines access ("what can you do?") — enforced via JWT claims containing roles/permissions, validated by Spring Security filters at each service. RBAC model with hierarchical roles stored in PostgreSQL with JPA.'
              },
              {
                q: 'How did you handle service-to-service authentication?',
                a: 'Internal services use the OAuth2 client credentials grant — each service has a registered client ID and secret in the Auth Service. They obtain machine-to-machine tokens with specific scopes. Combined with mTLS at the network layer for defense in depth. Spring Cloud Gateway validates all tokens centrally before routing to downstream services.'
              },
              {
                q: 'Why a microservices architecture instead of a monolithic auth service?',
                a: 'A monolithic auth service creates a single point of failure and scaling bottleneck. By decomposing into Auth, Token, User, and Audit services, we can scale token validation (high read) independently from user management (low write). Each service has its own database, deployment cycle, and failure domain. During peak trading hours, we scale the Token Service to 12 pods while User Service stays at 3.'
              }
            ].map((item, i) => (
              <div key={i} style={{ marginBottom: '1.5rem', paddingBottom: '1.5rem', borderBottom: i < 4 ? `1px solid ${colors.border}` : 'none' }}>
                <div style={{ color: '#0d6efd', fontWeight: '600', marginBottom: '0.5rem', display: 'flex', gap: '0.5rem' }}>
                  <span>Q{i + 1}:</span>
                  <span>{item.q}</span>
                </div>
                <div style={{ color: colors.textSecondary, paddingLeft: '1.5rem', lineHeight: '1.6' }}>
                  <strong style={{ color: '#10b981' }}>A:</strong> {item.a}
                </div>
              </div>
            ))}
          </div>

          <div style={styles.card}>
            <h2 style={styles.cardTitle}>
              <span>📡</span> Event-Driven & Data Questions
            </h2>
            {[
              {
                q: 'Why Kafka for auth events instead of synchronous REST calls?',
                a: 'Auth events (login, logout, token refresh) generate downstream work — audit logging, analytics, alerting — that shouldn\'t block the auth response. Kafka decouples producers from consumers, allowing the Auth Service to return tokens in <50ms while audit and alerting consumers process events asynchronously. Kafka also provides durability — no audit event is lost even if consumers are temporarily down.'
              },
              {
                q: 'Why did you use both PostgreSQL and MongoDB?',
                a: 'Different data shapes require different storage engines. PostgreSQL handles user accounts, roles, and permissions where relational integrity (foreign keys, constraints) and ACID transactions are critical. MongoDB handles audit logs and session data where flexible schemas, TTL-based expiry, and high write throughput are more important. Each database is optimized for its specific access patterns.'
              },
              {
                q: 'How did you ensure data consistency between PostgreSQL and MongoDB?',
                a: 'We follow eventual consistency via the Outbox pattern. When the User Service updates a user in PostgreSQL, it also writes an event to an outbox table in the same transaction. A Debezium CDC connector publishes these events to Kafka, and the Audit Service consumes them to update MongoDB. This guarantees no events are lost even if Kafka is temporarily unavailable.'
              },
              {
                q: 'How did you handle brute-force attack detection?',
                a: 'The Audit Service aggregates LOGIN_FAILURE events from Kafka per user ID. MongoDB\'s aggregation pipeline counts failures within a sliding window (e.g., 5 failures in 10 minutes). When the threshold is breached, an alert event is published to Kafka, consumed by the Auth Service to lock the account. The decoupled design means detection logic can be updated without changing the Auth Service.'
              }
            ].map((item, i) => (
              <div key={i} style={{ marginBottom: '1.5rem', paddingBottom: '1.5rem', borderBottom: i < 3 ? `1px solid ${colors.border}` : 'none' }}>
                <div style={{ color: '#003087', fontWeight: '600', marginBottom: '0.5rem', display: 'flex', gap: '0.5rem' }}>
                  <span>Q{i + 1}:</span>
                  <span>{item.q}</span>
                </div>
                <div style={{ color: colors.textSecondary, paddingLeft: '1.5rem', lineHeight: '1.6' }}>
                  <strong style={{ color: '#10b981' }}>A:</strong> {item.a}
                </div>
              </div>
            ))}
          </div>

          <div style={styles.card}>
            <h2 style={styles.cardTitle}>
              <span>🧪</span> Testing & Quality Questions
            </h2>
            {[
              {
                q: 'How did you achieve 92% test coverage?',
                a: 'Layered testing strategy: unit tests with JUnit 5 and Mockito for service/controller layers (mocking repositories and external calls), integration tests with @SpringBootTest and Testcontainers (real PostgreSQL and MongoDB instances), and security-specific tests with @WithMockUser and MockMvc for endpoint authorization. Each PR required minimum 85% coverage via JaCoCo gate in CI.'
              },
              {
                q: 'How do you test Spring Security configurations?',
                a: 'Use MockMvc with @WithMockUser and @WithAnonymousUser to test endpoint authorization rules. Test JWT filter with crafted tokens (valid, expired, tampered). Integration tests verify the full auth flow end-to-end with Testcontainers. Security rules are treated as first-class test cases — every @PreAuthorize and role mapping has a corresponding test.'
              },
              {
                q: 'How do you test Kafka producers and consumers?',
                a: 'Use EmbeddedKafka (@EmbeddedKafka annotation) for integration tests. Unit test producers by verifying KafkaTemplate.send() calls with ArgumentCaptor. Test consumers by directly invoking @KafkaListener methods with test events. End-to-end tests publish events and verify downstream effects (e.g., audit log created in MongoDB). Testcontainers for staging-like tests with real Kafka.'
              }
            ].map((item, i) => (
              <div key={i} style={{ marginBottom: '1.5rem', paddingBottom: '1.5rem', borderBottom: i < 2 ? `1px solid ${colors.border}` : 'none' }}>
                <div style={{ color: '#f59e0b', fontWeight: '600', marginBottom: '0.5rem', display: 'flex', gap: '0.5rem' }}>
                  <span>Q{i + 1}:</span>
                  <span>{item.q}</span>
                </div>
                <div style={{ color: colors.textSecondary, paddingLeft: '1.5rem', lineHeight: '1.6' }}>
                  <strong style={{ color: '#10b981' }}>A:</strong> {item.a}
                </div>
              </div>
            ))}
          </div>

          <div style={styles.card}>
            <h2 style={styles.cardTitle}>
              <span>📊</span> Observability & Monitoring Questions
            </h2>
            {[
              {
                q: 'How did you implement observability across the auth platform?',
                a: 'Three-pillar approach: Prometheus with Micrometer for metrics (auth success/failure counters, token latency histograms, active session gauges), Grafana for real-time dashboards and alerting (PagerDuty integration for P99 latency breaches and error rate spikes), and Splunk for centralized log analytics (structured JSON logs with correlation IDs for distributed tracing across all microservices). This combination reduced MTTR from 45 minutes to 8 minutes.'
              },
              {
                q: 'Why did you choose Splunk over the ELK stack for log analytics?',
                a: 'JP Morgan had an existing enterprise Splunk deployment with established security certifications and compliance approvals. Splunk\'s built-in security analytics (UBA, threat detection) aligned with auth platform requirements. Its saved searches and scheduled reports simplified SOC 2 compliance reporting. The Splunk Universal Forwarder provided reliable log shipping with at-least-once delivery and built-in buffering during network outages.'
              },
              {
                q: 'How do Prometheus and Grafana work together in your monitoring stack?',
                a: 'Prometheus scrapes /actuator/prometheus endpoints every 15 seconds from all service instances. It stores time-series metrics and evaluates alert rules (e.g., auth failure rate > 10% for 2 minutes). Grafana queries Prometheus via PromQL to render real-time dashboards — auth throughput, P50/P95/P99 latencies, Kafka consumer lag. Alertmanager routes alerts from Prometheus to PagerDuty for on-call engineers based on severity labels.'
              },
              {
                q: 'How did you use correlation IDs across Prometheus, Grafana, and Splunk?',
                a: 'Each request gets a unique X-Correlation-ID set in the MDC (Mapped Diagnostic Context). This ID appears in all structured logs forwarded to Splunk and is tagged on Prometheus metrics where applicable. When Grafana alerts on a latency spike, the on-call engineer uses the time window to search Splunk for correlated logs, tracing the exact request path across Auth Service → Token Service → Kafka → Audit Service. This bridges metrics and logs seamlessly.'
              }
            ].map((item, i) => (
              <div key={i} style={{ marginBottom: '1.5rem', paddingBottom: '1.5rem', borderBottom: i < 3 ? `1px solid ${colors.border}` : 'none' }}>
                <div style={{ color: '#e6522c', fontWeight: '600', marginBottom: '0.5rem', display: 'flex', gap: '0.5rem' }}>
                  <span>Q{i + 1}:</span>
                  <span>{item.q}</span>
                </div>
                <div style={{ color: colors.textSecondary, paddingLeft: '1.5rem', lineHeight: '1.6' }}>
                  <strong style={{ color: '#10b981' }}>A:</strong> {item.a}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Technical Q&A Tab */}
      {activeTab === 'technical' && (
        <div>
          <div style={styles.card}>
            <h2 style={styles.cardTitle}>
              <span>🛡️</span> Spring Security Internals
            </h2>
            {[
              {
                q: 'How does the Spring Security filter chain work?',
                a: 'Spring Security inserts a DelegatingFilterProxy into the servlet filter chain, which delegates to a FilterChainProxy containing an ordered list of security filters. Key filters: SecurityContextPersistenceFilter (loads SecurityContext), UsernamePasswordAuthenticationFilter (form login), BasicAuthenticationFilter (HTTP Basic), and FilterSecurityInterceptor (authorization). Our JWT filter is added before UsernamePasswordAuthenticationFilter to intercept and validate tokens first.'
              },
              {
                q: 'How does @PreAuthorize work internally?',
                a: 'Uses Spring AOP to create a proxy around the annotated method. MethodSecurityInterceptor evaluates the SpEL expression against the SecurityContext. The expression has access to the Authentication object, method parameters, and custom beans. Evaluated at runtime before method execution. Requires @EnableMethodSecurity. We use it for fine-grained authorization: @PreAuthorize("hasRole(\'ADMIN\') or #userId == authentication.principal.id").'
              },
              {
                q: 'How does DaoAuthenticationProvider validate credentials?',
                a: 'AuthenticationManager delegates to DaoAuthenticationProvider which: 1) Calls UserDetailsService.loadUserByUsername() to fetch the user from the database. 2) Uses PasswordEncoder.matches() to compare the submitted password against the stored BCrypt hash. 3) Checks account status (locked, disabled, expired). 4) Returns a fully populated UsernamePasswordAuthenticationToken on success. Our CustomUserDetailsService loads from PostgreSQL with eager-fetched roles.'
              },
              {
                q: 'What is the SecurityContext and how is it propagated?',
                a: 'SecurityContext holds the Authentication object for the current request. Stored in SecurityContextHolder using ThreadLocal by default. For async operations, use DelegatingSecurityContextExecutorService or SecurityContextHolder.MODE_INHERITABLETHREADLOCAL. In our stateless JWT setup, SecurityContextPersistenceFilter is configured to not create sessions — the JWT filter populates the context fresh on every request.'
              }
            ].map((item, i) => (
              <div key={i} style={{ marginBottom: '1.5rem', paddingBottom: '1.5rem', borderBottom: i < 3 ? `1px solid ${colors.border}` : 'none' }}>
                <div style={{ color: '#0d6efd', fontWeight: '600', marginBottom: '0.5rem', display: 'flex', gap: '0.5rem' }}>
                  <span>Q{i + 1}:</span>
                  <span>{item.q}</span>
                </div>
                <div style={{ color: colors.textSecondary, paddingLeft: '1.5rem', lineHeight: '1.6' }}>
                  <strong style={{ color: '#10b981' }}>A:</strong> {item.a}
                </div>
              </div>
            ))}
          </div>

          <div style={styles.card}>
            <h2 style={styles.cardTitle}>
              <span>📡</span> Kafka Configuration Deep Dive
            </h2>
            {[
              {
                q: 'How did you configure Kafka for reliable auth event delivery?',
                a: 'Producer: acks=all (all replicas must acknowledge), enable.idempotence=true (prevents duplicates on retry), retries=3 with exponential backoff. Consumer: enable.auto.commit=false with manual offset commit after successful processing. Topics: replication-factor=3, min.insync.replicas=2. Dead letter topic for poison messages after 3 processing failures. This ensures at-least-once delivery with idempotent consumers.'
              },
              {
                q: 'How did you handle Kafka consumer failures and rebalancing?',
                a: 'Configured max.poll.interval.ms=300000 and max.poll.records=100 to prevent unnecessary rebalances from slow processing. Used static group membership (group.instance.id) to reduce rebalancing churn during rolling deployments. Implemented a RetryableTopic with DLT (Dead Letter Topic) for failed messages. Health check endpoint monitors consumer lag to alert on processing delays.'
              },
              {
                q: 'How did you partition auth events for optimal throughput?',
                a: 'Partition key is userId, ensuring all events for a user go to the same partition (maintaining per-user ordering). 12 partitions per auth topic, matching our maximum consumer count during peak hours. Auth events are naturally ordered per user (login → token refresh → logout). Cross-user ordering is not required, so partitioning provides parallelism without correctness issues.'
              },
              {
                q: 'How do you monitor Kafka in production?',
                a: 'JMX metrics exported to Prometheus via kafka-exporter: consumer lag (records-lag-max), request latency, throughput (bytes-in/out per sec). Grafana dashboards for real-time visibility. Alerts on consumer lag > 1000 records, producer error rate > 0.1%, and broker under-replicated partitions. Burrow for advanced consumer lag monitoring. All correlate with auth service metrics.'
              }
            ].map((item, i) => (
              <div key={i} style={{ marginBottom: '1.5rem', paddingBottom: '1.5rem', borderBottom: i < 3 ? `1px solid ${colors.border}` : 'none' }}>
                <div style={{ color: '#10b981', fontWeight: '600', marginBottom: '0.5rem', display: 'flex', gap: '0.5rem' }}>
                  <span>Q{i + 1}:</span>
                  <span>{item.q}</span>
                </div>
                <div style={{ color: colors.textSecondary, paddingLeft: '1.5rem', lineHeight: '1.6' }}>
                  <strong style={{ color: '#0d6efd' }}>A:</strong> {item.a}
                </div>
              </div>
            ))}
          </div>

          <div style={styles.card}>
            <h2 style={styles.cardTitle}>
              <span>🗄️</span> Database Design Deep Dive
            </h2>
            {[
              {
                q: 'How did you design the PostgreSQL schema for users and roles?',
                a: 'Three core tables: users (id, username, email, password_hash, failed_attempts, locked_until), roles (id, name), and user_roles (join table). Roles use a hierarchical model — ADMIN inherits all USER permissions. Used Spring Data JPA with @ManyToMany for the relationship. Indexes on username and email for fast lookups. Flyway migrations for schema versioning.'
              },
              {
                q: 'How did you design the MongoDB audit log schema?',
                a: 'Flexible document structure: { eventId, eventType, userId, timestamp, ipAddress, userAgent, metadata: {} }. Metadata is schema-less for different event types (login includes geo-location, token refresh includes old/new token hashes). TTL index on timestamp for automatic 90-day retention. Compound index on (userId, timestamp) for per-user queries. Capped collection considered but TTL index preferred for flexibility.'
              },
              {
                q: 'How did you handle database connection pooling?',
                a: 'HikariCP for PostgreSQL with pool size tuned to (2 * CPU cores) + effective_spindle_count = 10 connections per service instance. MongoDB driver\'s built-in connection pool with maxPoolSize=20, minPoolSize=5. Connection validation on borrow with health check queries. Separate read-only connection pool pointing to PostgreSQL read replicas for auth validation queries (80% of traffic).'
              },
              {
                q: 'How do you handle PostgreSQL failover?',
                a: 'Primary-replica setup with streaming replication. PgBouncer as connection pooler with automatic failover detection. Spring DataSource configuration with multiple hosts and target-session-attrs=read-write for automatic primary discovery. Read replicas behind a separate DataSource for read-heavy token validation queries. Kubernetes liveness/readiness probes check database connectivity.'
              }
            ].map((item, i) => (
              <div key={i} style={{ marginBottom: '1.5rem', paddingBottom: '1.5rem', borderBottom: i < 3 ? `1px solid ${colors.border}` : 'none' }}>
                <div style={{ color: '#8b5cf6', fontWeight: '600', marginBottom: '0.5rem', display: 'flex', gap: '0.5rem' }}>
                  <span>Q{i + 1}:</span>
                  <span>{item.q}</span>
                </div>
                <div style={{ color: colors.textSecondary, paddingLeft: '1.5rem', lineHeight: '1.6' }}>
                  <strong style={{ color: '#0d6efd' }}>A:</strong> {item.a}
                </div>
              </div>
            ))}
          </div>

          <div style={styles.card}>
            <h2 style={styles.cardTitle}>
              <span>📊</span> Prometheus, Grafana & Splunk Deep Dive
            </h2>
            {[
              {
                q: 'How did you configure Prometheus to scrape Spring Boot microservices?',
                a: 'Each service includes spring-boot-starter-actuator and micrometer-registry-prometheus dependencies. Actuator exposes /actuator/prometheus endpoint with all Micrometer metrics in Prometheus text format. Prometheus uses Kubernetes service discovery (kubernetes_sd_configs with role: pod) to auto-discover new service instances. Scrape interval set to 15s with 10s timeout. Relabeling rules extract service name and pod from Kubernetes annotations.'
              },
              {
                q: 'What Grafana dashboards did you build for the auth platform?',
                a: 'Four core dashboards: (1) Auth Overview — login success/failure rates, active sessions, token generation throughput. (2) Latency Analysis — P50/P95/P99 histograms for token validation, login flow, and Kafka event processing. (3) Kafka Pipeline Health — consumer lag per topic/partition, producer throughput, broker health. (4) Security Dashboard — failed login heatmaps, brute-force detection alerts, geographic anomaly detection. All dashboards use template variables for service/environment filtering.'
              },
              {
                q: 'How did you set up Splunk for auth log analytics?',
                a: 'Services output structured JSON logs via Logback with a custom JSON encoder (net.logstash.logback:logstash-logback-encoder). Splunk Universal Forwarder runs as a DaemonSet in Kubernetes, tailing log files from /var/log/containers and forwarding to Splunk indexers. Splunk indexes are partitioned by service (index=auth_service, index=token_service). Saved searches run on 5-minute intervals for brute-force detection, geographic anomalies, and token abuse patterns. Dashboards surface these for the SOC team.'
              },
              {
                q: 'How do you alert on auth anomalies using Prometheus and Splunk together?',
                a: 'Prometheus handles real-time threshold alerts — Alertmanager fires when auth_login_failure rate exceeds 10% for 2 minutes or token validation P99 exceeds 50ms for 5 minutes, routing to PagerDuty. Splunk handles pattern-based security alerts — scheduled searches detect same-user login from multiple geos within 5 minutes, unusual API client patterns, or privilege escalation attempts. Prometheus catches performance issues instantly; Splunk catches security patterns that need historical analysis.'
              }
            ].map((item, i) => (
              <div key={i} style={{ marginBottom: '1.5rem', paddingBottom: '1.5rem', borderBottom: i < 3 ? `1px solid ${colors.border}` : 'none' }}>
                <div style={{ color: '#e6522c', fontWeight: '600', marginBottom: '0.5rem', display: 'flex', gap: '0.5rem' }}>
                  <span>Q{i + 1}:</span>
                  <span>{item.q}</span>
                </div>
                <div style={{ color: colors.textSecondary, paddingLeft: '1.5rem', lineHeight: '1.6' }}>
                  <strong style={{ color: '#0d6efd' }}>A:</strong> {item.a}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
