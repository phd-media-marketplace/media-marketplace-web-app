import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";

import type { TrustedPartner } from "../types";


export default function TrustBar({ data }: { data: TrustedPartner[] }) {
    const settings = {
      dots: false,
      infinite: true,
      slidesToShow: 6,
      slidesToScroll: 1,
      autoplay: true,
      speed: 2000,
      autoplaySpeed: 2000,
      cssEase: "linear"
    };

  return (
    <section className="py-8 px-6 border-b border-accent/20 bg-slate-50/50">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-sm lg:text-lg leading-6 font-medium text-primary mb-6">TRUSTED BY LEADING BRANDS AND AGENCIES ACROSS GHANA</p>
          <div className="slider-container mt-5">
            <Slider className="slick-slider" {...settings}>
              {data.map((partner: TrustedPartner) => (
                <div key={partner.name} className="slick-slide flex w-full items-center justify-center">
                  <div className="flex flex-row items-center justify-center gap-4 text-center sm:text-left">
                    <img
                      src={partner.logo}
                      alt={partner.name}
                      className="block h-10 sm:h-12 object-contain"
                      onError={(e) => {
                        const img = e.currentTarget as HTMLImageElement;
                        img.onerror = null;
                        img.src = `https://via.placeholder.com/128?text=${encodeURIComponent(partner.name)}`;
                      }}
                    />
                    <p className="hidden sm:block text-sm font-medium text-primary">{partner.name}</p>
                  </div>
                </div>
              ))}
            </Slider>
          </div>
        </div>
    </section>
  )
}
