"use client";
import { useState } from "react";
import Image from "next/image";
import { assets } from "../assets/assets";
import Sidebar from "./components/Sidebar";
import PromptBox from "./components/PromptBox";
import Message from "./components/Message";
import { User } from "@clerk/nextjs/server";

export default function Home() {
  const [expand, setExpand] = useState(false);
  const [message, setMessgaes] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  return (
    <div>
      <div className="flex h-screen">
        <Sidebar expand={expand} setExpand={setExpand} />
        <div className="flex-1 flex flex-col items-center justify-center px-4 pb-8 bg-[#292a2d] text-white relative">
          <div className="md:hidden absolute px-4 top-6 flex items-center justify-between w-full">
            <Image
              onClick={() => {
                expand ? setExpand(false) : setExpand(true);
              }}
              className="rotate-180"
              src={assets.menu_icon}
            />
            <Image className="opacity-70" src={assets.chat_icon} />
          </div>

          {message.length === 0 ? (
            <>
              <div className="flex items-center gap-3">
                <Image src={assets.logo_icon} alt="" className="h-16" />
                <p className="text-2xl font-medium">Hi, I am DeepSeek.</p>
              </div>
              <p className="text-sm mt-2">How Can I Help You Today.</p>
            </>
          ) : (
            <div>
              <Message role="user" content="what is nextjs" />
            </div>
          )}
          <PromptBox isLoading={isLoading} setIsLoading={setIsLoading} />
          <p className="text-xs  absolute bottom-1 text-gray-500">
            AI-genereted, for reference only
          </p>
        </div>
      </div>
    </div>
  );
}
