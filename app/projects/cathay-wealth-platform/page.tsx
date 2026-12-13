import type { Metadata } from "next";
import CathayWealthContent from "./CathayWealthContent";

export const metadata: Metadata = {
  title: "Cathay Financial Holdings: 0→1 Client Wealth Platform | Mavis Kao",
  description:
    "From concept to launch — delivering an intuitive, high-impact platform. Led UX/UI design and research for a client wealth management platform from scratch, starting with mutual funds.",
};

export default function CathayWealthPlatformPage() {
  return <CathayWealthContent />;
}
