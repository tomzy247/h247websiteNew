"use client";

import { AboutOperationalPhilosophySection } from "@/components/aboutPageComponent";
import { AnimateBtn } from "@/components/animate-btn";
import { HaulFadeUp } from "@/components/haul-fade-up";
import { RequestFormInput } from "@/components/request-form/request-form-input";
import { RequestFormModal } from "@/components/request-form/request-form-modal";
import { RequestFormSelect } from "@/components/request-form/request-form-select";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const workCards = [
  {
    title: "Cargo Arrival Coordination",
    body: "Incoming shipments are received and aligned with handling requirements.",
    dark: true,
  },
  {
    title: "Port Handling & Clearance",
    body: "Goods are managed through port processes with structured oversight and coordination.",
    dark: false,
  },
  {
    title: "Transition Planning",
    body: "Movement from port to warehouse or final destination is organized efficiently.",
    dark: false,
  },
  {
    title: "Dispatch & Delivery",
    body: "Cargo is dispatched seamlessly with visibility across all transition points.",
    dark: true,
  },
];

export default function PortClient() {
  const [isPortRequestOpen, setIsPortRequestOpen] = useState(false);

  return (
    <main className="bg-white text-slate-900">
      <section className="mx-auto w-full max-w-7xl px-6 py-12 md:py-16">
        <HaulFadeUp
          as="h1"
          className="text-4xl font-medium text-[#1B3B52] md:text-[45px]"
        >
          Port Operations Services
        </HaulFadeUp>
        <HaulFadeUp
          as="h2"
          delayStep={1}
          className="mt-8 text-[16px] font-medium text-[#1B3B52] md:text-[18px]"
        >
          Coordinated Port Operations, Seamless Transitions
        </HaulFadeUp>
        <HaulFadeUp
          as="p"
          delayStep={2}
          className="mt-6 text-[14px] leading-relaxed text-[#1C4863] md:text-[15px] md:leading-[1.4] font-[300]"
        >
          We manage the movement of goods through port environments with
          structured coordination and operational oversight. From cargo arrival
          to final dispatch, processes are designed to reduce delays, maintain
          visibility, and ensure smooth handoffs across every stage of the
          supply chain.
        </HaulFadeUp>
        <HaulFadeUp
          as="div"
          delayStep={3}
          className="mt-8 flex flex-wrap gap-3"
        >
          <AnimateBtn
            onClick={() => setIsPortRequestOpen(true)}
            borderColor="#21445B"
            color="#21445B"
            hoverColor="#ffffff"
            activeColor="#ffffff"
            hoverBgColor="#21445B"
            className="w-full md:w-auto"
          >
            Request Port Operations Support
          </AnimateBtn>
          <AnimateBtn
            href="/contact"
            borderColor="#21445B"
            color="#21445B"
            hoverColor="#ffffff"
            activeColor="#ffffff"
            hoverBgColor="#21445B"
            className="w-full md:w-auto"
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
          src="/images/po01.jpg"
          alt="Port operations and container logistics"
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
            Structured Coordination Across Port Processes
          </HaulFadeUp>
          <HaulFadeUp
            as="p"
            delayStep={2}
            className="mx-auto mt-6 max-w-5xl text-left md:text-center text-[14px] leading-relaxed text-slate-300 md:text-[15px] md:leading-[1.45] font-[300]"
          >
            Our port operations are built on coordinated execution and defined
            processes that ensure goods move efficiently from port entry to
            final destination.
          </HaulFadeUp>

          <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-2 md:gap-7">
            {workCards.map((card, i) => (
              <HaulFadeUp
                as="article"
                key={card.title}
                delayStep={i === 0 ? 1 : i === 1 ? 2 : i === 2 ? 3 : 4}
                className={`p-8 md:p-9 ${
                  card.dark
                    ? "bg-haul-navy text-white"
                    : "bg-slate-600 text-white"
                }`}
              >
                <p className="text-[16px] font-medium md:text-[18px]">
                  {card.title}
                </p>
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
          <HaulFadeUp
            as="div"
            className="px-6 py-12 md:px-10 md:py-16 md:pl-[140px]"
          >
            <h2 className="text-4xl font-medium text-[#1B3B52] md:text-[45px] leading-tight">
            Move Cargo Through Ports with Clarity and Control
            </h2>
            <p className="mt-6 text-xl leading-relaxed text-slate-600 md:text-[15px] md:leading-[1.4] font-[300]">
            Port environments can be complex and unpredictable. Our structured approach ensures that every stage, from arrival to dispatch is coordinated, monitored, and aligned to reduce delays, improve visibility, and maintain operational efficiency.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <AnimateBtn
                href="/solutions/haulage"
                borderColor="#21445B"
                color="#21445B"
                hoverColor="#ffffff"
                activeColor="#ffffff"
                hoverBgColor="#21445B"
                className="w-full md:w-auto"
              >
                Explore Haulage Services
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
              src="/images/po01.jpg"
              alt="Port container operations"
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
            <option value="" disabled>
              What do you want to move?
            </option>
            <option>Containerized Goods</option>
            <option>Bulk Cargo</option>
            <option>Break-bulk Cargo</option>
          </RequestFormSelect>
          <RequestFormSelect defaultValue="">
            <option value="" disabled>
              Est. Monthly Volume E.g 50 tons
            </option>
            <option>Under 10 tons</option>
            <option>10 - 50 tons</option>
            <option>50+ tons</option>
          </RequestFormSelect>
          <RequestFormSelect defaultValue="">
            <option value="" disabled>
              Select Primary Route
            </option>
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
