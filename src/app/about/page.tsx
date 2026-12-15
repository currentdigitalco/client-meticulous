import type { Metadata } from "next";
import { AboutPage } from "./about-page";
import { buildOpenGraph } from "@/lib/og";

export const metadata: Metadata = {
  title: "About | Meticulous LLC — Vermont Property Care Since 2009",
  description: "Owner-led, credentialed and GPS-tracked. Meet Meticulous LLC, year-round property care for Vermont homes and second homes across Rutland County since 2009.",
  alternates: { canonical: "/about" },
  openGraph: buildOpenGraph({
    title: "About | Meticulous LLC — Vermont Property Care Since 2009",
    description: "Owner-led, credentialed and GPS-tracked. Meet Meticulous LLC, year-round property care for Vermont homes and second homes across Rutland County since 2009.",
    path: "/about",
  }),
};

export default function About() {
  return <AboutPage />;
}
