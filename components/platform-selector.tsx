"use client";

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FaInstagram, FaRedditAlien, FaPinterest } from "react-icons/fa";
import { Platform } from "@/lib/endpoints";

interface Props {
  value: Platform;
  onChange: (p: Platform) => void;
}

export function PlatformSelector({ value, onChange }: Props) {
  return (
    <Tabs value={value} onValueChange={(v) => onChange(v as Platform)}>
      <TabsList className="grid w-full grid-cols-3">
        <TabsTrigger value="instagram" className="gap-2 data-[state=active]:text-pink-600 dark:data-[state=active]:text-pink-400">
          <FaInstagram className="h-4 w-4" />
          Instagram
        </TabsTrigger>
        <TabsTrigger value="reddit" className="gap-2 data-[state=active]:text-orange-600 dark:data-[state=active]:text-orange-400">
          <FaRedditAlien className="h-4 w-4" />
          Reddit
        </TabsTrigger>
        <TabsTrigger value="pinterest" className="gap-2 data-[state=active]:text-red-600 dark:data-[state=active]:text-red-400">
          <FaPinterest className="h-4 w-4" />
          Pinterest
        </TabsTrigger>
      </TabsList>
    </Tabs>
  );
}
