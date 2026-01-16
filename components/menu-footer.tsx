import NextLink from "next/link";
import { VStack, Heading, Link } from "@chakra-ui/react";
import { DrupalMenuLinkContent } from "next-drupal";

interface MenuFooterProps {
  items: DrupalMenuLinkContent[];
  header
}

export function MenuFooter({ items, header, ...props }: MenuFooterProps) {
  return (
    <VStack align="start" spacing={2}  {...props}>
      <Heading 
        as="h4"
        fontFamily={"button"}
        fontWeight={"bold"}
        textTransform="uppercase"
        fontSize={{ base: "md", md: "md", lg: "md" }} 
      >
      {header}
      </Heading>
      {items?.map((item) => (
        <Link as={NextLink}
          fontFamily={"button"}
          fontWeight={"normal"}
          fontSize={{ base: "md", md: "md", lg: "md" }} 
          href={item.url} 
          key={item.id}>
          {item.title}
        </Link>
      ))}
    </VStack>
  );
}
