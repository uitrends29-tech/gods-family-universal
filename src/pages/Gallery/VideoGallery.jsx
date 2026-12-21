
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Video,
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
  Users,
  Baby,
  HandHeart,
  BookMarked,
  Church,
  CalendarDays,
  MessageCircle,
  Phone,
} from "lucide-react";

import youtubeVideoCategories from "../../data/youtubeVideos";
import "../../styles/pages/VideoGallery.css";

const videoCategories = [
  {
    number: "01",
    title: "Gospel Messages and Evangelistic Videos",
    description:
      "Watch Gospel messages and Christian teachings that explain God's love, salvation through Jesus Christ, repentance, forgiveness and eternal life.",
    icon: Cross,
  },
  {
    number: "02",
    title: "Bible Teaching and Spiritual Messages",
    description:
      "Listen to Bible-based teachings that help believers understand God's Word and grow in their Christian faith.",
    icon: BookOpen,
  },
  {
    number: "03",
    title: "Online Prayer Meetings",
    description:
      "Watch and participate in selected recordings of our online prayer meetings and special prayer programmes.",
    icon: Heart,
  },
  {
    number: "04",
    title: "Fasting Prayer Programmes",
    description:
      "View selected fasting prayer messages, spiritual encouragement and special intercessory programmes.",
    icon: Sparkles,
  },
  {
    number: "05",
    title: "Family Prayer and Blessing Programmes",
    description:
      "Explore videos dedicated to family unity, peace, love, forgiveness, spiritual growth and the importance of praying together.",
    icon: Users,
  },
  {
    number: "06",
    title: "Testimonies of God's Grace",
    description:
      "Listen to personal testimonies and experiences shared by individuals who wish to glorify God and encourage others through their faith journey.",
    icon: Heart,
  },
  {
    number: "07",
    title: "Evangelism and Village Outreach Videos",
    description:
      "Watch selected videos from our evangelistic activities, village outreach programmes and Gospel-sharing initiatives.",
    icon: Globe2,
  },
  {
    number: "08",
    title: "Love and Compassion Ministry Videos",
    description:
      "Explore selected videos highlighting our efforts to encourage and support poor families, widows, orphans, blind and disabled persons and other vulnerable people.",
    icon: HandHeart,
  },
  {
    number: "09",
    title: "Children's and Sunday School Programmes",
    description:
      "Watch selected children's Bible lessons, Sunday School activities, Christian songs and special programmes.",
    icon: Baby,
  },
  {
    number: "10",
    title: "Special Meetings and Christian Celebrations",
    description:
      "Enjoy videos from worship gatherings, Christian fellowship programmes, Christmas celebrations, New Year events and other special occasions.",
    icon: CalendarDays,
  },
];

const prayerNumbers = [
  "+918754054789",
  "+919677486631",
  "+918124013328",
  "+918754685724",
];

