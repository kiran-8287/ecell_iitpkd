import businessPlanImage from '../assets/events/business-plan-expo-640.webp';
import businessPlanLarge from '../assets/events/business-plan-expo-1280.webp';
import hackathonImage from '../assets/events/hackathon-640.webp';
import hackathonLarge from '../assets/events/hackathon-1280.webp';

export const programmes = [
  {
    slug: 'start-tank',
    title: 'Start Tank',
    description: 'Present a startup idea to a live audience. Audience members use virtual currency to back their favourite pitches, and the idea with the most audience investment wins a prize.',
    photo: { placeholder: 'Student team pitching on stage with the audience or jury visible' },
  },
  {
    slug: 'startup-expo',
    title: 'Startup Expo',
    description: 'Startups showcase their innovations and meet potential investors and customers. The expo brings together teams from across India, including startups supported by other IIT E-Cells.',
    photo: { placeholder: 'Founder demonstrating a product at a Startup Expo booth' },
  },
  {
    slug: 'technical-hackathon',
    title: 'Technical Hackathon',
    format: '48-hour challenge',
    description: 'Work in a team to build a prototype or minimum viable product that addresses a technical problem.',
    photo: {
      src: hackathonImage,
      srcSet: `${hackathonImage} 640w, ${hackathonLarge} 1280w`,
      alt: 'Students collaborating at their laptops during the hackathon',
      placeholder: 'Student team building a prototype during the hackathon',
    },
  },
  {
    slug: 'ideathon',
    title: 'IdeaThon',
    format: '24-hour challenge',
    description: 'Turn a problem statement into a product plan and a strategy for keeping it viable in the market. Teams simulate running a startup and make business decisions as the challenge unfolds.',
    photo: { placeholder: 'Team sketching or presenting its idea during IdeaThon' },
  },
  {
    slug: 'techxpo',
    title: 'TechXpo',
    description: 'Students from different colleges exhibit technical projects and demonstrate what they built to visitors.',
    photo: { placeholder: 'Students demonstrating a technical project at their booth' },
  },
  {
    slug: 'business-plan-competition',
    title: 'Business Plan Competition',
    description: 'Develop a detailed business plan and pitch it to a jury.',
    photo: {
      src: businessPlanImage,
      srcSet: `${businessPlanImage} 640w, ${businessPlanLarge} 1280w`,
      alt: 'Participants seated around a table during a group discussion',
      placeholder: 'A team presenting its business plan to the jury',
    },
  },
  {
    slug: 'product-launch-challenge',
    title: 'Product Launch Challenge',
    description: 'Build a plan to launch a product. Teams work through branding, marketing and sales strategies.',
    photo: { placeholder: 'A team demonstrating its product or presenting its launch pitch' },
  },
  {
    slug: 'networking-dinners-and-industry-meetups',
    title: 'Networking Dinners & Industry Meetups',
    description: 'Invite-only networking sessions for selected participants, mentors and investors.',
    photo: { placeholder: 'Students, founders and mentors in conversation at a meetup' },
  },
  {
    slug: 'technical-and-entrepreneurial-workshops',
    title: 'Technical and Entrepreneurial Workshops',
    description: 'Build practical skills in technology, product design, digital marketing and financial modelling.',
    photo: { placeholder: 'A facilitator guiding students through hands-on work' },
  },
  {
    slug: 'mun',
    title: 'MUN',
    description: 'A nationwide Model United Nations event centred on entrepreneurship and the challenges involved in putting ideas into practice.',
    photo: { placeholder: 'Student delegates in a moderated committee session' },
  },
  {
    slug: 'live-trading-simulation',
    title: 'Live Trading Simulation',
    description: 'An interactive session where students learn how financial markets work through simulated trading.',
    photo: { placeholder: 'Participants reviewing a simulated market or discussing a trade' },
  },
  {
    slug: 'investment-game',
    title: 'Investment Game',
    description: 'Take on the role of an investor or entrepreneur and negotiate deals using real-time data in a simulation.',
    photo: { placeholder: 'Student teams discussing investment decisions around a table' },
  },
];

export const featuredProgrammes = ['start-tank', 'technical-hackathon', 'startup-expo'].map(
  (slug) => programmes.find((programme) => programme.slug === slug),
);

