import NextLink from "next/link";
import {
  Box,
  Link,
  Text,
  useColorModeValue,
  VStack,
  Stack
} from "@chakra-ui/react";
import { ChevronDownIcon, ChevronLeftIcon, ChevronRightIcon } from '@chakra-ui/icons';
import { DrupalMenuLinkContent } from "next-drupal";
import { useRouter } from "next/router";

interface MenuMainProps {
  items: DrupalMenuLinkContent[];
  useDropdown?: boolean;
}

export function MenuMain({ items, useDropdown, ...props }: MenuMainProps) {
  const router = useRouter();

  const activeItemBg = useColorModeValue("frenchGray.50", "yinmnBlue.900");
  const itemText = useColorModeValue("blue.900", "frenchGray.50");
  const hoverItemBg = useColorModeValue("frenchGray.100", "yinmnBlue.800");
  const hoverItemText = useColorModeValue("blue.900", "frenchGray.50");
  const subMenuBg = useColorModeValue("frenchGray.100", "yinmnBlue.800");

  const renderSubMenuItem = (subItem: any) => (
    <Stack key={subItem.id}>
      <Link
        as={NextLink}
        key={subItem.id}
        href={subItem.url}
        px={3}
        py={1}
        fontFamily={"sans-serif"}
        _hover={{
          bg: hoverItemBg
        }}
      >
        {subItem.title}
      </Link>
    </Stack>
  );

  const renderMenuItem = (item: any) => {
    const hasChildren = item.items && item.items.length > 0;
    const isActive =
      router.asPath === item.url ||
      `/${router.locale}${router.asPath === "/" ? "" : router.asPath}` ===
      item.url ||
      (item.url !== "/" ? router.asPath.indexOf(item.url) === 0 : false);
    // useDropdown is true and hasChildren is true, means we are a desktop submenu item
    if (useDropdown && hasChildren) {
      return (
        <Box key={item.id} position="relative">
          <Text
            as="span"
            marginRight={4}
            borderRadius={8}
            fontFamily={"button"}
            fontWeight={"bold"}
            textTransform={"uppercase"}
            px={4}
            py={3} 
            minH="48px" 
            minW="48px" 
            whiteSpace="nowrap"
            cursor="default"
            _hover={{
              textDecoration: "none",
              color: hoverItemText,
              bgColor: hoverItemBg,
              '& + div': {
                display: 'block', // Show the sub-menu
              },
            }}
          >
            {item.title} <ChevronDownIcon />
          </Text>
          <VStack
            spacing={4}
            align="start"
            display="none"
            position="absolute"
            bgColor={subMenuBg}
            shadow="md"
            padding={2}
            borderRadius={8}
            zIndex={2}
            minW="200px"
            _hover={{
              display: 'block', // Ensure the sub-menu stays visible when hovered over
            }}
          >
            {item.items.map(renderSubMenuItem)}
          </VStack>
        </Box>
      );
    } else if (hasChildren){ // We are a mobile submenu item with children
      return (
        <Stack key={item.id} gap={0}>
        <Text as="span"
          fontFamily={"button"}
          fontWeight={"bold"}
          textTransform={"uppercase"}
          whiteSpace="nowrap"
          cursor="default"
          px={4}
          py={3}
          minH="48px"
          >
          {item.title} <ChevronRightIcon />
        </Text>
        <Text padding={0} marginLeft={4} marginTop={0}>
          {item.items.map(renderSubMenuItem)}
        </Text>
        </Stack>
      )
    } else {
      return ( // we are a regular menu item with no children
        <Box key={item.id} position="relative">
          <Link
            as={NextLink}
            key={item.id}
            href={item.url}
            fontFamily={"button"}
            fontWeight={"bold"}
            fontSize={{ base: "md", md: "md", lg: "md" }}
            bgColor={isActive ? activeItemBg : "transparent"}
            color={itemText}
            marginRight={4}
            padding={2}
            borderRadius={8}
            whiteSpace="nowrap"
            textTransform="uppercase"
            _hover={{
              textDecoration: "none",
              color: hoverItemText,
              bgColor: hoverItemBg
            }}
          >
            {item.title}
          </Link>
        </Box>
      );
    }
  }

  return (
    <nav {...props}>
      <Box
        display="flex"
        flexDirection={{ base: "column", lg: "row" }}
        justifyContent="left"
      >
      {items.map(renderMenuItem)}
      </Box>
    </nav>
  );
}
