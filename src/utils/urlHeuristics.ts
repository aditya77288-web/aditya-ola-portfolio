/**
 * Client-side deterministic URL heuristic evaluator
 * Directly modeled on the 10 local heuristic rules in:
 * https://github.com/aditya77288-web/fraud-link-detector
 *
 * Runs 100% locally in the browser — makes ZERO network requests.
 * Does NOT claim independently validated detection accuracy.
 */

export interface HeuristicIndicator {
  ruleNumber: number;
  name: string;
  points: number;
  explanation: string;
  evidence: string;
}

export interface HeuristicResult {
  isValid: boolean;
  error?: string;
  normalizedUrl: string;
  hostname: string;
  protocol: string;
  port: string;
  score: number;
  level: 'Low' | 'Medium' | 'High';
  indicators: HeuristicIndicator[];
  summary: string;
}

const KNOWN_SHORTENERS = [
  'bit.ly', 'tinyurl.com', 't.co', 'goo.gl', 'ow.ly', 'is.gd',
  'buff.ly', 'adf.ly', 'tiny.cc', 'rebrand.ly', 'cutt.ly',
  'shorte.st', 'v.gd', 'rb.gy', 'shorturl.at',
];

const SENSITIVE_KEYWORDS = [
  'login', 'signin', 'verify', 'verification', 'password', 'wallet',
  'gift', 'urgent', 'security', 'update', 'banking', 'account',
  'claim', 'prize', 'recover', 'credential',
];

const SENSITIVE_QUERY_KEYS = [
  'token', 'session', 'auth', 'pass', 'password', 'redirect',
  'redirect_url', 'redirect_uri', 'url', 'dest', 'destination',
  'target', 'goto', 'callback', 'wallet', 'urgent', 'claim', 'gift',
];

function tokenize(input: string): string[] {
  return input
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean);
}

function isIpHost(host: string): boolean {
  const clean = host.replace(/^\[|\]$/g, '');
  const ipv4 = /^(25[0-5]|2[0-4]\d|1?\d?\d)(\.(25[0-5]|2[0-4]\d|1?\d?\d)){3}$/;
  return ipv4.test(clean) || clean.includes(':');
}

