import React from "react";
import { allProjects } from "contentlayer/generated";
import { Navigation } from "./components/nav";
import { Card } from "./components/card";
import { Article } from "./article";

const currentProjects = [
  "qard-codes",
  "reply-to-chat",
  "clinic-booking-ai",
  "tigaevents",
  "tigakyu",
  "fueltracker-ph",
  "sun-goals",
  "its-more-pun",
  "tigasoft",
];

const selectedProjects = [
  "insurance-pricing-poc",
  "charts-analytics",
  "lms-laravel",
  "winled",
  "beepo-middleware",
  "atm-safe",
  "roster-system",
];

export default function Home() {
  const published = allProjects.filter((project) => project.published);

  const current = currentProjects
      .map((slug) => published.find((project) => project.slug === slug))
      .filter(Boolean);

  const selected = selectedProjects
      .map((slug) => published.find((project) => project.slug === slug))
      .filter(Boolean);

  const groupedSlugs = new Set([
    ...currentProjects,
    ...selectedProjects,
  ]);

  const otherProjects = published
      .filter((project) => !groupedSlugs.has(project.slug))
      .sort(
          (a, b) =>
              new Date(b.date ?? Number.POSITIVE_INFINITY).getTime() -
              new Date(a.date ?? Number.POSITIVE_INFINITY).getTime(),
      );

  return (
      <div className="relative pb-16">
        <Navigation />

        <div className="px-6 pt-20 mx-auto space-y-16 max-w-7xl lg:px-8 md:pt-24 lg:pt-32">

          {/* Header */}
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl">
              Projects
            </h2>

            <p className="mt-4 text-zinc-400">
              Selected work and projects I've built over the years.
            </p>
          </div>

          {/* Current / Selected */}
          <section>
            <div className="mb-8">
              <h3 className="text-2xl font-bold tracking-tight text-zinc-100">
                Current Work
              </h3>

              <p className="mt-2 text-zinc-400">
                Products, consulting projects, and systems I've built recently.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {current.map((project) => (
                  <Card key={project!.slug}>
                    <Article project={project!} views={0} />
                  </Card>
              ))}
            </div>
          </section>

          <div className="w-full h-px bg-zinc-800" />

          {/* Selected historical work */}
          <section>
            <div className="mb-8">
              <h3 className="text-2xl font-bold tracking-tight text-zinc-100">
                Selected Work
              </h3>

              <p className="mt-2 text-zinc-400">
                Selected professional and consulting projects across different industries.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              {selected.map((project) => (
                  <Card key={project!.slug}>
                    <Article project={project!} views={0} />
                  </Card>
              ))}
            </div>
          </section>

          {/* Other projects */}
          {otherProjects.length > 0 && (
              <>
                <div className="w-full h-px bg-zinc-800" />

                <section>
                  <div className="mb-8">
                    <h3 className="text-2xl font-bold tracking-tight text-zinc-100">
                      Project Archive
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                    {otherProjects.map((project) => (
                        <Card key={project.slug}>
                          <Article project={project} views={0} />
                        </Card>
                    ))}
                  </div>
                </section>
              </>
          )}
        </div>
      </div>
  );
}