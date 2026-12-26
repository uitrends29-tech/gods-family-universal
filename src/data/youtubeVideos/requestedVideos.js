
/* =========================================================
   GOD'S FAMILY INDIA
   CENTRAL YOUTUBE VIDEO DATA

   Used by:
   - VideoContainer.jsx
   - YouTubeMedia.jsx

   Each category contains:
   id, title, videos[]
========================================================= */

const createCategory = (id, title, videoIds) => ({
  id,
  title,
  videos: [...new Set(videoIds)].map((videoId) => ({
    id: videoId,
    url: `https://youtu.be/${videoId}`,
    note: "",
  })),
});

export const requestedVideos = {
  /* =====================================================
     1. HOME PAGE
  ===================================================== */

  pastorPRPani: createCategory(
    "pastorPRPani",
    "Pastor P. R. Pani",
    [
      "C-VAom36SVw",
      "cD22GSOI11Q",
      "BqkYHtlqLg4",
      "Z-P0cOjsDZ4",
      "Ygo39rg4hY4",
      "keZi3HKJ_W8",
    ]
  ),

  sisterChristinaPani: createCategory(
    "sisterChristinaPani",
    "Sister Christina Pani",
    [
      "PYsGjtHry44",
      "hOgEJ8SQN2M",
      "Kd_4gav5_BE",
      "HUtbF14sWyU",
      "-69_hEduDTg",
      "v9eem5bKmjA",
    ]
  ),

  /* =====================================================
     2. ABOUT US
  ===================================================== */

  activities: createCategory(
    "activities",
    "Ministry Videos",
    [
      "0xvDAIaG6cw",
      "52hbwgKtg3U",
      "Ww6iBw1muNk",
    ]
  ),

  missionAndVision: createCategory(
    "missionAndVision",
    "Ministry Videos",
    [
      "aWPLkAk9MHw",
      "FkYUA2iyCLI",
      "0xvDAIaG6cw",
    ]
  ),

  missionStatement: createCategory(
    "missionStatement",
    "Ministry Videos",
    [
      "lcSTgCbGysk",
      "RCIVHrciHbA",
      "1RGglyLVSLY",
      "zP9tzslG5QM",
      "K16qmajBwYY",
      "M3Z7w8Dmqoc",
    ]
  ),

  missionFaithAndBelief: createCategory(
    "missionFaithAndBelief",
    "Ministry Videos",
    [
      "lcSTgCbGysk",
      "RCIVHrciHbA",
      "1RGglyLVSLY",
      "zP9tzslG5QM",
      "K16qmajBwYY",
      "M3Z7w8Dmqoc",
    ]
  ),

  goal: createCategory(
    "goal",
    "Ministry Videos",
    [
      "nQzmLeL_fes",
      "qQZxRwrv05Y",
      "Bj2WZoT3--Y",
      "b5qAYaq-NG0",
      "6h9VunSYLPg",
      "1VpXvHOMJnY",
    ]
  ),

  /* =====================================================
     3. PRAYER TOWER
  ===================================================== */

  onlinePrayerTower: createCategory(
    "onlinePrayerTower",
    "Ministry Videos",
    [
      "geZoUgOEH0c",
      "DG2KDDtl8SU",
      "iWYBA8XzAq0",
      "S3obI4JsHww",
      "tyjym9m2J5A",
      "Qp26H6JCZZ8",
    ]
  ),

  prayerAndCounseling: createCategory(
    "prayerAndCounseling",
    "Prayer and Counseling",
    [
      "OLnBPRzLAx8",
      "046qwSQUkdQ",
      "_wq7h-Er3uk",
      "FKphJjjBfSI",
      "f589MZOez-4",
      "C2j48yxhOrA",
    ]
  ),

  onlinePrayerMeeting: createCategory(
    "onlinePrayerMeeting",
    "Online Prayer Meeting",
    [
      "nR1MSvZRmvg",
      "nCY8ob8Wuy8",
      "SDxeOyCbJks",
      "V3oUM9AAblk",
      "iS66RArTRyI",
      "TjmHWk1usos",
    ]
  ),

  /* =====================================================
     4. EVANGELISM
  ===================================================== */

  evangelismMinistry: createCategory(
    "evangelismMinistry",
    "Ministry Videos",
    [
      "Zuxigw0SDBQ",
      "6ruZdEnUoew",
      "LQHb5JBn16s",
      "yEYY7J4XqiY",
      "OH-fLu-o-Js",
      "5gpgFkext88",
    ]
  ),

  baptism: createCategory(
    "baptism",
    "Ministry Videos",
    [
      "Zuxigw0SDBQ",
      "6ruZdEnUoew",
      "LQHb5JBn16s",
      "yEYY7J4XqiY",
      "OH-fLu-o-Js",
      "5gpgFkext88",
    ]
  ),

  soulWinning: createCategory(
    "soulWinning",
    "Ministry Videos",
    [
      "WgTRCd1NWYM",
      "wDMeZM2qeBg",
      "dcgHz-UYt-E",
      "dzZdrnDAnRo",
      "25uz6k8gCcU",
      "RQCJ8B18-sY",
    ]
  ),

  discipleship: createCategory(
    "discipleship",
    "Ministry Videos",
    [
      "OFdE7zHN560",
      "VJuX0QitceA",
      "E8kvgawaoO4",
      "ZhV1D9J90x8",
      "rx9V3rKTa4o",
      "a7bivHGTg3U",
    ]
  ),

  churchPlanting: createCategory(
    "churchPlanting",
    "Ministry Video",
    [
      "tijY3_gVhP8",
      "gZyvCC-JaDw",
      "WQICSxlhyA8",
      "SyXKSZy591U",
      "0QoqrMfvDLw",
    ]
  ),

  /* =====================================================
     5. BLESSINGS
  ===================================================== */

  babyBlessing: createCategory(
    "babyBlessing",
    "Baby Blessing",
    [
      "csb3IlLamzI",
      "0e9XxV8FzCU",
      "XxXzxQtNNcQ",
      "E8kvgawaoO4",
      "FX7OCz-H-So",
      "C3bwFdnX4VI",
      "9kBJ0MPTvcU",
      "VJuX0QitceA",
      "ZvJIyg75K98",
    ]
  ),

  childrenBlessing: createCategory(
    "childrenBlessing",
    "Children Blessing",
    [
      "Zuxigw0SDBQ",
      "6ruZdEnUoew",
      "LQHb5JBn16s",
      "yEYY7J4XqiY",
      "OH-fLu-o-Js",
      "5gpgFkext88",
    ]
  ),

  /* =====================================================
     6. MULTIPLE MINISTRIES
  ===================================================== */

  villageMinistry: createCategory(
    "villageMinistry",
    "Ministry Video",
    [
      "WgTRCd1NWYM",
      "wDMeZM2qeBg",
      "dcgHz-UYt-E",
      "dzZdrnDAnRo",
      "25uz6k8gCcU",
      "RQCJ8B18-sY",
    ]
  ),

  literatureMinistries: createCategory(
    "literatureMinistries",
    "Ministry Video",
    [
      "WgTRCd1NWYM",
      "wDMeZM2qeBg",
      "dcgHz-UYt-E",
      "dzZdrnDAnRo",
      "25uz6k8gCcU",
      "RQCJ8B18-sY",
    ]
  ),

  socialMediaMinistries: createCategory(
    "socialMediaMinistries",
    "Social Media Ministries",
    [
      "OFdE7zHN560",
      "VJuX0QitceA",
      "E8kvgawaoO4",
      "ZhV1D9J90x8",
      "rx9V3rKTa4o",
      "a7bivHGTg3U",
    ]
  ),

  /* =====================================================
     7. COMPASSION MINISTRIES
  ===================================================== */

  blindAndDisabled: createCategory(
    "blindAndDisabled",
    "Blind and Disabled",
    [
      "2Gc3i-cexlU",
      "7EvCW9jg2Sw",
      "-oneZrevciE",
      "0HpFtMvO4F0",
      "xsalPTOQREg",
      "zE4gCZnC1yI",
    ]
  ),

  orphanAndWidows: createCategory(
    "orphanAndWidows",
    "Ministry Videos",
    [
      "vwn7l2v3rNU",
      "K59JlboqKak",
      "PuOzfrGgx08",
      "YWIyZUjMnIQ",
      "KG4N8j_tjws",
      "64d0R7Jq9n0",
    ]
  ),

  visitingTheSick: createCategory(
    "visitingTheSick",
    "Ministry Videos",
    [
      "3APfa6lB0m0",
      "aQo8-A2leS8",
      "ZMEmxA_tx2s",
      "tUoBir2FJXA",
      "neMb3VXAZCU",
      "XblkOIWruEI",
    ]
  ),

  cmc: createCategory(
    "cmc",
    "Ministry Videos",
    [
      "SkcHwWOH1l8",
      "XqZz5rW78OQ",
      "LR3hnMf7KZY",
      "auujjcm3epA",
      "BOTXrF3kGDY",
      "1Ejmct2Q7fM",
    ]
  ),

  /* =====================================================
     8. EVENTS AND PROGRAMS
  ===================================================== */

  eventsAndCamps: createCategory(
    "eventsAndCamps",
    "Ministry Videos",
    [
      "BjWuyR6MIiE",
      "EyX6Pqe3zx8",
      "99c7DGDOdQg",
      "nA7tTXwyDyA",
      "CaOQhuqaPIg",
      "2HFtfoSH1LM",
    ]
  ),

  sundaySchools: createCategory(
    "sundaySchools",
    "Ministry Videos",
    [
      "-69_hEduDTg",
      "ZvJIyg75K98",
      "0xvDAIaG6cw",
      "52hbwgKtg3U",
      "Ww6iBw1muNk",
      "aWPLkAk9MHw",
    ]
  ),

  christmasProgram: createCategory(
    "christmasProgram",
    "Ministry Videos",
    [
      "FkYUA2iyCLI",
      "0xvDAIaG6cw",
      "lqAYJ1O4bC4",
      "oF-oZ6ffNJU",
      "TlMZUOMRSqw",
      "xaEd0bVujyU",
    ]
  ),

  /* =====================================================
     9. DONATIONS
  ===================================================== */

  generalDonations: createCategory(
    "generalDonations",
    "Ministry Videos",
    [
      "nCP01CEZQAg",
      "lcSTgCbGysk",
      "RCIVHrciHbA",
      "1RGglyLVSLY",
      "zP9tzslG5QM",
      "K16qmajBwYY",
    ]
  ),

  onlineDonation: createCategory(
    "onlineDonation",
    "Ministry Videos",
    [
      "nCP01CEZQAg",
      "lcSTgCbGysk",
      "RCIVHrciHbA",
      "1RGglyLVSLY",
      "zP9tzslG5QM",
      "K16qmajBwYY",
    ]
  ),
};

/* =========================================================
   OPTIONAL: ALL CATEGORIES AS AN ARRAY
========================================================= */

export const requestedVideoCategories = Object.values(requestedVideos);

export default requestedVideos;
