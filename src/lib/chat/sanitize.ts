/**
 * Shared sanitization logic for chat/voice responses
 *
 * Defense-in-depth filtering for public chatbot responses.
 * Prevents internal URLs, PII, and sensitive data from leaking.
 */

// =============================================================================
// Internal domains that must NEVER appear in public responses
// =============================================================================

const BLOCKED_DOMAIN_PATTERNS = [
  /internal\.volterra\.tech/gi,
  /app-eu1\.hubspot\.com/gi,
  /hubspot\.com\/contacts\/\d+/gi,
  /volterra\.slack\.com/gi,
  /slack\.com\/archives\//gi,
  /notion\.so/gi,
  /your-project-id\.supabase\.co/gi,
  /n8n\.srv\d+\.hstgr\.cloud/gi,
  /helix\.volterra/gi,
  /ampeco/gi,
];

// =============================================================================
// PII patterns to detect (triggers fallback, not inline redaction)
// =============================================================================

const PII_PATTERNS = [
  // Norwegian phone numbers (8 digits, various formats) - except support number
  /(?<!\d)(?!00\s*00\s*00\s*00)[4-9]\d{7}(?!\d)/g,
  /(?<!\d)(?!00 00 00 00)\+47\s*[4-9]\d{1,2}\s*\d{2}\s*\d{2}\s*\d{2}(?!\d)/g,
  // Email addresses - except allowed ones
  /(?!post@volterra\.example\.com)[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/gi,
  // HubSpot ticket IDs
  /ticket[_\-\s]*id[:\s]*\d+/gi,
  /hubspot[_\-\s]*id[:\s]*\d+/gi,
  /\b\d{12,15}\b/g, // Long numeric IDs (HubSpot format)
  // Norwegian personal IDs (11 digits)
  /\b\d{6}\s?\d{5}\b/g,
  // Street addresses with numbers
  /\b[A-ZÆØÅ][a-zæøå]+(?:gata|veien|vegen|gaten|gate|vei)\s+\d+[a-zA-Z]?\b/gi,
];

// =============================================================================
// Fallback messages (Norwegian)
// =============================================================================

export const FALLBACK_MESSAGES = {
  pii: "Jeg kan dessverre ikke svare på dette spørsmålet. Vennligst kontakt kundeservice på post@volterra.example.com eller fyll ut kontaktskjemaet på https://volterra.example.com/no/kontaktskjema",
  error:
    "Beklager, det oppstod en feil. Prøv igjen senere eller kontakt oss på post@volterra.example.com",
  voice_pii:
    "Jeg kan dessverre ikke svare på dette spørsmålet. Vennligst kontakt kundeservice på post@volterra.example.com eller ring 00 00 00 00.",
  voice_error:
    "Beklager, det oppstod en teknisk feil. Kontakt kundeservice på post@volterra.example.com eller ring 00 00 00 00.",
};

// =============================================================================
// Detection functions
// =============================================================================

/**
 * Check if text contains blocked internal content
 */
export function containsBlockedContent(text: string): boolean {
  for (const pattern of BLOCKED_DOMAIN_PATTERNS) {
    pattern.lastIndex = 0; // Reset regex state
    if (pattern.test(text)) {
      return true;
    }
  }
  return false;
}

/**
 * Check if text contains potential PII leakage
 */
export function containsPotentialPII(text: string): boolean {
  for (const pattern of PII_PATTERNS) {
    pattern.lastIndex = 0;
    const matches = text.match(pattern);
    if (matches && matches.length > 0) {
      // Filter out false positives (allowed patterns, years, etc.)
      const realMatches = matches.filter((m) => {
        // Skip years (1900-2099)
        if (/^(19|20)\d{2}$/.test(m)) return false;
        // Skip small numbers that might be list items
        if (/^\d{1,4}$/.test(m)) return false;
        // Skip Volterra support number (various formats)
        if (/00\s*00\s*00\s*00/.test(m)) return false;
        // Skip Volterra email addresses (including partial matches)
        if (/@volterra\.example\.com$/i.test(m)) return false;
        return true;
      });
      if (realMatches.length > 0) {
        return true;
      }
    }
  }
  return false;
}

/**
 * Strip markdown links to blocked domains while keeping link text
 */
export function stripBlockedUrls(text: string): string {
  let result = text;

  // Strip markdown links [text](blocked-url) -> text
  result = result.replace(
    /\[([^\]]+)\]\(https?:\/\/[^)]*(?:internal\.volterra|hubspot\.com|slack\.com|notion\.so|supabase\.co|n8n\.srv)[^)]*\)/gi,
    "$1",
  );

  // Strip bare URLs
  for (const pattern of BLOCKED_DOMAIN_PATTERNS) {
    result = result.replace(
      new RegExp(`https?://[^\\s]*${pattern.source}[^\\s]*`, "gi"),
      "[lenke fjernet]",
    );
  }

  return result;
}

// =============================================================================
// Main sanitization function
// =============================================================================

export interface SanitizeResult {
  sanitized: string;
  hadIssues: boolean;
  issueType?: "blocked_domain" | "pii";
}

/**
 * Sanitize response text - returns sanitized text or fallback if PII detected
 */
export function sanitizeResponse(
  text: string,
  context: "chat" | "voice" = "chat",
): SanitizeResult {
  let sanitized = text;
  let hadIssues = false;
  let issueType: SanitizeResult["issueType"];

  // Check for blocked domains
  if (containsBlockedContent(sanitized)) {
    console.warn(
      `[${context.toUpperCase()} Safety] Blocked domain detected in response`,
    );
    sanitized = stripBlockedUrls(sanitized);
    hadIssues = true;
    issueType = "blocked_domain";
  }

  // Check for PII - if found, use fallback entirely
  if (containsPotentialPII(sanitized)) {
    console.warn(
      `[${context.toUpperCase()} Safety] Potential PII detected in response`,
    );
    return {
      sanitized:
        context === "voice"
          ? FALLBACK_MESSAGES.voice_pii
          : FALLBACK_MESSAGES.pii,
      hadIssues: true,
      issueType: "pii",
    };
  }

  return { sanitized, hadIssues, issueType };
}

// =============================================================================
// URL validation for allowed domains
// =============================================================================

const ALLOWED_DOMAINS = [
  "volterra.example.com",
  "www.volterra.example.com",
  "consumer.volterra.example.com",
];

/**
 * Check if a URL is from an allowed domain
 */
export function isAllowedUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return ALLOWED_DOMAINS.some(
      (domain) =>
        parsed.hostname === domain || parsed.hostname.endsWith(`.${domain}`),
    );
  } catch {
    return false;
  }
}
