import { Approach } from "../components/Approach";
import { Areas } from "../components/Areas";
import { Contact } from "../components/Contact";
import { Enquiry } from "../components/Enquiry";
import { Faq } from "../components/Faq";
import { Hero } from "../components/Hero";
import { Process } from "../components/Process";
import { Reviews } from "../components/Reviews";
import { Services } from "../components/Services";

/**
 * Order follows the visitor's questions: can they help me (hero, services), can I
 * trust them (approach, process), do they know my area, what do others say, then
 * how do I reach them.
 */
export default function LandingPage() {
  return (
    <>
      <Hero />
      <Services />
      <Approach />
      <Process />
      <Areas />
      <Reviews />
      <Enquiry />
      <Faq />
      <Contact />
    </>
  );
}
