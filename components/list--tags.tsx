import { Box, Tag, Link, List, ListItem } from "@chakra-ui/react";
import NextLink from 'next/link';
import { absoluteUrl } from "lib/utils";

interface TagItem {
  name: string;
  path: string; // This is the correct type if path is a URL string.
}

interface TagListProps {
  items?: TagItem[];
}

export function TagList({ items = [] }: TagListProps) {
  return (
    <Box>
      <List styleType="none" display="flex" flexWrap="wrap" p={0}>
        {items?.map((item, index) => {
          return (
            <ListItem key={index} mr={2} mb={2}>
              <Link as={NextLink} href={item.path} >
                  <Tag cursor="pointer" fontFamily="sans-serif" px={2} py={1} fontSize="md" _hover={{ bg: 'caribbeanCurrent.600', color: 'white' }}>
                    {item.name}
                  </Tag>
              </Link>
            </ListItem>
          );
        })}
      </List>
    </Box>
  );
}
