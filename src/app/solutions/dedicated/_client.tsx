"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AboutOperationalPhilosophySection } from "@/components/aboutPageComponent";
import { AnimateBtn } from "@/components/animate-btn";
import { HaulFadeUp } from "@/components/haul-fade-up";
import { apiClient, getAxiosErrorMessage } from "@/lib/api-client";
import { sanitizePhoneInput } from "@/lib/forms/phone";
import { notifyError, notifySuccess } from "@/lib/notify";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { RequestFormInput } from "@/components/request-form/request-form-input";
import { RequestFormModal } from "@/components/request-form/request-form-modal";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const workCards = [
  {
    title: "Requirement Alignment",
    body: "Business needs, routes, and capacity requirements are defined and agreed.",
    dark: true,
  },
  {
    title: "Asset Deployment",
    body: "Trucks are assigned exclusively to your operations for the agreed duration.",
    dark: false,
  },
  {
    title: "Operational Management",
    body: "Trips are coordinated, monitored, and managed through structured systems and real-time tracking",
    dark: false,
  },
  {
    title: "Performance Oversight",
    body: "Usage, performance, and delivery outcomes are tracked to ensure consistency and reliability",
    dark: true,
  },
];

const dedicatedAssetsRequestSchema = z.object({
  companyName: z.string().trim().min(1, "Company name is required."),
  companyAddress: z.string().trim().min(1, "Company address is required."),
  contactPersonName: z.string().trim().min(1, "Contact person name is required."),
  contactPersonEmail: z
    .string()
    .trim()
    .min(1, "Email is required.")
    .email("Enter a valid email address."),
  phone: z
    .string()
    .trim()
    .min(1, "Phone number is required.")
    .regex(/^\+?[1-9]\d{9,14}$/, "Use a valid phone format (e.g. +2348012345678)."),
  dedicatedTrucksPurpose: z.string().trim().min(1, "Purpose is required."),
  typesOfGoods: z.string().trim().min(1, "Type of goods is required."),
  numberOfTrucks: z.string().trim().min(1, "Number of trucks is required."),
  preferredTruckTypes: z.string().trim().min(1, "Preferred truck type is required."),
});

type DedicatedAssetsRequestValues = z.infer<typeof dedicatedAssetsRequestSchema>;

