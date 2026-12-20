import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Video,
  ShieldCheck,
  PlayCircle,
  Play,
  Smartphone,
  X,
  ExternalLink,
  ArrowRight,
  BookOpen,
  Heart,
  Globe2,
  Cross,
  Sparkles,
  MonitorPlay,
  CirclePlay,
  ChevronRight,
} from "lucide-react";

// import SEO from "../../components/common/SEO";
import youtubeVideoCategories from "../../data/youtubeVideos";
import "../../styles/pages/VideoGallery.css";

const videoCategories = [
  {
    number: "01",
    title: "Gospel and Evangelism Videos",
    description: "Sharing the message of salvation and the love of Jesus Christ.",
    icon: Cross,
    items: [
      "Gospel Messages",
      "Salvation and Eternal Life",
      "The Love of God",
      "The Life and Teachings of Jesus Christ",
      "Repentance and Forgiveness",
      "The Second Coming of Jesus Christ",
    ],
  },
  {
    number: "02",
    title: "Prayer and Worship Videos",
    description: "Encouraging prayer, worship and fellowship with God.",
    icon: Heart,
    items: [
      "Online Prayer Meetings",
      "Fasting Prayer Meetings",
      "Family Prayer Programs",
      "Worship and Praise",
      "Special Intercessory Prayer",
      "Thanksgiving and Testimony Programs",
    ],
  },
  {
    number: "03",
    title: "Healing and Deliverance Videos",
    description: "Biblical encouragement for people and families.",
    icon: Sparkles,
    items: [
      "Biblical Teaching on Divine Healing",
      "Prayer for the Sick and Suffering",
      "Prayer for Family Peace",
      "Prayer for Spiritual Strength",
      "Biblical Teaching on Deliverance",
    ],
  },
  {
    number: "04",
    title: "Baby Blessing and Family Prayer Videos",
    description: "Prayers and encouragement for families and marriages.",
    icon: Heart,
    items: [
      "Prayer for Couples Desiring Children",
      "Family Blessing Prayers",
      "Prayer for Marriages",
      "Prayer for Family Peace and Unity",
      "Biblical Encouragement for Parents",
    ],
  },
  {
    number: "05",
    title: "Bible Teaching and Discipleship Videos",
    description: "Growing in biblical understanding and Christian living.",
    icon: BookOpen,
    items: [
      "Old Testament Bible Lessons",
      "New Testament Bible Lessons",
      "Bible Character Studies",
      "Christian Doctrines",
      "Spiritual Growth and Discipleship",
      "Christian Character and Holy Living",
    ],
  },
  {
    number: "06",
    title: "Children and Youth Videos",
    description: "Helping young hearts learn and grow in God's Word.",
    icon: BookOpen,
    items: [
      "Bible Stories for Children",
      "Sunday School Lessons",
      "Bible Memory Verses",
      "Christian Values and Moral Lessons",
      "Youth Spiritual Encouragement",
    ],
  },
  {
    number: "07",
    title: "Ministry Activities and Special Events",
    description: "Recording and sharing our ministry activities and events.",
    icon: Globe2,
    items: [
      "Evangelistic Programs",
      "Gospel Outreach Activities",
      "Baptism Programs",
      "Seminars and Spiritual Camps",
      "Christian Conventions",
      "Christmas and New Year Celebrations",
      "Love and Compassion Ministry Activities",
    ],
  },
];

const missionPoints = [
  "Share Gospel messages and Christian teachings.",
  "Publish Bible-based spiritual encouragement videos.",
  "Share prayer and worship program recordings.",
  "Provide videos for spiritual growth and discipleship.",
  "Share suitable healing and deliverance prayer program recordings.",
  "Encourage family prayer and Christian living.",
  "Share children's Bible teaching and Sunday School content.",
  "Present evangelistic and outreach program videos.",
  "Share ministry activities and special event recordings.",
  "Reach people through digital media and online platforms.",
];

