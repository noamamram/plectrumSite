import { generateRouteMetadata } from "../../components/generateRouteMetadata";

export async function generateMetadata() {
  return generateRouteMetadata("/markets/gaming");
}

export default function GamingLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
