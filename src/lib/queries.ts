import { filter } from "@prismicio/client";
import { createClient } from "@/prismicio";

export async function getSettings() {
  const client = createClient();
  return client.getSingle("settings").catch(() => null);
}

export async function getDestinations() {
  const client = createClient();
  return client
    .getAllByType("destination", {
      orderings: [{ field: "my.destination.uid", direction: "asc" }],
    })
    .catch(() => []);
}

export async function getGuides(topic?: string | null) {
  const client = createClient();
  return client
    .getAllByType("guide", {
      filters: topic ? [filter.at("my.guide.topic", topic)] : [],
      orderings: [{ field: "document.first_publication_date", direction: "asc" }],
    })
    .catch(() => []);
}

export async function getHostels(destinationId?: string) {
  const client = createClient();
  return client
    .getAllByType("hostel", {
      filters: destinationId
        ? [filter.at("my.hostel.destination", destinationId)]
        : [],
      orderings: [{ field: "my.hostel.city", direction: "asc" }],
    })
    .catch(() => []);
}
