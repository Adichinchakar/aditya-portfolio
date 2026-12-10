import Link from "next/link";
import { Hero } from "@/components/home/hero";
import { SelectedWork } from "@/components/home/selected-work";

// Short home (R1, INSPIRATION_PLAN.md): hero, work, one personal line.
// Principles, experience, about, testimonials and contact left the home page;
// testimonials wait for confirmation that the quotes are real; contact is in the header and footer.
export default function Home() {
  return (
    <div className="flex flex-col">
      <Hero />
      <SelectedWork />
      <section className="py-24 md:py-32 px-6">
        <div className="container mx-auto max-w-6xl">
          <p className="text-lg sm:text-xl text-zinc-600 max-w-2xl">
            I started in visual and motion design for a film production house. My habits for type,
            timing and composition still come from there.{" "}
            <Link href="/about" className="text-accent underline underline-offset-4 hover:text-accent-strong transition-colors rounded-sm">
              More about me
            </Link>
          </p>
        </div>
      </section>
    </div>
  );
}
