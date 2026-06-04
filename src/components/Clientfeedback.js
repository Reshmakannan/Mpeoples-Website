import React, { useState, useRef } from "react";
import "../Style/Clientfeedback.css";
import avatarIcon from "../assets/avatar.png";
import reactionIcon from "../assets/reaction.png";

const feedbacks = [
  {
    name: "Priya Sharma",
    handle: "@BrightNest",
    message:
      "The new website gave our brand a completely fresh identity. The design feels premium, and customer inquiries have noticeably increased.",
    reply:
      "Thank you, Priya! ✨\nWe're thrilled the new experience is helping your business attract more customers.",
  },
  {
    name: "Rahul Mehta",
    handle: "@UrbanBuild",
    message:
      "Professional, responsive, and detail-oriented. The team delivered exactly what was promised and even suggested improvements we hadn't considered.",
    reply:
      "Appreciate the kind words, Rahul! 🙌\nIt was a pleasure collaborating and bringing your vision to life.",
  },
  {
    name: "Sneha Reddy",
    handle: "@EcoLiving",
    message:
      "Our website now loads much faster and looks fantastic on mobile devices. The entire process was smooth from start to finish.",
    reply:
      "Thanks, Sneha! 🚀\nWe're glad the performance and mobile experience are making a difference.",
  },
  {
    name: "Vikram Patel",
    handle: "@NextGenTech",
    message:
      "Exceptional work on both design and development. The attention to user experience has significantly improved engagement on our site.",
    reply:
      "Thank you, Vikram! 💡\nCreating intuitive user experiences is always our top priority.",
  },
  {
    name: "Ananya Iyer",
    handle: "@CraftHouse",
    message:
      "From concept to launch, everything was handled professionally. The final website perfectly reflects our brand personality.",
    reply:
      "We're grateful for your feedback, Ananya! 🎉\nSeeing your brand shine online is exactly what we aim for.",
  },
  {
    name: "Karan Verma",
    handle: "@ScaleWorks",
    message:
      "The communication throughout the project was excellent. Every milestone was delivered on time, and the quality exceeded expectations.",
    reply:
      "Thank you, Karan! 🤝\nClear communication and quality delivery are what we strive for every project.",
  },
];

const VISIBLE = 3;

const ClientFeedback = () => {
  const [current, setCurrent] = useState(0);
  const [sliding, setSliding] = useState(false);
  const [slideDir, setSlideDir] = useState(""); // "left" or "right"

  const animate = (dir, newIndex) => {
    setSlideDir(dir);
    setSliding(true);
    setTimeout(() => {
      setCurrent(newIndex);
      setSliding(false);
      setSlideDir("");
    }, 350); // matches CSS transition duration
  };

  const prev = () => {
    if (current === 0 || sliding) return;
    animate("right", current - 1);
  };

  const next = () => {
    if (current >= feedbacks.length - VISIBLE || sliding) return;
    animate("left", current + 1);
  };

  const visible = feedbacks.slice(current, current + VISIBLE);

  return (
    <section className="cf-section">
      <h2 className="cf-heading">Client Feedback!</h2>

      <div className="cf-nav">
        <button className="cf-btn" onClick={prev} disabled={current === 0}>
          &#8249;
        </button>
        <button
          className="cf-btn cf-btn-active"
          onClick={next}
          disabled={current >= feedbacks.length - VISIBLE}
        >
          &#8250;
        </button>
      </div>

      <div
        className={`cf-cards${sliding ? ` cf-slide-${slideDir}` : ""}`}
      >
        {visible.map((f, i) => (
          <div className="cf-card" key={current + i}>
            {/* Name at top */}
            <p className="cf-card-name">{f.name}</p>

            {/* Message bubble — tail bottom left */}
            <div className="cf-bubble cf-bubble-left">
              <p className="cf-bubble-text">{f.message}</p>
            </div>

            {/* Reaction image */}
            <div className="cf-reaction-wrap">
              <img
                src={reactionIcon}
                alt="reaction"
                className="cf-reaction-img"
              />
            </div>

            {/* Reply bubble — tail bottom right */}
            <div className="cf-bubble cf-bubble-right">
              <p className="cf-bubble-text" style={{ whiteSpace: "pre-line" }}>
                {f.reply}
              </p>
            </div>

            {/* Footer */}
            <div className="cf-footer">
              <img src={avatarIcon} alt={f.name} className="cf-avatar" />
              <div className="cf-footer-info">
                <span className="cf-footer-name">{f.name}</span>
                <span className="cf-footer-handle">{f.handle}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <p className="cf-quote">
        "Every great product starts as a thought. We help that thought grow,
        evolve, and turn into something people actually love to use."
      </p>
    </section>
  );
};

export default ClientFeedback;