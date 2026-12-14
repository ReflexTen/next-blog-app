"use client";
import { signOut, useSession } from "next-auth/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
interface INavLink { label: string; href: string; }
interface IProps { navItems: INavLink[]; }
const Navigation = ({ navItems }: IProps) => {
  const pathname = usePathname(); const session = useSession();
  return <nav className="navigation container" aria-label="Main navigation">
    {navItems.map((item) => <Link key={item.label} href={item.href} className={pathname === item.href ? "active" : ""}>{item.label}</Link>)}
    {session.data && <Link href="/profile">Profile</Link>}
    {session.data ? <button className="navigation__sign-out" onClick={() => signOut({ redirectTo: "/blog" })}>Sign Out</button> : <Link href="/signin">Sign In</Link>}
  </nav>;
};
export { Navigation };
