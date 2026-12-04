import AuditSignupForm from './AuditSignupForm';

export default function FirstImpressionAuditForm({ idPrefix, placement }: { idPrefix: string; placement: 'homepage' | 'page' }) {
  return (
    <AuditSignupForm
      endpoint="/api/first-impression-audit"
      idPrefix={idPrefix}
      buttonLabel="Send me the audit"
      gaEvent="first_impression_audit_signup"
      gaLabel={`First Impression Audit (${placement})`}
      successText="The First Impression Audit is on its way. Give it a minute, and check your promotions folder if you don't see it. Pull up your website and LinkedIn when you sit down with it."
    />
  );
}
