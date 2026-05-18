import BounceCards from "../../../components/BounceCards";
import { useEffect, useState } from "react";

export default function Details() {
  const images: any = [
    "https://images.unsplash.com/photo-1515511210479-bc02c48ec763?w=900&q=80",
    "https://images.unsplash.com/photo-1579625197446-3b8c000acfac?w=900&q=80",
    "https://images.unsplash.com/photo-1591506557489-e8ca407063e7?w=900&q=80",
    "https://images.unsplash.com/photo-1520962922320-2038eebab146?w=900&q=80",
    "https://images.unsplash.com/photo-1628341854537-467051b49414?w=900&q=80",
  ];

  const transformStyles = [
    "rotate(5deg) translate(-120px)",
    "rotate(0deg) translate(-60px)",
    "rotate(-5deg)",
    "rotate(5deg) translate(60px)",
    "rotate(-5deg) translate(120px)",
  ];

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 640);
    };

    handleResize();

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="w-full flex items-center justify-center px-4 py-10 overflow-hidden">
      <div className="w-full max-w-[500px] flex justify-center">
        <BounceCards
          className="custom-bounceCards w-full"
          images={images}
          containerWidth={isMobile ? 320 : 500}
          containerHeight={isMobile ? 180 : 250}
          animationDelay={1}
          animationStagger={0.08}
          easeType="elastic.out(1, 0.5)"
          transformStyles={
            isMobile
              ? [
                  "rotate(5deg) translate(-70px)",
                  "rotate(0deg) translate(-35px)",
                  "rotate(-5deg)",
                  "rotate(5deg) translate(35px)",
                  "rotate(-5deg) translate(70px)",
                ]
              : transformStyles
          }
          enableHover={false}
        />
      </div>
    </div>
  );
}