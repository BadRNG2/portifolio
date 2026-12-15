import Home from "@/components/Home";
import { homeMeta } from "@/content/meta";

export const metadata = homeMeta("pt");
export default function Page() { return <Home locale="pt" />; }
