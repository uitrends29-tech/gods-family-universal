const navigation = [
  {
    title: "Home",
    path: "/",
  },
  {
    title: "About Us",
    path: "/about-us",
    children: [
      { title: "Our Activities", path: "/about-us/our-activities" },
      { title: "Mission and Vision", path: "/about-us/mission-vision" },
      { title: "Mission Statement", path: "/about-us/mission-statement" },
      { title: "Mission Faith and Belief", path: "/about-us/faith-and-belief" },
      { title: "Our Goal", path: "/about-us/our-goal" },
      // { title: "Contact Us Form", path: "/about-us/contact-us" },
    ],
  },
  {
    title: "Founder",
    path: "/founder",
    children: [
      { title: "Founder's Testimony", path: "/founder/testimony" },
      { title: "Founder's New Life", path: "/founder/new-life" },
      { title: "Founder's Wife Testimony", path: "/founder/wife-testimony" },
    ],
  },
  {
    title: "Prayer Tower",
    path: "/prayer-tower",
    children: [
      {
        title: "Online Prayer Tower",
        path: "/prayer-tower/online-prayer-tower",
      },
      {
        title: "Prayer and Counseling",
        path: "/prayer-tower/prayer-counseling",
      },
      {
        title: "Online Prayer Meeting",
        path: "/prayer-tower/online-prayer-meeting",
      },
      {
        title: "Fasting Prayer Meeting",
        path: "/prayer-tower/fasting-prayer-meeting",
      },
    ],
  },
  {
    title: "Evangelism",
    path: "/evangelism",
    children: [
      { title: "Follow Up Ministry", path: "/evangelism/follow-up-ministry" },
      { title: "Baptism", path: "/evangelism/baptism" },
      { title: "Soul Winning", path: "/evangelism/soul-winning" },
      { title: "Discipleship", path: "/evangelism/discipleship" },
      { title: "Church Planting", path: "/evangelism/church-planting" },
    ],
  },
  {
    title: "Blessings",
    path: "/blessings",
    children: [
      { title: "Baby Blessing", path: "/blessings/baby-blessing" },
      { title: "Children Blessing", path: "/blessings/children-blessing" },
      { title: "Family Blessing", path: "/blessings/family-blessing" },
    ],
  },
  {
    title: "Multiple Ministries",
    path: "/multiple-ministries",
    children: [
      {
        title: "Village Ministry",
        path: "/multiple-ministries/village-ministry",
      },
      {
        title: "Literature Ministries",
        path: "/multiple-ministries/gospel-literature",
      },
      {
        title: "Social Media Ministries",
        path: "/multiple-ministries/social-media-ministry",
      },
      {
        title: "WhatsApp Ministry",
        path: "/multiple-ministries/whatsapp-ministry",
      },
    ],
  },
  {
    title: "Compassion Ministries",
    path: "/compassion-ministries",
    children: [
      {
        title: "Blind and Disabled",
        path: "/compassion-ministries/blind-and-disabled",
      },
      {
        title: "Orphans and Widow",
        path: "/compassion-ministries/orphans-and-widows",
      },
      {
        title: "Visiting the Sick",
        path: "/compassion-ministries/visiting-the-sick",
      },
      {
        title: "C.M.C.",
        path: "/compassion-ministries/cmc",
      },
    ],
  },
  {
    title: "Events and Programs",
    path: "/events-and-programs",
    children: [
      { title: "Events and Camps", path: "/events-and-programs/events-and-camps" },
      { title: "Sunday Schools", path: "/events-and-programs/sunday-schools" },
      { title: "Christmas Programs", path: "/events-and-programs/christmas-programs" },
    ],
  },
  {
    title: "Donations",
    path: "/donations",
    children: [
      { title: "General Donation", path: "/donations/general-donation" },
      { title: "Online Donation", path: "/donations/online-donation" },
      { title: "Membership Form", path: "/donations/membership-form" },
      { title: "Donation Form", path: "/donations/donation-form" },
    ],
  },
  {
    title: "Gallery",
    path: "/gallery",
    children: [
      { title: "Photo Gallery", path: "/gallery/photo-gallery" },
      { title: "Video Gallery", path: "/gallery/video-gallery" },
    ],
  },
  {
    title: "Contact Us",
    path: "/contact-us",
    // children: [{ title: "Contact Form", path: "/contact-us" }],
  },
];

export default navigation;
