/**
 * Hard-coded project metadata. Live raised/supporters come from Convex —
 * the snapshot here only seeds the UI when Convex isn't configured locally.
 */

export type DirectorCredits = {
  readonly theatre: ReadonlyArray<string>;
  readonly film: ReadonlyArray<string>;
  readonly television: ReadonlyArray<string>;
};

export type TimelineStatus = "complete" | "in-progress" | "upcoming";

export type TimelineStep = {
  readonly id: string;
  readonly when: string;
  readonly title: string;
  readonly description: string;
  readonly status: TimelineStatus;
};

export type ProjectVideo = {
  readonly title: string;
  readonly description: string;
};

export type ProjectMetadata = {
  readonly slug: string;
  readonly title: string;
  readonly tagline: string;
  readonly creator: string;
  readonly genre: string;
  readonly scope: string;
  readonly seekingFundingFor: string;
  readonly goalGbp: number;
  readonly description: string;
  readonly creatorBio: string;
  readonly creatorTraining: string;
  readonly creatorCredits: DirectorCredits;
  readonly subjectQuote: { readonly text: string; readonly attribution: string };
  readonly subjectStory: ReadonlyArray<string>;
  readonly fundingPromise: string;
  readonly creditPromise: string;
  readonly timeline: ReadonlyArray<TimelineStep>;
  readonly trailer: ProjectVideo;
  readonly fundraisingVideo: ProjectVideo;
  readonly social: {
    readonly instagram: string;
    readonly facebook: string;
    readonly contactEmail: string;
  };
  /** Snapshot fallback when Convex live data is unavailable. */
  readonly snapshot: {
    readonly raisedGbp: number;
    readonly supporters: number;
  };
};

export const PROJECT: ProjectMetadata = {
  slug: "discomfort-zone",
  title: "Discomfort Zone",
  tagline:
    "An observational documentary about Ricky Banner, a former Sergeant in the Irish Guards, who turned trauma from life-changing injuries and personal loss into a mission to support men's mental health.",
  creator: "James Bowers",
  genre: "Documentary",
  scope: "Feature",
  seekingFundingFor: "Production",
  goalGbp: 20000,
  description:
    "Ricky Banner, a former Sergeant in the Irish Guards, sustained life-changing injuries from stepping on an IED in Afghanistan. Enduring personal loss, and witnessing the devastating impact of family and fellow soldier's suicides on his mental health, Ricky set up Discomfort Zone, where he now leads free outdoor programs in Snowdonia, supporting men's mental health issues and challenging the stigma.",
  creatorBio:
    "Mental health issues affect millions of people in the UK, including myself. I have been on a long, and continuing journey of learning and re-assessment. For these reasons I feel that I connect with the amazing vision that Ricky Banner has with Discomfort Zone. Hearing Ricky's story, having met the man, I had no doubt that I wanted to try and do something to help get his message and idea into the public domain. I feel what Discomfort Zone offers to mental health sufferers is unparalleled, and I will do what I can in making this documentary a reality. It's a privilege to know Ricky and to be able to support and promote what he is trying to achieve with Discomfort Zone.",
  creatorTraining:
    "Trained at the London Academy of Music and Dramatic Art.",
  creatorCredits: {
    theatre: [
      "The Cherry Orchard, Harrogate Theatre",
      "Having A Ball, Harrogate Theatre",
      "On the Road to Jerusalem, New End Theatre",
      "Crash, UK Tour",
      "Rupert Street Lonely Hearts Club, UK Tour, Donmar Warehouse, Criterion West End",
    ],
    film: [
      "Let Him Have It",
      "Young Soul Rebels, Critics Award, Cannes Film Festival",
    ],
    television: [
      "Moll Flanders",
      "Dangerous Lady",
      "Daylight Robbery",
      "Waking the Dead",
      "Drop the Dead Donkey",
      "EastEnders, Bob Mathews",
    ],
  },
  subjectQuote: {
    text: "My life was a mess. I was depressed and looking for comfort in all the wrong places. But fitness turned it all around. Now, I'm starting a movement that harnesses the power of fitness, the outdoors, and the nurturing strength of men supporting men.",
    attribution: "Ricky Banner",
  },
  subjectStory: [
    "My life was a mess. I was depressed and looking for comfort in all the wrong places. But fitness turned it all around. It was fitness that lifted the dark clouds, fitness that showed me the way to purpose, and purpose that led me to joy. Now, I'm starting a movement.",
    "It's a movement that harnesses the power of fitness, the outdoors, and the nurturing strength of men supporting men. Together, we're tackling the taboo of mental health, creating a space for men to relate, to support, and to heal.",
    "My journey took me from being an off-the-rails teen dad to becoming a champion of mental and physical wellness. Along the way, I served as a decorated Irish Guard and an inspirational mentor to teenagers. Now, I'm determined to help other men find the same purpose and joy that I've discovered. I know it's possible, because I've done it.",
    "My own story shows the power of finding the bravery to push out of our comfort zones and discover what's possible beyond them. In April 2024, I launched the first event in this movement's journey: Discomfort Zone, a three-day fitness and wellbeing event for men.",
  ],
  fundingPromise:
    "At the heart of this production are quality and fairness. Ricky's incredible story deserves to be told in the most compelling way possible. We're also deeply committed to ensuring fair compensation for every member of the crew involved.",
  creditPromise:
    "Every supporter is credited in the film, regardless of donation size.",
  timeline: [
    {
      id: "test-shoots",
      when: "Nov 2024",
      title: "Test shoots, London Hyrox",
      description: "First frames captured at the Excel Centre.",
      status: "complete",
    },
    {
      id: "planning",
      when: "Dec 2024",
      title: "Production planning",
      description: "Locking the schedule for the year ahead.",
      status: "complete",
    },
    {
      id: "manchester",
      when: "Jan 2025",
      title: "Manchester Hyrox shoot",
      description: "Following the team onto a packed competition floor.",
      status: "complete",
    },
    {
      id: "glasgow",
      when: "Mar 2025",
      title: "Glasgow Hyrox shoot",
      description: "Stepping the kit and crew further north.",
      status: "complete",
    },
    {
      id: "discomfort-zone-week",
      when: "Apr 2025",
      title: "Discomfort Zone Week",
      description: "Three days in Snowdonia with the men's group.",
      status: "complete",
    },
    {
      id: "post-production",
      when: "From Apr 2025",
      title: "Post-production",
      description: "Cutting hundreds of hours into a feature film.",
      status: "in-progress",
    },
    {
      id: "interview-1",
      when: "June",
      title: "Interview shoot",
      description: "Sitting down with key voices in Ricky's story.",
      status: "upcoming",
    },
    {
      id: "interview-2",
      when: "July",
      title: "Second interview",
      description: "More perspectives to round out the film.",
      status: "upcoming",
    },
    {
      id: "screening",
      when: "Late 2026",
      title: "Screening",
      description: "Sharing the finished film with an audience.",
      status: "upcoming",
    },
  ],
  trailer: {
    title: "Discomfort Zone Trailer",
    description: "A first look at the documentary.",
  },
  fundraisingVideo: {
    title: "Discomfort Zone Fundraising film",
    description: "Why your support matters, in Ricky and James's own words.",
  },
  social: {
    instagram: "https://instagram.com/discomfortzonefilm",
    facebook: "https://facebook.com/discomfortzonefilm",
    contactEmail: "discomfortzonefilm@gmail.com",
  },
  snapshot: {
    raisedGbp: 1361,
    supporters: 27,
  },
} as const;
