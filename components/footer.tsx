import NextLink from "next/link"
import { Box, Button, Container, Text, Divider, useColorMode, Flex, Link, Stack, useBreakpointValue } from "@chakra-ui/react"
import {
  DrupalBlock,
  DrupalMenuLinkContent
} from "next-drupal"
import { MenuFooter } from "components/menu-footer"
import { Logo } from "components/logo"

export interface FooterProps {
  menus: {
    main: DrupalMenuLinkContent[]
    footer: DrupalMenuLinkContent[]
    footerIndustries: DrupalMenuLinkContent[]
    footerPracticeAreas: DrupalMenuLinkContent[]
  }
  blocks: {
    footerAddress,
  }
}


export function Footer({ menus, blocks }: FooterProps) {
  const { colorMode, toggleColorMode } = useColorMode();
  const bgColor = {
    light: "berkeleyBlue.50",
    dark: "blue.900",
  };

  const borderColor = {
    light: "slateGray.300",
    dark: "slateGray.700",
  }

  const logoSize = useBreakpointValue({ base: "40px", sm: "40px", md: "60px" });
  const headerPaddingX = useBreakpointValue({ base: 6, sm: 6, md: 6 });
  const headerPaddingY = useBreakpointValue({ base: 0, sm: 0, md: 0 });

  // Block bodies

  const footerAddressBody = blocks.footerAddress.body;

  return (
    <Box
      as="footer"
      bg={bgColor[colorMode]}
      borderBottom="1px"
      borderBottomStyle="solid"
      borderBottomColor={borderColor[colorMode]}
      transition="background-color 0.3s"
      width="100%"
      paddingY={3}
    >
    <Container maxW="container.xl" px={headerPaddingX} py={headerPaddingY}>
      <Box width="100%" paddingTop={8}>
          <Flex direction={["column", "column", "row"]} gap="8">
            <Box flex={3} borderColor={"blue.100"}> 
              <Stack>
                <Box height={logoSize}>
                  <Link as={NextLink} href="/">
                    <Logo />
                  </Link>
                </Box>
                {footerAddressBody && (
                  <Box
                    width="100%"
                    dangerouslySetInnerHTML={{ __html: footerAddressBody }}
                  />
                )}
                <Box>
                <Button href="/contact-us" as="a" variant="solid" fontFamily="sans-serif" fontWeight="normal" colorScheme="caribbeanCurrent">
                  Request a Consultation
                </Button>
                </Box>
              </Stack>
            </Box>
            <Box flex={2}> 
              <MenuFooter header="About Us" items={menus.footer} />
            </Box>
            <Box flex={2}> 
              <MenuFooter header="Industries" items={menus.footerIndustries} />
            </Box>
            <Box flex={2}> 
              <MenuFooter header="Practice Areas" items={menus.footerPracticeAreas} />
            </Box>
          </Flex>
      </Box>
        <Divider borderColor={borderColor[colorMode]} mt={16} />
      <Box
        paddingY={3}>
      <Text fontSize="sm" color="subtle" mb={4}>
        &copy; {new Date().getFullYear()} Demo Law Firm. All rights reserved.{' '}
        <Link as={NextLink} href="/privacy">
          <span style={{ color: 'inherit', textDecoration: 'underline' }}>Privacy information.</span>
        </Link>
      </Text>
      </Box>
    </Container>  
    </Box>
  )
}

