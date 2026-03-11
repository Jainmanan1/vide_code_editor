import { cn } from "@/lib/utils";
import {Footer} from "@/modules/home/footer"
import Header from "@/modules/home/header"
import { Metadata } from "next"
export const metadata:Metadata ={
    title:{
        template:"VibeCode - Editor",
        default:"Code Editor For VibeCoders - VibeCode"
    }
}


export default function HomeLayout({ children }: { children: React.ReactNode }){
    return (
      <>
        <Header />
        <div className="absolute inset-0 grid-background" />

        <div className="pointer-events-none absolute inset-0  flex items-center justify-center bg-white [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)] dark:bg-black" />

        <main className="w-full pt-0 z-20 relative ">{children}</main>
        <footer className="z-20 relative">
          <Footer />
        </footer>
      </>
    );
}