/**
 * Consolidated email templates for ArmchairFuturistLanding.
 *
 * Previously scattered across three shallow modules:
 *   assessment/email-templates.ts, lead-capture/email-templates.ts, contact/email-templates.ts
 *
 * All templates share the same base (buildEmailWrapper, EMAIL_BRAND, escapeHtml)
 * from @/lib/email-utils.
 */

import { buildEmailWrapper, EMAIL_BRAND, escapeHtml } from '@/lib/email-utils';
import { CALENDAR_URL, SITE_URL } from '@/lib/constants';
import { AUDIT_PRICE_LABEL, AUDIT_FIRST_FIX_LABEL, DIGITAL_IDENTITY_LABEL } from '@/lib/pricing';

// ── Assessment ────────────────────────────────────────────────────────

export interface AssessmentResultData {
  archetype: {
    name: string;
    slug: string;
    headline: string;
    diagnosis: string[];
    primaryCta: { label: string };
  };
  scores: { clarity: number; readiness: number; urgency: number };
  email: string;
}

function buildScoreRow(label: string, value: number, color: string): string {
  const barWidth = Math.max(value, 5);
  return `
    <tr>
      <td style="padding:6px 0;">
        <table width="100%" cellpadding="0" cellspacing="0" role="presentation">
          <tr>
            <td style="font-size:13px;font-weight:600;color:${EMAIL_BRAND.textColor};width:80px;">${label}</td>
            <td style="padding:0 12px;">
              <div style="background:#e5e7eb;border-radius:4px;height:10px;width:100%;">
                <div style="background:${color};border-radius:4px;height:10px;width:${barWidth}%;"></div>
              </div>
            </td>
            <td style="font-size:13px;font-weight:600;color:${EMAIL_BRAND.mutedColor};width:36px;text-align:right;">${value}%</td>
          </tr>
        </table>
      </td>
    </tr>`;
}

export function buildProspectResultEmail(data: AssessmentResultData): string {
  const { archetype, scores } = data;

  const bodyHtml = `
    <table width="100%" cellpadding="0" cellspacing="0" role="presentation">
      <tr>
        <td style="padding:0 0 16px;">
          <p style="margin:0 0 4px;font-size:12px;letter-spacing:1px;text-transform:;color:${EMAIL_BRAND.accentColor};font-weight:600;">Your Profile</p>
          <h2 style="margin:0 0 8px;font-size:22px;font-weight:700;color:${EMAIL_BRAND.textColor};">${escapeHtml(archetype.name)}</h2>
          <p style="margin:0;font-size:16px;color:${EMAIL_BRAND.mutedColor};line-height:1.5;">${escapeHtml(archetype.headline)}</p>
        </td>
      </tr>
      <tr>
        <td style="padding:16px 0 24px;">
          <table width="100%" cellpadding="0" cellspacing="0" role="presentation">
            ${buildScoreRow('Clarity', scores.clarity, '#296ef9')}
            ${buildScoreRow('Readiness', scores.readiness, '#10b981' /* semantic-success */)}
            ${buildScoreRow('Urgency', scores.urgency, '#f59e0b' /* semantic-warning */)}
          </table>
        </td>
      </tr>
      <tr>
        <td style="padding:0 0 24px;">
          <p style="margin:0 0 4px;font-size:12px;letter-spacing:1px;text-transform:;color:${EMAIL_BRAND.accentColor};font-weight:600;">What this means</p>
          ${archetype.diagnosis.map(p => `<p style="margin:8px 0;font-size:15px;line-height:1.6;color:${EMAIL_BRAND.textColor};">${p}</p>`).join('')}
        </td>
      </tr>
      <tr>
        <td style="padding:8px 0 0;text-align:center;">
          <p style="margin:0 0 16px;font-size:15px;color:${EMAIL_BRAND.mutedColor};">Based on your results, here is what I would recommend:</p>
          <a href="${EMAIL_BRAND.calendarUrl}" style="display:inline-block;padding:14px 32px;background:${EMAIL_BRAND.brandColor};color:#ffffff;font-size:16px;font-weight:700;text-decoration:none;border-radius:6px;">Book a Free Strategy Call</a>
          <p style="margin:16px 0 0;font-size:13px;color:${EMAIL_BRAND.mutedColor};">30 minutes. No pitch. We talk through your specific situation based on what your answers told me.</p>
        </td>
      </tr>`;

  return buildEmailWrapper({
    headerTitle: 'Your AI Readiness Results',
    bodyHtml,
    footerHtml: `
      <p style="margin:0;font-size:12px;color:${EMAIL_BRAND.mutedColor};">Alex Myers / The Armchair Futurist</p>
      <p style="margin:4px 0 0;font-size:12px;color:${EMAIL_BRAND.mutedColor};">
        <a href="https://thearmchairfuturist.com" style="color:${EMAIL_BRAND.accentColor};text-decoration:none;">thearmchairfuturist.com</a>
      </p>`,
  });
}

