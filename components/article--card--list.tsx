import NextLink from 'next/link';
import { Box, Divider, List, ListItem, Link } from "@chakra-ui/react";
import { DrupalNode } from "next-drupal";

interface ArticleCardListProps {
  articles: DrupalNode[];
}

export function ArticleCardList({ articles }: ArticleCardListProps) {
  return (
    <List spacing={3}>
      {articles.map((article) => (
        <ListItem key={article.id} fontFamily={"sans-serif"}>
          <Link as={NextLink} href={article.path.alias || `node/${article.id}`}>
            {article.title}
          </Link>
          <Divider mt={2} colorScheme={"gray"} />
        </ListItem>
      ))}
    </List>
  );
}
