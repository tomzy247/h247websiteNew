import { HaulFadeUp } from "@/components/haul-fade-up";
import { AnimateBtn } from "../animate-btn";

export function AboutJoinTeamSection() {
  return (
    <section className="bg-white text-left text-slate-900">
      <div className="mx-auto w-full max-w-7xl px-6 py-16 md:py-24">
        <HaulFadeUp as="div" className="max-w-xl md:max-w-[36rem]">
          <h2 className="text-3xl font-medium leading-tight text-[#1B3B52] md:text-[45px]">
            Join our amazing Team
          </h2>
          <p className="mt-6 text-base font-light leading-relaxed text-[#666666] md:text-[15px]">
            We believe it takes great people to make a great product. That&apos;s
            why we hire not only the perfect professional fits, but people who
            embody our company values and vision for transforming Africa.
          </p>
          <AnimateBtn
            href="/careers"
            borderColor="#21445B"
            color="#FFFFFF"
            hoverColor="#21445B"
            activeColor="#21445B"
            hoverBgColor="#FFFFFF"
            className="mt-10 min-h-[44px] bg-[#21445B] lg:min-w-[222px]"
          >
            See open positions
          </AnimateBtn>
        </HaulFadeUp>
      </div>
    </section>
  );
}
