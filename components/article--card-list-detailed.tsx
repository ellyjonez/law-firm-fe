import NextLink from 'next/link';
import { Box, Heading, Divider, List, ListItem, Link, Text, useColorModeValue } from "@chakra-ui/react";
import { DrupalNode } from "next-drupal";
import { truncateText } from "lib/utils";

interface ArticleCardListDetailedProps {
  articles: DrupalNode[];
}

export function ArticleCardListDetailed({ articles }: ArticleCardListDetailedProps) {

  const hoverBg = useColorModeValue("frenchGray.200", "yinmnBlue.800");

  return (
    <List spacing={3}>
      {articles.map((article) => {
        const summaryHTML = truncateText(article.body || '', 300);

        return (
          <ListItem
            key={article.id}
            fontFamily={"sans-serif"}
            _hover={{ bg: hoverBg }}  // This will apply the background color on hover
          >
            <Link as={NextLink} href={article.path.alias || `node/${article.id}`}
              _hover={{
                textDecoration: 'none', // This removes the underline on hover
              }}>
              <Box p={2}>
                <Heading margin={0} as="h3" fontSize="md" marginBottom={2}>{article.title}</Heading>
                <Box className='prose' fontFamily={"serif"}>{summaryHTML}</Box>
              </Box>
            </Link>
          </ListItem>
        );
      })}
    </List>
  );

}
