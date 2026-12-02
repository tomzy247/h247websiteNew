"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { getAxiosErrorMessage } from "@/lib/api-client";
import {
  buildContactDetailedPayload,
  contactDetailedFormSchema,
  defaultContactDetailedFormValues,
  submitContactDetailedRequest,
  type ContactDetailedFormValues
} from "@/lib/forms/contact";
import { notifyError, notifySuccess } from "@/lib/notify";
import { motion } from "framer-motion";
import PhoneInput, { getCountryCallingCode, type Country } from "react-phone-number-input";
import { Controller, useForm, useWatch } from "react-hook-form";
import { AnimateBtn } from "./animate-btn";
import { useRef, useState } from "react";

type ContactFormVariant = "default" | "hero";

type ContactFormProps = {
  variant?: ContactFormVariant;
};

const DEFAULT_COUNTRY: Country = "NG";

const NG_NATIONAL_MAX_DIGITS = 10;

/** Nigerian numbers: max 10 digits after +234 (leading 0 on national part is stripped). */
function clampNigeriaPhone(value: string | undefined) {
  if (!value) return "";
  const cc = getCountryCallingCode("NG");
  const digits = value.replace(/\D/g, "");
  let national = digits.startsWith(cc) ? digits.slice(cc.length) : digits;
  national = national.replace(/^0+/, "").slice(0, NG_NATIONAL_MAX_DIGITS);
  return national.length > 0 ? `+${cc}${national}` : `+${cc}`;
}

function nigeriaPhoneStrippedDigits(raw: string, clamped: string) {
  return raw.replace(/\D/g, "").length > clamped.replace(/\D/g, "").length;
}

