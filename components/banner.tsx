import { Container, Heading, Box, VStack, useColorModeValue, useBreakpointValue } from "@chakra-ui/react";

interface BannerProps {
  title?: string;
  subtitle?: string;
  image?: string;
}

export const Banner: React.FC<BannerProps> = ({ title, subtitle, image }) => {
  const textColor = useColorModeValue("frenchGray.50", "berkeleyBlue.50");

  const defaultStyles = {
    height: "48vh",
    titleSize: "lg",
    bottomMargin: "4rem",
    textMaxW: "60%"
  };

  const bannerStyles = useBreakpointValue({
    base: {
      height: "38vh",
      titleSize: "md",
      bottomMargin: "3rem",
      textMaxW: "66%"
    },
    sm: {
      height: "40vh",
      titleSize: "md",
      bottomMargin: "3rem",
      textMaxW: "60%"
    },
    md: {
      height: "48vh",
      titleSize: "lg",
      bottomMargin: "4rem",
      textMaxW: "60%"
    },
    lg: {
      height: "60vh",
      titleSize: "lg",
      bottomMargin: "7rem",
      textMaxW: "62%"
    },
    xl: {
      height: "70vh",
      titleSize: "xl",
      bottomMargin: "12rem",
      textMaxW: "70%"
    },
  }) ?? defaultStyles;

  return (
    <Box
      position="relative"
      bgImage={`url(${image})`}
      height={bannerStyles?.height}
      bgPosition="center 20%"
      bgRepeat="no-repeat"
      bgSize="cover"
      zIndex={-1}
      w="full">
      <Container position="relative" minHeight="100%" maxW="container.xl" paddingX={2} paddingTop={0}>
        <Box maxW={bannerStyles?.textMaxW} py={4} position="absolute" bottom={bannerStyles?.bottomMargin} right="1">
          <VStack
            spacing={4}
            zIndex="2"
            alignItems="flex-start"
          >
            {title && (
              <Box textAlign="left" marginBottom={4} pr={4}>
                <Heading as="h1" size={bannerStyles?.titleSize} fontWeight="normal" color={textColor}>
                  {title}
                </Heading>
              </Box>
            )}
          </VStack>
        </Box>
      </Container>
    </Box>
  );
};