export function evaluateUrlLocally(rawInput: string): HeuristicResult {
  const trimmed = rawInput.trim();
  const baseInvalid = (error: string): HeuristicResult => ({
    isValid: false,
    error,
    normalizedUrl: '',
    hostname: '',
    protocol: '',
    port: '',
    score: 0,
    level: 'Low',
    indicators: [],
    summary: error,
  });

  if (!trimmed) return baseInvalid('Enter a URL to inspect its local structural indicators.');

  const candidate = /^[a-zA-Z][a-zA-Z\d+.-]*:\/\//.test(trimmed) ? trimmed : `https://${trimmed}`;

  let url: URL;
  try {
    url = new URL(candidate);
  } catch {
    return baseInvalid('Invalid URL syntax. Provide a valid web address such as https://example.com.');
  }

  if (url.protocol !== 'http:' && url.protocol !== 'https:') {
    return baseInvalid(`Unsupported scheme (${url.protocol}). Only HTTP and HTTPS addresses are inspected here.`);
  }

  const hostname = url.hostname.toLowerCase();
  const isHttps = url.protocol === 'https:';
  const ipHost = isIpHost(hostname);
  const indicators: HeuristicIndicator[] = [];

  // Rule 1: HTTP instead of HTTPS (+15)
  if (!isHttps) {
    indicators.push({
      ruleNumber: 1,
      name: 'Unencrypted HTTP Protocol',
      points: 15,
      explanation: 'Uses unencrypted HTTP instead of HTTPS, exposing traffic to interception or tampering.',
      evidence: `${url.protocol}//`,
    });
  }

  // Rule 2: Direct IP Address Host (+25)
  if (ipHost) {
    indicators.push({
      ruleNumber: 2,
      name: 'Direct IP Address Host',
      points: 25,
      explanation: 'Uses a numeric IP address rather than a registered domain name.',
      evidence: hostname,
    });
  }

  // Rule 3: User Credentials before @ in authority (+25)
  if (url.username || url.password) {
    const cred = url.username + (url.password ? ':***' : '');
    indicators.push({
      ruleNumber: 3,
      name: 'User Credentials in URL Authority',
      points: 25,
      explanation: `Embeds text before '@' in the authority. The actual destination host is "${hostname}".`,
      evidence: `${cred}@`,
    });
  }

  // Rule 4: Suspiciously long URL (>100 chars) (+15)
  if (url.href.length > 100) {
    indicators.push({
      ruleNumber: 4,
      name: 'Suspiciously Long URL Length',
      points: 15,
      explanation: 'Exceeds 100 characters, which can obscure the true destination in compact previews.',
      evidence: `${url.href.length} characters`,
    });
  }

  // Rule 5: Excessive subdomains (>= 3 subdomain levels) (+15)
  const labels = hostname.split('.');
  const subdomainCount = ipHost ? 0 : Math.max(0, labels.length - 2);
  if (!ipHost && subdomainCount >= 3) {
    indicators.push({
      ruleNumber: 5,
      name: 'Excessive Subdomain Levels',
      points: 15,
      explanation: `Contains ${subdomainCount} subdomain levels, sometimes used to mimic familiar brand names.`,
      evidence: hostname,
    });
  }

  // Rule 6: Known URL shortener (+20)
  const isShortener = KNOWN_SHORTENERS.some((s) => hostname === s || hostname.endsWith(`.${s}`));
  if (isShortener) {
    indicators.push({
      ruleNumber: 6,
      name: 'Known URL Shortener Service',
      points: 20,
      explanation: 'Masks the final landing address behind a shortening service.',
      evidence: hostname,
    });
  }

  // Rule 7: Sensitive keywords in subdomain or path (+20)
  const subLabels = ipHost ? [] : labels.slice(0, Math.max(0, labels.length - 2));
  const pathTokens = tokenize(url.pathname);
  const matchedWords = SENSITIVE_KEYWORDS.filter(
    (w) =>
      subLabels.some((lbl) => lbl.split(/[^a-z0-9]+/).includes(w)) ||
      pathTokens.includes(w)
  );
  if (matchedWords.length > 0) {
    indicators.push({
      ruleNumber: 7,
      name: 'Sensitive Keywords in Path or Host',
      points: 20,
      explanation: 'Contains authentication or lure-associated keywords. Contextual indicator only—requires domain verification.',
      evidence: matchedWords.slice(0, 4).join(', '),
    });
  }

  // Rule 8: Risky query parameters (+15)
  const params = Array.from(url.searchParams.entries());
  const riskyParams = params.filter(([k, v]) => {
    const kLow = k.toLowerCase();
    const kTok = tokenize(k);
    const vTok = tokenize(v);
    const keyHit = SENSITIVE_QUERY_KEYS.some(
      (sk) => kLow === sk || kTok.includes(sk) || sk.split('_').every((p) => kTok.includes(p))
    );
    const valHit = SENSITIVE_KEYWORDS.some((sw) => vTok.includes(sw)) || /^https?:\/\//i.test(v);
    return keyHit || valHit;
  });
  if (riskyParams.length > 0) {
    indicators.push({
      ruleNumber: 8,
      name: 'Sensitive Query Parameter Patterns',
      points: 15,
      explanation: 'Contains query keys associated with tokens, redirection, or sensitive actions.',
      evidence: riskyParams.map(([k]) => k).slice(0, 3).join(', '),
    });
  }

  // Rule 9: Punycode internationalized domain (xn--) (+25)
  if (labels.some((l) => l.startsWith('xn--'))) {
    indicators.push({
      ruleNumber: 9,
      name: 'Punycode Internationalized Domain (IDN)',
      points: 25,
      explanation: 'Contains "xn--" label. Legitimate for non-Latin scripts, but also usable in lookalike homograph attacks.',
      evidence: hostname,
    });
  }

  // Rule 10: Non-standard network port (+15)
  const explicitPort = url.port;
  const isNonStandard = Boolean(explicitPort && explicitPort !== (isHttps ? '443' : '80'));
  if (isNonStandard) {
    indicators.push({
      ruleNumber: 10,
      name: 'Non-Standard Network Port',
      points: 15,
      explanation: `Specifies port :${explicitPort} instead of default ${isHttps ? 'HTTPS (443)' : 'HTTP (80)'}. Contextual indicator only.`,
      evidence: `:${explicitPort}`,
    });
  }

  const score = Math.min(100, indicators.reduce((sum, i) => sum + i.points, 0));
  const level: 'Low' | 'Medium' | 'High' = score >= 60 ? 'High' : score >= 30 ? 'Medium' : 'Low';

  const summary =
    indicators.length === 0
      ? 'No obvious suspicious patterns detected'
      : level === 'High'
        ? `${indicators.length} structural indicator(s) triggered. Elevated caution advised.`
        : level === 'Medium'
          ? `${indicators.length} structural indicator(s) triggered. Verify destination independently.`
          : `${indicators.length} low-severity indicator(s) noted.`;

  return {
    isValid: true,
    normalizedUrl: url.href,
    hostname,
    protocol: url.protocol,
    port: explicitPort || (isHttps ? '443 (default)' : '80 (default)'),
    score,
    level,
    indicators,
    summary,
  };
}