export function buildAlexNotificationEmail(data: AssessmentResultData): string {
  const { archetype, scores, email } = data;

  const bodyHtml = `
    <table width="100%" cellpadding="0" cellspacing="0" role="presentation">
      <tr><td style="padding:8px 0;font-size:14px;color:${EMAIL_BRAND.mutedColor};width:100px;">Email</td><td style="padding:8px 0;font-size:14px;font-weight:600;">${escapeHtml(email)}</td></tr>
      <tr><td style="padding:8px 0;font-size:14px;color:${EMAIL_BRAND.mutedColor};">Archetype</td><td style="padding:8px 0;font-size:14px;font-weight:600;">${escapeHtml(archetype.name)} (${escapeHtml(archetype.slug)})</td></tr>
      <tr><td style="padding:8px 0;font-size:14px;color:${EMAIL_BRAND.mutedColor};">Clarity</td><td style="padding:8px 0;font-size:14px;font-weight:600;">${scores.clarity}%</td></tr>
      <tr><td style="padding:8px 0;font-size:14px;color:${EMAIL_BRAND.mutedColor};">Readiness</td><td style="padding:8px 0;font-size:14px;font-weight:600;">${scores.readiness}%</td></tr>
      <tr><td style="padding:8px 0;font-size:14px;color:${EMAIL_BRAND.mutedColor};">Urgency</td><td style="padding:8px 0;font-size:14px;font-weight:600;">${scores.urgency}%</td></tr>
      <tr><td style="padding:8px 0;font-size:14px;color:${EMAIL_BRAND.mutedColor};">Recommended</td><td style="padding:8px 0;font-size:14px;font-weight:600;">${escapeHtml(archetype.primaryCta.label)}</td></tr>
    </table>
    <table width="100%" cellpadding="0" cellspacing="0" role="presentation" style="margin-top:24px;">
      <tr>
        <td style="padding:0;">
          <p style="margin:0 0 4px;font-size:12px;letter-spacing:1px;text-transform:;color:${EMAIL_BRAND.accentColor};font-weight:600;">Pre-call context</p>
          <p style="margin:8px 0;font-size:14px;line-height:1.6;color:${EMAIL_BRAND.textColor};">${escapeHtml(archetype.diagnosis[0] || '')}</p>
        </td>
      </tr>
    </table>`;

  return buildEmailWrapper({
    headerTitle: 'New Assessment Lead',
    bodyHtml,
    footerHtml: `<p style="margin:0;font-size:12px;color:${EMAIL_BRAND.mutedColor};">Sent from thearmchairfuturist.com assessment</p>`,
  });
}

// ── Lead Capture ──────────────────────────────────────────────────────

export interface LeadProspectData {
  displayName: string;
}

export interface LeadNotificationData {
  name: string;
  email: string;
  source: string;
}

