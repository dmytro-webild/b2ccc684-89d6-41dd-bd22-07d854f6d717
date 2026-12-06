import HeroFloatingCard from "@/components/sections/hero/HeroFloatingCard";
import TeamRingPortraits from "@/components/sections/team/TeamRingPortraits";
import PricingRingPlans from "@/components/sections/pricing/PricingRingPlans";
import ProductCardTiers from "@/components/sections/product/ProductCardTiers";
import TestimonialRingQuotes from "@/components/sections/testimonial/TestimonialRingQuotes";
import FaqRippleAccordion from "@/components/sections/faq/FaqRippleAccordion";
import ContactRingForm from "@/components/sections/contact/ContactRingForm";
import LoaderRingCounter from "@/components/loaders/LoaderRingCounter";
import LiquidGlassCarouselSection from "@/components/sections/gallery/LiquidGlassCarouselSection";

export default function HomePage() {
  return (
    <>
      <LoaderRingCounter
        brand="Classy Nail"
      />

      <div id="home" data-webild-section="HeroFloatingCard" data-webild-section-id="HeroFloatingCard-1" data-section="home">
        <HeroFloatingCard
          shape="split"
          title="Nail Care With Attention to Detail"
          description="Manicures, pedicures, and art in Federal Way."
          primaryButton={{
            text: "Call Us Today",
            href: "tel:2535297762"
          }}
          secondaryButton={{
            text: "View Services",
            href: "#pricing"
          }}
        />
      </div>

      <div id="team" data-webild-section="TeamRingPortraits" data-webild-section-id="TeamRingPortraits-1" data-section="team">
        <TeamRingPortraits
          tag="Our Team"
          title="Meet our skilled nail technicians"
          titleDim="in Federal Way"
          items={[
            {
              title: "Natalie Kelly",
              description: "Master Nail Specialist",
              imageSrc: "https://img.b2bpic.net/free-photo/front-view-young-female-manicure-pink-t-shirt-with-black-gloves-black-mask-doing-manicure-blue_140725-24223.jpg"
            },
            {
              title: "Andre Brooks",
              description: "Salon Director",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-young-bearded-man-xa_1163-2032.jpg"
            },
            {
              title: "Leah Coleman",
              description: "Senior Nail Artist",
              imageSrc: "https://img.b2bpic.net/free-photo/happy-charming-girl-with-curly-hairstyle-smiling-with-happy-emotions-waiting-christmas_291650-732.jpg"
            },
            {
              title: "Liam Morales",
              description: "Pedicure Specialist",
              imageSrc: "https://img.b2bpic.net/free-photo/handsome-male-entrepreneur-wearing-white-shirt-posing-standing-with-crossed-arms-indoors_7502-9695.jpg"
            },
            {
              title: "Katie Ramirez",
              description: "Nail Art Technician",
              imageSrc: "https://img.b2bpic.net/free-photo/front-view-young-female-manicure-pink-t-shirt-black-cape-with-black-gloves-getting-prepared-her-job-blue_140725-24211.jpg"
            },
            {
              title: "James Barnes",
              description: "Client Care Specialist",
              imageSrc: "https://img.b2bpic.net/free-photo/man-using-smart-watch-express-pay_1170-2342.jpg"
            }
          ]}
        />
      </div>

      <div id="pricing" data-webild-section="PricingRingPlans" data-webild-section-id="PricingRingPlans-1" data-section="pricing">
        <PricingRingPlans
          tag="Service Menu"
          title="Popular salon treatments"
          titleDim="in Federal Way"
          description="Choose from essential manicures, long-lasting acrylics, custom ombré art, and relaxing pedicures."
          items={[
            {
              title: "Manicures & Fills",
              price: "$30",
              period: "starting at",
              description: "Essential hand care and refills designed for durable elegance.",
              features: [
                "Classic Manicure, $30",
                "Acrylic Fill, $40",
                "Dip Powder, $50"
              ],
              button: {
                text: "Call to visit",
                href: "#contact"
              }
            },
            {
              title: "Acrylic Full Set",
              price: "$55",
              period: "per service",
              description: "Complete nail extension service with custom shapes and long wear.",
              features: [
                "Full Set Acrylics, $55",
                "Ombré art from $15",
                "Patient shaping"
              ],
              button: {
                text: "Get directions",
                href: "#contact"
              }
            },
            {
              title: "Pedicure Care",
              price: "$45",
              period: "starting at",
              description: "Soothing foot treatments to relax and nourish your feet.",
              features: [
                "Deluxe Pedicure, $45",
                "Spa Foot Treatment, $60",
                "Exfoliating foot scrub"
              ],
              button: {
                text: "View hours",
                href: "#contact"
              }
            }
          ]}
        />
      </div>

      <div id="highlights" data-webild-section="ProductCardTiers" data-webild-section-id="ProductCardTiers-1" data-section="highlights">
        <ProductCardTiers
          tag="Specialties"
          title="Crafted for lasting"
          titleDim="beauty and comfort"
          items={[
            {
              label: "Gel & Acrylic",
              title: "Long-Lasting Sets",
              description: "Durable acrylic fills and full sets built to last."
            },
            {
              label: "Pedicures",
              title: "Relaxing Spa Care",
              description: "Soothing foot treatments with neat grooming."
            },
            {
              label: "Nail Art",
              title: "Custom Ombré Designs",
              description: "Hand-painted art and smooth ombré finishes."
            },
            {
              label: "Manicures",
              title: "Classic Hand Care",
              description: "Clean nail shaping and premium polish application."
            },
            {
              label: "Dip Powder",
              title: "Strong Natural Nails",
              description: "Lightweight dip powder for lasting strength."
            }
          ]}
        />
      </div>

      <div id="gallery" data-webild-section="LiquidGlassCarouselSection" data-webild-section-id="LiquidGlassCarouselSection-1" data-section="gallery">
        <LiquidGlassCarouselSection
          tag="Salon Showcase"
          title="Crafted with attention"
          titleDim="to detail"
          description="Slide through our showcase of manicures, custom ombré art, long-lasting acrylics, and relaxing spa pedicures."
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialRingQuotes" data-webild-section-id="TestimonialRingQuotes-1" data-section="testimonial">
        <TestimonialRingQuotes
          tag="Reviews"
          title="What Federal Way clients say"
          titleDim="from 115 Google reviews"
          items={[
            {
              quote: "Piscey did an amazing job! She always does a wonderful job and is very friendly and personable. Highly recommend Classy Nail.",
              name: "Saroeung",
              role: "Regular client",
              imageSrc: "https://img.b2bpic.net/free-photo/joyful-girl_1098-16809.jpg"
            },
            {
              quote: "The first set I got lasted me more than 3 weeks. Went to get a fill and they turned out great! The ladies are so patient.",
              name: "Arely Uribe",
              role: "Local client",
              imageSrc: "https://img.b2bpic.net/free-photo/cheerful-young-adult-person-enjoying-wineglass-friendship-celebration-event-while-sitting-living-room-happy-asian-woman-enjoying-wine-party-with-best-friends-while-smiling-camera_482257-48076.jpg"
            },
            {
              quote: "We were very happy with the attention to detail this place gave us! Clean environment and friendly service for manicures.",
              name: "Natalie Kelly",
              role: "Federal Way resident",
              imageSrc: "https://img.b2bpic.net/free-photo/beautiful-girl-denim-shorts-with-long-legs-wearing-colored-shirt_1321-783.jpg"
            },
            {
              quote: "Employees have years of experience and show great craftsmanship. Kind staff and very accommodating every single visit.",
              name: "Leah Coleman",
              role: "Federal Way client",
              imageSrc: "https://img.b2bpic.net/free-photo/smiling-woman-leaning-wall_23-2147611438.jpg"
            },
            {
              quote: "Talented staff who take their time on every nail set. My acrylic fill and ombré art always look flawless.",
              name: "Katie Ramirez",
              role: "Regular client",
              imageSrc: "https://img.b2bpic.net/free-photo/ai-generated-cute-girl-pic_23-2150649936.jpg"
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqRippleAccordion" data-webild-section-id="FaqRippleAccordion-1" data-section="faq">
        <FaqRippleAccordion
          tag="Questions"
          title="Before your visit"
          titleDim="answered plainly"
          description="Quick details on appointments, wear time, and hygiene for your Federal Way salon session."
          primaryButton={{
            text: "Call our team",
            href: "#contact"
          }}
          items={[
            {
              title: "Do I need an appointment?",
              description: "Walk-ins are welcome, but calling (253) 529-7762 reserves your spot during peak weekend hours."
            },
            {
              title: "How long do acrylic sets last?",
              description: "With proper care, our full sets and fills typically last 3 weeks before needing maintenance."
            },
            {
              title: "Are your tools fully sanitized?",
              description: "Yes, all metal instruments are thoroughly cleaned and sanitized between every single client."
            },
            {
              title: "Can I bring nail art ideas?",
              description: "Yes, show your reference photo to your technician when seated so we can match your custom art."
            },
            {
              title: "What are your opening hours?",
              description: "We are open Monday through Saturday from 10 AM to 7 PM, and Sundays opening at 10 AM."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactRingForm" data-webild-section-id="ContactRingForm-1" data-section="contact">
        <ContactRingForm
          title="Book Your Visit"
          titleDim="or call us directly today"
          fields={[
            {
              name: "name",
              label: "Full Name",
              type: "text",
              placeholder: "Your full name"
            },
            {
              name: "phone",
              label: "Phone Number",
              type: "tel",
              placeholder: "(253) 529-7762"
            },
            {
              name: "message",
              label: "Message",
              type: "textarea",
              placeholder: "Manicure, pedicure, or art ideas"
            }
          ]}
          buttonText="Send Request"
          imageSrc="https://img.b2bpic.net/free-photo/pink-gray-nail-varnish-bottles-dried-white-limonium-box-colored-background_23-2148074006.jpg"
          imageAlt="Pink and gray nail varnish bottles on dried white limonium box over colored background"
          successText="Thank you! We will get back to you shortly."
          sendingText="Sending..."
          errorText="Please call (253) 529-7762 to reach us directly."
        />
      </div>
    </>
  );
}
