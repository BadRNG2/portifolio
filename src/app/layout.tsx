import './globals.css';
import TopNav from '@/app/ui/topnav';
import ContactLinks from '@/app/ui/contact-links';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="relative flex min-h-screen flex-col bg-zinc-50 font-sans text-zinc-900 dark:bg-black dark:text-zinc-100">
        <TopNav />
        <main className="flex grow flex-col pt-0 pb-0">
          <div className="w-full grow p-0 md:overflow-y-auto md:p-0">{children}</div>
        </main>
        <ContactLinks />
      </body>
    </html>
  );
}