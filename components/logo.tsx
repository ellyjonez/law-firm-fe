import * as React from "react";
import { useColorMode, useTheme } from "@chakra-ui/react";

export function Logo(props) {
  const theme = useTheme();
  const { colorMode } = useColorMode();
  const fillColor =
    colorMode === "light" ? theme.colors.blue["900"] : theme.colors.blue["50"];

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 900 220"
      height="100%"
      role="img"
      aria-label="Law, Firm & Demo, PC"
      preserveAspectRatio="xMinYMid meet"
      {...props}
    >
      <text
        x="80"
        y="88"
        fill={fillColor}
        fontFamily="Georgia, 'Times New Roman', Times, serif"
        fontSize="72"
        letterSpacing="2"
      >
        {"Law, Firm"}
      </text>

      <text
        x="80"
        y="168"
        fill={fillColor}
        fontFamily="Georgia, 'Times New Roman', Times, serif"
        fontSize="72"
        letterSpacing="2"
      >
        {"& Demo, PC"}
      </text>
    </svg>
  );
}
