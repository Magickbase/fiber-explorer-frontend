'use client';

import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { useState } from 'react';

// import LocaleSwitcher from '~/components/LocaleSwitcher';
// import Search from '~/components/search';
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from '~/components/ui/dropdown-menu';
import { useIsMobile } from '~/hooks';
import { Link, usePathname } from '~/i18n/navigation';
import { cn } from '~/lib/utils';

import CloseIcon from './close.svg';
import MenuIcon from './menu.svg';

export default function Header() {
  const route = usePathname();
  const t = useTranslations('common');
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const isMobile = useIsMobile();

  const links: { title: string; href: string }[] = [
    {
      title: t('Home'),
      href: '/home',
    },
    {
      title: t('NodeList'),
      href: '/nodes',
    },
  ];

  if (isMobile) {
    return (
      <header className="sticky top-0 bg-background z-10 flex h-[56px] items-center justify-between px-3 border-b border-border">
        <Link href="/home">
          <Image alt="logo" height={24} src="/img/logo.svg" width={78} />
        </Link>

        <div className="flex items-center gap-4">
          {/* <Search /> */}
          <DropdownMenu onOpenChange={setIsOpen} open={isOpen}>
            <DropdownMenuTrigger>
              {isOpen ? <CloseIcon className="cursor-pointer" /> : <MenuIcon className="cursor-pointer" />}
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-[100vw] h-[100vh] mt-4 bg-background border-none px-8 py-10">
              <div>
                {links.map(({ title, href }) => (
                  <Link
                    className="flex gap-1 items-center h-8 mb-6"
                    href={href}
                    key={title}
                    onClick={() => setIsOpen(false)}
                  >
                    <p className={`text-[16px] font-bold text-${route?.includes(href) ? 'primary' : 'secondary'}`}>
                      {title}
                    </p>
                  </Link>
                ))}
              </div>
            </DropdownMenuContent>
          </DropdownMenu>
          {/* <LocaleSwitcher /> */}
        </div>
      </header>
    );
  }
  return (
    <header className="sticky top-0 bg-background z-10 flex h-[56px] items-center px-[120px] border-b border-[#999999] gap-2">
      <Link href="/home">
        <Image alt="logo" height={24} src="/img/logo.svg" width={78} />
      </Link>

      <div className="flex flex-1 gap-3 ml-6">
        {links.map(({ title, href }) => (
          <Link
            className={cn(
              'flex gap-1 items-center px-4 hover:text-primary text-secondary transition-all duration-200',
              { 'text-primary': route?.includes(href) },
            )}
            href={href}
            key={href}
          >
            <p className={cn(`text-[16px] font-bold`)}>{title}</p>
          </Link>
        ))}
      </div>
      <div className="flex items-center">
        {/* <Search /> */}
        {/* <LocaleSwitcher /> */}
      </div>
    </header>
  );
}
