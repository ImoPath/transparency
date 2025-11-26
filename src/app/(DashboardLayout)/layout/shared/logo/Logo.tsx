"use client";

import Link from "next/link";
import { styled } from "@mui/material/styles";

import Image from "next/image";
import { useContext } from "react";
import { CustomizerContext } from "@/app/context/customizerContext";
import config from "@/app/context/config";
import Typography from "@mui/material/Typography";

export default function Logo() {
  const { isCollapse, isSidebarHover, activeDir, activeMode } =
    useContext(CustomizerContext);
  const TopbarHeight = config.topbarHeight;

  const LinkStyled = styled(Link)(() => ({
    height: TopbarHeight,
    width: isCollapse == "mini-sidebar" && !isSidebarHover ? "40px" : "180px",
    overflow: "hidden",
    display: "block",
  }));

  if (1 == 1) {
    return (
      <LinkStyled href="/">
        <Image
          src="/images/logos/coat.png"
          alt="logo"
          height={64}
          width={64}
          priority
        />
      </LinkStyled>
    );
  }

  if (activeDir === "ltr") {
    return (
      <LinkStyled href="/">
        {activeMode === "dark" ? (
          <Image
            src="/images/logos/logo-light.svg"
            alt="logo"
            height={TopbarHeight}
            width={174}
            priority
          />
        ) : (
          <Image
            src={"/images/logos/logo-dark.svg"}
            alt="logo"
            height={TopbarHeight}
            width={174}
            priority
          />
        )}
      </LinkStyled>
    );
  }

  return (
    <LinkStyled href="/">
      {activeMode === "dark" ? (
        <Image
          src="/images/logos/logo-light-rtl.svg"
          alt="logo"
          height={TopbarHeight}
          width={174}
          priority
        />
      ) : (
        <Image
          src="/images/logos/logo-dark-rtl.svg"
          alt="logo"
          height={TopbarHeight}
          width={174}
          priority
        />
      )}
    </LinkStyled>
  );
}
