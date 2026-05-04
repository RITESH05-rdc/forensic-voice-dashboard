import React, { useState } from "react";

// For preview in the Canvas, this single-file React component demonstrates
// a multi-page forensic voice analysis dashboard. It uses Tailwind classes
// and includes mock data/placeholders, accessible attributes, and responsive layout.

// NOTE: This is a UI-only preview component (no backend). Replace mock handlers
// with real API calls when integrating.

export default function ForensicVoiceDashboard() {
  const [route, setRoute] = useState("dashboard");
  const [action, setAction] = useState("verify");
  const [audioFile, setAudioFile] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [results, setResults] = useState(mockResults);
  const [query, setQuery] = useState("");

  function handleFile(e) {
    const f = e.target.files?.[0] || null;
    setAudioFile(f ? { name: f.name, size: f.size, duration: "00:12" } : null);
  }

  function runAnalysis() {
    // demo: toggle modal and show mock result
    setModalOpen(true);
    setTimeout(() => {
      setModalOpen(false);
      // prepend a mock result
      setResults((r) => [mockResultSample, ...r]);
      setRoute("results");
    }, 900);
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Header onNavigate={setRoute} />
      <div className="max-w-7xl mx-auto p-4 md:p-6 lg:p-8">
        <div className="grid grid-cols-1 md:grid-cols-6 gap-6">

          {/* Sidebar */}
          <aside className="md:col-span-1 bg-white rounded-lg shadow p-4 sticky top-6 h-fit">
            <nav aria-label="Main navigation" className="space-y-2">
              <NavItem label="Dashboard" active={route === 'dashboard'} onClick={() => setRoute('dashboard')} />
              <NavItem label="Voice Biometrics" active={route === 'voice'} onClick={() => setRoute('voice')} />
              <NavItem label="Synthetic Detector" active={route === 'synthetic'} onClick={() => setRoute('synthetic')} />
              <NavItem label="Cases" active={route === 'cases'} onClick={() => setRoute('cases')} />
              <NavItem label="Reports" active={route === 'reports'} onClick={() => setRoute('reports')} />
              <NavItem label="Blockchain Ledger" active={route === 'blockchain'} onClick={() => setRoute('blockchain')} />
              <NavItem label="Admin" active={route === 'admin'} onClick={() => setRoute('admin')} />
            </nav>

            <div className="mt-6 border-t pt-4 text-sm text-slate-600">
              <div className="font-medium">Quick Actions</div>
              <div className="mt-2 space-y-2">
                <button onClick={() => setRoute('voice')} className="w-full bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-2 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400">Upload & Verify</button>
                <button onClick={() => setRoute('synthetic')} className="w-full bg-amber-500 hover:bg-amber-600 text-white px-3 py-2 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-amber-300">Scan for Deepfake</button>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <main className="md:col-span-5">
            <div className="bg-white rounded-lg shadow p-6">
              {route === 'dashboard' && <DashboardPage onNavigate={setRoute} results={results} />}
              {route === 'voice' && (
                <VoiceBiometricsPage
                  action={action}
                  setAction={setAction}
                  audioFile={audioFile}
                  onFileChange={handleFile}
                  onRun={runAnalysis}
                  query={query}
                  setQuery={setQuery}
                />
              )}
              {route === 'synthetic' && <SyntheticDetectorPage onRun={runAnalysis} />}
              {route === 'cases' && <CasesPage />}
              {route === 'reports' && <ReportsPage results={results} />}
              {route === 'blockchain' && <BlockchainPage />}
              {route === 'admin' && <AdminPage />}
              {route === 'results' && <ResultsPage results={results} />}
            </div>
          </main>
        </div>
      </div>

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40" aria-hidden>
          <div role="dialog" aria-modal="true" className="bg-white rounded-lg shadow-lg p-6 w-11/12 max-w-md">
            <div className="flex items-center space-x-3">
              <div className="h-10 w-10 rounded-full bg-emerald-100 flex items-center justify-center">🔬</div>
              <div>
                <h3 className="text-lg font-semibold">Running analysis…</h3>
                <p className="text-sm text-slate-600">Extracting embeddings and comparing with the database. This may take a few seconds.</p>
              </div>
            </div>
            <div className="mt-4">
              <div className="h-3 bg-slate-200 rounded overflow-hidden">
                <div className="h-full bg-emerald-500 animate-pulse" style={{ width: '60%' }} />
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

// ----------------- Reusable UI components -----------------
function Header({ onNavigate }) {
  return (
    <header className="bg-white border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-md bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center text-white font-bold">FV</div>
            <div>
              <h1 className="text-lg font-semibold">Forensic Voice Dashboard</h1>
              <p className="text-sm text-slate-500">AI-Powered Forensic Voice Analysis — Demo UI</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={() => onNavigate('reports')} className="text-sm px-3 py-2 rounded-md bg-slate-100">Reports</button>
            <button onClick={() => onNavigate('cases')} className="text-sm px-3 py-2 rounded-md bg-slate-100">Cases</button>
            <div className="flex items-center gap-2">
              <img src="https://i.pravatar.cc/40" alt="avatar" className="h-8 w-8 rounded-full" />
              <span className="text-sm">Analyst</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

function NavItem({ label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`w-full text-left px-3 py-2 rounded-md flex items-center gap-3 ${active ? 'bg-indigo-50 ring-2 ring-indigo-200' : 'hover:bg-slate-50'}`}
      aria-current={active ? 'page' : undefined}
    >
      <span className="text-sm font-medium">{label}</span>
    </button>
  );
}

// ----------------- Pages -----------------
function DashboardPage({ onNavigate, results }) {
  return (
    <section aria-labelledby="dashboard-heading">
      <div className="flex justify-between items-center">
        <h2 id="dashboard-heading" className="text-xl font-semibold">Dashboard</h2>
        <div className="text-sm text-slate-600">Welcome back — system status: <span className="font-medium">Operational</span></div>
      </div>

      <div className="mt-4 grid grid-cols-1 lg:grid-cols-3 gap-4">
        <StatCard title="Analyses Today" value="24" subtitle="Synthetic: 2" />
        <StatCard title="Pending Cases" value="3" subtitle="Needs review" />
        <StatCard title="DB Speakers" value="1,420" subtitle="Inmate registry" />
      </div>

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-white rounded-lg p-4 shadow">
          <h3 className="text-sm font-medium">Recent Analyses</h3>
          <ul className="mt-3 space-y-3">
            {results.slice(0,5).map((r, idx) => (
              <li key={idx} className="border rounded p-3 flex items-center justify-between">
                <div>
                  <div className="text-sm font-medium">{r.action} — {r.inmate || 'Unknown'}</div>
                  <div className="text-xs text-slate-500">{r.time}</div>
                </div>
                <div className="text-right">
                  <div className={`text-sm font-semibold ${r.result==='MATCH' ? 'text-emerald-600' : r.result==='SUSPECT' ? 'text-amber-600' : 'text-slate-600'}`}>{r.result}</div>
                  <div className="text-xs text-slate-500">{r.confidence}%</div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white rounded-lg p-4 shadow">
          <h3 className="text-sm font-medium">Quick Actions</h3>
          <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
            <button onClick={() => onNavigate('voice')} className="px-3 py-2 rounded bg-indigo-600 text-white text-sm">Upload & Verify</button>
            <button onClick={() => onNavigate('synthetic')} className="px-3 py-2 rounded bg-amber-500 text-white text-sm">Scan for Deepfake</button>
            <button onClick={() => onNavigate('cases')} className="px-3 py-2 rounded bg-slate-100 text-sm">Open Cases</button>
            <button onClick={() => onNavigate('reports')} className="px-3 py-2 rounded bg-slate-100 text-sm">View Reports</button>
          </div>
        </div>
      </div>
    </section>
  );
}

function VoiceBiometricsPage({ action, setAction, audioFile, onFileChange, onRun, query, setQuery }) {
  return (
    <section aria-labelledby="voice-heading">
      <div className="flex items-center justify-between">
        <h2 id="voice-heading" className="text-xl font-semibold">Voice Biometrics</h2>
        <div className="text-sm text-slate-500">Mode: <span className="font-medium">{action}</span></div>
      </div>

      <div className="mt-4">
        <div className="flex gap-2" role="tablist" aria-label="Actions">
          <ActionButton label="Enroll" active={action==='enroll'} onClick={() => setAction('enroll')} />
          <ActionButton label="Verify" active={action==='verify'} onClick={() => setAction('verify')} />
          <ActionButton label="Identify" active={action==='identify'} onClick={() => setAction('identify')} />
        </div>

        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="col-span-1">
            <label className="block text-sm font-medium text-slate-700">Inmate / Speaker ID (optional)</label>
            <input aria-label="Inmate ID" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="e.g., ABC123" className="mt-1 block w-full rounded-md border border-slate-200 px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-200" />

            <div className="mt-4">
              <label className="block text-sm font-medium text-slate-700">Audio File</label>
              <div className="mt-2 border-2 border-dashed border-slate-200 rounded-md p-4 text-center">
                <input id="file-input" aria-label="Upload audio" onChange={onFileChange} type="file" accept="audio/*" className="sr-only" />
                <label htmlFor="file-input" className="cursor-pointer inline-block px-4 py-2 bg-indigo-50 text-indigo-700 rounded-md">Drop or browse to upload</label>
                <p className="mt-2 text-xs text-slate-500">Supported: WAV, MP3, M4A. Max 2MB for demo.</p>
                {audioFile && (
                  <div className="mt-3 text-left text-sm">
                    <div className="font-medium">{audioFile.name}</div>
                    <div className="text-xs text-slate-500">Duration: {audioFile.duration} • Size: {Math.round((audioFile.size||0)/1024)} KB</div>
                  </div>
                )}
              </div>
            </div>

            <details className="mt-4 p-3 border rounded bg-slate-50">
              <summary className="text-sm font-medium">Additional Metadata (optional)</summary>
              <div className="mt-3 space-y-2">
                <input placeholder="Analyst name" className="w-full rounded border px-2 py-1 text-sm" />
                <input placeholder="Tool (e.g., ECAPA-TDNN)" className="w-full rounded border px-2 py-1 text-sm" />
                <input placeholder="Context (e.g., Case ID)" className="w-full rounded border px-2 py-1 text-sm" />
              </div>
            </details>

            <div className="mt-4">
              <button onClick={onRun} className="w-full bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-md">Run Analysis</button>
            </div>
          </div>

          <div className="col-span-1">
            <h3 className="text-sm font-medium">Preview & Accessibility</h3>
            <div className="mt-3 bg-slate-50 p-3 rounded">
              <p className="text-sm text-slate-600">Waveform preview and accessibility notes appear here.</p>
              <div className="mt-3 h-20 bg-white border rounded flex items-center justify-center text-xs text-slate-400">Waveform Placeholder</div>
              <div className="mt-3">
                <label className="flex items-center gap-2 text-sm">
                  <input type="checkbox" aria-label="Show metadata" /> <span>Show metadata</span>
                </label>
                <label className="flex items-center gap-2 mt-2 text-sm">
                  <input type="checkbox" aria-label="Generate forensic report" /> <span>Generate forensic report</span>
                </label>
              </div>

              <div className="mt-4">
                <h4 className="text-sm font-medium">Recent Actions</h4>
                <ul className="mt-2 text-sm text-slate-600 space-y-2">
                  <li>No recent actions yet.</li>
                </ul>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SyntheticDetectorPage({ onRun }) {
  return (
    <section aria-labelledby="synthetic-heading">
      <div className="flex items-center justify-between">
        <h2 id="synthetic-heading" className="text-xl font-semibold">Synthetic Voice Detector</h2>
        <div className="text-sm text-slate-500">Model: <span className="font-medium">Wav2Vec2 + AASIST (demo)</span></div>
      </div>

      <div className="mt-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium">Upload Audio to Scan</label>
            <div className="mt-2 border-2 border-dashed rounded p-4 text-center">
              <p className="text-sm text-slate-500">Drop audio or click to browse</p>
              <div className="mt-3">
                <input type="file" accept="audio/*" className="sr-only" id="synthetic-file" />
                <label htmlFor="synthetic-file" className="px-3 py-2 bg-amber-500 text-white rounded cursor-pointer">Select File</label>
              </div>
            </div>

            <div className="mt-4">
              <button onClick={onRun} className="bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded">Scan for Deepfake</button>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-medium">How it works</h3>
            <p className="mt-2 text-sm text-slate-600">This module runs an anti-spoofing classifier and highlights suspicious regions in the audio. For demo purposes, the classifier is mocked.</p>

            <div className="mt-3 bg-slate-50 p-3 rounded">
              <h4 className="text-xs font-medium">Quick Tips</h4>
              <ul className="mt-2 text-sm text-slate-600 list-disc list-inside">
                <li>Short clips under 30s work best.</li>
                <li>Compressed audio (WhatsApp) reduces accuracy.</li>
                <li>Use multiple models for higher confidence.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CasesPage() {
  return (
    <section>
      <h2 className="text-xl font-semibold">Cases</h2>
      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white rounded-lg p-4 shadow">
          <h3 className="font-medium">Open Cases</h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li className="flex justify-between"><span>Case #2025-001</span><span className="text-slate-500">3 files</span></li>
            <li className="flex justify-between"><span>Case #2025-002</span><span className="text-slate-500">5 files</span></li>
          </ul>
        </div>
        <div className="bg-white rounded-lg p-4 shadow">
          <h3 className="font-medium">Create New Case</h3>
          <div className="mt-3">
            <input placeholder="Case title" className="w-full rounded border px-2 py-1 text-sm" />
            <textarea placeholder="Notes / description" className="w-full mt-2 rounded border px-2 py-1 text-sm" rows={4} />
            <div className="mt-3 flex gap-2">
              <button className="px-3 py-2 bg-indigo-600 text-white rounded">Create</button>
              <button className="px-3 py-2 bg-slate-100 rounded">Cancel</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ReportsPage({ results }) {
  return (
    <section>
      <h2 className="text-xl font-semibold">Forensic Reports</h2>
      <div className="mt-4 space-y-3">
        {results.map((r, i) => (
          <article key={i} className="bg-white p-4 rounded shadow">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-sm font-semibold">{r.action} — {r.inmate || 'Unknown'}</h3>
                <p className="text-xs text-slate-500">{r.time}</p>
              </div>
              <div className="text-right">
                <div className={`text-sm font-semibold ${r.result==='MATCH' ? 'text-emerald-600' : 'text-slate-600'}`}>{r.result}</div>
                <div className="text-xs text-slate-500">Confidence: {r.confidence}%</div>
                <div className="mt-2 flex gap-2">
                  <button className="px-2 py-1 bg-slate-100 rounded text-xs">View</button>
                  <button className="px-2 py-1 bg-emerald-600 text-white rounded text-xs">Download PDF</button>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function BlockchainPage() {
  return (
    <section>
      <h2 className="text-xl font-semibold">Blockchain Ledger</h2>
      <p className="text-sm text-slate-500 mt-2">Immutable record of audio hashes and verdicts (demo data).</p>

      <div className="mt-4 bg-white rounded shadow p-4">
        <table className="w-full text-sm">
          <thead className="text-slate-600 text-left">
            <tr>
              <th className="pb-2">Timestamp</th>
              <th className="pb-2">Hash</th>
              <th className="pb-2">Case</th>
              <th className="pb-2">Verdict</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-t"><td className="py-2">2025-11-19 09:00</td><td className="py-2 truncate">0x4b8c...d2f</td><td className="py-2">2025-001</td><td className="py-2">Human</td></tr>
            <tr className="border-t"><td className="py-2">2025-11-18 15:23</td><td className="py-2 truncate">0x9a1f...9b7</td><td className="py-2">2025-002</td><td className="py-2">Synthetic</td></tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}

function AdminPage() {
  return (
    <section>
      <h2 className="text-xl font-semibold">Admin</h2>
      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white rounded p-4 shadow">
          <h3 className="font-medium">User Management</h3>
          <p className="text-sm text-slate-600 mt-2">Add or remove forensic users (demo)</p>
          <div className="mt-3">
            <input placeholder="Email" className="w-full rounded border px-2 py-1 text-sm" />
            <div className="mt-2 flex gap-2"><button className="px-3 py-2 bg-indigo-600 text-white rounded">Invite</button><button className="px-3 py-2 bg-slate-100 rounded">Revoke</button></div>
          </div>
        </div>

        <div className="bg-white rounded p-4 shadow">
          <h3 className="font-medium">System Logs</h3>
          <p className="text-sm text-slate-600 mt-2">Recent activity and audit trail</p>
          <ul className="mt-3 text-sm text-slate-600">
            <li>11:02 - user@example.com - verified audio</li>
            <li>10:40 - admin - added speaker to DB</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

function ResultsPage({ results }) {
  return (
    <section>
      <h2 className="text-xl font-semibold">Analysis Results</h2>
      <div className="mt-4 space-y-3">
        {results.map((r, i) => (
          <div key={i} className="bg-white rounded p-4 shadow">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm font-semibold">{r.action} — {r.inmate || 'Unknown'}</div>
                <div className="text-xs text-slate-500">{r.time}</div>
              </div>
              <div className="text-right">
                <div className={`text-sm font-semibold ${r.result==='MATCH' ? 'text-emerald-600' : r.result==='SUSPECT' ? 'text-amber-600' : 'text-slate-600'}`}>{r.result}</div>
                <div className="text-xs text-slate-500">{r.confidence}%</div>
              </div>
            </div>

            <div className="mt-3 grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="col-span-2 bg-slate-50 p-3 rounded text-sm text-slate-600">Spectrogram placeholder (click to open viewer)</div>
              <div className="bg-slate-50 p-3 rounded">
                <h4 className="text-sm font-medium">Actions</h4>
                <div className="mt-2 flex flex-col gap-2">
                  <button className="px-2 py-1 rounded bg-slate-100 text-sm">View Details</button>
                  <button className="px-2 py-1 rounded bg-emerald-600 text-white text-sm">Generate Forensic PDF</button>
                  <button className="px-2 py-1 rounded bg-indigo-600 text-white text-sm">Link to Case</button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ----------------- Small UI building blocks -----------------
function StatCard({ title, value, subtitle }) {
  return (
    <div className="bg-white rounded-lg p-4 shadow">
      <div className="text-sm text-slate-500">{title}</div>
      <div className="mt-2 text-2xl font-semibold">{value}</div>
      <div className="text-xs text-slate-400">{subtitle}</div>
    </div>
  );
}

function ActionButton({ label, active, onClick }) {
  return (
    <button role="tab" aria-selected={active} onClick={onClick} className={`px-3 py-2 rounded-md ${active ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-700'}`}>{label}</button>
  );
}

// ----------------- Mock data -----------------
const mockResults = [
  { time: '2025-11-19 09:02', action: 'Verify', inmate: 'ABC123', result: 'MATCH', confidence: 92 },
  { time: '2025-11-18 15:23', action: 'Identify', inmate: null, result: 'SUSPECT', confidence: 64 },
  { time: '2025-11-17 11:40', action: 'Synthetic Scan', inmate: null, result: 'SYNTHETIC', confidence: 88 },
];

const mockResultSample = { time: new Date().toISOString().slice(0,19).replace('T',' '), action: 'Verify', inmate: 'ABC123', result: 'MATCH', confidence: 91 };
