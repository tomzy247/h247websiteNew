"use client";

import { AboutOperationalPhilosophySection } from "@/components/aboutPageComponent";
import { AnimateBtn } from "@/components/animate-btn";
import { HaulFadeUp } from "@/components/haul-fade-up";
import { RequestFormInput } from "@/components/request-form/request-form-input";
import { RequestFormModal } from "@/components/request-form/request-form-modal";
import { RequestFormSelect } from "@/components/request-form/request-form-select";
import { TruckRequestFormModal } from "@/components/request-form/truck-request-form-modal";
import { WarehouseRequestFormModal } from "@/components/request-form/warehouse-request-form-modal";
import { ScrollMouseIcon } from "@/components/scroll-mouse-icon";
import Image from "next/image";
import { useCallback, useRef, useState } from "react";

type SolutionCard = {
  id: string;
  title: string;
  description: string;
  image: string;
  video?: string;
  poster?: string;
  ctaPrimary: string;
  ctaSecondary: string;
  type: "video" | "image";
};

const solutionHref: Record<string, string> = {
  haulage: "/solutions/haulage",
  warehousing: "/solutions/warehouse",
  "dedicated-assets": "/solutions/dedicated",
  "port-operations": "/solutions/port",
};

const cards: SolutionCard[] = [
  {
    id: "haulage",
    title: "Haulage Services",
    description:
      "We connect businesses to a structured network of vetted trucks, ensuring reliable capacity when it is needed. Every shipment is supported by real-time tracking for full visibility from dispatch to delivery, with defined operational standards and insurance coverage in place. Consignments are handled securely and delivered with accountability at every stage",
    image: "/images/hu01.jpg",
    video: "/videos/haulage.mp4",
    poster: "/images/hu01.jpg",
    ctaPrimary: "Request For Truck Today",
    ctaSecondary: "Learn more",
    type: "video"
  },
  {
    id: "warehousing",
    title: "Warehouse Services",
    description:
      "We provide warehouse solutions tailored to different cargo requirements, ensuring goods are stored under appropriate operational conditions. Through a structured inventory management system, clients maintain visibility and control throughout the storage period. Every facility operates under defined standards to ensure order accountability and efficient handling.",
    image: "/images/wh01.jpg",
    video: "/videos/warehouse.mp4",
    poster: "/images/wh01.jpg",
    ctaPrimary: "Request For Warehouse Today",
    ctaSecondary: "Learn more",
    type: "video"
  },
  {
    id: "dedicated-assets",
    title: "Dedicated Assets For Businesses",
    description:
      "We provide dedicated fleet solutions for businesses with consistent logistics demand over defined periods, ensuring guaranteed capacity without the need for repeated sourcing. Assets are deployed exclusively for your operations, enabling predictable movement, operational control, and real-time visibility across all trips. This ensures reliability, efficiency, and alignment with your delivery targets.",
    image: "/business-caro-2.png",
    video: "/videos/dedicated.mp4",
    ctaPrimary: "Make a Request Today",
    ctaSecondary: "Learn more",
    type: "video"
  },
  {
    id: "port-operations",
    title: "Port Operations Services",
    description:
      "We manage the movement of goods through port environments with structured coordination and operational oversight. From cargo arrival to final dispatch, processes are designed to reduce delays, maintain visibility, and ensure smooth transitions across every stage of the supply chain",
    image: "/business-caro-1.png",
    video: "/videos/port.mp4",
    ctaPrimary: "Request for Port Operations",
    ctaSecondary: "Learn more",
    type: "video"
  }
];

function PlayIcon() {
  return (
    <span className="pointer-events-none absolute inset-0 flex items-center justify-center text-white">
      <span className="flex h-16 w-16 items-center justify-center rounded-full border-4 border-white">
        <span className="ml-1 text-3xl">▶</span>
      </span>
    </span>
  );
}

