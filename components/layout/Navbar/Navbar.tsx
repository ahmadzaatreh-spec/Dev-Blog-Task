import { getCurrentUser } from "@/lib/api";
import NavbarClient from "./NavbarClient";

export default async function Navbar() {
  const user = await getCurrentUser().catch(() => null);

  return <NavbarClient role={user?.role ?? null} />;
}