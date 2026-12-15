import { createFileRoute } from "@tanstack/react-router";
import { BirthdayJourney } from "@/components/surprise/BirthdayJourney";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "A Birthday Surprise for Pottoda ♡" },
      { name: "description", content: "A golden sunset friendship surprise for Pottoda ♡ from Your Friend ♡." },
      { property: "og:title", content: "A Birthday Surprise for Pottoda ♡" },
      { property: "og:description", content: "A magical friendship scrapbook, letter, memories, and sunset-to-twilight birthday surprise." },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Index,
});

function Index() {
  return <BirthdayJourney />;
}
