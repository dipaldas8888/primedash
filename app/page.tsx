import Image from "next/image";
import { Button } from "@/components/ui/button";
import { AArrowUp } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen items-center justify-center font-sans">
      <Button  variant="destructive" className="">
        <AArrowUp />Click</Button>
    </div>
  );
}
