import { options, type Design } from "../options";
import Studio from "../../components/Studio";
export function generateStaticParams() {
  return options.map(({ id }) => ({ design: id }));
}
export const dynamicParams = false;
export default async function Preview({
  params,
}: {
  params: Promise<{ design: Design }>;
}) {
  return <Studio design={(await params).design} />;
}
