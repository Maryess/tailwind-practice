import { useRef, type ReactNode } from "react";
import { TiLocationArrow } from "react-icons/ti";

interface CardProps {
  src: string;
  title: ReactNode;
  description?: string;
  isComingSoon?: boolean;
}

interface TiltProps {
  children: ReactNode;
  className?: string;
}

const BentoTilt = ({ children, className = "" }: TiltProps) => {
  const itemRef = useRef<HTMLDivElement | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = itemRef.current;
    if (!el) return;

    const { left, top, width, height } = el.getBoundingClientRect();
    const x = (e.clientX - left - width / 2) / width;
    const y = (e.clientY - top - height / 2) / height;

    el.style.transform = `
      perspective(700px)
      rotateX(${y * 6}deg)
      rotateY(${x * -6}deg)
      scale3d(0.97,0.97,0.97)
    `;
  };

  const handleMouseLeave = () => {
    const el = itemRef.current;
    if (!el) return;
    el.style.transform =
      "perspective(700px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)";
  };

  return (
    <div
      ref={itemRef}
      className={`${className} transition-transform transform-gpu duration-300 ease-out will-change-transform`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </div>
  );
};

const BentoCard = ({ src, title, description }: CardProps) => {
  return (
    <div className="relative size-full overflow-hidden rounded-xl">
      <video
        src={src}
        loop
        muted
        autoPlay
        playsInline
        className="absolute left-0 top-0 size-full object-cover object-center"
      />
      <div className="relative z-10 flex size-full flex-col justify-between p-5 text-blue-50 bg-black/20">
        <div>
          <h1 className="bento-title special-font">{title}</h1>
          {description && (
            <p className="mt-3 max-w-64 text-xs md:text-base">{description}</p>
          )}
        </div>
      </div>
    </div>
  );
};

const Features = () => {
  return (
    <section className="bg-black pb-52">
      <div className="container mx-auto px-3 md:px-10">
        {/* Текст-заголовок */}
        <div className="px-5 py-32">
          <p className="font-circular-web text-lg text-blue-50">
            Into the Metagame Layer
          </p>
          <p className="max-w-md font-circular-web text-lg text-blue-50 opacity-50">
            Immerse yourself in a rich and ever-expanding universe where a
            vibrant array of products converge into an interconnected overlay
            experience on your world.
          </p>
        </div>

        <BentoTilt className="border-hsla relative mb-10 h-96 w-full overflow-hidden rounded-xl md:h-[65vh]">
          <BentoCard
            src="/videos/feature-1.mp4"
            title={
              <>
                radi<b>n</b>t
              </>
            }
            description="A cross-platform metagame app, turning your activities across Web2 and Web3 games into a rewarding adventure."
          />
        </BentoTilt>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-7 auto-rows-[minmax(250px,1fr)]">
          <BentoTilt className="md:row-span-2 overflow-hidden rounded-xl">
            <BentoCard
              src="/videos/feature-2.mp4"
              title={
                <>
                  zig<b>m</b>a
                </>
              }
              description="An anime and gaming-inspired NFT collection — the IP primed for expansion."
            />
          </BentoTilt>

          <BentoTilt className="overflow-hidden rounded-xl">
            <BentoCard
              src="/videos/feature-3.mp4"
              title={
                <>
                  n<b>e</b>xus
                </>
              }
              description="A gamified social hub adding a new dimension of play to social interaction for Web3 communities."
            />
          </BentoTilt>

          <BentoTilt className="overflow-hidden rounded-xl">
            <BentoCard
              src="/videos/feature-4.mp4"
              title={
                <>
                  az<b>u</b>l
                </>
              }
              description="A cross-world AI Agent — elevating your gameplay to be more fun and productive."
            />
          </BentoTilt>

          <BentoTilt className="overflow-hidden rounded-xl bg-violet-300">
            <div className="flex size-full flex-col justify-between p-5">
              <h1 className="bento-title special-font max-w-64 text-black">
                M<b>o</b>re co<b>m</b>ing s<b>o</b>on!
              </h1>
              <TiLocationArrow className="m-5 scale-[5] self-end text-black" />
            </div>
          </BentoTilt>

          <BentoTilt className="overflow-hidden rounded-xl">
            <video
              src="/videos/feature-5.mp4"
              loop
              autoPlay
              muted
              playsInline
              className="size-full object-cover object-center"
            />
          </BentoTilt>
        </div>
      </div>
    </section>
  );
};

export default Features;
