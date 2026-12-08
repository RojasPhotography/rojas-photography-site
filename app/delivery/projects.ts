// Client delivery pages, served at rojasphotography.net/delivery/<slug>.
// To add a new delivery: copy the LYKAS entry, give it a new slug, and replace the content.
// These pages are hidden from search engines (noindex + robots.txt) and are not in the sitemap.

export type Video = { tag: string; name: string; len: string; url: string };
export type PlanWeek = { week: string; v: string[]; where: string; why: string; cap: string };
export type Step = { t: string; lead?: boolean; adds: string; does: string; get: string };

export type Delivery = {
  client: string;
  company: string;
  project: string;
  delivered: string;
  lede: string;
  studio: { name: string; people: string; email: string; phone: string; site: string };
  videos: Video[];
  plan: PlanWeek[];
  linkNotes?: { mark: string; text: string }[];
  tips: { t: string; d: string }[];
  steps: Step[];
};

const STUDIO = {
  name: 'Rojas Photography',
  people: 'Alfonso and Niomi',
  email: 'alfonso@rojasphotography.net',
  phone: '209-380-3727',
  site: 'rojasphotography.net',
};

export const deliveries: Record<string, Delivery> = {
  lykas: {
    client: 'Dave',
    company: 'LYKAS',
    project: 'LYKAS Why Video',
    delivered: '12/7/2026',
    lede: 'Dave, thank you for trusting us with your story. One shoot is now six videos you can use for months. Below is everything you need: where each one goes, when to post it, and what to say.',
    studio: STUDIO,
    videos: [
      { tag: 'Full', name: 'Why Video', len: '69s', url: 'https://drive.google.com/file/d/101uhHUjOCMALZjxYYTbIWUnI0QyvLjoJ/view?usp=drive_link' },
      { tag: 'A', name: 'Why People Put It Off', len: '35s', url: 'https://drive.google.com/file/d/1JX9LLjk0SpOrowtZ5q5xxQ3Xb7xoK_Ue/view?usp=drive_link' },
      { tag: 'B', name: 'Love You Kasey', len: '38s', url: 'https://drive.google.com/file/d/1AfXldxLH_8zsZpOUCcMqp-AIVK_avIKq/view?usp=drive_link' },
      { tag: 'C', name: 'Under an Hour', len: '25s', url: 'https://drive.google.com/file/d/1cX41T8I8f3ITO6eS_Xo9SgNoNgwHxKlB/view?usp=drive_link' },
      { tag: 'D', name: 'Better Than Nothing', len: '29s', url: 'https://drive.google.com/file/d/11m_tXotu_E8rBkpn8KULnCMc8rpADAWr/view?usp=drive_link' },
      { tag: 'E', name: 'What LYKAS Means', len: '13s', url: 'https://drive.google.com/file/d/1QrS5rfzTjlGrcCb98HFRw58HD_EVZVuJ/view?usp=drive_link' },
    ],
    plan: [
      { week: 'Week 1', v: ['Full', 'B'], where: 'Full video on your website homepage and YouTube. Love You Kasey on Facebook, Instagram, LinkedIn, and your About page.', why: 'Lead with your why. Pin Love You Kasey to the top of your Facebook page.', cap: 'LYKAS stands for Love You Kasey. Kasey was my mom. Her plan saved our family time and money, and it made her wishes clear when we needed it most. I started LYKAS so your family can have that same gift. [your website link]' },
      { week: 'Week 2', v: ['A'], where: 'Facebook, Instagram and LinkedIn', why: 'Speaks to everyone who keeps meaning to get to it.', cap: 'Most of us know we need an estate plan. Most of us still don\'t have one. It feels like a big project for someday. It doesn\'t have to be. With LYKAS you fill out your own plan at home, at a price that makes sense, in under an hour. Start yours today: [your website link]' },
      { week: 'Week 3', v: ['E'], where: 'Facebook, Instagram and LinkedIn', why: 'A quick curiosity post that sends people back to Love You Kasey.', cap: 'Ever wonder what LYKAS stands for? Here\'s the short answer. The full story is here: [link to your Love You Kasey post]' },
      { week: 'Week 4', v: ['C'], where: 'Facebook, Instagram and LinkedIn', why: 'The fastest version of the message, for people scrolling quickly.', cap: 'Your estate plan, done in under an hour. From home, at a price that won\'t make you wince. Start today: [your website link]' },
      { week: 'Week 5', v: ['D'], where: 'Facebook, Instagram and LinkedIn', why: 'A gentle nudge for people who have been thinking about it.', cap: 'Still thinking about your estate plan? You don\'t need a perfect plan today. You need a started one. Having something is better than nothing. Start yours here: [your website link]' },
    ],
    linkNotes: [
      { mark: '[your website link]', text: 'Replace this with the page where someone **starts their plan**, not your homepage. The caption tells people to start, so the link should take them right to the start button. If you don\'t have a separate start page, use your homepage, as long as the start button shows without scrolling.' },
      { mark: 'On Instagram', text: 'Links in Instagram captions can\'t be clicked. Put your **start page link in your bio**, then on Instagram end each caption with "Link in bio" instead of the link. For week 3, use "See the full story on our page" in place of the post link.' },
      { mark: '[link to your Love You Kasey post]', text: 'Used in week 3 only. After you post Love You Kasey in week 1, copy the link to that post (on Facebook, click the date under your name; on LinkedIn, click the three dots and choose Copy link to post) and paste it here.' },
    ],
    tips: [
      { t: 'Upload the video file', d: 'Facebook, Instagram, LinkedIn and YouTube show videos uploaded directly to more people than a pasted link.' },
      { t: 'Always include one link', d: 'Send people to the page where they can start their plan, not just your homepage.' },
      { t: 'Give each one its week', d: 'One video a week works better than posting them all at once. Each gets its own moment.' },
    ],
    steps: [
      { t: 'Customer Success Story', lead: true, adds: 'Right now you tell the story. A customer who finished their plan shows how it ends: relief, clarity, and done in under an hour.', does: 'Proof from someone like them is what moves people who are still on the fence.', get: 'A filmed interview with one or two customers, made into a 60 to 90 second story video plus short clips.' },
      { t: 'Referral Partner Video', adds: 'Speaks to the pastors, advisors and groups who serve families, so they feel comfortable passing LYKAS along.', does: 'Warm introductions, with a video each partner is proud to share.', get: 'A 30 to 45 second partner video, co-branded end cards, and a one page partner sheet with a QR code. Can be filmed the same day as the success story.' },
      { t: 'Captions on every video', adds: 'Your message lands even when people scroll with the sound off.', does: 'More people watch to the end and click through.', get: 'Branded captions built into all six videos, plus caption files for YouTube and LinkedIn.' },
      { t: 'Custom thumbnails', adds: 'The first frame sets up the story before anyone presses play.', does: 'More clicks on YouTube, LinkedIn and email.', get: 'A thumbnail for each video with a strong frame and a few bold words.' },
      { t: 'Quote cards', adds: 'Keeps your most memorable lines in front of people between videos.', does: 'More touch points without filming anything new.', get: 'Three branded graphics with your photo, your logo, and lines like "Having something is better than nothing."' },
    ],
  },
};
