import { HushLogo } from "@/layouts/landing/HushLogo";

type AuthLayoutProps = {
  mobileHeader: React.ReactNode;
  brandPanel: React.ReactNode;
  children: React.ReactNode;
};

// Feature blocks come in as slots so layouts never import from features; the page composes.
export function AuthLayout({
  mobileHeader,
  brandPanel,
  children,
}: AuthLayoutProps) {
  return (
    <div className="flex min-h-dvh flex-1 flex-col bg-brand lg:grid lg:grid-cols-2 lg:bg-background xl:grid-cols-[minmax(0,1fr)_700px]">
      {mobileHeader}

      <main className="relative -mt-5 flex flex-1 flex-col items-center rounded-t-[20px] bg-background px-6 py-8 lg:mt-0 lg:justify-center lg:rounded-none lg:px-8 lg:py-24">
        <HushLogo className="absolute top-8 left-8 hidden lg:inline-flex" />
        <div className="flex w-full flex-1 flex-col lg:max-w-90 lg:flex-none">
          {children}
        </div>
      </main>

      {brandPanel}
    </div>
  );
}
