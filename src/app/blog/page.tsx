import type { Metadata } from "next";
import { BlogPage } from "./blog-page";
import { buildOpenGraph } from "@/lib/og";

export const metadata: Metadata = {
  title: "Vermont Lawn, Snow & Property Care Guides | Meticulous LLC",
  description: "What lawn care, snow removal, fencing and hardscaping cost in Rutland County, VT, and when to book each one.",
  alternates: { canonical: "/blog" },
  openGraph: buildOpenGraph({
    title: "Vermont Lawn, Snow & Property Care Guides | Meticulous LLC",
    description: "What lawn care, snow removal, fencing and hardscaping cost in Rutland County, VT, and when to book each one.",
    path: "/blog",
  }),
};

export default function Blog() {
  return <BlogPage />;
}
