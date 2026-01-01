"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import logo from "../../assets/lightLogo.png";
import { headerMenu } from "@/app/constants/constante";
import { Github, Linkedin } from "lucide-react";

const Nav = () => {
  const pathname = usePathname();
  const router = useRouter()
  return (
    <header className="w-full flex items-center justify-between px-4 py-2">
      {/* Logo */}
      <Link href="/" className="flex items-center ">
       <div className="flex items-center">
         <Image
          src={logo}
          alt="Nihal Logo"
          priority
          className="h-28   w-28 object-contain"
        />
        {/* <p className="text-green-600/95 font-semibold">CHAIB NIHAL</p> */}
       </div>
        
      </Link>

      {/* Navigation */}
      <nav className="flex gap-2 rounded-full bg-neutral-900/80 backdrop-blur-md p-2 shadow-lg shadow-neutral-800">
        {headerMenu.map((item) => {
          const isActive = pathname === item.link;

          return (
            <Link
              key={item.id}
              href={item.link}
              aria-current={isActive ? "page" : undefined}
              className={`
                relative px-4 py-1.5 text-sm font-medium rounded-full
                transition-all duration-300
                focus:outline-none focus:ring-2 focus:ring-neutral-500
                ${
                  isActive
                    ? "bg-neutral-700 text-white shadow-inner"
                    : "text-neutral-300 hover:text-white hover:bg-neutral-800"
                }
              `}
            >
              {item.name}
            </Link>
          );
        })}

      </nav>
      
        <div className="flex items-center backdrop-blur-md p-2 shadow-lg rounded-4xl shadow-neutral-800 border gap-4 border-neutral-700  ">
          <div  className="border-r cursor-pointer border-neutral-700 px-3">
             <Linkedin onClick={()=> router.push("https://www.linkedin.com/in/nihal-chaib-1a3215208")} className="text-neutral-400 "/>
          </div>
          <div className="cursor-pointer" onClick={()=> router.push("https://github.com/CHAIBNihal")}>
             <Github className="text-neutral-400"/>
          </div>
        </div>
    </header>
  );
};

export default Nav;
