import Image from "next/image";
import Link from "next/link";
import React from "react";
import NavItems from "./nav/nav-items";
import NavItemsMobile from "./nav/nav-items-mobile";

function Header({ user }: { user: User }) {
  return (
    <header className="sticky top-0 header">
      <div className="container header-wrapper">
        <Link href="/">
          <Image
            src="/assets/icons/logo.svg"
            alt="logo"
            width={140}
            height={32}
            className="h-10 w-auto cursor-auto"
          />
        </Link>
        <nav className="hidden sm:block">
          <NavItems />
        </nav>
        <NavItemsMobile user={user} />
      </div>
    </header>
  );
}

export default Header;
