"use client";
import { InfiniteMovingCards } from "./ui/infinite-moving-cards";
function Testimonials() {
  return (
    <div id="testimonials" className="mx-auto md:px-[1rem] px-[2rem] py-[2rem] rounded-md flex flex-col antialiased bg-white items-center justify-center relative overflow-hidden ">
      <h2 className="max-w-6xl my-12 pl-4 mx-auto text-xl md:text-5xl font-bold text-neutral-800 font-sans">What our Clients Say!</h2>
      <InfiniteMovingCards
        items={testimonials}
        direction="right"
        speed="slow"
      />
    </div>
  );
}
export default Testimonials

const testimonials = [
  {
    quote:
      "Our dining room, bar, and kitchen always look spotless before we open. Reliable and thorough every time.",
    name: "Restaurant & Bar",
    value: 5,
  },
  {
    quote:
      "They keep our shelves, floors, and washrooms spotless without disrupting customers during business hours.",
    name: "Retail Store",
    value: 5,
  },
  {
    quote:
      "Professional and consistent — our offices and common areas are always ready before the team arrives each morning.",
    name: "Office & Commercial",
    value: 4.5,
  },
  {
    quote:
      "They turn our venue around fast between events, floors and washrooms included. Exactly what we need.",
    name: "Event Venue",
    value: 5,
  },
  {
    quote:
      "Cleaning multiple auditoriums and washrooms on a tight schedule, and they never miss a beat.",
    name: "Entertainment Venue",
    value: 5,
  },
  {
    quote:
      "Cleaner was on time, very professional, and did a great job. I'll definitely book again for our next clean.",
    name: "Residential Client",
    value: 4.5,
  },
];
