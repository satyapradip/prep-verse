import Challenge from "./Challenge";
import { metadataFor } from "../../../lib/publicPages";
export const metadata = metadataFor("challenge");
export default function Page() {
  return <Challenge />;
}