export function buildLeadProspectEmail(data: LeadProspectData): string {
  const displayNameHtml = escapeHtml(data.displayName);

  const bodyHtml = `
    <p style="margin:0 0 16px;font-size:16px;line-height:1.6;">I help leaders stop chasing AI tools and start building systems that actually work. Here's where to start:</p>
    <table width="100%" cellpadding="0" cellspacing="0" role="presentation" style="margin:24px 0;">
      <tr>
        <td style="padding:16px;background:#f0f7ff;border-radius:8px;">
          <p style="margin:0;font-weight:700;font-size:16px;">Step 1: Take the Free AI Readiness Assessment</p>
          <p style="margin:8px 0 0;font-size:14px;color:${EMAIL_BRAND.mutedColor};line-height:1.5;">3 minutes. You'll get your personalized profile, clarity score, and a recommended next step, no pitch.</p>
        </td>
      </tr>
    </table>
    <a href="https://thearmchairfuturist.com/assessment" style="display:inline-block;padding:14px 32px;background:${EMAIL_BRAND.brandColor};color:#ffffff;font-size:16px;font-weight:700;text-decoration:none;border-radius:6px;">Take the Free Assessment →</a>
    <table width="100%" cellpadding="0" cellspacing="0" role="presentation" style="margin:24px 0;">
      <tr>
        <td style="padding:16px;background:#f0f7ff;border-radius:8px;">
          <p style="margin:0;font-weight:700;font-size:16px;">Step 2: Book a Free Strategy Call</p>
          <p style="margin:8px 0 0;font-size:14px;color:${EMAIL_BRAND.mutedColor};line-height:1.5;">15 minutes. We'll look at your specific situation and find the change worth making first. No pitch, no pressure.</p>
        </td>
      </tr>
    </table>
    <a href="${EMAIL_BRAND.calendarUrl}" style="display:inline-block;padding:14px 32px;background:${EMAIL_BRAND.accentColor};color:#ffffff;font-size:16px;font-weight:700;text-decoration:none;border-radius:6px;">Book Your Free Call →</a>
    <hr style="margin:32px 0;border:none;border-top:1px solid #e5e7eb;" />
    <p style="margin:0;font-size:14px;color:${EMAIL_BRAND.mutedColor};line-height:1.6;">Quick question: what's the biggest AI challenge you're facing right now? Hit reply and tell me, I read every response personally.</p>`;

  return buildEmailWrapper({
    headerTitle: `Thanks for signing up, ${displayNameHtml}`,
    bodyHtml,
    footerHtml: `
      <p style="margin:0;font-size:12px;color:#9ca3af;">Alex Myers, The Armchair Futurist, <a href="https://thearmchairfuturist.com" style="color:${EMAIL_BRAND.accentColor};text-decoration:none;">thearmchairfuturist.com</a></p>
      <p style="margin:4px 0 0;font-size:11px;color:#9ca3af;">If you didn't sign up for this, you can safely ignore this email.</p>`,
  });
}

export function buildPermissionChecklistEmail(): string {
  const items = [
    "List every tool your agents can touch. If you cannot list it, you cannot revoke it.",
    "Named accounts only. Never a shared password.",
    "Read before write. Draft before send. You approve exceptions, not everything.",
    "Least privilege, time-boxed, logged. Keys expire by default.",
    "One kill switch you have actually tested.",
  ];
  const bodyHtml = `<ol style="margin:0 0 24px;padding-left:20px;font-size:16px;line-height:1.7;">${items.map((i) => `<li>${i}</li>`).join("")}</ol>
    <p style="margin:0 0 16px;font-size:16px;line-height:1.6;">Want me to check yours? The audit starts here: <a href="https://thearmchairfuturist.com/audit">thearmchairfuturist.com/audit</a></p>`;
  return buildEmailWrapper({
    headerTitle: "Your 5-point permission checklist",
    bodyHtml,
    footerHtml: `<p style="margin:0;font-size:11px;color:#9ca3af;">You asked for this on thearmchairfuturist.com. No newsletter, no drip. Ignore if it was not you.</p>`,
  });
}

export function buildLeadNotificationEmail(data: LeadNotificationData): string {
  const nameHtml = escapeHtml(data.name);
  const emailHtml = escapeHtml(data.email);
  const sourceHtml = escapeHtml(data.source);

  const bodyHtml = `
    <table width="100%" cellpadding="0" cellspacing="0" role="presentation">
      <tr><td style="padding:8px 0;font-size:14px;color:${EMAIL_BRAND.mutedColor};width:80px;">Name</td><td style="padding:8px 0;font-size:14px;font-weight:600;">${nameHtml}</td></tr>
      <tr><td style="padding:8px 0;font-size:14px;color:${EMAIL_BRAND.mutedColor};">Email</td><td style="padding:8px 0;font-size:14px;font-weight:600;">${emailHtml}</td></tr>
      <tr><td style="padding:8px 0;font-size:14px;color:${EMAIL_BRAND.mutedColor};">Source</td><td style="padding:8px 0;font-size:14px;font-weight:600;">${sourceHtml}</td></tr>
      <tr><td style="padding:8px 0;font-size:14px;color:${EMAIL_BRAND.mutedColor};">Time</td><td style="padding:8px 0;font-size:14px;font-weight:600;">${new Date().toLocaleString()}</td></tr>
    </table>
    <p style="margin:16px 0 0;padding:12px;background:#fef3c7;border-radius:6px;font-size:13px;color:#92400e;">
      <strong>Action:</strong> Send a personal follow-up within 24 hours. They've opted in, warm lead.
    </p>`;

  return buildEmailWrapper({
    headerTitle: 'New Lead Captured',
    bodyHtml,
  });
}