function HoverPlayVideo({
  src,
  poster,
  title
}: {
  src: string;
  poster: string;
  title: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlay = useCallback(() => {
    const el = videoRef.current;
    if (!el) return;
    void el.play().catch(() => {});
    setIsPlaying(true);
  }, []);

  const handleStop = useCallback(() => {
    const el = videoRef.current;
    if (!el) return;
    el.pause();
    el.currentTime = 0;
    setIsPlaying(false);
  }, []);

  return (
    <button
      type="button"
      className="h-full w-full cursor-default focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      onMouseEnter={handlePlay}
      onMouseLeave={handleStop}
      onClick={() => (isPlaying ? handleStop() : handlePlay())}
      aria-label={`${isPlaying ? "Pause" : "Play"} ${title} preview`}
    >
      <video
        ref={videoRef}
        className="h-full w-full object-cover"
        muted
        loop
        playsInline
        preload="metadata"
        poster={poster}
      >
        <source src={src} type="video/mp4" />
      </video>
    </button>
  );
}

export default function SolutionsClient() {
  const [isTruckRequestOpen, setIsTruckRequestOpen] = useState(false);
  const [isWarehouseRequestOpen, setIsWarehouseRequestOpen] = useState(false);
  const [isDedicatedRequestOpen, setIsDedicatedRequestOpen] = useState(false);
  const [isPortRequestOpen, setIsPortRequestOpen] = useState(false);

  return (
    <main className="bg-white text-slate-900">
      <section className="mx-auto w-full max-w-7xl px-6 pt-12 md:pt-16">
        <HaulFadeUp as="h1" className="text-4xl font-medium text-[#1B3B52] md:text-[45px]">
          Structured Logistics, Unified Execution
        </HaulFadeUp>
        <HaulFadeUp
          as="div"
          delayStep={1}
          className="relative mt-8 h-[465px] w-full overflow-hidden md:h-[507px]"
        >
          <Image
            src="/images/solHr1.jpg"
            alt="Container operations at sunset"
            fill
            className="object-cover"
            priority
            quality={92}
            sizes="100vw"
          />
          <div className="absolute left-6 right-6 top-6 max-w-4xl text-white md:left-14 md:top-12">
            <p className="text-[16px] md:text-[25px] font-[300]">
              Our solutions are structured around defined operational standards
              and integrated systems that ensure clarity, control, and
              consistent execution. By aligning haulage, warehousing, and asset
              management under a unified framework, we reduce friction, improve
              visibility, and deliver measurable performance across every
              engagement.
            </p>
            <hr className="my-4 max-w-[390px] bg-[#FFFFFF]" />
          </div>
          <div className="absolute bottom-8 left-8 text-white md:bottom-12 md:left-14">
            <ScrollMouseIcon />
            <p className="mt-3 text-sm">Scroll Down to Explore</p>
          </div>
        </HaulFadeUp>
      </section>

      <section className="bg-[#071829] py-14 text-white md:py-16">
        <div className="mx-auto grid w-full max-w-7xl gap-x-[140px] gap-y-[55px] px-6 md:grid-cols-2">
          {cards.map((card, i) => (
            <HaulFadeUp
              as="article"
              key={card.id}
              id={card.id}
              delayStep={([1, 2, 3, 4] as const)[i]}
            >
              <h2 className="group text-4xl font-medium text-[#738996] md:text-[45px]">
                <span className="block haul-title-clip">
                  <span className="inline-block haul-title-marquee">{card.title}</span>
                </span>
              </h2>
              <p className="group mt-5 text-sm leading-relaxed text-slate-300 md:text-[15px] md:leading-[1.45] font-[300]">
                <span className="block haul-desc-clip">
                  <span className="block haul-desc-marquee">{card.description}</span>
                </span>
              </p>

              <div className="relative mt-10 h-[250px] w-full overflow-hidden md:h-[300px] haul-img-zoom">
                {card.type === "video" ? (
                  <HoverPlayVideo
                    src={card.video ?? ""}
                    poster={card.poster ?? card.image}
                    title={card.title}
                  />
                ) : (
                  <>
                    <Image
                      src={card.image}
                      alt={card.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    <PlayIcon />
                  </>
                )}
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                {card.id === "haulage" ? (
                  <AnimateBtn
                    onClick={() => setIsTruckRequestOpen(true)}
                    borderColor="#ffffff"
                    color="#ffffff"
                    hoverColor="#1C4863"
                    hoverBgColor="#ffffff"
                    className="mt-6 md:mt-10 min-h-[44px] w-full min-w-0 sm:w-auto lg:min-w-[200px]"
                  >
                    {card.ctaPrimary}
                  </AnimateBtn>
                ) : card.id === "warehousing" ? (
                  <AnimateBtn
                    onClick={() => setIsWarehouseRequestOpen(true)}
                    borderColor="#ffffff"
                    color="#ffffff"
                    hoverColor="#1C4863"
                    hoverBgColor="#ffffff"
                    className="mt-6 md:mt-10 min-h-[44px] w-full min-w-0 sm:w-auto lg:min-w-[200px]"
                  >
                    {card.ctaPrimary}
                  </AnimateBtn>
                ) : card.id === "dedicated-assets" ? (
                  <AnimateBtn
                    onClick={() => setIsDedicatedRequestOpen(true)}
                    borderColor="#ffffff"
                    color="#ffffff"
                    hoverColor="#1C4863"
                    hoverBgColor="#ffffff"
                    className="mt-6 md:mt-10 min-h-[44px] w-full min-w-0 sm:w-auto lg:min-w-[200px]"
                  >
                    {card.ctaPrimary}
                  </AnimateBtn>
                ) : card.id === "port-operations" ? (
                  <AnimateBtn
                    onClick={() => setIsPortRequestOpen(true)}
                    borderColor="#ffffff"
                    color="#ffffff"
                    hoverColor="#1C4863"
                    hoverBgColor="#ffffff"
                    className="mt-6 md:mt-10 min-h-[44px] w-full min-w-0 sm:w-auto lg:min-w-[200px]"
                  >
                    {card.ctaPrimary}
                  </AnimateBtn>
                ) : (
                  <AnimateBtn
                    href={solutionHref[card.id] ?? "/solutions"}
                    borderColor="#ffffff"
                    color="#ffffff"
                    hoverColor="#1C4863"
                    hoverBgColor="#ffffff"
                    className="mt-6 md:mt-10 min-h-[44px] w-full min-w-0 sm:w-auto lg:min-w-[200px]"
                  >
                    {card.ctaPrimary}
                  </AnimateBtn>
                )}
                <AnimateBtn
                  href={solutionHref[card.id] ?? "/solutions"}
                  borderColor="#ffffff"
                  color="#ffffff"
                  hoverColor="#1C4863"
                  hoverBgColor="#ffffff"
                  className="mt-2 md:mt-10 min-h-[44px] w-full min-w-0 sm:w-auto lg:min-w-[140px]"
                >
                  {card.ctaSecondary}
                </AnimateBtn>
              </div>
            </HaulFadeUp>
          ))}
        </div>
      </section>

      <HaulFadeUp as="div" delayStep={3}>
        <AboutOperationalPhilosophySection />
      </HaulFadeUp>

      <TruckRequestFormModal
        isOpen={isTruckRequestOpen}
        onClose={() => setIsTruckRequestOpen(false)}
      />
      <WarehouseRequestFormModal
        isOpen={isWarehouseRequestOpen}
        onClose={() => setIsWarehouseRequestOpen(false)}
      />
      <RequestFormModal
        isOpen={isDedicatedRequestOpen}
        onClose={() => setIsDedicatedRequestOpen(false)}
        title="Dedicated Assets Request Form"
        headerImageSrc="/images/truck-request-modal-header.png"
        submitLabel="Send Onboard Request"
      >
        <p className="mt-8 text-[14px] font-[500] leading-tight text-[#1C4863]">
          Basic Information
        </p>
        <div className="mt-5 grid gap-4 md:grid-cols-2 md:gap-8">
          <RequestFormInput placeholder="Enter Client Name" />
          <RequestFormInput placeholder="Enter Contact Person Name" />
          <RequestFormInput type="email" placeholder="Contact Person Email" />
          <RequestFormInput placeholder="Enter Phone Number" />
        </div>

        <p className="mt-8 text-[14px] font-[500] leading-tight text-[#1C4863]">
          Consignment Info
        </p>
        <div className="mt-5 grid gap-4 md:grid-cols-2 md:gap-8">
          <RequestFormSelect defaultValue="">
            <option value="" disabled>What do you want to move?</option>
            <option>Dedicated Trucks</option>
            <option>Dedicated Warehouse Space</option>
            <option>Dedicated Mixed Assets</option>
          </RequestFormSelect>
          <RequestFormSelect defaultValue="">
            <option value="" disabled>Est. Monthly Volume E.g 50 tons</option>
            <option>Under 10 tons</option>
            <option>10 - 50 tons</option>
            <option>50+ tons</option>
          </RequestFormSelect>
          <RequestFormSelect defaultValue="">
            <option value="" disabled>Select Primary Route</option>
            <option>Lagos - Ibadan</option>
            <option>Apapa - Kano</option>
            <option>Port Harcourt - Aba</option>
          </RequestFormSelect>
        </div>

        <p className="mt-8 text-[14px] font-[500] leading-tight text-[#1C4863]">
          Operation Urgency
        </p>
        <p className="mt-3 text-[14px] font-[300] text-[#607481]">
          How soon do you need this service?
        </p>
        <div className="mt-4 flex flex-wrap gap-x-10 gap-y-3 text-[14px] font-[300] text-[#607481]">
          <label className="inline-flex items-center gap-3">
            <input type="radio" name="dedicated-urgency" defaultChecked />
            Immediately
          </label>
          <label className="inline-flex items-center gap-3">
            <input type="radio" name="dedicated-urgency" />
            Within a week
          </label>
          <label className="inline-flex items-center gap-3">
            <input type="radio" name="dedicated-urgency" />
            Just exploring
          </label>
        </div>
      </RequestFormModal>
      <RequestFormModal
        isOpen={isPortRequestOpen}
        onClose={() => setIsPortRequestOpen(false)}
        title="Port Operations Request Form"
        headerImageSrc="/images/truck-request-modal-header.png"
        submitLabel="Send Onboard Request"
      >
        <p className="mt-8 text-[14px] font-[500] leading-tight text-[#1C4863]">
          Basic Information
        </p>
        <div className="mt-5 grid gap-4 md:grid-cols-2 md:gap-8">
          <RequestFormInput placeholder="Enter Client Name" />
          <RequestFormInput placeholder="Enter Contact Person Name" />
          <RequestFormInput type="email" placeholder="Contact Person Email" />
          <RequestFormInput placeholder="Enter Phone Number" />
        </div>

        <p className="mt-8 text-[14px] font-[500] leading-tight text-[#1C4863]">
          Consignment Info
        </p>
        <div className="mt-5 grid gap-4 md:grid-cols-2 md:gap-8">
          <RequestFormSelect defaultValue="">
            <option value="" disabled>What do you want to move?</option>
            <option>Containerized Goods</option>
            <option>Bulk Cargo</option>
            <option>Break-bulk Cargo</option>
          </RequestFormSelect>
          <RequestFormSelect defaultValue="">
            <option value="" disabled>Est. Monthly Volume E.g 50 tons</option>
            <option>Under 10 tons</option>
            <option>10 - 50 tons</option>
            <option>50+ tons</option>
          </RequestFormSelect>
          <RequestFormSelect defaultValue="">
            <option value="" disabled>Select Primary Route</option>
            <option>Apapa - Lagos Mainland</option>
            <option>Tin Can - Ibadan</option>
            <option>Onne - Aba</option>
          </RequestFormSelect>
        </div>

        <p className="mt-8 text-[14px] font-[500] leading-tight text-[#1C4863]">
          Operation Urgency
        </p>
        <p className="mt-3 text-[14px] font-[300] text-[#607481]">
          How soon do you need this service?
        </p>
        <div className="mt-4 flex flex-wrap gap-x-10 gap-y-3 text-[14px] font-[300] text-[#607481]">
          <label className="inline-flex items-center gap-3">
            <input type="radio" name="port-urgency" defaultChecked />
            Immediately
          </label>
          <label className="inline-flex items-center gap-3">
            <input type="radio" name="port-urgency" />
            Within a week
          </label>
          <label className="inline-flex items-center gap-3">
            <input type="radio" name="port-urgency" />
            Just exploring
          </label>
        </div>
      </RequestFormModal>
    </main>
  );
}
