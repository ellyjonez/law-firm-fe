import NextLink from 'next/link';
import { LinkProps } from "next/link"
import { usePagination, PagerItem } from "hooks/use-pagination"
import { List, ListItem, Button, VisuallyHidden } from "@chakra-ui/react";
import { ChevronLeftIcon, ChevronRightIcon } from '@chakra-ui/icons';

export interface PagerTaxonomyProps extends React.HTMLAttributes<HTMLElement> {
  current: number
  total: number
  onPageChange: (page: number) => void
  href: (page: number) => LinkProps["href"]
}

export function PagerTaxonomy({ current, total, onPageChange, href, ...props }: PagerTaxonomyProps) {
  const items = usePagination({ current, total, href })

  return (
    <nav role="navigation" aria-labelledby="pagination-heading" {...props}>
      <VisuallyHidden as="h2" id="pagination-heading">
        Pagination
      </VisuallyHidden>
      <List display="flex" justifyContent="center" alignItems="baseline" spacing={4} flexWrap="wrap">
        {items.map((link: PagerItem, index: number) => (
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
              onClick={(e) => {
                e.preventDefault();
                onPageChange(link.page);
              }}
              transition="all 0.2s"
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
