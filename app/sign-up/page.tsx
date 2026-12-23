import type { Metadata } from "next";
import {
  AuthBrandPanel,
  AuthMobileHeader,
  DataUsageList,
  GoogleSignInButton,
  SignUpFooter,
  SignUpIntro,
} from "@/features/auth";
import { SignUpLayout } from "@/layouts/signup/SignUpLayout";

export const metadata: Metadata = {
  title: "Create your account · Hush",
  description:
    "Sign up for Hush with Google. Free, no ads, no Shorts, nothing plays next.",
};

export default function SignUpPage() {
  return (
    <SignUpLayout
      mobileHeader={<AuthMobileHeader />}
      brandPanel={<AuthBrandPanel />}
    >
      <SignUpIntro />
      <GoogleSignInButton className="mt-6" />
      <DataUsageList className="mt-7" />
      <SignUpFooter className="mt-auto pt-12 lg:mt-8 lg:pt-0" />
    </SignUpLayout>
  );
}