export default function DedicatedClient() {
  const [isDedicatedRequestOpen, setIsDedicatedRequestOpen] = useState(false);
  const {
    control,
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<DedicatedAssetsRequestValues>({
    resolver: zodResolver(dedicatedAssetsRequestSchema),
    defaultValues: {
      companyName: "",
      companyAddress: "",
      contactPersonName: "",
      contactPersonEmail: "",
      phone: "",
      dedicatedTrucksPurpose: "",
      typesOfGoods: "",
      numberOfTrucks: "",
      preferredTruckTypes: "",
    },
  });

  const onSubmit = handleSubmit(async (values) => {
    try {
      await apiClient.post("/onboarding/dedicated-assets-request", {
        companyName: values.companyName.trim(),
        companyAddress: values.companyAddress.trim(),
        contactPersonName: values.contactPersonName.trim(),
        contactPersonEmail: values.contactPersonEmail.trim(),
        phone: sanitizePhoneInput(values.phone),
        dedicatedTrucksPurpose: values.dedicatedTrucksPurpose.trim(),
        typesOfGoods: values.typesOfGoods.trim(),
        numberOfTrucks: values.numberOfTrucks.trim(),
        preferredTruckTypes: values.preferredTruckTypes.trim(),
      });

      reset({
        companyName: "",
        companyAddress: "",
        contactPersonName: "",
        contactPersonEmail: "",
        phone: "",
        dedicatedTrucksPurpose: "",
        typesOfGoods: "",
        numberOfTrucks: "",
        preferredTruckTypes: "",
      });
      notifySuccess("Dedicated assets request sent. We'll be in touch soon.");
      setIsDedicatedRequestOpen(false);
    } catch (err) {
      const apiMessage = getAxiosErrorMessage(
        err,
        "Unable to submit dedicated assets request right now."
      );
      if (apiMessage !== null) {
        notifyError(apiMessage);
        return;
      }
      notifyError("Network error. Please check your connection and try again.");
    }
  });

  return (
    <main className="bg-white text-slate-900">
      <section className="mx-auto w-full max-w-7xl px-6 py-12 md:py-16">
        <HaulFadeUp as="h1" className="text-4xl font-medium text-[#1B3B52] md:text-[45px]">
          Dedicated Assets Services
        </HaulFadeUp>
        <HaulFadeUp
          as="h2"
          delayStep={1}
          className="mt-8 text-[16px] font-medium text-[#1B3B52] md:text-[18px]"
        >
         Dedicated Fleet for Consistent Operations
        </HaulFadeUp>
        <HaulFadeUp
          as="p"
          delayStep={2}
          className="mt-6 text-[14px] leading-relaxed text-[#1C4863] md:text-[15px] md:leading-[1.4] font-[300]"
        >
          We provide dedicated trucks for businesses that require consistent logistics capacity over defined periods. Assets are deployed exclusively for your operations, ensuring predictable movement, operational control, and real-time visibility across all trips. This enables reliability, efficiency, and alignment with your delivery targets at scale.
        </HaulFadeUp>
        <HaulFadeUp as="div" delayStep={3} className="mt-8 flex flex-wrap gap-3">
          <AnimateBtn
            onClick={() => setIsDedicatedRequestOpen(true)}
            borderColor="#21445B"
            color="#21445B"
            hoverColor="#ffffff"
            activeColor="#ffffff"
            hoverBgColor="#21445B"
            className="w-full md:w-auto"
          >
            Request Dedicated Assets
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
          src="/images/da01.jpg"
          alt="Dedicated assets fleet deployment"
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
            A Structured Model for Dedicated Logistics Capacity
          </HaulFadeUp>
          <HaulFadeUp
            as="p"
            delayStep={2}
            className="mx-auto mt-6 max-w-5xl text-left md:text-center text-[14px] leading-relaxed text-slate-300 md:text-[15px] md:leading-[1.45] font-[300]"
          >
            Our dedicated asset model ensures that businesses have consistent access to logistics capacity through clearly defined deployment, monitoring, and operational processes.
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
            Operate with Dedicated Capacity and Control
            </h2>
            <p className="mt-6 text-[14px] leading-relaxed text-slate-600 md:text-[15px] md:leading-[1.4] font-[300]">
            With dedicated assets, your logistics operations move from reactive to predictable. You gain consistent truck availability, improved planning capability, and full operational visibility, enabling you to meet delivery targets without uncertainty or delays.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <AnimateBtn
                href="/solutions/port"
                borderColor="#21445B"
                color="#21445B"
                hoverColor="#ffffff"
                activeColor="#ffffff"
                hoverBgColor="#21445B"
                className="w-full md:w-auto"
              >
                Explore Port Operations 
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
              src="/images/da01.jpg"
              alt="Dedicated assets fleet deployment"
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
        isOpen={isDedicatedRequestOpen}
        onClose={() => setIsDedicatedRequestOpen(false)}
        title="Dedicated Assets Request Form"
        headerImageSrc="/images/truck-request-modal-header.png"
        submitLabel={isSubmitting ? "Submitting..." : "Send Onboard Request"}
        onSubmit={(event) => {
          void onSubmit(event);
        }}
      >
        <p className="mt-8 text-[14px] font-[500] leading-tight text-[#1C4863]">
          Basic Information
        </p>
        <div className="mt-5 grid gap-4 md:grid-cols-2 md:gap-8">
          <div>
            <RequestFormInput
              placeholder="Enter Company Name"
              aria-invalid={Boolean(errors.companyName)}
              {...register("companyName")}
            />
            {errors.companyName ? (
              <p className="mt-1 text-xs text-red-600">{errors.companyName.message}</p>
            ) : null}
          </div>
          <div>
            <RequestFormInput
              placeholder="Enter Company Address"
              aria-invalid={Boolean(errors.companyAddress)}
              {...register("companyAddress")}
            />
            {errors.companyAddress ? (
              <p className="mt-1 text-xs text-red-600">{errors.companyAddress.message}</p>
            ) : null}
          </div>
          <div>
            <RequestFormInput
              placeholder="Enter Contact Person Name"
              aria-invalid={Boolean(errors.contactPersonName)}
              {...register("contactPersonName")}
            />
            {errors.contactPersonName ? (
              <p className="mt-1 text-xs text-red-600">{errors.contactPersonName.message}</p>
            ) : null}
          </div>
          <div>
            <RequestFormInput
              type="email"
              placeholder="Contact Person Email"
              aria-invalid={Boolean(errors.contactPersonEmail)}
              {...register("contactPersonEmail")}
            />
            {errors.contactPersonEmail ? (
              <p className="mt-1 text-xs text-red-600">{errors.contactPersonEmail.message}</p>
            ) : null}
          </div>
          <div className="md:col-span-2">
            <Controller
              control={control}
              name="phone"
              render={({ field }) => (
                <RequestFormInput
                  placeholder="Enter Phone Number"
                  inputMode="tel"
                  autoComplete="tel"
                  aria-invalid={Boolean(errors.phone)}
                  value={field.value}
                  onBlur={field.onBlur}
                  onChange={(event) => field.onChange(sanitizePhoneInput(event.target.value))}
                />
              )}
            />
            {errors.phone ? (
              <p className="mt-1 text-xs text-red-600">{errors.phone.message}</p>
            ) : null}
          </div>
        </div>

        <p className="mt-8 text-[14px] font-[500] leading-tight text-[#1C4863]">
          Dedicated Operations Info
        </p>
        <div className="mt-5 grid gap-4 md:grid-cols-2 md:gap-8">
          <div>
            <RequestFormInput
              placeholder="Purpose of dedicated trucks"
              aria-invalid={Boolean(errors.dedicatedTrucksPurpose)}
              {...register("dedicatedTrucksPurpose")}
            />
            {errors.dedicatedTrucksPurpose ? (
              <p className="mt-1 text-xs text-red-600">{errors.dedicatedTrucksPurpose.message}</p>
            ) : null}
          </div>
          <div>
            <RequestFormInput
              placeholder="Type of goods"
              aria-invalid={Boolean(errors.typesOfGoods)}
              {...register("typesOfGoods")}
            />
            {errors.typesOfGoods ? (
              <p className="mt-1 text-xs text-red-600">{errors.typesOfGoods.message}</p>
            ) : null}
          </div>
          <div>
            <RequestFormInput
              placeholder="Number of trucks"
              aria-invalid={Boolean(errors.numberOfTrucks)}
              {...register("numberOfTrucks")}
            />
            {errors.numberOfTrucks ? (
              <p className="mt-1 text-xs text-red-600">{errors.numberOfTrucks.message}</p>
            ) : null}
          </div>
          <div>
            <RequestFormInput
              placeholder="Preferred truck types"
              aria-invalid={Boolean(errors.preferredTruckTypes)}
              {...register("preferredTruckTypes")}
            />
            {errors.preferredTruckTypes ? (
              <p className="mt-1 text-xs text-red-600">{errors.preferredTruckTypes.message}</p>
            ) : null}
          </div>
        </div>
      </RequestFormModal>
    </main>
  );
}
