import ContactLinks from "./ui/contact-links";
import TopNav from "./ui/topnav";

export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-zinc-50 font-sans text-zinc-900 dark:bg-black dark:text-zinc-100">
      <TopNav />
      <div className="flex flex-col items-center gap-2 text-center">
        <h1 className="text-4xl font-bold">Hello, welcome to my portfolio!</h1>
        <span className="text-2xl">Roll down to explore my projects and get in touch.</span>
      </div>
      <ContactLinks />
    </div>
  );
}
