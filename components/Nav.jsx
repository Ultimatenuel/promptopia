'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { signIn, signOut, useSession, getProviders } from 'next-auth/react';

const Nav = () => {
  const isUserLoggedIn = true;
  const [providers, setProviders] = useState(null);
  const [toggleDropdown, setToggleDropdown] = useState(false);

  useEffect(() => {
    const setUpProviders = async () => {
      const response = await getProviders();
      setProviders(response);
    };
    setUpProviders();
  }, []);

  return (
    <nav className="flex justify-between w-full mb-16 pt-3">
      <Link href="/" className="flex gap-2 flex-center">
        <Image
          src="/assets/images/logo.svg"
          alt="promptopia logo"
          width={30}
          height={30}
          className="object-contain"
        />
        <p className="logo_text font-bold">Promptopia</p>
      </Link>

      <div className="sm:hidden flex relative">
        {isUserLoggedIn ? (
          <div className="flex gap-3 md-5">
            <Image
              alt="profile"
              src="/assets/images/profile.svg"
              width={37}
              height={37}
              className="rounded-full"
              onClick={() => setToggleDropdown((prev) => !prev)}
            /> 

            <div className="flex gap-3 md:gap-5">
              <Link href="/Create-prompt"
               className="bg-gray-900 text-white px-2 py-2 rounded-md
                 hover:bg-gray-900 transition-colors; }">
                Create Post
              </Link>

              <button type="button" onClick={signOut} 
              className="bg-white
               text-black px-4 py-2 rounded-md border
                border-black hover:bg-gray-100">
                Sign Out
              </button>
            </div>

            {toggleDropdown && (
              <div className="dropdown">
                <Link
                  href="/profile"
                  className="dropdown_link"
                  onClick={() => setToggleDropdown(false)}
                >
                  Profile
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setToggleDropdown(false);
                    signOut();
                  }}
                  className='bg-gray-900 text-white px-4 py-1 rounded-md
                 hover:bg-gray-900 transition-colors'
                >
                  Sign Out
                </button>
                <Link href="/profile">
                  <Image
                    src="/assets/images/logo.svg"
                    alt="promptopia logo"
                    width={30}
                    height={30}
                    className="object-contain"
                  />
                </Link>
              </div>
            )}
          </div>
        ) : (
          <>
            {providers &&
              Object.values(providers).map((provider) => (
                <button
                  type="button"
                  key={provider.name}
                  onClick={() => signIn(provider.id)}
                  className="black_btn"
                >
                  Sign in with {provider.name}
                </button>
              ))}
          </>
        )}
      </div>
    </nav>
  );
};

export default Nav;
