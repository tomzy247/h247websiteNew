"use client";

import { motion } from "framer-motion";
import { SeasonSectionDecor } from "@/components/season/season-section-decor";

const EASE = [0.16, 1, 0.3, 1] as const;

// PLACEHOLDER: Replace these with verified customer quotes before launch.
// Each entry needs: direct quote, name, role, company, and one measurable outcome.
const testimonials = [
  {
    quote:
      "Working with Haul247 has provided great insight to how well I can organize my company's haulage needs. I can manage, monitor and see all my trips in one place. It's amazing to see an app that can help do both haulage and warehousing seamlessly. Haul247 also puts a premium on safety of our goods and the customer service is great.",
    name: "Tosin Ajayi",
    company: "GB Foods Logistics Manager",
    metric: "One dashboard visibility",
  },
  {
    quote:
      "Before Haul247 I could barely get enough trips to maximize my trucks usage. Partnering with Haul247 has helped increase my trucks usage has increased significantly helping to make us profitable. We do over 70% more trips than we used to do on our own. Kudos! Haul247 looking forward to doing more business!",
    name: "Dike Okechukwu",
    company: "Okeymore Global Limited, Truck owner",
    metric: "70%+ more truck trips",
  },
  {
    quote:
      "We have used different haulage partners in the past but we normally have to work with so many multiple partners to move and warehouse our goods. With Haul247 this has become easier for us because they do both effectively. We can easily make our trips and ware house requests on our dashboard and the system does the rest.",
    name: "Kareem Maji",
    company: "Transport Manager, TGI",
    metric: "One partner, two services",
  },
  // {
  //   quote:
  //     "Haul247 makes it easy to generate revenue for our idle assets. My company has a few warehouses in various locations in states outside Lagos with minimal exposure. Partnering with Haul247 has enabled us activate and increase usage of our warehouses, we can see orders on our app and effectively meet those requests.",
  //   name: "Femi Jibowo",
  //   company: "Jibxie-ONC Concepts Logistics",
  //   metric: "Higher warehouse utilization",
  // },
];

export function ClientTestimonials() {
  return (
    <section className="relative overflow-visible bg-[#f5f7f9] py-16 md:py-20">
      <SeasonSectionDecor variant="bauble" />
      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-6">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: EASE }}
          className="text-xs font-semibold uppercase tracking-widest text-[#1C4863]/50"
        >
          Client Results
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, delay: 0.06, ease: EASE }}
          className="mt-3 max-w-2xl text-4xl font-medium leading-tight text-[#1B3B52] md:text-[45px]"
        >
          What our clients say
        </motion.h2>

        <div className="mt-10 grid gap-6 md:grid-cols-3 md:gap-8">
          {testimonials.map((t, index) => (
            <motion.article
              key={t.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.65, ease: EASE, delay: index * 0.1 }}
              className="flex flex-col justify-between bg-white p-8 md:p-9"
            >
              <div>
                <p className="text-[32px] font-medium leading-none text-[#1C4863]" aria-hidden>
                  &ldquo;
                </p>
                <p className="mt-2 text-[15px] font-light leading-relaxed text-slate-600">
                  {t.quote}
                </p>
              </div>
              <div className="mt-8 border-t border-slate-100 pt-6">
                <p className="text-sm font-medium text-[#1B3B52]">{t.name}</p>
                <p className="mt-1 text-xs font-light text-slate-500">{t.company}</p>
                <p className="mt-3 inline-block border-l-2 border-[#1C4863] pl-3 text-xs font-medium text-[#1C4863]">
                  {t.metric}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
