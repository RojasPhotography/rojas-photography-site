import AuditSignupForm from './AuditSignupForm';

export default function BoothPlaybookForm() {
  return (
    <AuditSignupForm
      endpoint="/api/headshot-booth-playbook"
      idPrefix="booth-playbook"
      buttonLabel="Send me the playbook"
      gaEvent="booth_playbook_signup"
      gaLabel="Headshot Booth Playbook"
      successText="Your playbook is on its way. Give it a minute, and check your promotions folder if you don't see it. Start with page 2."
    />
  );
}
