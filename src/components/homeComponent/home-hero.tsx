import { HomeHeroCarousel, type HomeHeroSlide } from "./home-hero-carousel";

const slides: HomeHeroSlide[] = [
  {
    imgLink: "/images/hrb4.jpg",
    fullVideoLink: "/videos/haulage.mp4",
    miniVideoLink: "/videos/hrb1.mp4",
    title: "Connecting Businesses To Haulage Solutions",
    note: "Haul247 is the platform for businesses to seamlessly book trucks across multiple geolocations using real-time technology.",
    primaryCtaLabel: "Book a Truck",
    primaryCtaAction: "truck",
    secondaryCtaHref: "/solutions/haulage",
    miniCardTitle: "Port Operations",
    miniNote:
      "Haul247 manages port operations end to end with our vibrant system of operations, processes are seamless from inception to the final finish."
  },
  {
    imgLink: "/images/hrb1.jpg",
    fullVideoLink: "/videos/port.mp4",
    miniVideoLink: "/videos/hrb2.mp4",
    title: "Coordinated Port Operations, Seamless Transitions",
    note: "We manage the movement of goods through port environments with structured coordination and operational oversight.",
    primaryCtaLabel: "Request Port Operation",
    primaryCtaAction: "port",
    secondaryCtaHref: "/solutions/port",
    miniCardTitle: "Warehousing",
    miniNote:
      "We provide warehouse solutions tailored to different cargo requirements, ensuring goods are stored under appropriate operational conditions."
  },
  {
    imgLink: "/images/hrb2.jpg",
    fullVideoLink: "/videos/warehouse.mp4",
    miniVideoLink: "/videos/hrb1.mp4",
    title: "Structured Warehousing with Full Inventory Control",
    note: "We provide warehousing tailored to different cargo requirements, managed under defined operational standards.",
    primaryCtaLabel: "Request for Warehouse",
    primaryCtaAction: "warehouse",
    secondaryCtaHref: "/solutions/warehouse",
    miniCardTitle: "Dedicated assets",
    miniNote:
      "We provide dedicated trucks for businesses that require consistent logistics capacity over defined periods"
  },
  {
    imgLink: "/images/hrb3.jpg",
    fullVideoLink: "/videos/dedicated.mp4",
    miniVideoLink: "/videos/hrb3.mp4",
    title: "Dedicated Fleet for Consistent Operations",
    note: "We provide dedicated trucks for businesses that require consistent logistics capacity over defined periods.",
    primaryCtaLabel: "Request Dedicated Assets",
    primaryCtaAction: "dedicated",
    secondaryCtaHref: "/solutions/dedicated",
    miniCardTitle: "Haulage",
    miniNote:
      "Facilities operate under defined processes so goods stay controlled, traceable, and ready for the next leg of the journey."
  },
];

export function HomeHero() {
  return <HomeHeroCarousel slides={slides} />;
}

export type { HomeHeroSlide };