// ── Contact ───────────────────────────────────────────────────────────

export interface ContactSubmissionData {
  name: string;
  email: string;
  message: string;
}

export interface ContactAutoReplyData {
  name: string;
}

export function buildContactNotificationEmail(data: ContactSubmissionData): string {
  const nameHtml = escapeHtml(data.name);
  const emailHtml = escapeHtml(data.email);
  const messageHtml = escapeHtml(data.message);

  const bodyHtml = `
    <table width="100%" cellpadding="0" cellspacing="0" role="presentation">
      <tr><td style="padding:10px 0;font-size:14px;color:${EMAIL_BRAND.mutedColor};width:100px;border-bottom:1px solid #e5e7eb;vertical-align:top;">Name</td><td style="padding:10px 0;font-size:14px;font-weight:600;border-bottom:1px solid #e5e7eb;">${nameHtml}</td></tr>
      <tr><td style="padding:10px 0;font-size:14px;color:${EMAIL_BRAND.mutedColor};border-bottom:1px solid #e5e7eb;vertical-align:top;">Email</td><td style="padding:10px 0;font-size:14px;font-weight:600;border-bottom:1px solid #e5e7eb;">${emailHtml}</td></tr>
      <tr><td style="padding:10px 0;font-size:14px;color:${EMAIL_BRAND.mutedColor};vertical-align:top;border-bottom:1px solid #e5e7eb;">Message</td><td style="padding:10px 0;font-size:14px;white-space:pre-wrap;border-bottom:1px solid #e5e7eb;">${messageHtml}</td></tr>
    </table>
    <p style="margin:16px 0 0;font-size:12px;color:${EMAIL_BRAND.mutedColor};">Submitted at: ${new Date().toLocaleString()}</p>`;

  return buildEmailWrapper({
    headerTitle: 'New Contact Form Submission',
    bodyHtml,
  });
}

export function buildContactAutoReplyEmail(data: ContactAutoReplyData): string {
  const nameHtml = escapeHtml(data.name);

  const bodyHtml = `
    <p style="margin:0 0 16px;font-size:16px;line-height:1.6;color:${EMAIL_BRAND.textColor};">
      Thanks for reaching out, ${nameHtml}! I've received your message and will get back to you as soon as possible, usually within 24 hours.
    </p>
    <p style="margin:0 0 24px;font-size:16px;line-height:1.6;color:${EMAIL_BRAND.textColor};">
      In the meantime, feel free to book a free strategy call if you'd like to speed things up:
    </p>
    <a href="${EMAIL_BRAND.calendarUrl}" style="display:inline-block;padding:14px 32px;background:${EMAIL_BRAND.brandColor};color:#ffffff;font-size:16px;font-weight:700;text-decoration:none;border-radius:6px;">Book a Free Strategy Call</a>`;

  return buildEmailWrapper({
    headerTitle: 'Thanks for reaching out',
    bodyHtml,
  });
}

// ── Assessment nurture ladder (Plan 008) ──────────────────────────────
// Day 0 = buildProspectResultEmail (sent by the submit route).
// Day 2 / Day 6 templates below are sent from a scheduled job (cron or
// Resend Broadcasts, key setup owned by Alex, see plans/008 Phase A3).

