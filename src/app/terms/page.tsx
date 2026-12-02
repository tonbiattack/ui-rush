import type { Metadata } from "next";
import { TermsClient } from "@/components/terms-client";

export const metadata: Metadata = {
  title: "用語図鑑 | UI Rush",
};

export default function TermsPage() {
  return <TermsClient />;
}
