// The projects on the page, in order. To add one:
//   1. Put its screenshot (about 1600 px wide) and logo in images/.
//   2. Copy a block below and change the text.
//
// color   the band and the juice in the glass
// text    "light" or "dark", whichever reads well on that color
// fruit   the garnish on the glass: "wheel", "wedge" or "berries"
// logoFill  true if the logo is a full square picture that should fill the round label
// logo, image, url and status can be left out.
window.PROJECTS = [
  {
    id: "peer-z",
    name: "Peer-Z",
    tagline: "Messages that take the long way round",
    description:
      "A peer-to-peer network for private conversations. A message is encrypted and passes through seven relays run by other participants, so it never goes straight from you to your contact. If they are offline, it waits for up to a week.",
    features: [
      "Contacts approve each other before they can talk",
      "Every connected node relays traffic for the others",
      "Runs on its own network, without Tor",
    ],
    status: "Currently being built.",
    url: "https://peer-z.com",
    logo: "images/peer-z-logo.webp",
    image: "images/peer-z.webp",
    alt: "A short Peer-Z conversation with a contact named Sam",
    color: "#2437a8",
    text: "light",
    fruit: "berries",
  },
  {
    id: "worldmap",
    name: "WorldMap",
    tagline: "Claim a square of the world for charity",
    description:
      "The whole planet, divided into squares of 0.01 degrees. Pick one, give it a name, and claim it by donating to a charity you choose. Every claim is recorded in a public ledger.",
    features: [
      "Sign in with Bluesky or a passkey",
      "Build on your square and raise its value",
      "Squares are virtual and give no rights to real land",
    ],
    status: "Now in phase 2: houses, hotels and towers.",
    url: "https://terra.peerjuice.com",
    logo: "images/worldmap-logo.webp",
    logoFill: true,
    image: "images/worldmap.webp",
    alt: "A map of Halifax covered by a fine grid, with two claimed squares in purple",
    color: "#cf2f45",
    text: "light",
    fruit: "wedge",
  },
  {
    id: "scaraph",
    name: "Scaraph",
    tagline: "Write freely and let AI do the layout",
    description:
      "A blogging platform for people who would rather write than format. Scaraph can tidy up a draft, suggest a title and create images to go with it, and each blog keeps its own look.",
    features: [
      "Use your own domain for your blog",
      "Restyle everything with themes and CSS",
      "Moderated comments from verified email addresses",
    ],
    url: "https://scaraph.com",
    image: "images/scaraph.webp",
    alt: "A blog on Scaraph with a grid of illustrated posts",
    color: "#8fce3c",
    text: "dark",
    fruit: "wheel",
  },
  {
    id: "the-bookshelf",
    name: "The Bookshelf",
    tagline: "A home for independent stories",
    description:
      "A reader for independently published novels, comics and poetry. Readers get quiet pages that keep their place. Authors get a studio to arrange chapters, add covers and choose when a work goes on the shelf.",
    features: [
      "Prose, poems and paged comics in one library",
      "Notes from authors and readers beside the page",
      "Made for phones first",
    ],
    status: "In beta.",
    url: "https://n0vl.com",
    logo: "images/bookshelf-logo.webp",
    image: "images/bookshelf.webp",
    alt: "The Bookshelf's library with four illustrated book covers",
    color: "#ffa51f",
    text: "dark",
    fruit: "wheel",
  },
  {
    id: "zavuu",
    name: "Zavuu",
    tagline: "A quieter place for the people you actually know",
    description:
      "A social network built around real friendships instead of followers. Talk in small circles, share pictures, and turn a conversation into a plan everyone can say yes to.",
    features: [
      "Friend requests that need a yes, not follows",
      "Circles are private to their members by default",
      "Meetups with RSVPs, kept with the circle",
    ],
    status: "In beta, open to a limited number of new members.",
    url: "https://zavuu.ca",
    logo: "images/zavuu-logo.svg",
    image: "images/zavuu.webp",
    alt: "Zavuu's welcome page beside a sample chat planning a Saturday supper",
    color: "#ff8fab",
    text: "dark",
    fruit: "wheel",
  },
];
