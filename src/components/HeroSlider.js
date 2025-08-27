// src/components/HeroSlider.js
import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./HeroSlider.css";

const banners = [
  {
    src: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=1600&q=80",
    alt: "Big Sale",
    title: "Mega Sale 50% Off",
    description: "Grab the best deals on fashion and lifestyle products.",
    button: "Shop Now"
  },
  {
    src: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1600&q=80",
    alt: "New Arrivals",
    title: "New Arrivals",
    description: "Fresh collections for the new season.",
    button: "Explore"
  },
  {
    src: "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?auto=format&fit=crop&w=1600&q=80",
    alt: "Limited Time",
    title: "Limited Time Offer",
    description: "Don't miss out on our exclusive discounts.",
    button: "Grab Now"
  }
];

export default function HeroSlider() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 1500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    fade: true,
    arrows: true
  };

  return (
    <div className="hero-slider">
      <Slider {...settings}>
        {banners.map((banner, index) => (
          <div key={index} className="slide">
            <img src={banner.src} alt={banner.alt} className="hero-image" />
            <div className="overlay">
              <h2>{banner.title}</h2>
              <p>{banner.description}</p>
              <button>{banner.button}</button>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
}
