import { generateRouteMetadata } from "../components/generateRouteMetadata";

export async function generateMetadata() {
  return generateRouteMetadata("/markets");
}

export default function MarketsLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
