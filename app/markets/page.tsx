import { redirect } from "next/navigation";

/** Other Markets opens straight on Gaming & XR; the other markets are listed there. */
export default function MarketsPage() {
  redirect("/markets/gaming");
}