export function buildAuditOfferEmail(data: { archetypeName: string }): string {
  const archetypeHtml = escapeHtml(data.archetypeName);
  const bodyHtml = `
    <p style="margin:0 0 16px;font-size:16px;line-height:1.6;color:${EMAIL_BRAND.textColor};">
      Your assessment put you in "${archetypeHtml}". The profile is the map. Here is the route.
    </p>
    <p style="margin:0 0 16px;font-size:16px;line-height:1.6;color:${EMAIL_BRAND.textColor};">
      The AI Roadmap Audit is a 90-minute working session on your actual workflows: what to automate,
      what to buy, what to build, in what order, scored against current-generation agents and tooling.
      You leave with a written report and a video walkthrough, ranked by time saved and revenue impact.
    </p>
    <p style="margin:0 0 24px;font-size:16px;line-height:1.6;color:${EMAIL_BRAND.textColor};">
      The blueprint is yours to keep. Implement it yourself, hand it to anyone you trust, or do it with me.
    </p>
    <a href="${SITE_URL}/audit" style="display:inline-block;padding:14px 32px;background:${EMAIL_BRAND.brandColor};color:#ffffff;font-size:16px;font-weight:700;text-decoration:none;border-radius:6px;">Start the Roadmap Audit, ${AUDIT_PRICE_LABEL}</a>
    <p style="margin:16px 0 0;font-size:13px;color:${EMAIL_BRAND.mutedColor};">
      Or ${AUDIT_FIRST_FIX_LABEL} with your first workflow fixed live, credited toward going monthly or a build within 30 days.
    </p>`;

  return buildEmailWrapper({
    headerTitle: 'From profile to roadmap',
    bodyHtml,
  });
}

export function buildProgramInvitationEmail(data: { archetypeName: string }): string {
  const archetypeHtml = escapeHtml(data.archetypeName);
  const bodyHtml = `
    <p style="margin:0 0 16px;font-size:16px;line-height:1.6;color:${EMAIL_BRAND.textColor};">
      Two emails ago you took the assessment. One email ago I offered the Roadmap Audit.
    </p>
    <p style="margin:0 0 16px;font-size:16px;line-height:1.6;color:${EMAIL_BRAND.textColor};">
      If the audit showed you a blueprint worth executing, the AI Self-Sufficiency Program is where it
      gets built. Eight weeks. You ship a launched AI-powered service or brand, with 10–15 coaching
      sessions and async support the whole way. Most clients are self-sufficient by week 8, by the time we're done, my job no longer exists.
    </p>
    <p style="margin:0 0 24px;font-size:16px;line-height:1.6;color:${EMAIL_BRAND.textColor};">
      If you'd rather talk it through first, book a 15-minute call. No pitch. Just clarity.
    </p>
    <a href="${EMAIL_BRAND.calendarUrl}" style="display:inline-block;padding:14px 32px;background:${EMAIL_BRAND.brandColor};color:#ffffff;font-size:16px;font-weight:700;text-decoration:none;border-radius:6px;">Book a Free 15-Minute Call</a>
    <p style="margin:16px 0 0;font-size:13px;color:${EMAIL_BRAND.mutedColor};">
      Or start with the Roadmap Audit: <a href="${SITE_URL}/audit" style="color:${EMAIL_BRAND.brandColor};">${AUDIT_PRICE_LABEL}, report and video yours to keep</a>.
    </p>`;

  return buildEmailWrapper({
    headerTitle: 'The blueprint is yours. Now build it.',
    bodyHtml,
  });
}
// ── Audit intake emails (Plan 009 Phase B) ────────────────────────────

export interface AuditConfirmationEmailData {
  name: string;
  archetypeName?: string;
  biggestQuestion: string;
  availability: string;
  aiMaturity: string;
}

