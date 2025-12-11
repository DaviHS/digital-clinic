import { type PropsWithChildren } from "react";
import { Navbar } from "@/components/landingPage";

const AppLayout = ({ children }: Readonly<PropsWithChildren>) => {
  return (
    <div className="relative">
      <main > {/* Adiciona padding-top igual à altura do navbar */}
        {children}
      </main>
    </div>
  )
};

export default AppLayout;