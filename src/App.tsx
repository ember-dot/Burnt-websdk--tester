import { useState } from 'react';
import { BurntVerifier } from '@burnt-labs/verification';
import { QRCodeSVG } from 'qrcode.react';
import {
  ShieldCheck,
  Settings,
  QrCode,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  Terminal,
  ChevronDown
} from 'lucide-react';
import './App.css';

// Sub-component for individual claim rows
const ClaimRow = ({ label, value }: { label: string; value: any }) => {
  const stringValue = String(value);
  // Collapsible if text is long or specifically for REQ_BODY_GRD
  const isLong = stringValue.length > 50 || label === 'REQ_BODY_GRD';
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="result-item">
      <div
        className={`result-item-header ${isLong ? 'collapsible' : ''}`}
        onClick={() => isLong && setIsExpanded(!isExpanded)}
      >
        <span className="result-label">{label}</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, overflow: 'hidden', flexGrow: 1, justifyContent: 'flex-end' }}>
          <span className="result-value">{stringValue}</span>
          {isLong && (
            <ChevronDown size={14} className={`chevron-icon ${isExpanded ? '' : 'rotated'}`} />
          )}
        </div>
      </div>
      {isLong && (
        <div className={`collapsible-content ${isExpanded ? '' : 'collapsed'}`}>
          <div className="result-item-body">
            <div className="result-full-value">{stringValue}</div>
          </div>
        </div>
      )}
    </div>
  );
};

const PREDEFINED_PROVIDERS = [
  { name: 'Gusto Log In', id: '3f94ab34-a3b9-440b-8642-9d027aaaa1eb' },
];

