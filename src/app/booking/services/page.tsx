import ServiceSelection from "@/components/booking/ServiceSelection";

interface ServicesPageProps {
  searchParams: Promise<{
    salon?: string;
  }>;
}

export default async function ServicesPage({
  searchParams,
}: ServicesPageProps) {
  const params = await searchParams;

  return <ServiceSelection salonId={params.salon ?? "orchard"} />;
}