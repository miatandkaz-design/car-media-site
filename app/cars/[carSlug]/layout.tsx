import { notFound } from "next/navigation";
import { CarSiteHeader } from "@/components/car/CarSiteHeader";
import { Footer } from "@/components/Footer";
import { getCarSite } from "@/lib/car-sites/config";

type LayoutProps = {
  children: React.ReactNode;
  params: Promise<{ carSlug: string }>;
};

export default async function CarSiteLayout({ children, params }: LayoutProps) {
  const { carSlug } = await params;
  const site = getCarSite(carSlug);

  if (!site) {
    notFound();
  }

  return (
    <>
      <CarSiteHeader carSlug={carSlug} />
      {children}
      <Footer carSlug={carSlug} />
    </>
  );
}
