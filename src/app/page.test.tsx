import { render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/homeComponent", () => ({
  BusinessCarousel: () => <div>Business Carousel</div>,
  ClientTestimonials: () => <div>Client Testimonials</div>,
  GetInTouch: () => <div>Get In Touch</div>,
  HomeHero: () => <h1>Connecting Businesses To Haulage Solutions</h1>,
  IntegratedOperationalSystems: () => <div>Integrated Systems</div>,
  OurBusinesses: () => <div>Our Businesses</div>,
  PartnerAssets: () => <div>Partner Assets</div>,
  TrustedClient: () => <div>Trusted Client</div>
}));

vi.mock("@/components/haul-fade-up", () => ({
  HaulFadeUp: ({ children }: { children: ReactNode }) => <div>{children}</div>
}));

import Home from "./page";

describe("Home page", () => {
  it("renders landing headline", () => {
    render(<Home />);
    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /connecting businesses to haulage solutions/i
      })
    ).toBeInTheDocument();
  });
});
