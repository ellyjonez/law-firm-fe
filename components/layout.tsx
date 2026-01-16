import { Meta, MetaProps } from "components/meta";
import { PreviewAlert } from "components/preview-alert";
import { Header, HeaderProps } from "components/header";
import { Footer, FooterProps } from "components/footer";
import { Box, Link, VStack, useColorModeValue, useTheme, VisuallyHidden, Button } from "@chakra-ui/react";
import NextLink from 'next/link';
import CookieConsent from "react-cookie-consent";

export interface LayoutProps extends HeaderProps, FooterProps {
  meta?: MetaProps;
  menus: HeaderProps["menus"] & FooterProps["menus"];
  children?: React.ReactNode;
}

export function Layout({ meta, menus, blocks, children }: LayoutProps) {
  const theme = useTheme();
  const cookieBg = useColorModeValue(theme.colors.frenchGray[100], theme.colors.yinmnBlue[800]);
  const cookieText = useColorModeValue(theme.colors.frenchGray[900], theme.colors.yinmnBlue[100]);
  const buttonBgColor = useColorModeValue(theme.colors.caribbeanCurrent[600], theme.colors.caribbeanCurrent[300]);
  const buttonText = useColorModeValue(theme.colors.yinmnBlue[50], theme.colors.frenchGray[900]);

  const ConsentContent = () => (
    <>
      Our website uses cookies to enhance your experience.{' '}
      <Link as={NextLink} href="/privacy">
        <span style={{ color: 'inherit', textDecoration: 'underline' }}>More information.</span>
      </Link>
    </>
  );


  return (
    <>
      <Meta {...meta} />
      <VStack minH="100vh" align="stretch" display="flex" flexDirection="column" spacing={0}>
        <PreviewAlert />
        <Header menus={{ main: menus.main }} />
        <Box flex="1">{children}</Box>
        <CookieConsent
          cookieName="demoCookieConsent"
          style={{ background: cookieBg, color: cookieText, boxShadow: "0 -5px 5px -5px rgba(0, 0, 0, 0.25)" }}
          buttonStyle={{ background: buttonBgColor, color: buttonText, fontFamily: "sans-serif", borderRadius: "4px"}}
          expires={150}
        >
          <Box fontFamily={"sans-serif"} fontSize={"sm"}>
          <ConsentContent />
          </Box>
        </CookieConsent>
        <Footer menus={menus} blocks={blocks} />
        <VisuallyHidden>
          <Button
            aria-label="Back to top"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >Back to top</Button>
        </VisuallyHidden>
      </VStack>
    </>
  );
}
