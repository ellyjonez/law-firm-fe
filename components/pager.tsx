import { usePagination, usePaginationProps } from "hooks/use-pagination";
import NextLink from 'next/link';
import { Link, List, ListItem, Button, Box, VisuallyHidden } from "@chakra-ui/react";
import { ChevronLeftIcon, ChevronRightIcon } from '@chakra-ui/icons';

export interface PagerProps extends React.HTMLAttributes<HTMLElement> {
  current: number
  total: number
  href: usePaginationProps["href"]
}

export function Pager({ current, total, href, ...props }: PagerProps) {
  const items = usePagination({
    current,
    total,
    href,
  });

  return (
    <nav role="navigation" aria-labelledby="pagination-heading" {...props}>
      <VisuallyHidden as="h2" id="pagination-heading">
        Pagination
      </VisuallyHidden>
      <List display="flex" justifyContent="center" alignItems="baseline" spacing={4} flexWrap="wrap">
        {items.map((link, index) => (
          <ListItem key={index}>
            <Button
              as={NextLink}
              href={link.href as string}
              variant={link.isCurrent ? "solid" : "ghost"}
              fontFamily={"sans-serif"}
              fontWeight="normal"
              _hover={{ bg: 'caribbeanCurrent.600', color: 'white' }}
              _active={{ bg: "blue.800", color: "white" }}
              mr={2}
            >
              {link.type === "previous" && <ChevronLeftIcon boxSize={4} />}
              {link.display}
              {link.type === "next" && <ChevronRightIcon boxSize={4} />}
            </Button>
          </ListItem>
        ))}
      </List>
    </nav>
  );
}