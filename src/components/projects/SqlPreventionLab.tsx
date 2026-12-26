import { useState } from 'react';
import { Code2, ShieldCheck, ShieldOff } from 'lucide-react';

const CASES = [
  {
    id: 'normal',
    label: 'Normal Input: alice',
    input: 'alice',
    unsafeQuery: "SELECT username FROM users WHERE username = 'alice'",
    unsafeOutput: "['alice']",
    safeQuery: 'SELECT username FROM users WHERE username = ?   -- params: ("alice",)',
    safeOutput: "['alice']",
    note: 'Both return the matching record for an expected input string.',
  },
  {
    id: 'sqli-test',
    label: "SQL-like Test: ' OR '1'='1' --",
    input: "' OR '1'='1' --",
    unsafeQuery: "SELECT username FROM users WHERE username = '' OR '1'='1' --'",
    unsafeOutput: "['alice', 'bob', 'charlie']",
    safeQuery: 'SELECT username FROM users WHERE username = ?   -- params: ("\' OR \'1\'=\'1\' --",)',
    safeOutput: '[]',
    note: 'String concatenation lets input alter query logic. Parameter binding treats the entire input strictly as a literal value.',
  },
];

const REPO_SNIPPET = `def unsafe_search(username):
    """Demonstrate why concatenating user input into SQL is unsafe."""
    query = (
        "SELECT username FROM users "
        f"WHERE username = '{username}'"
    )
    cursor.execute(query)
    return [row[0] for row in cursor.fetchall()]

def safe_search(username):
    """Use a parameterized query to treat input as data."""
    cursor.execute(
        "SELECT username FROM users WHERE username = ?",
        (username,)
    )
    return [row[0] for row in cursor.fetchall()]`;

export function SqlPreventionLab() {
  const [selectedId, setSelectedId] = useState(CASES[1].id);
  const current = CASES.find((c) => c.id === selectedId) ?? CASES[1];

  return (
    <div className="glass-panel p-6 sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h3 className="flex items-center gap-2 text-lg font-bold text-[#eef4ff]">
            <Code2 className="h-5 w-5 text-cyan-300" />
            <span>Parameterized SQL Prevention Demonstration</span>
          </h3>
          <p className="mt-1.5 text-sm text-[#9cb4d2]">
            Excerpt from <span className="font-mono-evidence text-cyan-300">scripts/secure_sql_demo.py</span> (in-memory SQLite educational demo — separate from the unconfirmed Juice Shop observation).
          </p>
        </div>
        <span className="status-badge status-badge-verified">Python / SQLite</span>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {CASES.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setSelectedId(c.id)}
            className={`font-mono-evidence rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors ${
              c.id === selectedId
                ? 'border-cyan-400/50 bg-cyan-400/12 text-cyan-200'
                : 'border-white/10 bg-white/[0.03] text-[#a3b9d8] hover:border-cyan-400/35 hover:text-white'
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-rose-400/25 bg-rose-400/[0.05] p-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-rose-200">
            <ShieldOff className="h-4 w-4" />
            Unsafe String Concatenation
          </div>
          <pre className="font-mono-evidence mt-3 overflow-x-auto rounded-lg bg-[#02060f] p-3 text-xs text-rose-100">
            {current.unsafeQuery}
          </pre>
          <p className="font-mono-evidence mt-2.5 text-xs text-[#d6e0ef]">
            Result: {current.unsafeOutput}
          </p>
        </div>

        <div className="rounded-xl border border-emerald-400/25 bg-emerald-400/[0.05] p-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-200">
            <ShieldCheck className="h-4 w-4" />
            Safe Parameterized Query
          </div>
          <pre className="font-mono-evidence mt-3 overflow-x-auto rounded-lg bg-[#02060f] p-3 text-xs text-emerald-100">
            {current.safeQuery}
          </pre>
          <p className="font-mono-evidence mt-2.5 text-xs text-[#d6e0ef]">
            Result: {current.safeOutput}
          </p>
        </div>
      </div>

      <p className="mt-4 text-xs leading-relaxed text-[#a8c0dd]">{current.note}</p>

      <details className="mt-5 rounded-xl border border-white/[0.08] bg-[#020713]/80 p-4">
        <summary className="cursor-pointer text-xs font-semibold text-cyan-300">
          View preserved Python snippet (scripts/secure_sql_demo.py)
        </summary>
        <pre className="font-mono-evidence mt-3 overflow-x-auto text-xs leading-relaxed text-[#cbd8eb]">
          {REPO_SNIPPET}
        </pre>
      </details>
    </div>
  );
}