export function buildAuditConfirmationEmail(data: AuditConfirmationEmailData): string {
  const nameHtml = escapeHtml(data.name);
  const questionHtml = escapeHtml(data.biggestQuestion);
  const archetypeLine = data.archetypeName
    ? `<p style="margin:0 0 16px;font-size:16px;line-height:1.6;color:${EMAIL_BRAND.textColor};">Your profile: ${escapeHtml(data.archetypeName)}. The Audit reads as the next step from exactly where you stand.</p>`
    : '';

  // Honest routing: chat/unsure maturity may fit a session pack better. Say so.
  const screener = data.aiMaturity === 'chat' || data.aiMaturity === 'unsure'
    ? `<p style="margin:0 0 16px;font-size:16px;line-height:1.6;color:${EMAIL_BRAND.textColor};">One honest note: based on where you said AI sits in your work today, a 1-on-1 guidance session may be the better first step than the full audit. Alex will say so on the call if that's true.</p>`
    : '';

  const bodyHtml = `
    <p style="margin:0 0 16px;font-size:16px;line-height:1.6;color:${EMAIL_BRAND.textColor};">
      ${nameHtml}, your briefing arrived. Here is what happens next.
    </p>
    ${archetypeLine}
    <p style="margin:0 0 16px;font-size:16px;line-height:1.6;color:${EMAIL_BRAND.textColor};">
      You asked: "${questionHtml}". Alex will come to the call with a current read on it, specifics, not a generic answer.
    </p>
    ${screener}
    <p style="margin:0 0 16px;font-size:16px;line-height:1.6;color:${EMAIL_BRAND.textColor};">
      Next step: book the 15-minute fit call. Alex answers your question, checks the audit is the right move, and if it is, you get the payment link there. The 15 minutes are free either way.
    </p>
    <a href="${EMAIL_BRAND.calendarUrl}" style="display:inline-block;padding:14px 32px;background:${EMAIL_BRAND.brandColor};color:#ffffff;font-size:16px;font-weight:700;text-decoration:none;border-radius:6px;">Book the 15-minute fit call</a>
    <p style="margin:24px 0 8px;font-size:16px;line-height:1.6;color:${EMAIL_BRAND.textColor};">
      The audit: 90 minutes on your actual workflows, a scored roadmap ranked by time saved and revenue impact, written report plus video walkthrough. ${AUDIT_PRICE_LABEL}, or ${AUDIT_FIRST_FIX_LABEL} with first fix credited.
    </p>
    <p style="margin:0 0 24px;font-size:16px;line-height:1.6;color:${EMAIL_BRAND.textColor};">
      The guarantee: if the audit doesn't map at least three concrete, ranked actions for your business, you don't pay.
    </p>
    <p style="margin:0;font-size:14px;color:${EMAIL_BRAND.mutedColor};">
      Your availability: ${escapeHtml(data.availability)}. If none of the calendar times work, reply to this email with two windows that do.
    </p>`;

  return buildEmailWrapper({
    headerTitle: 'Your briefing is in',
    bodyHtml,
  });
}

export function buildAuditLeadNotificationEmail(data: {
  name: string;
  email: string;
  archetypeName?: string;
  intake: Record<string, string>;
}): string {
  const rows = Object.entries(data.intake)
    .map(([k, v]) => `<tr><td style="padding:8px 0;font-size:13px;color:${EMAIL_BRAND.mutedColor};border-bottom:1px solid #e5e7eb;vertical-align:top;width:160px;">${escapeHtml(k)}</td><td style="padding:8px 0;font-size:14px;border-bottom:1px solid #e5e7eb;white-space:pre-wrap;">${escapeHtml(String(v))}</td></tr>`)
    .join('');

  const bodyHtml = `
    <p style="margin:0 0 16px;font-size:16px;line-height:1.6;color:${EMAIL_BRAND.textColor};">
      New audit intake. Run the sales-prep prompt on this case before the fit call.
    </p>
    <p style="margin:0 0 8px;font-size:14px;font-weight:600;color:${EMAIL_BRAND.textColor};">${escapeHtml(data.name)} &lt;${escapeHtml(data.email)}&gt;</p>
    ${data.archetypeName ? `<p style="margin:0 0 16px;font-size:13px;color:${EMAIL_BRAND.mutedColor};">Archetype: ${escapeHtml(data.archetypeName)}</p>` : ''}
    <table width="100%" cellpadding="0" cellspacing="0" role="presentation">${rows}</table>`;

  return buildEmailWrapper({
    headerTitle: 'New Audit Intake',
    bodyHtml,
  });
}
// ── Identity intake emails (Plan 010) ─────────────────────────────────

export interface IdentityConfirmationEmailData {
  name: string;
  headline: string;
  scope: string;
}

