import { ScreenConfig } from "@/components/routing/stack";

export const PUBLIC_ROUTES: ScreenConfig[] = [{ name: "loading" }];

export const UNAUTHENTICATED_ROUTES: ScreenConfig[] = [
  { name: "index" },
  { name: "otp/auth/email" },
  { name: "otp/auth/phone" },
];

export const PROTECTED_ROUTES: ScreenConfig[] = [
  { name: "otp/change/email" },
  { name: "otp/change/phone" },
  { name: "fill-user-info" },
  { name: "profile-created" },
  { name: "child/create-account" },
  { name: "child/assessment" },
  { name: "child/profile-created" },
  { name: "user/reviews" },
  { name: "user/certifications/index" },
  { name: "user/certifications/upload" },
];
