import Artistry from "@/components/Artistry";
import { productById } from "@/lib/content";

export default function Home() {
  const pieces = ["BD-0089","BD-0047","BD-0042","BD-0165"].map(id => {
    const { name, image, slug } = productById(id);
    return { name, image, slug };
  });
  return <Artistry pieces={pieces}/>;
}
