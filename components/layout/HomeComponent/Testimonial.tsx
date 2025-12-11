import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const testimonials = [
  { name: "Irene Strong", image: "https://randomuser.me/api/portraits/women/32.jpg", text: "Mean if he they been no hold mr. Is at much do made took held help." },
  { name: "Jonas Kakaroto", image: "https://randomuser.me/api/portraits/men/44.jpg", text: "Blessing it ladyship on sensible judgment settling outweigh. Civil jokes leave offer." },
  { name: "Anna Smith", image: "https://randomuser.me/api/portraits/women/68.jpg", text: "Great experience! Very helpful. They were professional and helpful throughout." },
  { name: "John Doe", image: "https://randomuser.me/api/portraits/men/72.jpg", text: "Highly recommend. Friendly and reliable team." },
  { name: "Mary Jane", image: "https://randomuser.me/api/portraits/women/65.jpg", text: "Amazing support. Highly recommend their service." },
];

export default function TestimonialSlider() {
  const settings = {
    dots: true,
    infinite: true,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: false,
    speed: 800,
    cssEase: "ease-in-out",
    arrows: true,
    pauseOnHover: true,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,  // 2 cards on tablet
        },
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,  // 1 card on mobile
        },
      },
    ],
  };

  return (
    <section className="bg-black py-16 px-4 md:px-8 lg:px-32">
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
          What Our Clients Say
        </h2>
        <p className="text-gray-300 text-base md:text-lg max-w-2xl mx-auto">
          Hear directly from our satisfied clients and see why they trust us for their solutions.
        </p>
      </div>

      <Slider {...settings}>
        {testimonials.map((t, i) => (
          <div key={i} className="px-3">
            <div className="bg-[#0c0d25]/70 shadow-lg rounded-xl p-6 text-center">
              <img
                src={t.image}
                alt={t.name}
                className="w-20 h-20 rounded-full mx-auto mb-4 object-cover"
              />
              <h3 className="text-white font-semibold mb-2">{t.name}</h3>
              <p className="text-gray-300 text-sm">{t.text}</p>
            </div>
          </div>
        ))}
      </Slider>
    </section>
  );
}