export function ContactForm({ variant = "default" }: ContactFormProps) {
  const [selectedCountry, setSelectedCountry] = useState<Country>(DEFAULT_COUNTRY);
  const selectedCountryRef = useRef<Country>(DEFAULT_COUNTRY);
  /** Remount PhoneInput when we clamp NG digits — library ignores same-value prop sync (see getDerivedStateFromProps). */
  const [phoneInputSyncKey, setPhoneInputSyncKey] = useState(0);
  const phoneInputRef = useRef<HTMLInputElement>(null);
  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset
  } = useForm<ContactDetailedFormValues>({
    resolver: zodResolver(contactDetailedFormSchema),
    defaultValues: { ...defaultContactDetailedFormValues }
  });

  const onSubmit = handleSubmit(async (values) => {
    try {
      const payload = buildContactDetailedPayload(values);
      await submitContactDetailedRequest(payload);
      reset({ ...defaultContactDetailedFormValues });
      notifySuccess("Message sent. We'll get back to you soon.");
    } catch (err) {
      const apiMessage = getAxiosErrorMessage(
        err,
        "Unable to send your message right now."
      );
      if (apiMessage !== null) {
        notifyError(apiMessage);
        return;
      }
      notifyError("Network error. Please check your connection and try again.");
    }
  });

  const isHero = variant === "hero";
  const fieldClass = isHero
    ? "w-full border-0 border-b border-slate-500 bg-transparent px-0 pb-3 pt-1 text-base text-white outline-none transition focus:border-white placeholder:text-slate-400"
    : "w-full border-0 border-b border-slate-400 bg-transparent px-0 pb-3 pt-1 text-base text-[#1C4863] outline-none transition focus:border-haul-navy placeholder:text-slate-500";
  const headingClass = isHero
    ? "text-xl font-medium text-[#2678AA] md:text-[25px]"
    : "text-xl font-medium text-[#2678AA] md:text-[25px]";
  const labelClass = isHero ? "text-sm text-slate-300" : "text-sm text-slate-600";
  const errorClass = isHero ? "text-sm text-red-300" : "text-sm text-red-500";
  const hintClass = isHero ? "text-xs text-slate-400" : "text-xs text-slate-500";
  const counterClass = isHero ? "text-xs text-slate-400" : "text-xs text-slate-500";
  const messageValue = useWatch({ control, name: "message" }) ?? "";
  const messageChars = messageValue.length;
  return (
    <motion.form
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      onSubmit={(event) => {
        void onSubmit(event);
      }}
      className={
        isHero
          ? "mt-12 grid grid-cols-1 gap-y-8"
          : "mx-auto mt-8 grid max-w-5xl grid-cols-1 gap-y-10 bg-[#F7F7F7] px-8 py-12 md:px-14 md:py-16"
      }
    >
      <h2 className={headingClass}>
        Write a message to us
      </h2>

      <label className="grid gap-2 hidden">
        <span className="text-sm text-[#1C4863]">Select Message Category</span>
        {/* <select
          {...register("category")}
          className={fieldClass}
          defaultValue=""
          aria-invalid={Boolean(errors.category)}
        >
          <option value="" disabled>
            Select category
          </option>
          {CONTACT_CATEGORY_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        {errors.category ? (
          <p className="text-sm text-red-500">{errors.category.message}</p>
        ) : null} */}
      </label>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-x-10 md:gap-y-9">
        <label className="grid gap-2">
          <span className={labelClass}>Full Name</span>
          <input
            {...register("firstName")}
            className={fieldClass}
            autoComplete="given-name"
            aria-invalid={Boolean(errors.firstName)}
          />
          {errors.firstName ? (
            <p className={errorClass}>{errors.firstName.message}</p>
          ) : null}
        </label>
        <label className="grid gap-2 hidden">
          <span className="text-sm text-slate-600">Last Name</span>
          {/* <input
            {...register("lastName")}
            className={fieldClass}
            autoComplete="family-name"
            aria-invalid={Boolean(errors.lastName)}
          />
          {errors.lastName ? (
            <p className="text-sm text-red-500">{errors.lastName.message}</p>
          ) : null} */}
        </label>
        <label className="grid gap-2">
          <span className={labelClass}>Email Address</span>
          <input
            {...register("email")}
            className={fieldClass}
            type="email"
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email ? (
            <p className={errorClass}>{errors.email.message}</p>
          ) : null}
        </label>
        <label className="grid gap-2">
          <span className={labelClass}>Phone Number</span>
          <Controller
            control={control}
            name="phone"
            render={({ field }) => (
              <PhoneInput
                inputRef={phoneInputRef}
                key={`phone-${phoneInputSyncKey}`}
                country={selectedCountry}
                defaultCountry={DEFAULT_COUNTRY}
                international
                countryCallingCodeEditable={false}
                limitMaxLength={selectedCountry !== "NG"}
                placeholder="Phone number"
                value={field.value}
                onCountryChange={(country) => {
                  const nextCountry = country ?? DEFAULT_COUNTRY;
                  selectedCountryRef.current = nextCountry;
                  setSelectedCountry(nextCountry);
                  setPhoneInputSyncKey(0);
                  field.onChange("");
                }}
                onChange={(value) => {
                  const next = value ?? "";
                  const activeCountry = selectedCountryRef.current;
                  if (activeCountry !== "NG") {
                    field.onChange(next);
                    return;
                  }
                  const clamped = clampNigeriaPhone(next);
                  if (nigeriaPhoneStrippedDigits(next, clamped)) {
                    setPhoneInputSyncKey((k) => k + 1);
                    window.setTimeout(() => {
                      phoneInputRef.current?.focus();
                    }, 0);
                  }
                  field.onChange(clamped);
                }}
                onBlur={field.onBlur}
                className={`haul-phone-input ${isHero ? "haul-phone-input--hero" : "haul-phone-input--default"}`}
              />
            )}
          />
          {selectedCountry === "NG" ? (
            <p className={hintClass}>Enter number without leading 0.</p>
          ) : null}
          {errors.phone ? (
            <p className={errorClass}>{errors.phone.message}</p>
          ) : null}
        </label>
      </div>

      <label className="grid gap-2 hidden">
        <span className="text-sm text-slate-600">Company Name (Optional)</span>
        {/* <input
          {...register("companyName")}
          className={fieldClass}
          autoComplete="organization"
        /> */}
      </label>

      <label className="grid gap-2">
        <span className={labelClass}>Your Message</span>
        <textarea
          {...register("message")}
          rows={4}
          className={`${fieldClass} min-h-[160px] resize-y`}
          aria-invalid={Boolean(errors.message)}
          maxLength={1000}
        />
        <p className={counterClass}>{messageChars}/1000 characters</p>
        {errors.message ? (
          <p className={errorClass}>{errors.message.message}</p>
        ) : null}
      </label>

      <div className={isHero ? "flex justify-start" : "flex justify-end"}>
        <AnimateBtn
          type="submit"
          disabled={isSubmitting}
          borderColor="#21445B"
          color="#FFFFFF"
          hoverColor="#21445B"
          activeColor="#21445B"
          hoverBgColor="#FFFFFF"
          className={
            isHero
              ? "bg-[#21445B] min-h-[50px] min-w-[190px] disabled:cursor-not-allowed disabled:opacity-60"
              : "bg-[#21445B] min-h-[50px] min-w-[190px] disabled:cursor-not-allowed disabled:opacity-60"
          }
        >
          {isSubmitting ? "Sending..." : "Send Message"}
        </AnimateBtn>
      </div>
    </motion.form>
  );
}