const benefits = [
  "Make Bible-based teachings accessible to more people.",
  "Encourage personal prayer and devotion.",
  "Help believers grow in biblical knowledge.",
  "Share the Gospel with people who may not have access to regular Christian fellowship.",
  "Encourage families to pray and worship together.",
  "Support spiritual growth among children and young people.",
  "Preserve selected recordings of ministry events.",
  "Encourage people to share Christian messages responsibly.",
];

const verses = [
  {
    reference: "Mark 16:15",
    text: "And he said unto them, Go ye into all the world, and preach the gospel to every creature.",
  },
  {
    reference: "Romans 10:17",
    text: "So then faith cometh by hearing, and hearing by the word of God.",
  },
  {
    reference: "2 Timothy 4:2",
    text: "Preach the word; be instant in season, out of season; reprove, rebuke, exhort with all longsuffering and doctrine.",
  },
  {
    reference: "Habakkuk 2:2",
    text: "And the LORD answered me, and said, Write the vision, and make it plain upon tables, that he may run that readeth it.",
  },
  {
    reference: "Psalm 119:105",
    text: "Thy word is a lamp unto my feet, and a light unto my path.",
  },
  {
    reference: "John 8:32",
    text: "And ye shall know the truth, and the truth shall make you free.",
  },
  {
    reference: "Colossians 3:16",
    text: "Let the word of Christ dwell in you richly in all wisdom; teaching and admonishing one another in psalms and hymns and spiritual songs, singing with grace in your hearts to the Lord.",
  },
  {
    reference: "1 Corinthians 10:31",
    text: "Whether therefore ye eat, or drink, or whatsoever ye do, do all to the glory of God.",
  },
  {
    reference: "Matthew 24:14",
    text: "And this gospel of the kingdom shall be preached in all the world for a witness unto all nations; and then shall the end come.",
  },
  {
    reference: "Philippians 4:8",
    text: "Finally, brethren, whatsoever things are true, whatsoever things are honest, whatsoever things are just, whatsoever things are pure, whatsoever things are lovely, whatsoever things are of good report; if there be any virtue, and if there be any praise, think on these things.",
  },
];

const shortsCategoryId = "ownShortsIntroduction";

