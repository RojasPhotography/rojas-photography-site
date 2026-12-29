import AuditSignupForm from './AuditSignupForm';

export default function BoothTrafficForm() {
  return (
    <AuditSignupForm
      endpoint="/api/booth-traffic-playbook"
      idPrefix="booth-traffic"
      buttonLabel="Send me the playbook"
      gaEvent="booth_traffic_playbook_signup"
      gaLabel="Booth Traffic Playbook"
      successText="Your playbook is on its way. Give it a minute, and check your promotions folder if you don't see it."
    />
  );
}
