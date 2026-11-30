"use client";

import { signOut } from "next-auth/react";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface INavLink {
  label: string;
  href: string;
}

interface IProps {
  navItems: INavLink[];
}

const Navigation = ({ navItems }: IProps) => {
  const pathname = usePathname();

  const session = useSession()

  console.log(session);


  return (
    <div className="container">
      {navItems.map((item) => {
        const isActive = pathname === item.href;

        return (
          <Link
            key={item.label}
            href={item.href}
            className={isActive ? "active" : ""}
          >
            {item.label}
          </Link>
        );
      })}
      {session?.data && <Link href='/profile'>Profile</Link>}

      {session?.data ? <Link href='#' onClick={() => signOut({ redirectTo: '/blog' })}>Sign Out</Link> :
        <Link href='/signin'>Sign In</Link>}
    </div>
  );
};

export { Navigation };
