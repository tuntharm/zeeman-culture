const influencer = "Influencer Marketing";
const social = "Social Media Management";
const offline = "Offline Activations";

function image(file, width, height, kind, alt, caption, focus = "50% 50%") {
  return {
    src: "/assets/images/" + file,
    width,
    height,
    kind,
    alt,
    caption,
    focus,
  };
}

function result(value, label, attribution) {
  return { value, label, attribution };
}

// Client marks from assets/brand/partners (see SOURCES-2026-12.md). Light
// marks were drawn for dark backgrounds, so they sit on a forest tile.
// Zoey Filigree and Fluid Civilization have not supplied a logo yet.
function logo(file, width, height, shape, tone) {
  return { src: "/assets/brand/partners/" + file, width, height, shape, tone };
}

const logos = {
  "khao-soi": logo("khao-soi-wordmark.webp", 1420, 209, "wordmark"),
  "sen-sen": logo("sen-sen-v2.webp", 320, 320, "avatar"),
  "azuki-room": logo("azuki-v2.webp", 320, 320, "avatar"),
  "lotus-realm": logo("lotus-realm-white.png", 1236, 402, "wordmark", "light"),
  dram5: logo("dram5.svg", 1778, 322, "wordmark", "light"),
  joybuy: logo("joybuy.svg", 187, 52, "wordmark"),
  hazzys: logo("hazzys-v2.webp", 320, 320, "avatar"),
};