function App() {
  const [appId, setAppId] = useState('0x715DcADb8884D6D3E17898d81F82257c2733E46d');
  const [appSecret, setAppSecret] = useState('0x902a478cd3c1a27cc415d6910c8173e4ba670d3360a7a55dfa96dd4562059104');
  const [providerId, setProviderId] = useState(PREDEFINED_PROVIDERS[0].id);
  const [selectedProvider, setSelectedProvider] = useState(PREDEFINED_PROVIDERS[0].id);
  const [status, setStatus] = useState<'idle' | 'initializing' | 'waiting' | 'verified' | 'error'>('idle');
  const [verificationUrl, setVerificationUrl] = useState('');
  const [results, setResults] = useState<any>(null);
  const [error, setError] = useState('');

  // Collapsible state for the Raw JSON block
  const [showRaw, setShowRaw] = useState(false);

  const handleProviderSelect = (val: string) => {
    setSelectedProvider(val);
    if (val !== 'custom') {
      setProviderId(val);
    }
  };

  const handleInitialize = async () => {
    try {
      setStatus('initializing');
      setError('');
      setResults(null);

      const newVerifier = new BurntVerifier({
        appId,
        appSecret,
        mode: 'reclaim'
      });

      const { url, sessionId } = await newVerifier.initializeSession({
        verificationTypeId: providerId || 'default'
      });

      setVerificationUrl(url);
      setStatus('waiting');

      // Start waiting for verification
      const certificate = await newVerifier.verify(sessionId);
      setResults(certificate.claims);
      setStatus('verified');
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Verification failed');
      setStatus('error');
    }
  };

  const reset = () => {
    setStatus('idle');
    setVerificationUrl('');
    setResults(null);
    setError('');
  };

  return (
    <div className="app-container">
      <header className="header">
        <h1>Burnt Verifier <span style={{ color: 'var(--primary)' }}>SDK Tester</span></h1>
        <p>A tool for testing ZK-powered attribute verification on the web.</p>
      </header>

      {status === 'idle' || status === 'error' || status === 'initializing' ? (
        <section className="card">
          <div className="badge badge-primary">
            <Settings size={12} style={{ marginRight: 4 }} />
            Configuration
          </div>

          <div className="form-group">
            <label>App ID</label>
            <input
              type="text"
              className="form-control"
              placeholder="e.g. 0x..."
              value={appId}
              onChange={(e) => setAppId(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>App Secret</label>
            <input
              type="password"
              className="form-control"
              placeholder="YOUR_SECRET"
              value={appSecret}
              onChange={(e) => setAppSecret(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Select Provider</label>
            <select
              className="form-control"
              value={selectedProvider}
              onChange={(e) => handleProviderSelect(e.target.value)}
              style={{ appearance: 'none', backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%23666' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 12px center', backgroundSize: '16px' }}
            >
              {PREDEFINED_PROVIDERS.map(p => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
              <option value="custom">Custom Provider ID...</option>
            </select>
          </div>

          {selectedProvider === 'custom' && (
            <div className="form-group pulse-in">
              <label>Custom Provider ID</label>
              <input
                type="text"
                className="form-control"
                placeholder="e.g. linkedin-profile"
                value={providerId}
                onChange={(e) => setProviderId(e.target.value)}
              />
            </div>
          )}

          {error && (
            <div style={{ color: 'var(--error)', marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
              <AlertCircle size={16} />
              <span style={{ fontSize: '0.9rem' }}>{error}</span>
            </div>
          )}

          <button
            className="btn"
            onClick={handleInitialize}
            disabled={status === 'initializing'}
          >
            {status === 'initializing' ? <RefreshCw className="pulse" size={18} /> : <ShieldCheck size={18} />}
            Initialize Session
          </button>
        </section>
      ) : null}

      {status === 'waiting' && verificationUrl && (
        <section className="card" style={{ textAlign: 'center' }}>
          <div className="badge badge-primary">
            <QrCode size={12} style={{ marginRight: 4 }} />
            Scan to Verify
          </div>

          <div className="status-indicator" style={{ justifyContent: 'center', marginBottom: 20 }}>
            <div className="pulse"></div>
            <span>Waiting for proof...</span>
          </div>

          <div className="qr-container">
            <QRCodeSVG
              value={verificationUrl}
              size={300}
              level="L"
              includeMargin={true}
            />
            <p style={{ color: '#000', fontSize: '0.8rem', fontWeight: 600 }}>
              Scan this QR code with your mobile device
            </p>
          </div>

          <div style={{ marginTop: 20 }}>
            <a
              href={verificationUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: 'var(--primary)', fontSize: '0.9rem', textDecoration: 'none' }}
            >
              Open verification link in browser
            </a>
          </div>

          <button
            className="btn"
            style={{ background: 'transparent', border: '1px solid var(--border)', marginTop: 24 }}
            onClick={reset}
          >
            Cancel
          </button>
        </section>
      )}

      {status === 'verified' && results && (
        <section className="card">
          <div className="badge badge-success">
            <CheckCircle2 size={12} style={{ marginRight: 4 }} />
            Verification Successful
          </div>

          <div className="section-header">
            <h3 style={{ margin: 0 }}>Verified Claims</h3>
          </div>

          <div className="results-grid">
            {Object.entries(results).map(([key, value]: [string, any]) => (
              <ClaimRow key={key} label={key} value={value} />
            ))}
          </div>

          <div style={{ marginTop: 24 }}>
            <div className="section-header clickable" onClick={() => setShowRaw(!showRaw)}>
              <div className="result-label" style={{ margin: 0, display: 'flex', alignItems: 'center', gap: 4 }}>
                <Terminal size={14} /> Raw JSON
              </div>
              <ChevronDown size={14} className={`chevron-icon ${showRaw ? '' : 'rotated'}`} />
            </div>

            <div className={`collapsible-content ${showRaw ? '' : 'collapsed'}`}>
              <pre className="pre-scroll">
                {JSON.stringify(results, null, 2)}
              </pre>
            </div>
          </div>

          <button
            className="btn"
            style={{ marginTop: 24 }}
            onClick={reset}
          >
            New Verification
          </button>
        </section>
      )}
    </div>
  );
}

export default App;
