"use client";
import React from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import profile from "../../assets/nihalPic.png";
import { ArrowRight, ArrowRightCircle } from "lucide";
import { ArrowRightIcon, Copy } from "lucide-react";
import { useRouter } from "next/navigation";
const StarsBackground = dynamic(() => import("./StarsBackground"), {
  ssr: false,
});

const Banner = () => {
  const router = useRouter()
  return (
    <section>
      <div className="relative min-h-screen">
        <StarsBackground />
        {/* Contenu principal */}
        <div className="relative z-10 flex flex-col min-h-screen">
          {/* Texte principal centré */}
          <div className="flex-1 flex flex-col justify-center items-center px-4">
            <div className="text-4xl md:text-5xl lg:text-6xl font-bold text-center max-w-4xl mb-48">
              <div className="flex flex-col gap-1 mt-14">
                <span className="bg-linear-to-r from-white via-neutral-600 to-green-800 bg-clip-text text-transparent">
                  Every idea deserves its chance to become real.
                </span>
                <span className="text-lg mt-5 font-semibold bg-linear-to-r from-white to-neutral-600 bg-clip-text text-transparent">
                  Hello, I'm Chaib Nihal a full stack | Mobile developer
                </span>
              </div>
              {/** little Links  */}
              <div className="flex gap-4 mt-4 items-center justify-center">
                <div onClick={()=> router.push('/Links')} className="flex gap-3 items-center border border-neutral-700 mt-3 py-3 px-6 shadow-lg hover:shadow-xl shadow-neutral-900/50 hover:shadow-neutral-800/60 rounded-3xl bg-linear-to-r from-neutral-900/30 to-neutral-800/20 hover:from-neutral-800/40 hover:to-neutral-700/30 transition-all duration-300 group cursor-pointer">
                  <span   className="text-white text-sm font-medium group-hover:text-gray-200 transition-colors duration-300">
                    Let's start together
                  </span>
                  <div className="text-gray-300 p-1.5 bg-neutral-700 rounded-full group-hover:text-white group-hover:bg-neutral-600 transition-all duration-300 group-hover:translate-x-1">
                    <ArrowRightIcon className="h-4 w-4" />
                  </div>
                </div>

                <div className="flex gap-3 items-center mt-2">
                  <Copy size={20} className="text-neutral-400" />
                  <span className="text-neutral-500 text-sm  font-bold">
                    chaibnihal1@gmail.com
                  </span>
                </div>
              </div>
            </div>
            <div></div>

            <div className="relative w-full max-w-322.5  mx-auto">
              {/* Ombre flottante au-dessus */}

              <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 w-[85%] h-24 bg-linear-to-b from-neutral-900/60 via-neutral-900/20 to-transparent rounded-t-[100%] shadow-[0_-25px_50px_12px] shadow-neutral-900/70 blur-lg"></div>

              {/* Corps de la lune */}
              <div className="h-80 border-t-8 border-neutral-100 border-b-0 rounded-t-[100%]  bg-transparent overflow-hidden"></div>

              {/* Reflet atmosphérique */}
              <div className="absolute -inset-24 rounded-t-[100%] bg-linear-to-b from-green-300/40 via-transparent to-transparent blur-2xl opacity-50"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;
