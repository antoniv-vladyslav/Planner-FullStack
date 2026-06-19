"use client";

import NextLink from "next/link";
import MuiLink from "@mui/material/Link";
import type { ComponentProps } from "react";

export default function AppLink(props: ComponentProps<typeof NextLink>) {
  return <MuiLink component={NextLink} {...props} />;
}