const programmeGraphics = {
  'start-tank': { kicker: 'Flagship Pitch', tag: 'Audience-backed pitch' },
  'startup-expo': { kicker: 'Venture Showcase', tag: 'Investor & founder expo' },
  'technical-hackathon': { kicker: 'Build Sprint', tag: '48-hour prototype challenge' },
  ideathon: { kicker: '24-Hour Sprint', tag: 'Strategy & product plan' },
  techxpo: { kicker: 'Project Exhibition', tag: 'Inter-college demos' },
  'business-plan-competition': { kicker: 'Venture Pitch', tag: 'Jury-evaluated plan' },
  'product-launch-challenge': { kicker: 'Go-To-Market', tag: 'Branding & launch strategy' },
  'networking-dinners-and-industry-meetups': { kicker: 'Invite-Only', tag: 'Founders & mentors' },
  'technical-and-entrepreneurial-workshops': { kicker: 'Skill Lab', tag: 'Hands-on sessions' },
  mun: { kicker: 'Policy & Debate', tag: 'Entrepreneurship committee' },
  'live-trading-simulation': { kicker: 'Market Sim', tag: 'Real-time trading desk' },
  'investment-game': { kicker: 'Deal Room', tag: 'Investor simulation' },
};

export function getProgrammeGraphic(programme, index, fallbackContext) {
  const base = programmeGraphics[programme?.slug] ?? {
    kicker: fallbackContext || 'Programme',
    tag: 'E-Cell IIT Palakkad',
  };
  const prefix = typeof index === 'number' && index >= 0
    ? `${String(index + 1).padStart(2, '0')} / `
    : '';
  return {
    kicker: `${prefix}${base.kicker}`,
    tag: base.tag,
  };
}

export const editionLabels = {
  upcoming: 'Upcoming',
  ongoing: 'In progress',
  past: 'Past event',
};

const dateTimeFormatter = new Intl.DateTimeFormat('en-IN', {
  timeZone: 'Asia/Kolkata',
  dateStyle: 'medium',
  timeStyle: 'short',
});

export function formatEventDate(date) {
  return `${dateTimeFormatter.format(new Date(date))} IST`;
}

function timestamp(value) {
  if (typeof value !== 'string' || !/(?:Z|[+-]\d{2}:\d{2})$/.test(value)) return NaN;
  return Date.parse(value);
}

function getRegistrationUrl(value) {
  if (typeof value !== 'string') return undefined;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' || url.protocol === 'http:' ? url.href : undefined;
  } catch {
    return undefined;
  }
}

// Add confirmed editions to their programme using timestamps with an explicit timezone offset.
export function getProgrammeEditions(programme, now = Date.now()) {
  return (programme.editions ?? []).flatMap((edition) => {
    const startTime = timestamp(edition.startsAt);
    const endTime = edition.endsAt == null ? startTime : timestamp(edition.endsAt);
    const registrationDeadline = timestamp(edition.registrationDeadline);
    if (typeof edition.slug !== 'string' || !edition.slug.trim()
      || !Number.isFinite(startTime) || !Number.isFinite(endTime) || endTime < startTime) return [];

    let status = 'ongoing';
    if (now < startTime) status = 'upcoming';
    if (now >= endTime) status = 'past';
    const registrationUrl = getRegistrationUrl(edition.registrationUrl);

    return [{
      ...edition,
      startTime,
      status,
      registrationUrl,
      registrationDeadline: Number.isFinite(registrationDeadline) ? edition.registrationDeadline : undefined,
      registrationOpen: Boolean(registrationUrl)
        && status !== 'past'
        && (edition.registrationDeadline == null || now <= registrationDeadline),
    }];
  });
}

export function getEventEditions(now = Date.now()) {
  const entries = programmes.flatMap((programme) => getProgrammeEditions(programme, now).map(
    (edition) => ({ programme, edition }),
  ));

  return {
    upcoming: entries.filter(({ edition }) => edition.status !== 'past')
      .sort((first, second) => first.edition.startTime - second.edition.startTime),
    past: entries.filter(({ edition }) => edition.status === 'past')
      .sort((first, second) => second.edition.startTime - first.edition.startTime),
  };
}

export function eventPath(programme, edition) {
  const path = `/events/${programme.slug}`;
  return edition ? `${path}?${new URLSearchParams({ edition: edition.slug })}` : path;
}