const records = [
  {
    slug: "khao-soi",
    name: "Khao So-i",
    industry: "Hospitality",
    order: 1,
    services: [influencer],
    topic: "Restaurant growth",
    summary:
      "London creators introduced Khao So-i’s dining experience to the local Chinese food community.",
    story:
      "Rednotes creators told the story through the dishes and their own restaurant visits. The campaign connected that platform interest with new diners coming through the door.",
    results: [
      result(
        "+50",
        "new Chinese customers per week",
        "Khao So-i · Rednotes campaign",
      ),
      result(
        "1,877",
        "total first-month footfall",
        "Khao So-i · restaurant campaign",
      ),
    ],
    images: [
      image(
        "influencer/khao-soi-food.webp",
        354,
        767,
        "phone",
        "Khao So-i dishes featured in a Rednotes creator post",
        "The dining experience",
      ),
      image(
        "influencer/khao-soi-creator.webp",
        354,
        767,
        "phone",
        "A creator dining at Khao So-i during the restaurant campaign",
        "Creator restaurant visit",
      ),
    ],
    homepage: {
      featured: true,
      summary: "Creator stories for London’s Chinese food community.",
    },
  },

  {
    slug: "sen-sen",
    name: "Sen Sen",
    industry: "Hospitality",
    order: 2,
    services: [influencer],
    topic: "Creator co-production",
    summary:
      "5 creators per month introduced Sen Sen through their own local recommendations.",
    story:
      "Zeeman co-created content around Sen Sen’s £3.75 small-boat noodles. The same value-led hook gave each creator a focused story and left room for their own voice.",
    results: [
      result(
        "5/5",
        "posts above industry average",
        "Sen Sen · Rednotes creator campaign",
      ),
      result(
        "2",
        "posts over 1,000 engagement",
        "Sen Sen · Rednotes creator campaign",
      ),
    ],
    images: [
      image(
        "influencer/sen-sen-street.webp",
        362,
        787,
        "phone",
        "Creator video introducing Sen Sen Noodle Bar on a London street",
        "Creator video",
      ),
      image(
        "influencer/sen-sen-post.webp",
        242,
        525,
        "phone",
        "Rednotes post showing the dishes at Sen Sen Noodle Bar",
        "Rednotes dining post",
      ),
    ],
    homepage: {
      featured: true,
      summary: "5 creators per month sharing local recommendations.",
    },
  },
  {
    slug: "belly-bliss",
    name: "Belly Bliss",
    industry: "Hospitality",
    status: "pending",
    order: 3,
  },
  {
    slug: "azuki-room",
    name: "Azuki Room",
    industry: "Hospitality",
    order: 4,
    services: [influencer],
    topic: "Brand discovery",
    summary:
      "Azuki Room paired high-reach creators with local voices to grow London brand searches.",
    story:
      "A mix of 15 influencers included five with more than 50,000 followers. Their posts brought a distinctive London experience to different communities and earned engagement at twice the industry average.",
    results: [
      result(
        "+150%",
        "brand search volume",
        "Azuki Room · influencer campaign",
      ),
      result(
        "£6,000",
        "media value equivalent",
        "Azuki Room · influencer campaign",
      ),
    ],
    images: [
      image(
        "influencer/azuki-room-creator.webp",
        354,
        767,
        "phone",
        "Creator post from the Azuki Room influencer campaign",
        "Creator visit",
      ),
      image(
        "influencer/azuki-room-post.webp",
        362,
        787,
        "phone",
        "Rednotes creator content featuring Azuki Room",
        "Rednotes post",
      ),
    ],
    homepage: {
      featured: true,
      summary: "Creator-led discovery for a distinctive London experience.",
    },
  },
  {
    slug: "lotus-realm",
    name: "Lotus Realm",
    industry: "Hospitality",
    order: 5,
    services: [social],
    topic: "Founder storytelling",
    summary:
      "A founder-led room tour invited audiences inside Lotus Realm’s tea house.",
    story:
      "The founder became the guide to the space. Zeeman paired personal stories with room tours and timely tea content, giving people a reason to search for the tea house and share it with others.",
    results: [
      result("1,911", "likes", "Lotus Realm · room-tour post"),
      result("1,069", "shares", "Lotus Realm · room-tour post"),
    ],
    cardResult: "1,911 likes · 1,069 shares",
    images: [
      image(
        "social/lotus-room-tour.webp",
        362,
        680,
        "phone",
        "Lotus Realm room-tour post on Rednotes",
        "Tea house room tour",
      ),
      image(
        "social/lotus-trend-story.webp",
        443,
        590,
        "phone",
        "Lotus Realm founder creating a China Maxxing tea story",
        "Founder-led tea story",
      ),
    ],
    homepage: {
      featured: true,
      summary: "Room tours that made a tea house worth sharing.",
    },
  },
  {
    slug: "dram5",
    name: "DRAM5 Whisky",
    industry: "Retail",
    order: 6,
    services: [social],
    topic: "Founder storytelling",
    summary:
      "The founder of a whisky blind-box business became the familiar face of its Rednotes channel.",
    story:
      "Zeeman shaped the founder’s entrepreneurial point of view into a recurring series. His stories introduced the products, and encounters with the community gave the channel material for its next posts.",
    results: [
      result("34K", "likes and saves", "DRAM5 · attributed founder post"),
    ],
    images: [
      image(
        "social/dram5-founder-post.webp",
        289,
        498,
        "phone",
        "DRAM5 founder persona post on Rednotes",
        "Founder post",
      ),
      image(
        "social/whisky-story.webp",
        362,
        787,
        "phone",
        "DRAM5 whisky product story adapted for Rednotes",
        "Whisky product story",
      ),
    ],
  },
  {
    slug: "flying-fat-sheep",
    name: "Flying Fat Sheep",
    industry: "Retail",
    status: "pending",
    order: 7,
  },
  {
    slug: "joybuy",
    name: "Joybuy",
    industry: "Retail",
    order: 8,
    services: [offline, influencer],
    topic: "European pop-up",
    summary:
      "Joybuy brought its European presence to life through a Christmas pop-up and local creator Reels.",
    story:
      "A European pop-up connected in-person participation with social content across three countries. Zeeman invited creators into the experience and shaped their coverage for audiences across markets.",
    results: [
      result("5M+", "video views", "Joybuy · European pop-up campaign"),
      result("1M+", "followers reached", "Joybuy · European pop-up campaign"),
    ],
    images: [
      image(
        "offline/joybuy-popup.webp",
        1401,
        653,
        "photo",
        "Joybuy’s red Christmas pop-up beneath Tower Bridge",
        "Tower Bridge pop-up",
        "52% 51%",
      ),
      image(
        "offline/joybuy-guests.webp",
        468,
        698,
        "photo",
        "Guests posing with Joybuy shopping bags inside the pop-up",
        "Inside the pop-up",
        "50% 44%",
      ),
    ],
    instagram: {
      story:
        "Creator Reels introduced Joybuy through everyday stories in London, Düsseldorf and Amsterdam. Each city brought a local perspective to the brand’s European presence.",
      results: [],
      images: [
        image(
          "influencer/instagram/joybuy-europe-instagram.png",
          1235,
          611,
          "composite",
          "Labelled Joybuy Instagram Reels from London, Düsseldorf and Amsterdam",
          "London · Düsseldorf · Amsterdam",
        ),
      ],
    },
  },
  {
    slug: "hazzys",
    name: "HAZZYS",
    industry: "Fashion",
    order: 9,
    services: [offline, influencer],
    topic: "Outdoor & livestream",
    summary:
      "HAZZYS worked with creators on an outdoor London activation and individual Instagram styling stories.",
    story:
      "Four London creators took the outdoor brand experience to a live digital audience. Their livestream connected viewers with what was happening on location.",
    results: [
      result("8K+", "livestream viewers", "HAZZYS · outdoor activation"),
    ],
    images: [
      image(
        "offline/hazzys-activation.webp",
        1683,
        1148,
        "photo",
        "London creators wearing HAZZYS during an outdoor activation",
        "London outdoor activation",
        "50% 49%",
      ),
      image(
        "offline/hazzys-detail.webp",
        762,
        1143,
        "photo",
        "A HAZZYS creator posing beside sheep at the outdoor activation",
        "Creator on location",
        "50% 44%",
      ),
    ],
    instagram: {
      story:
        "Jenna, Evelina and Roya each interpreted HAZZYS through their own style and daily lives. Roya’s post reached people beyond her followers, as reported in the supplied campaign report.",
      results: [
        result(
          "86.5%",
          "of the audience reached were non-followers",
          "HAZZYS · Roya’s Instagram example, campaign report",
        ),
      ],
      images: [
        image(
          "influencer/instagram/hazzys-jenna-instagram.png",
          253,
          306,
          "composite",
          "Jenna’s HAZZYS Instagram creator post",
          "Jenna · Instagram",
        ),
        image(
          "influencer/instagram/hazzys-roya-instagram.png",
          271,
          323,
          "composite",
          "Roya’s HAZZYS Instagram post with its non-follower reach annotation",
          "Roya · Instagram",
        ),
        image(
          "influencer/instagram/hazzys-evelina-creator.png",
          446,
          313,
          "composite",
          "Evelina wearing HAZZYS in two creator photographs",
          "Evelina · creator styling",
        ),
      ],
    },
  },
  {
    slug: "zoey-filigree",
    name: "Zoey Filigree",
    industry: "Cultural Projects",
    order: 10,
    services: [offline],
    topic: "Cultural craft",
    summary:
      "Creators and guests learned traditional filigree by making it together.",
    story:
      "The workshop invited guests into the craft process. Participants worked with the materials themselves, giving creators a personal, hands-on story to share with their audiences.",
    cardResult: "Creator-led craft workshop",
    results: [
      result(
        "Filigree workshop",
        "Creator-led traditional craft",
        "Zoey Filigree · workshop format",
      ),
    ],
    images: [
      image(
        "offline/zoey-workshop.webp",
        1401,
        676,
        "photo",
        "Creators and guests gathered for the Zoey Filigree workshop",
        "Workshop gathering",
        "50% 47%",
      ),
      image(
        "offline/zoey-workshop-detail.webp",
        700,
        675,
        "photo",
        "Participants learning traditional filigree techniques",
        "Hands-on filigree",
        "50% 50%",
      ),
    ],
  },
  {
    slug: "fluid-civilization",
    name: "Fluid Civilization",
    industry: "Cultural Projects",
    order: 11,
    services: [offline],
    topic: "Cultural programme",
    summary:
      "An exhibition, market and dialogue brought artists, audiences and objects into conversation.",
    story:
      "The programme gave visitors several ways to encounter contemporary craft, through artworks on display, objects in the market and conversations about the work.",
    results: [
      result(
        "Press coverage",
        "People’s Daily and China Minutes",
        "Fluid Civilization · cultural programme",
      ),
    ],
    cardResult: "Exhibition · Market · Dialogue",
    images: [
      image(
        "offline/fluid-exhibition.webp",
        1401,
        674,
        "photo",
        "Scroll paintings and contemporary works at Fluid Civilization",
        "Exhibition",
        "50% 50%",
      ),
      image(
        "offline/fluid-objects.webp",
        1401,
        674,
        "photo",
        "Craft objects presented in the Fluid Civilization programme",
        "Objects and craft",
        "50% 50%",
      ),
    ],
  },
];

export const cases = records
  .sort((a, b) => a.order - b.order)
  .map((record) => {
    if (record.status === "pending") return record;
    const { instagram, ...primary } = record;
    const activities = instagram
      ? [
          {
            id: "offline",
            name: "Offline activation",
            images: record.images,
            story: record.story,
            results: record.results,
          },
          { id: "instagram", name: "Instagram", ...instagram },
        ]
      : undefined;
    return {
      ...primary,
      status: "published",
      logo: logos[record.slug],
      activities,
      seo: {
        title: record.name + " | Case study | Zeeman Culture",
        description: record.summary,
        ogImage: record.images[0].src,
      },
    };
  });
