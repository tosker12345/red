
import "./styles.css";
import { RootLayoutProps } from "@akanjs/client";
import { System } from "@akanjs/ui";
import { env } from "@bull/env/env.client";
import { fetch } from "@bull/client";


export const metadata = { title: "bull" };

export default function Layout({ children, params }: RootLayoutProps) {
  return (
    <System.Provider
      of={Layout}
      appName="bull"
      params={params}
      head={<link rel="icon" href="/favicon.ico" />}
      // className="bg-base-100"
      env={env}
    >
      {children}
    </System.Provider>
  );
}
  