export function buildIdentityConfirmationEmail(data: IdentityConfirmationEmailData): string {
  const nameHtml = escapeHtml(data.name);
  const scopeLine = data.scope === 'organization'
    ? 'For an organization page, Alex will confirm the team structure before the build starts.'
    : 'Your page is built around your target role, not a generic template.';

  const bodyHtml = `
    <p style="margin:0 0 16px;font-size:16px;line-height:1.6;color:${EMAIL_BRAND.textColor};">
      ${nameHtml}, your intake is in. Here is exactly what happens next.
    </p>
    <p style="margin:0 0 12px;font-size:16px;line-height:1.6;color:${EMAIL_BRAND.textColor};">
      1. Alex reviews your links and confirms the fit (usually same day).
    </p>
    <p style="margin:0 0 12px;font-size:16px;line-height:1.6;color:${EMAIL_BRAND.textColor};">
      2. You get a payment request. ${DIGITAL_IDENTITY_LABEL}, one-time. No subscription.
    </p>
    <p style="margin:0 0 12px;font-size:16px;line-height:1.6;color:${EMAIL_BRAND.textColor};">
      3. Your page is built and delivered in 2–4 days with a handoff doc. You own the code and content.
    </p>
    <p style="margin:0 0 16px;font-size:16px;line-height:1.6;color:${EMAIL_BRAND.textColor};">
      ${scopeLine}
    </p>
    <p style="margin:0;font-size:14px;color:${EMAIL_BRAND.mutedColor};">
      Questions in the meantime? Reply to this email, it goes straight to Alex.
    </p>`;

  return buildEmailWrapper({
    headerTitle: 'Digital identity intake received',
    bodyHtml,
  });
}

export function buildIdentityLeadNotificationEmail(data: {
  name: string;
  email: string;
  intake: Record<string, string>;
}): string {
  const rows = Object.entries(data.intake)
    .map(([k, v]) => `<tr><td style="padding:8px 0;font-size:13px;color:${EMAIL_BRAND.mutedColor};border-bottom:1px solid #e5e7eb;vertical-align:top;width:160px;">${escapeHtml(k)}</td><td style="padding:8px 0;font-size:14px;border-bottom:1px solid #e5e7eb;white-space:pre-wrap;">${escapeHtml(String(v))}</td></tr>`)
    .join('');

  const bodyHtml = `
    <p style="margin:0 0 16px;font-size:16px;line-height:1.6;color:${EMAIL_BRAND.textColor};">
      New Digital Identity intake. Review the links, confirm fit, send the payment request, then build.
    </p>
    <p style="margin:0 0 8px;font-size:14px;font-weight:600;color:${EMAIL_BRAND.textColor};">${escapeHtml(data.name)} &lt;${escapeHtml(data.email)}&gt;</p>
    <table width="100%" cellpadding="0" cellspacing="0" role="presentation">${rows}</table>`;

  return buildEmailWrapper({
    headerTitle: 'New Digital Identity Intake',
    bodyHtml,
  });
}
// ── Day-3 nudge email (Plan 010 Phase C) ──────────────────────────────

export function buildNudgeEmail(data: { name: string; archetypeName: string }): string {
  const nameHtml = escapeHtml(data.name);
  const bodyHtml = `
    <p style="margin:0 0 16px;font-size:16px;line-height:1.6;color:${EMAIL_BRAND.textColor};">
      ${nameHtml}, you submitted your AI Roadmap Audit briefing a few days ago and the calendar is still open.
    </p>
    <p style="margin:0 0 16px;font-size:16px;line-height:1.6;color:${EMAIL_BRAND.textColor};">
      No pressure either way. If the timing changed, no action needed, this is the only reminder you'll get. If you're still in, grab a slot that works:
    </p>
    <a href="${EMAIL_BRAND.calendarUrl}" style="display:inline-block;padding:14px 32px;background:${EMAIL_BRAND.brandColor};color:#ffffff;font-size:16px;font-weight:700;text-decoration:none;border-radius:6px;">Book the 15-minute fit call</a>
    <p style="margin:16px 0 0;font-size:14px;color:${EMAIL_BRAND.mutedColor};">
      Your briefing and answers are saved, nothing to redo. (${escapeHtml(data.archetypeName)} profile)
    </p>`;

  return buildEmailWrapper({
    headerTitle: 'Still want the roadmap?',
    bodyHtml,
  });
}
