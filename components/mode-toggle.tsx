import { IconButton, useColorMode } from "@chakra-ui/react";
import { MoonIcon, SunIcon } from "@chakra-ui/icons";

export function ModeToggle() {
  const { colorMode, toggleColorMode } = useColorMode();

  const toggleColorModeHandler = () => {
    toggleColorMode();
  };

  return (
    <IconButton
      aria-label="Toggle color mode"
      icon={colorMode === "light" ? <MoonIcon /> : <SunIcon />}
      onClick={toggleColorModeHandler}
    />
  );
}