function VideoGallery() {
  const [activeTab, setActiveTab] = useState("videos");
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [visibleCount, setVisibleCount] = useState(12);

  const filteredCategories = useMemo(
    () =>
      youtubeVideoCategories.filter((category) =>
        activeTab === "shorts"
          ? category.id === shortsCategoryId
          : category.id !== shortsCategoryId
      ),
    [activeTab]
  );

  const allVideos = useMemo(() => {
    if (activeCategory === "all") {
      return filteredCategories.flatMap((category) =>
        category.videos.map((video) => ({
          ...video,
          categoryTitle: category.title,
        }))
      );
    }

    const selectedCategory = filteredCategories.find(
      (category) => category.id === activeCategory
    );

    return (selectedCategory?.videos || []).map((video) => ({
      ...video,
      categoryTitle: selectedCategory.title,
    }));
  }, [activeCategory, filteredCategories]);

  const visibleVideos = allVideos.slice(0, visibleCount);

  const changeTab = (tab) => {
    setActiveTab(tab);
    setActiveCategory("all");
    setVisibleCount(12);
  };

  const changeCategory = (categoryId) => {
    setActiveCategory(categoryId);
    setVisibleCount(12);
  };

  const closeVideo = () => setSelectedVideo(null);

  return (
    <main className="video-gallery-page">
      {/* <SEO
        title="Video Gallery | GOD'S FAMILY INDIA"
        description="Watch Gospel messages, prayer meetings, Bible teaching, ministry activities and Christian videos from GOD'S FAMILY INDIA."
        path="/gallery/video-gallery"
      /> */}

      {/* HERO */}
      <section className="vg-hero">
        <div className="vg-hero-decoration vg-hero-decoration-one" />
        <div className="vg-hero-decoration vg-hero-decoration-two" />

        <div className="container vg-hero-inner">
          <div className="vg-hero-content">
            <div className="vg-eyebrow">
              <span />
              GOD'S FAMILY INDIA
            </div>

            <h1>
              Video Gallery
              <span>Faith. Hope. The Word of God.</span>
            </h1>

            <p>
              Videos of Gospel Outreach, Prayer Meetings, Bible Teaching,
              Christian Programs, and Ministry Activities.
            </p>

            <div className="vg-hero-actions">
              <a href="#video-library" className="vg-primary-button">
                <PlayCircle size={19} />
                Explore Videos
                <ArrowRight size={17} />
              </a>

              <Link to="/gallery/photo-gallery" className="vg-outline-button">
                <Video size={18} />
                Photo Gallery
              </Link>
            </div>

            <div className="vg-hero-caption">
              <span className="vg-caption-line" />
              ONLINE PRAYER TOWER INDIA
            </div>
          </div>

          <div className="vg-hero-visual">
            <div className="vg-hero-orbit vg-orbit-one" />
            <div className="vg-hero-orbit vg-orbit-two" />

            <div className="vg-hero-play-card">
              <div className="vg-play-card-top">
                <span className="vg-live-dot" />
                OUR VIDEO MINISTRY
              </div>

              <div className="vg-large-play">
                <Play size={38} fill="currentColor" />
              </div>

              <div className="vg-play-card-bottom">
                <span>GOD'S FAMILY</span>
                <span>INDIA</span>
              </div>
            </div>

            <div className="vg-floating-icon vg-floating-icon-one">
              <BookOpen size={23} />
            </div>
            <div className="vg-floating-icon vg-floating-icon-two">
              <Heart size={22} />
            </div>
            <div className="vg-hero-side-text">SHARING HIS WORD</div>
          </div>
        </div>

        <div className="vg-hero-bottom">
          <span>WATCH</span>
          <span className="vg-hero-bottom-line" />
          <span>LEARN</span>
          <span className="vg-hero-bottom-line" />
          <span>GROW IN FAITH</span>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="vg-intro vg-section">
        <div className="container">
          <div className="vg-intro-layout">
            <div className="vg-intro-heading">
              <span className="vg-overline">OUR VIDEO MINISTRY</span>
              <h2>
                Sharing God's Word
                <em>Through Every Screen</em>
              </h2>
              <div className="vg-gold-line" />
              <p className="vg-intro-lead">
                Welcome to the Video Gallery of GOD'S FAMILY INDIA – ONLINE
                PRAYER TOWER INDIA.
              </p>
            </div>

            <div className="vg-intro-copy">
              <p>
                The Video Gallery is dedicated to sharing suitable Christian
                videos, ministry recordings, Gospel messages, prayer programs,
                Bible teachings, testimonies, and other spiritual content that
                encourages people to know Almighty God and grow in their
                relationship with Jesus Christ.
              </p>
              <p>
                Through video ministry, we desire to communicate the Gospel of
                salvation, share biblical truth, encourage prayer and worship,
                and reach people across different regions, languages, and
                communities.
              </p>
              <p>
                Our Video Gallery may also include selected videos published
                through our official YouTube and other authorised social media
                platforms.
              </p>
            </div>
          </div>

          <div className="vg-intro-strip">
            <div>
              <span className="vg-strip-icon"><Globe2 size={22} /></span>
              <span>Reaching People Everywhere</span>
            </div>
            <div>
              <span className="vg-strip-icon"><BookOpen size={22} /></span>
              <span>Sharing Biblical Truth</span>
            </div>
            <div>
              <span className="vg-strip-icon"><Heart size={22} /></span>
              <span>Encouraging Faith and Prayer</span>
            </div>
          </div>
        </div>
      </section>

      {/* VISION */}
      <section className="vg-vision vg-section">
        <div className="container vg-vision-layout">
          <div className="vg-vision-mark">
            <div className="vg-vision-mark-inner">
              <PlayCircle size={54} strokeWidth={1.3} />
              <span>OUR VISION</span>
            </div>
          </div>

          <div className="vg-vision-content">
            <span className="vg-overline">OUR PURPOSE</span>
            <h2>Our Vision</h2>
            <div className="vg-gold-line" />

            <p>
              Our vision is to use video and digital media as meaningful tools
              for Gospel proclamation, biblical education, spiritual
              encouragement, and Christian fellowship.
            </p>
            <p>
              We desire that people who visit this section may be encouraged
              to read the Holy Bible, seek God through prayer, understand the
              message of salvation, and live according to the teachings of
              Jesus Christ.
            </p>
          </div>
        </div>
      </section>

      {/* MISSION */}
      <section className="vg-mission vg-section">
        <div className="container">
          <div className="vg-section-heading">
            <span className="vg-overline">WHAT WE SEEK TO DO</span>
            <h2>Our Mission</h2>
            <p>Through our Video Gallery, we seek to:</p>
          </div>

          <div className="vg-mission-grid">
            {missionPoints.map((item, index) => (
              <article className="vg-mission-card" key={item}>
                <span className="vg-mission-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="vg-mission-arrow">
                  <ChevronRight size={19} />
                </span>
                <p>{item}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* VIDEO CATEGORIES */}
      <section className="vg-categories vg-section">
        <div className="container">
          <div className="vg-section-heading">
            <span className="vg-overline">EXPLORE OUR CONTENT</span>
            <h2>Categories of Our Video Gallery</h2>
            <p>
              Explore different areas of our video ministry and spiritual
              content.
            </p>
          </div>

          <div className="vg-category-grid">
            {videoCategories.map((category) => {
              const CategoryIcon = category.icon;

              return (
                <article className="vg-category-card" key={category.number}>
                  <div className="vg-category-top">
                    <span>{category.number}</span>
                    <div className="vg-category-icon">
                      <CategoryIcon size={24} strokeWidth={1.6} />
                    </div>
                  </div>

                  <h3>{category.title}</h3>
                  <p className="vg-category-description">
                    {category.description}
                  </p>

                  <ul>
                    {category.items.map((item) => (
                      <li key={item}>
                        <span />
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* OFFICIAL PLATFORMS */}
      <section className="vg-platforms vg-section">
        <div className="container">
          <div className="vg-platforms-heading">
            <div>
              <span className="vg-overline">STAY CONNECTED</span>
              <h2>Our Official Video Platforms</h2>
              <p>
                Find and watch our available ministry content through our
                official digital platforms.
              </p>
            </div>
            <div className="vg-platform-decoration">
              <MonitorPlay size={58} strokeWidth={1.2} />
            </div>
          </div>

          <div className="vg-platform-grid">
            <article className="vg-platform-card">
              <div className="vg-platform-icon">
                <Video size={32} />
              </div>
              <div>
                <span className="vg-platform-label">VIDEO SHARING</span>
                <h3>YouTube Channels</h3>
                <ul>
                  <li>GOD'S FAMILY INDIA</li>
                  <li>Pastor P. R. Pani</li>
                  <li>Online Prayer Tower India</li>
                </ul>
              </div>
            </article>

            <article className="vg-platform-card">
              <div className="vg-platform-icon vg-platform-icon-social">
                <Globe2 size={30} />
              </div>
              <div>
                <span className="vg-platform-label">DIGITAL OUTREACH</span>
                <h3>Other Digital Platforms</h3>
                <ul>
                  <li>Facebook</li>
                  <li>Instagram</li>
                  <li>Other authorised social media platforms</li>
                </ul>
              </div>
            </article>
          </div>

          <p className="vg-platform-note">
            Visitors may watch the available videos, share them with friends
            and family, and encourage others to learn about the Gospel of
            Jesus Christ.
          </p>
        </div>
      </section>

      {/* VIDEO LIBRARY */}
      <section className="vg-library vg-section" id="video-library">
        <div className="container">
          <div className="vg-library-heading">
            <div>
              <span className="vg-overline">WATCH OUR MINISTRY</span>
              <h2>Explore Our Videos</h2>
              <p>
                Watch ministry activities, testimonies, introductions and
                other videos from GOD'S FAMILY INDIA.
              </p>
            </div>

            <div className="vg-library-heading-icon">
              <Video size={35} />
            </div>
          </div>

          <div className="vg-library-panel">
            <div className="vg-library-toolbar">
              <div className="vg-tabs" role="tablist" aria-label="Video type">
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "videos"}
                  className={activeTab === "videos" ? "active" : ""}
                  onClick={() => changeTab("videos")}
                >
                  <Video size={18} />
                  Videos
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "shorts"}
                  className={activeTab === "shorts" ? "active" : ""}
                  onClick={() => changeTab("shorts")}
                >
                  <Smartphone size={18} />
                  Shorts
                </button>
              </div>

              <span className="vg-library-count">
                {allVideos.length} {activeTab === "shorts" ? "Shorts" : "Videos"} Available
              </span>
            </div>

            <div className="vg-filter-area">
              <span className="vg-filter-label">FILTER BY CATEGORY</span>

              <div className="vg-filters">
                <button
                  type="button"
                  className={activeCategory === "all" ? "active" : ""}
                  onClick={() => changeCategory("all")}
                >
                  All {activeTab === "shorts" ? "Shorts" : "Videos"}
                </button>

                {filteredCategories.map((category) => (
                  <button
                    type="button"
                    key={category.id}
                    className={
                      activeCategory === category.id ? "active" : ""
                    }
                    onClick={() => changeCategory(category.id)}
                  >
                    {category.title}
                  </button>
                ))}
              </div>
            </div>

            <div className="vg-results-line">
              <span>
                Showing <strong>{visibleVideos.length}</strong> of{" "}
                <strong>{allVideos.length}</strong>{" "}
                {activeTab === "shorts" ? "shorts" : "videos"}
              </span>
              {activeCategory !== "all" && (
                <button
                  type="button"
                  onClick={() => changeCategory("all")}
                >
                  Clear filter <X size={14} />
                </button>
              )}
            </div>

            {visibleVideos.length > 0 ? (
              <div className="vg-video-grid">
                {visibleVideos.map((video, index) => (
                  <article
                    className="vg-video-card"
                    key={`${video.id}-${index}`}
                  >
                    <button
                      type="button"
                      className={`vg-video-thumbnail ${
                        activeTab === "shorts" ? "vg-short-thumbnail" : ""
                      }`}
                      onClick={() => setSelectedVideo(video)}
                      aria-label={`Play ${video.categoryTitle}`}
                    >
                      <img
                        src={`https://img.youtube.com/vi/${video.id}/hqdefault.jpg`}
                        alt={video.categoryTitle}
                        loading="lazy"
                      />
                      <span className="vg-video-play">
                        <Play size={24} fill="currentColor" />
                      </span>
                      <span className="vg-video-watch-label">
                        WATCH VIDEO
                      </span>
                    </button>

                    <div className="vg-video-card-body">
                      <span className="vg-video-category">
                        {video.categoryTitle}
                      </span>

                      {video.note && (
                        <p className="vg-video-note">{video.note}</p>
                      )}

                      <a
                        href={video.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="vg-watch-link"
                      >
                        Watch on YouTube
                        <ExternalLink size={15} />
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="vg-empty-state">
                <CirclePlay size={42} />
                <h3>No videos available</h3>
                <p>No videos are currently available in this category.</p>
              </div>
            )}

            {visibleCount < allVideos.length && (
              <div className="vg-load-more">
                <button
                  type="button"
                  onClick={() =>
                    setVisibleCount((count) => count + 12)
                  }
                >
                  Load More Videos
                  <ArrowRight size={17} />
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* VIDEO MODAL */}
      {selectedVideo && (
        <div
          className="vg-modal"
          role="dialog"
          aria-modal="true"
          aria-label="Video player"
          onClick={closeVideo}
        >
          <div
            className="vg-modal-content"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="vg-modal-header">
              <span>GOD'S FAMILY INDIA</span>
              <button
                type="button"
                onClick={closeVideo}
                aria-label="Close video"
              >
                <X size={24} />
              </button>
            </div>

            <div className="vg-modal-frame">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${selectedVideo.id}?autoplay=1&rel=0`}
                title="GOD'S FAMILY INDIA Video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}

      {/* BENEFITS */}
      <section className="vg-benefits vg-section">
        <div className="container">
          <div className="vg-section-heading">
            <span className="vg-overline">SPIRITUAL ENCOURAGEMENT</span>
            <h2>Benefits of the Video Gallery</h2>
            <p>Through this section, we desire to:</p>
          </div>

          <div className="vg-benefits-grid">
            {benefits.map((benefit, index) => (
              <article className="vg-benefit-card" key={benefit}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div className="vg-benefit-check">
                  <ShieldCheck size={21} />
                </div>
                <p>{benefit}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* BIBLE VERSES */}
      <section className="vg-verses vg-section">
        <div className="container">
          <div className="vg-section-heading">
            <span className="vg-overline">GOD'S WORD</span>
            <h2>Biblical Foundation</h2>
            <p>Holy Bible – King James Version</p>
          </div>

          <div className="vg-verse-grid">
            {verses.map((verse, index) => (
              <article className="vg-verse-card" key={verse.reference}>
                <span className="vg-verse-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="vg-verse-symbol">“</div>
                <p>{verse.text}</p>
                <h3>{verse.reference}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* COMMITMENT */}
      <section className="vg-commitment vg-section">
        <div className="container">
          <div className="vg-commitment-card">
            <div className="vg-commitment-icon">
              <ShieldCheck size={42} />
            </div>

            <div className="vg-commitment-content">
              <span className="vg-overline">OUR RESPONSIBILITY</span>
              <h2>Our Commitment</h2>
              <p>
                We desire to use digital media responsibly and faithfully for
                the glory of Almighty God.
              </p>
              <p>
                Every video published in our Gallery should seek to
                communicate biblical truth, encourage spiritual growth, and
                promote Christian love, holiness, righteousness, and service.
              </p>
              <p>
                We will endeavour to publish genuine and appropriate content,
                respect copyright and ownership rights, obtain necessary
                permissions, and protect the privacy and dignity of
                individuals appearing in videos.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CLOSING INVITATION */}
      <section className="vg-invitation">
        <div className="vg-invitation-decoration" />

        <div className="container">
          <div className="vg-invitation-inner">
            <span className="vg-invitation-overline">
              A SPECIAL INVITATION
            </span>

            <div className="vg-invitation-icon">
              <Heart size={30} />
            </div>

            <h2>Dear friends, brothers, and sisters in Christ,</h2>

            <p>
              We warmly invite you to visit our Photo Gallery and Video
              Gallery, watch the available ministry videos, and share
              suitable Christian messages with your family members, friends,
              and fellow believers.
            </p>

            <p>
              Let us use every opportunity to proclaim the Gospel, encourage
              one another, strengthen our faith, and serve people with the
              love and compassion of Jesus Christ.
            </p>

            <blockquote>
              "Let your light so shine before men, that they may see your
              good works, and glorify your Father which is in heaven."
              <strong> – Matthew 5:16 (KJV)</strong>
            </blockquote>

            <div className="vg-signature">
              <span className="vg-signature-line" />
              <strong>GOD'S FAMILY INDIA</strong>
              <span>ONLINE PRAYER TOWER INDIA</span>
              <span>Serving God by Serving His People</span>
              <div className="vg-signature-divider" />
              <strong>Pastor P. R. Pani</strong>
              <span>Founder Cum President</span>
            </div>

            <Link to="/gallery/photo-gallery" className="vg-invitation-button">
              Explore Photo Gallery
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default VideoGallery;