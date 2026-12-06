import { Outlet } from "react-router-dom";
import NavbarGlidePill from "@/components/navbars/NavbarGlidePill";
import FooterRingHorizon from "@/components/sections/footer/FooterRingHorizon";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="glass" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarGlidePill
          brand="Classy Nail"
          navItems={[
            {
              name: "Services",
              href: "#highlights"
            },
            {
              name: "Gallery",
              href: "#gallery"
            },
            {
              name: "Pricing",
              href: "#pricing"
            },
            {
              name: "Reviews",
              href: "#testimonial"
            },
            {
              name: "FAQ",
              href: "#faq"
            }
          ]}
          primaryButton={{
            text: "Visit Us",
            href: "#contact"
          }}
          secondaryButton={{
            text: "Our Team",
            href: "#team"
          }}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="glass" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterRingHorizon
          brand="Classy Nail"
          titleMuted="Relaxing nail care"
          title="in Federal Way"
          note="Visit us at 31830 Pacific Hwy S Ste F for professional manicures, pedicures, and custom nail art. Call (253) 529-7762 to plan your visit."
          primaryButton={{
            text: "Call (253) 529-7762",
            href: "tel:2535297762"
          }}
          columns={[
            {
              title: "Services",
              links: [
                {
                  text: "Classic Manicure",
                  href: "#pricing"
                },
                {
                  text: "Deluxe Pedicure",
                  href: "#pricing"
                },
                {
                  text: "Acrylics & Fill",
                  href: "#pricing"
                }
              ]
            },
            {
              title: "Explore",
              links: [
                {
                  text: "Salon Gallery",
                  href: "#gallery"
                },
                {
                  text: "Meet the Team",
                  href: "#team"
                },
                {
                  text: "Client Reviews",
                  href: "#testimonial"
                },
                {
                  text: "Services & Pricing",
                  href: "#pricing"
                }
              ]
            },
            {
              title: "Visit Us",
              links: [
                {
                  text: "Before Your Visit",
                  href: "#faq"
                },
                {
                  text: "Location & Hours",
                  href: "#contact"
                },
                {
                  text: "Get Directions",
                  href: "#contact"
                }
              ]
            }
          ]}
          copyright="© 2026 Classy Nail. All rights reserved."
          legal={[
            {
              text: "Privacy Policy",
              href: "#"
            },
            {
              text: "Terms of Service",
              href: "#"
            }
          ]}
        />
      </footer>
    </div>
  );
}
