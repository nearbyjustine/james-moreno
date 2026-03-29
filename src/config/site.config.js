// ─────────────────────────────────────────────
//  SITE CONFIG — update this file to personalise
//  James Moreno's personal branding website
// ─────────────────────────────────────────────

const siteConfig = {
  name: "James Moreno",
  tagline: "Marketing Student. Brand Builder. People Person.",
  subTagline: "BS Business Management · Major in Marketing",
  bio: `I'm James Moreno — a passionate Business Management student specializing in Marketing. 
I believe great brands are built on authentic relationships, and I carry that philosophy 
into everything I do: from my studies, to my community at church, to the friendships 
I've built through college. I'm on a journey to shape brands that connect, inspire, and last.`,

  contact: {
    email: "jamesmigo17@gmail.com",
  },

  socials: [
    { platform: "Facebook",  handle: "James Moreno",  url: "https://www.facebook.com/JamesMorenz2245" },
  ],

  // Profile photo (from public/images/)
  profileImage: "/images/james.jpeg",

  // Ordered gallery categories. Each entry maps to a section in About.
  gallery: [
    {
      id: "family",
      label: "Family",
      emoji: "🏠",
      description: "Where it all begins. My family keeps me grounded.",
      images: ["/images/james_with_family.jpeg"],
    },
    {
      id: "church",
      label: "Church Community",
      emoji: "✝️",
      description: "Faith, fellowship, and friendship — my church fam.",
      images: [
        "/images/james_with_church_friends.jpeg",
        "/images/james_with_church_friend.jpeg",
        "/images/james_with_church_friend_2.jpeg",
        "/images/james_with_church_singles_fellowship_1.jpeg",
        "/images/james_with_church_singles_fellowship_2.jpeg",
        "/images/james_with_church_singles_fellowship_3.jpeg",
        "/images/james_with_church_basketball.jpeg",
        "/images/james_with_church_basketball_2.jpeg",
      ],
    },
    {
      id: "college",
      label: "College Life",
      emoji: "🎓",
      description: "Late nights, big ideas, and better memories.",
      images: [
        "/images/james_with_college_classmates.jpeg",
        "/images/james_with_college_friends.jpeg",
        "/images/james_with_college_friends_2.jpeg",
      ],
    },
  ],
};

export default siteConfig;
