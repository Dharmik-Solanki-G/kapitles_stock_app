import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import NavItems from "@/components/NavItems";
import {DropdownMenu} from "@/components/ui/dropdown-menu";
import UserDropdown from "@/components/UserDropdown";

const Header = ({user}: {user:User}) => {
    return (

        <header className="sticky top-0 flex items-center justify-between w-full p-4 header">
            <Link href="/">
                <Image
                    src="/assets/icons/logo.svg"
                    alt="Signalist logo"
                    width={140}
                    height={32}
                    className="h-8 w-auto cursor-pointer"
                />
            </Link>

            <nav className="hidden sm:block">
                <NavItems />
            </nav>

            <UserDropdown user={user} />
        </header>
    )
}

export default Header