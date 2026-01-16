import * as React from "react"
import NextLink from "next/link"
import { DrupalMenuLinkContent } from "next-drupal"
import {
  Box,
  Container,
  Drawer,
  DrawerBody,
  DrawerCloseButton,
  DrawerContent,
  DrawerHeader,
  DrawerOverlay,
  Flex,
  IconButton,
  Link,
  Spacer,
  useBreakpointValue,
  useColorMode,
  useDisclosure,
  VStack,
  VisuallyHidden
} from "@chakra-ui/react";
import { HamburgerIcon } from "@chakra-ui/icons";

import { Logo } from "components/logo"
import { MenuMain } from "components/menu-main"
import { FormSearch } from "components/form--search"
import { ModeToggle } from "components/mode-toggle";

export interface HeaderProps {
  menus: {
    main: DrupalMenuLinkContent[]
  }
}

export function Header({ menus }: HeaderProps) {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const { colorMode } = useColorMode();
  const [scrolling, setScrolling] = React.useState<boolean>(false);
  const logoSize = useBreakpointValue({ base: "40px", sm: "40px", md: "60px" });
  const headerPaddingX = useBreakpointValue({ base: 4, sm: 6, md: 6 });
  const headerPaddingY = useBreakpointValue({ base: 0, sm: 0, md: 0 });

  const styles = {
    light: {
      bgColor: scrolling ? "berkeleyBlue.100" : "berkeleyBlue.50",
      borderColor: "slateGray.300",
    },
    dark: {
      bgColor: scrolling ? "blue.800" : "blue.900",
      borderColor: "slateGray.700",
    },
  };

  React.useEffect(() => {
    const handleScroll = () => {
      const isScrolling = window.scrollY > 10;
      if (isScrolling !== scrolling) {
        setScrolling(isScrolling);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [scrolling]);

  return (
    <Box
      as="header"
      bg={styles[colorMode].bgColor}
      borderBottom="1px"
      borderBottomStyle="solid"
      borderBottomColor={styles[colorMode].borderColor}
      position="sticky"
      top={0}
      zIndex={10}
      transition="background-color 0.3s"
      width="100%"
      paddingY={2}
    >
      <Container maxW="container.xxl" px={headerPaddingX} py={headerPaddingY}>
        <Flex justifyContent="space-between" py={4} px={2}>
          <Box minHeight={logoSize} height={logoSize} marginRight={6}>
            <Link
              as={NextLink}
              href="/"
              aria-label="Demo Law Firm - Return to Homepage"
              role="banner"
              display="inline-block"
              height="100%"
            >
              <Logo />
              <VisuallyHidden>Demo Law Firm</VisuallyHidden>
            </Link>
          </Box>
          <Flex alignItems="center">
            <IconButton
              display={{ base: "block", lg: "none" }}
              aria-label="Open menu"
              onClick={onOpen}
              icon={<HamburgerIcon />}
            />
            <Box display={{ base: "none", lg: "flex" }}>
              <Flex gap={2} alignItems="center">
                <MenuMain items={menus.main} useDropdown={true} />
                <Spacer />
                <FormSearch />
                <Box ml={10}>
                  <ModeToggle />
                </Box>
              </Flex>
            </Box>
          </Flex>
        </Flex>
      </Container>
      <Drawer isOpen={isOpen} placement="right" onClose={onClose}>
        <DrawerOverlay />
        <DrawerContent>
          <DrawerCloseButton />
          <DrawerHeader>Menu</DrawerHeader>
          <DrawerBody>
            <VStack spacing={4} align="start">
              <MenuMain items={menus.main} />
              <FormSearch />
              <Box>
                <ModeToggle />
              </Box>
            </VStack>
          </DrawerBody>
        </DrawerContent>
      </Drawer>
    </Box>
  );
}
