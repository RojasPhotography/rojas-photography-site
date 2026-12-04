import AuditSignupForm from '../components/AuditSignupForm';

export default function PerceptionAuditForm({ idPrefix = 'audit' }: { idPrefix?: string }) {
  return (
    <AuditSignupForm
      endpoint="/api/perception-audit"
      idPrefix={idPrefix}
      buttonLabel="Send me the audit"
      gaEvent="perception_audit_signup"
      gaLabel="Perception Audit"
      successText="The Perception Audit is on its way. Give it a minute, and check your promotions folder if you don't see it. Question 3 is the hard one."
    />
  );
}
