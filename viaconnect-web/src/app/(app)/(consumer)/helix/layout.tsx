import { notFound, redirect } from "next/navigation";
import { HELIX_REWARDS_ENABLED } from "@/lib/feature-flags";
import { resolveSessionRole } from "@/lib/auth/resolve-session-role";
import {
  canAccessPortalPath,
  outOfRoleRedirect,
} from "@/lib/auth/session-role";
import { HelixChrome } from "./HelixChrome";

export default async function HelixLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  if (!HELIX_REWARDS_ENABLED) {
    notFound();
  }
  const session = await resolveSessionRole("app.helix.layout");
  const role = session?.role;
  if (!canAccessPortalPath(role, "/helix")) {
    redirect(outOfRoleRedirect(role, "/helix") ?? "/dashboard");
  }
  return <HelixChrome>{children}</HelixChrome>;
}
