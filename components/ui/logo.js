'use client';

import React from 'react';
import Link from 'next/link';

export default function Logo() {
  return (
    <div>
      <Link href="/">
        <h1 className=" p-1 text-[25.2px] md:text-[32px] font-integral font-bold leading-5  uppercase text-black">
          shop.co
        </h1>
      </Link>
    </div>
  );
}
