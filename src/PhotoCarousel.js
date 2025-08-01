import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectCoverflow } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/autoplay";

export default function PhotoCarousel() {
  const photos = [
    "/photos/lavanya1.jpg",
    "/photos/lavanya2.jpg",
    "/photos/lavanya3.jpg",
    "/photos/lavanya4.jpg",
    "/photos/lavanya5.jpg",
  ];

  return (
    <div className="w-screen py-20 bg-pink-50 flex flex-col items-center">
      <h2 className="text-3xl md:text-5xl font-bold text-pink-600 mb-10 drop-shadow-lg z-10 relative animate-bounce">
        🌸 The Beautiful You 🌸
      </h2>

      <Swiper
        effect={"coverflow"}
        grabCursor={true}
        centeredSlides={true}
        slidesPerView={"auto"}
        coverflowEffect={{
          rotate: 20,
          stretch: 0,
          depth: 200,
          modifier: 1,
          slideShadows: true,
        }}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        modules={[Autoplay, EffectCoverflow]}
        className="w-full max-w-6xl"
      >
        {photos.map((photo, index) => (
          <SwiperSlide
            key={index}
            className="flex justify-center items-center"
            style={{ width: "260px", height: "380px" }}
          >
            <img
              src={photo}
              alt={`Lavanya ${index + 1}`}
              className="w-[260px] h-[380px] rounded-2xl shadow-2xl border-4 border-pink-200 object-cover"
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
