import { AnnouncementBar } from "./AnnouncementBar";
import { SiteFooter } from "./SiteFooter";
import { LandingNavBar } from "./LandingNavBar";

type LandingLayoutProps = {
  children: React.ReactNode;
};

export function LandingLayout({ children }: LandingLayoutProps) {
  return (
    <div className="flex min-h-full flex-1 flex-col bg-sidebar">
      <AnnouncementBar />
      <div className="mx-auto flex w-full max-w-310 flex-1 flex-col border-x bg-background">
        <LandingNavBar />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </div>
    </div>
  );
}
