import React, { useState } from "react";
import "../Styles/Request.css";

const Request = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  const handleVideoPlay = () => {
    setIsPlaying(true);
  };

  const handleBookingSubmit = (event) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const bookingDate = new Date(formData.get("bookingDate"));
    const formattedDate = bookingDate.toLocaleString(undefined, {
      dateStyle: "medium",
      timeStyle: "short",
    });
    const message = [
      "Table Booking Request",
      `Name: ${formData.get("name")}`,
      `Email: ${formData.get("email")}`,
      `Date and time: ${formattedDate}`,
      `Guests: ${formData.get("guests")}`,
      `Special request: ${formData.get("specialRequest") || "None"}`,
    ].join("\n");
    const whatsappUrl = `https://wa.me/918171902597?text=${encodeURIComponent(message)}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="request-container">
      {/* Video Section */}
      <div className={`video-container ${isPlaying ? "playing" : ""}`} onClick={handleVideoPlay}>
        {!isPlaying && <img src="/Images/about img.jpg" alt="Thumbnail" />}
        
        {isPlaying ? (
          <iframe
            width="100%"
            height="100%"
            src="https://www.youtube.com/embed/laI5PWA_KC4?autoplay=10"
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        ) : (
          <div className="play-button">▶</div>
        )}
      </div>

      {/* Form Section */}
      <div className="form-container">
        <h2>Book A Table Online</h2>
        <form onSubmit={handleBookingSubmit}>
          <div className="input-group">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              aria-label="Your name"
              autoComplete="name"
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              aria-label="Your email"
              autoComplete="email"
              required
            />
          </div>
          <div className="input-group">
            <input
              type="datetime-local"
              name="bookingDate"
              aria-label="Booking date and time"
              required
            />
            <select name="guests" aria-label="Number of guests" defaultValue="" required>
              <option value="" disabled>Select number of guests</option>
              <option value="1">1 person</option>
              <option value="2">2 people</option>
              <option value="3">3 people</option>
            </select>
          </div>
          <textarea
            name="specialRequest"
            placeholder="Special Request (optional)"
            aria-label="Special request"
          ></textarea>
          <button type="submit">BOOK NOW</button>
        </form>
      </div>
    </div>
  );
};

export default Request;
