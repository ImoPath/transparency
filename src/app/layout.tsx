import React from "react";
import { CustomizerContextProvider } from "./context/customizerContext";
import MyApp from "./app";
import "./global.css";
import NextTopLoader from 'nextjs-toploader';


export const metadata = {
  title: "Program Pillar",
  description: "Program Pillar",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <NextTopLoader color="#0085db" />
        <CustomizerContextProvider>
          <MyApp>{children}</MyApp>
        </CustomizerContextProvider>
      </body>
    </html>
  );
}
