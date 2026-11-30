import PaperViewer from "@/components/PaperViewer";
import { writingList } from "@/lib/writing-list";

const URL = "/writing/address-matching/paper";
const { title, desc, pdf, site } = writingList.find((entry) => entry.paper === URL);

export const metadata = {
  metadataBase: new globalThis.URL("https://www.techdavidzhang1.com"),
  title: `${title} (paper) -- David Zhang`,
  description: desc,
  alternates: { canonical: URL },
};

export default function AddressMatchingPaper() {
  return <PaperViewer pdf={pdf} title={title} back={site} />;
}