const youtubeChannels = [
  "GOD’S FAMILY INDIA",
  "Pastor P. R. Pani",
  "ONLINE PRAYER TOWER INDIA",
  "BABY BLESSING",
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
              VIDEO GALLERY
              <span>Sharing the Message of Hope Through Videos</span>
            </h1>

            <p className="vg-hero-verse">
              “Go ye into all the world, and preach the gospel to every
              creature.”
              <strong> – Mark 16:15 (KJV)</strong>
            </p>

            <div className="vg-hero-actions">
              <a href="#video-library" className="vg-primary-button">
                <PlayCircle size={19} />
                WATCH OUR VIDEOS
                <ArrowRight size={17} />
              </a>

              <Link to="/gallery/photo-gallery" className="vg-outline-button">
                <Video size={18} />
                PHOTO GALLERY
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
          <span>LISTEN</span>
          <span className="vg-hero-bottom-line" />
          <span>BE ENCOURAGED</span>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="vg-intro vg-section">
        <div className="container">
          <div className="vg-intro-layout">
            <div className="vg-intro-heading">
              <span className="vg-overline">
                WATCH, LISTEN AND BE ENCOURAGED
              </span>

              <h2>
                Welcome to the Video Gallery
                <em>of GOD’S FAMILY!</em>
              </h2>

              <div className="vg-gold-line" />
            </div>

            <div className="vg-intro-copy">
              <p>
                We believe that videos are a powerful way to share the Gospel,
                communicate the Word of God, encourage families, strengthen
                believers and reach people across the world.
              </p>

              <p>
                Through our video programmes, we desire to share the message
                of salvation through Jesus Christ, provide spiritual
                encouragement, conduct online prayer meetings, present Bible
                teachings and share meaningful moments from our ministry
                activities.
              </p>

              <p>
                Whether you are watching a Bible message, joining an online
                prayer programme, listening to a testimony or viewing an
                outreach activity, our prayer is that every video will
                encourage your faith and draw you closer to the Lord Jesus
                Christ.
              </p>
            </div>
          </div>

          <div className="vg-intro-strip">
            <div>
              <span className="vg-strip-icon">
                <Globe2 size={22} />
              </span>
              <span>Reaching People Across the World</span>
            </div>

            <div>
              <span className="vg-strip-icon">
                <BookOpen size={22} />
              </span>
              <span>Sharing the Word of God</span>
            </div>

            <div>
              <span className="vg-strip-icon">
                <Heart size={22} />
              </span>
              <span>Encouraging Faith and Families</span>
            </div>
          </div>
        </div>
      </section>

      {/* VIDEO CATEGORIES */}
      <section className="vg-categories vg-section">
        <div className="container">
          <div className="vg-section-heading">
            <span className="vg-overline">EXPLORE OUR CONTENT</span>
            <h2>Our Video Gallery Categories</h2>
            <p>
              Explore our video programmes, Bible teachings, prayer meetings
              and ministry activities.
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
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* YOUTUBE CHANNELS */}
      <section className="vg-platforms vg-section">
        <div className="container">
          <div className="vg-platforms-heading">
            <div>
              <span className="vg-overline">STAY CONNECTED</span>
              <h2>Watch Our YouTube Channels</h2>
              <p>
                We invite you to visit our YouTube channels, watch our
                programmes, share the videos with your friends and family,
                and subscribe to receive updates.
              </p>
            </div>

            <div className="vg-platform-decoration">
              <Play size={58} strokeWidth={1.4} />
            </div>
          </div>

          <div className="vg-youtube-channel-grid">
            {youtubeChannels.map((channel, index) => (
              <article className="vg-youtube-channel-card" key={channel}>
                <span className="vg-channel-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div className="vg-channel-icon">
                  <Play size={27} />
                </div>

                <h3>{channel}</h3>
                <span className="vg-channel-label">YOUTUBE CHANNEL</span>
              </article>
            ))}
          </div>

          <div className="vg-youtube-actions">
            <a href="#video-library" className="vg-primary-button">
              <PlayCircle size={18} />
              WATCH OUR VIDEOS
            </a>

            <a
              href="https://www.youtube.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="vg-youtube-subscribe-button"
            >
              <Play size={19} />
              SUBSCRIBE TO OUR YOUTUBE CHANNELS
              <ExternalLink size={15} />
            </a>
          </div>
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
                Watch available ministry activities, testimonies,
                introductions and other videos from GOD'S FAMILY INDIA.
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
                {allVideos.length}{" "}
                {activeTab === "shorts" ? "Shorts" : "Videos"} Available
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
                <PlayCircle size={42} />
                <h3>No videos available</h3>
                <p>No videos are currently available in this category.</p>
              </div>
            )}

            {visibleCount < allVideos.length && (
              <div className="vg-load-more">
                <button
                  type="button"
                  onClick={() => setVisibleCount((count) => count + 12)}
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

      {/* ONLINE PRAYER TOWER CONTACT */}
      <section className="vg-prayer-contact vg-section">
        <div className="container">
          <div className="vg-section-heading">
            <span className="vg-overline">WE ARE HERE TO PRAY WITH YOU</span>
            <h2>ONLINE PRAYER TOWER</h2>
            <p>
              Connect with us through WhatsApp or phone for prayer support
              and communication.
            </p>
          </div>

          <div className="vg-prayer-contact-grid">
            {prayerNumbers.map((number, index) => (
              <article className="vg-prayer-contact-card" key={number}>
                <span className="vg-prayer-contact-index">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div className="vg-prayer-contact-icon">
                  <MessageCircle size={24} />
                </div>

                <strong>{number}</strong>

                <div className="vg-prayer-contact-actions">
                  <a
                    href={`https://wa.me/${number.replace("+", "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`WhatsApp ${number}`}
                  >
                    <MessageCircle size={16} />
                    WhatsApp
                  </a>

                  <a href={`tel:${number}`} aria-label={`Call ${number}`}>
                    <Phone size={16} />
                    Call
                  </a>
                </div>
              </article>
            ))}
          </div>

          <p className="vg-prayer-contact-note">
            The above numbers are available for WhatsApp and phone contact.
          </p>
        </div>
      </section>

      {/* MINISTRY MOTTO */}
      <section className="vg-motto-section">
        <div className="container">
          <div className="vg-motto-card">
            <span className="vg-motto-overline">
              TO GOD BE THE GLORY
            </span>

            <h2>
              “To God Be the Glory for the Great Things He Has Done!”
            </h2>

            <div className="vg-motto-divider" />

            <span className="vg-motto-label">OUR MINISTRY MOTTO</span>

            <p className="vg-motto-main">
              WE LOVE, WE CARE, WE SHARE AND WE PRAY FOR THE FAMILIES OF THE
              WORLD.
            </p>

            <h3>GOD’S FAMILY – THE UNIVERSAL FAMILY</h3>

            <p className="vg-motto-subtitle">
              Serving God by Serving His People.
            </p>

            <p className="vg-motto-closing">
              MAY THE NAME OF OUR LORD JESUS CHRIST BE GLORIFIED THROUGHOUT
              THE WORLD! AMEN.
            </p>

            <Link to="/gallery/photo-gallery" className="vg-motto-button">
              Explore Photo Gallery
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default VideoGallery;
