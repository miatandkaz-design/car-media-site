import { redirect } from "next/navigation";
import { carSiteBasePath } from "@/lib/car-sites/config";

type PageProps = {
  params: Promise<{ carSlug: string }>;
};

/** 旧「公式一覧」URL → 車種ホーム（比較表に統合済み） */
export default async function CarOfficialRedirectPage({ params }: PageProps) {
  const { carSlug } = await params;
  redirect(carSiteBasePath(carSlug));
}
