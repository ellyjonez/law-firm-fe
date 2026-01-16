import NextLink from "next/link";
import { Box, Heading, Text, Link, HStack, Stack, SimpleGrid, Tag } from "@chakra-ui/react";
import { DrupalNode, DrupalTaxonomyTerm } from "next-drupal"
import { useRouter } from "next/router";
import { formatDate, truncateText } from "lib/utils";
import { TagList } from "components/list--tags";
import { truncate } from "fs";

interface NodeArticleTeaserProps {
  node: DrupalNode
  displayIndustries?: boolean
  displayTopics?: boolean
  displayAgencies?: boolean
}

const CONTENT_TYPE_LABELS = {
  "node--article": "Article",
  "node--outcome": "Result",
  "node--faq": "FAQ",
}

export function NodeArticleTeaser({ node, displayIndustries = true, displayTopics = true, displayAgencies = true, ...props }: NodeArticleTeaserProps) {
  const router = useRouter();

  const handleClick = (e) => {
    e.preventDefault();
    router.push(node.path.alias);
  }
  const label = CONTENT_TYPE_LABELS[node.type];
  //const summaryHTML = node.body?.summary || truncateText(node.body?.processed || '', 300);
  const summaryHTML = truncateText(node.body || '', 300);
  return (
    <Box {...props} as="article" mt={4} mb={4}>
      <HStack mb={4}>
        <Heading as="h2" fontSize="lg">
          <Link as={NextLink} href={node.path.alias} onClick={handleClick}>
            {node.title}
          </Link>
        </Heading>
      </HStack>

      {node.body && summaryHTML && (
        <Box className="prose" my={4}>
          <Box marginBottom={2} dangerouslySetInnerHTML={{ __html: summaryHTML }} />
          <Link marginTop={3} fontFamily={"sans-serif"} fontSize={"md"} as={NextLink} href={node.path.alias} onClick={handleClick}  style={{ whiteSpace: 'nowrap' }}>
            Read {label}
          </Link>
        </Box>
      )}

      {displayTopics && node.field_topics.length > 0 && (
        <HStack mb={4} spacing={4}>
          <Heading as="h4" size="sm" mb={2}>Topics</Heading>
          <TagList
            items={node.field_topics.map((item) => ({
              name: item.name,
              path: item.path.alias
            }))}
          />
        </HStack>
      )}

      {displayIndustries && node.field_industry.length > 0 && (
        <HStack mb={4} spacing={4}>
            <Heading as="h4" size="sm" mb={2}>Industry</Heading>
              <TagList items={node.field_industry.map((item) => ({
                name: item.name,
                path: item.path.alias
              }))} />
        </HStack>
      )}

      <Box>
        <Stack mb={4}>
          <Text fontSize="sm" mb={2} color="frenchGray.600">
            <Text as="span">{formatDate(node.created)}</Text>
          </Text>
        </Stack>
      </Box>
    </Box>
  );
}
