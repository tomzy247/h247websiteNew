"use client";

import { AboutOperationalPhilosophySection } from "@/components/aboutPageComponent";
import { AnimateBtn } from "@/components/animate-btn";
import { HaulFadeUp } from "@/components/haul-fade-up";
import { WarehouseRequestFormModal } from "@/components/request-form/warehouse-request-form-modal";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const workCards = [
  {
    title: "Storage Requirement Capture",
    body: "Cargo type, volume, and storage conditions are defined and aligned with suitable facilities.",
    dark: true,
  },
  {
    title: "Warehouse Allocation",
    body: "Goods are assigned to facilities that meet operational and environmental requirements",
    dark: false,
  },
  {
    title: "Inventory Management",
    body: "Items are logged, tracked, and monitored through structured inventory systems.",
    dark: false,
  },
  {
    title: "Access & Distribution",
    body: "Goods remain organized and accessible for retrieval, distribution, or onward movement as needed.",
    dark: true,
  },
];

export default function WarehouseClient() {
  const [isWarehouseRequestOpen, setIsWarehouseRequestOpen] = useState(false);

  return (
    <main className="bg-white text-slate-900">
      <section className="mx-auto w-full max-w-7xl px-6 py-12 md:py-16">
        <HaulFadeUp as="h1" className="text-4xl font-medium text-[#1B3B52] md:text-[45px]">
          Warehouse Services
        </HaulFadeUp>
        <HaulFadeUp
          as="h2"
          delayStep={1}
          className="mt-8 text-[16px] font-medium text-[#1B3B52] md:text-[18px]"
        >
          Structured Warehousing with Full Inventory Control
        </HaulFadeUp>
        <HaulFadeUp
          as="p"
          delayStep={2}
          className="mt-6 text-[14px] leading-relaxed text-[#1C4863] md:text-[15px] md:leading-[1.4] font-[300]"
        >
          We provide warehouse solutions tailored to different cargo requirements, ensuring goods are stored under appropriate operational conditions. Through structured inventory management systems and coordinated oversight, clients maintain full visibility and control throughout the storage lifecycle. Facilities operate under defined standards to ensure accuracy, accountability, and efficient handling at every stage.
        </HaulFadeUp>
        <HaulFadeUp as="div" delayStep={3} className="mt-8 flex flex-wrap gap-3">
          <AnimateBtn
            onClick={() => setIsWarehouseRequestOpen(true)}
            borderColor="#21445B"
            color="#21445B"
            hoverColor="#ffffff"
            activeColor="#ffffff"
            hoverBgColor="#21445B"
            className="min-w-[240px] w-full md:w-auto"
          >
            Request For Warehouse Today
          </AnimateBtn>
          <AnimateBtn
            href="/contact"
            borderColor="#21445B"
            color="#21445B"
            hoverColor="#ffffff"
            activeColor="#ffffff"
            hoverBgColor="#21445B"
            className="min-w-[240px] w-full md:w-auto"
          >
            Speak to an Advisor
          </AnimateBtn>
        </HaulFadeUp>
      </section>

      <HaulFadeUp
        as="section"
        className="relative h-[190px] w-full overflow-hidden md:h-[240px]"
      >
        <Image
          src="/images/wh01.jpg"
          alt="Organised warehouse with inventory aisles"
          fill
          priority
          quality={92}
          className="object-cover"
          sizes="100vw"
        />
      </HaulFadeUp>

      <section className="bg-[#091822] py-16 text-white md:py-20">
        <div className="mx-auto w-full max-w-6xl px-6">
          <HaulFadeUp
            as="h2"
            className="text-left md:text-center text-4xl font-medium text-[#738996] md:text-[45px]"
          >
            How It Works
          </HaulFadeUp>
          <HaulFadeUp
            as="h3"
            delayStep={1}
            className="mt-6 text-left md:text-center text-[16px] font-medium md:text-[18px]"
          >
            A Structured Approach to Warehouse Management
          </HaulFadeUp>
          <HaulFadeUp
            as="p"
            delayStep={2}
            className="mx-auto mt-6 max-w-5xl text-left md:text-center text-[14px] leading-relaxed text-slate-300 md:text-[15px] md:leading-[1.45] font-[300]"
          >
            Our warehousing operations are designed to ensure organized storage, accurate inventory tracking, and efficient handling through clearly defined processes and integrated systems.
          </HaulFadeUp>

          <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-2 md:gap-7">
            {workCards.map((card, i) => (
              <HaulFadeUp
                as="article"
                key={card.title}
                delayStep={i === 0 ? 1 : i === 1 ? 2 : i === 2 ? 3 : 4}
                className={`p-8 md:p-9 ${
                  card.dark ? "bg-haul-navy text-white" : "bg-slate-600 text-white"
                }`}
              >
                <p className="text-[16px] font-medium md:text-[18px]">{card.title}</p>
                <p className="mt-4 text-[14px] leading-relaxed text-slate-100 md:text-[15px] md:leading-[1.4] font-[300]">
                  {card.body}
                </p>
              </HaulFadeUp>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto grid w-full md:grid-cols-2">
          <HaulFadeUp as="div" className="px-6 py-12 md:px-10 md:py-16 md:pl-[140px]">
            <h2 className="text-4xl font-medium text-[#1B3B52] md:text-[45px] leading-tight">
            Store and Manage Goods with Confidence
            </h2>
            <p className="mt-6 text-[14px] leading-relaxed text-slate-600 md:text-[15px] md:leading-[1.4] font-[300]">
            Our warehousing solutions go beyond storage, they provide structured environments where goods are properly managed, tracked, and handled with care. With full visibility into inventory and defined operational standards, businesses can plan, control, and scale their storage needs efficiently.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <AnimateBtn
                href="/solutions/dedicated"
                borderColor="#21445B"
                color="#21445B"
                hoverColor="#ffffff"
                activeColor="#ffffff"
                hoverBgColor="#21445B"
                className="w-full md:w-auto"
              >
                Explore Dedicated Assets
              </AnimateBtn>
              {/* <Link
                href="/solutions#warehousing"
                className="text-xl underline md:text-[15px] font-[300]"
              >
                Discover about Warehouse
              </Link> */}
            </div>
          </HaulFadeUp>

          <HaulFadeUp
            as="div"
            delayStep={2}
            className="relative min-h-[300px] overflow-hidden md:min-h-[420px] haul-img-zoom"
          >
            <Image
              src="/images/wh02.jpg"
              alt="Warehouse storage and operations"
              fill
              quality={90}
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </HaulFadeUp>
        </div>
      </section>

      <HaulFadeUp as="div" delayStep={3}>
        <AboutOperationalPhilosophySection />
      </HaulFadeUp>

      <WarehouseRequestFormModal
        isOpen={isWarehouseRequestOpen}
        onClose={() => setIsWarehouseRequestOpen(false)}
      />
    </main>
  );
}
