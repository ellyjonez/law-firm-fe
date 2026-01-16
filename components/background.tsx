import { Box, useColorMode } from "@chakra-ui/react";

interface BackgroundProps {
  imageUrl: string;
}

const borderColor = {
  light: "slateGray.300",
  dark: "slateGray.700",
}

export const Background: React.FC<BackgroundProps> = ({ imageUrl }) => {
  const { colorMode, toggleColorMode } = useColorMode();

  return (
    <Box
      bgImage={`url(${imageUrl})`}
      bgSize="cover"
      bgPosition="center 10%"
      bgAttachment="fixed"
      bgRepeat="no-repeat"
      height={{ base: "60vh", md: "60vh", lg: "70vh" }}
      borderBottom="1px"
      borderBottomStyle="solid"
      borderBottomColor={borderColor[colorMode]}
      width="100%"
      zIndex="-1"
      position="absolute"
      id="background-image"
    />
  );
};
