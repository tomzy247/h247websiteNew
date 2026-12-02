"use client";

import { HaulFadeUp } from "@/components/haul-fade-up";

const steps = [
  {
    number: "01",
    title: "Apply",
    description:
      "Submit your application by filling out the form and uploading your resume. Make sure your details are accurate and highlight your relevant skills and experience."
  },
  {
    number: "02",
    title: "Screening",
    description:
      "Our recruitment team reviews applications to identify candidates whose qualifications and experience best match the role requirements."
  },
  {
    number: "03",
    title: "Interview",
    description:
      "Shortlisted candidates will be invited for an interview to discuss their experience, skills, and suitability for the position."
  },
  {
    number: "04",
    title: "Offer & Onboarding",
    description:
      "Successful candidates will receive an official offer and begin the onboarding process to help them smoothly transition into their new role."
  }
] as const;

export function ApplicationProcess() {
  return (
    <section className="bg-white pb-14 md:pb-16">
      <div className="mx-auto w-full max-w-7xl px-6">
        <HaulFadeUp as="div">
          <div className="flex items-center gap-3">
            <span className="h-0.5 w-8 bg-haul-peach" aria-hidden />
            <p className="text-sm font-medium text-[#1C4863]">How you get onboard</p>
          </div>
          <h2 className="mt-4 text-4xl font-medium text-haul-primary-heading md:text-[45px] text-[#1C4863]">
            Application Process
          </h2>
        </HaulFadeUp>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {steps.map((step, index) => (
            <HaulFadeUp
              as="article"
              key={step.number}
              delayStep={([1, 2, 3, 4] as const)[index]}
            >
              <div className="group flex h-full w-full flex-col rounded-sm border border-slate-200 bg-white px-6 py-8 text-left text-haul-primary-heading transition-colors duration-300 hover:border-haul-navy hover:bg-haul-navy">
                <span className="text-4xl font-semibold leading-none text-[#E9F2F7] md:text-[36px]">
                  {step.number}
                </span>
                <h3 className="mt-[10px] text-xl font-semibold text-[#0C3147] transition-colors duration-300 group-hover:text-[#136FA8] md:text-[13.68px]">
                  {step.title}
                </h3>
                <p className="mt-[10px] text-sm font-regular leading-relaxed text-[#54646D] transition-colors duration-300 group-hover:text-white md:text-[14px]">
                  {step.description}
                </p>
              </div>
            </HaulFadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
