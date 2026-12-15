import Home from "@/components/Home";
import { homeMeta } from "@/content/meta";

export const metadata = homeMeta("en");
export default function Page() { return <Home locale="en" />; }
