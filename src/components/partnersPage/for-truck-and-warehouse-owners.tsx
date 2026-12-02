"use client";

import Image from "next/image";
import { useState } from "react";
import { HaulFadeUp } from "@/components/haul-fade-up";
import { AnimateBtn } from "../animate-btn";
import { PartnerTruckAssetsFormModal } from "@/components/request-form/partner-truck-assets-form-modal";
import { PartnerWarehouseAssetsFormModal } from "@/components/request-form/partner-warehouse-assets-form-modal";

type OwnerCardBase = {
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  cta: string;
};

type OwnerCard =
  | (OwnerCardBase & { action: "partner-truck-modal" })
  | (OwnerCardBase & { action: "partner-warehouse-modal" })
  | (OwnerCardBase & { action: "link"; href: string });

const ownerCards: OwnerCard[] = [
  {
    title: "For Truck Owners",
    subtitle: "Fleet Participation Under Defined Standards",
    description:
      "Partner trucks are deployed within coordinated haulage operations, supported by real-time visibility and controlled dispatch systems. Performance is tracked, and operational compliance is maintained to ensure reliability for enterprise clients.",
    image: "/partners-truck-owner.jpg",
    imageAlt: "Tree-lined haulage route from aerial view",
    cta: "Partner your Truck Assets",
    action: "partner-truck-modal"
  },
  {
    title: "For Warehouse Owners",
    subtitle: "Managed Facilities, Integrated Systems",
    description:
      "Partner warehouses operate under unified inventory and operational standards. Through structured oversight and coordinated client allocation, facilities are positioned to deliver measurable efficiency and long-term utilization.",
    image: "/partners-warehouse-owner.png",
    imageAlt: "Warehouse district aerial grayscale image",
    cta: "Partner Your Warehouse Assets",
    action: "partner-warehouse-modal"
  }
];

export function ForTruckAndWarehouseOwners() {
  const [partnerTruckOpen, setPartnerTruckOpen] = useState(false);
  const [partnerWarehouseOpen, setPartnerWarehouseOpen] = useState(false);

  return (
    <>
      <PartnerTruckAssetsFormModal
        isOpen={partnerTruckOpen}
        onClose={() => setPartnerTruckOpen(false)}
      />
      <PartnerWarehouseAssetsFormModal
        isOpen={partnerWarehouseOpen}
        onClose={() => setPartnerWarehouseOpen(false)}
      />
      <section  className="bg-white py-10 scroll-mt-24 md:py-12">
        <div className="mx-auto w-full max-w-7xl px-6 pb-10">
          <div className="grid gap-10 md:grid-cols-2 md:gap-8">
            {ownerCards.map((card, index) => (
              <HaulFadeUp
                as="article"
                key={card.title}
                delayStep={index === 0 ? 1 : 2}
              >
                <h2 className="text-4xl font-medium text-[#1B3B52] md:text-[45px]">
                  {card.title}
                </h2>
                <p className="mt-4 text-2xl leading-snug font-light text-[#1B3B52] md:text-[25px]">
                  {card.subtitle}
                </p>
                <p className="mt-5 text-sm leading-relaxed font-light text-[#1B3B52] md:text-[15px] md:leading-[1.4]">
                  {card.description}
                </p>

                <div className="relative mt-8 aspect-square w-full overflow-hidden">
                  <Image
                    src={card.image}
                    alt={card.imageAlt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                {card.action === "partner-truck-modal" ? (
                  <div id="truck-form" className="mt-10 scroll-mt-24">
                    <AnimateBtn
                      type="button"
                      onClick={() => setPartnerTruckOpen(true)}
                      borderColor="#1C4863"
                      color="#1C4863"
                      hoverColor="#ffffff"
                      hoverBgColor="#1C4863"
                      activeColor="#ffffff"
                      className="min-h-[44px] w-full lg:min-w-[222px] md:w-auto"
                    >
                      {card.cta}
                    </AnimateBtn>
                  </div>
                ) : card.action === "partner-warehouse-modal" ? (
                  <div id="warehouse-form" className="mt-10 scroll-mt-24">
                    <AnimateBtn
                      type="button"
                      onClick={() => setPartnerWarehouseOpen(true)}
                      borderColor="#1C4863"
                      color="#1C4863"
                      hoverColor="#ffffff"
                      hoverBgColor="#1C4863"
                      activeColor="#ffffff"
                      className="min-h-[44px] w-full md:min-w-[222px] md:w-auto"
                    >
                      {card.cta}
                    </AnimateBtn>
                  </div>
                ) : (
                  <AnimateBtn
                    href={card.href}
                    borderColor="#1C4863"
                    color="#1C4863"
                    hoverColor="#ffffff"
                    hoverBgColor="#1C4863"
                    activeColor="#ffffff"
                    className="mt-10 min-h-[44px] w-full md:min-w-[222px] md:w-auto"
                  >
                    {card.cta}
                  </AnimateBtn>
                )}
              </HaulFadeUp>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
