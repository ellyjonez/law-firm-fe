import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import {
  Box,
  Container,
  Grid,
  Heading,
  Divider,
  Link,
  List,
  ListItem,
  Skeleton,
  SkeletonText,
  Tab,
  TabList,
  TabPanel,
  TabPanels,
  Tabs,
  Text,
  useColorModeValue
} from "@chakra-ui/react";
import NextLink from 'next/link';
import { GetStaticPropsResult, GetStaticPathsResult } from "next"
import { DrupalNode, DrupalTaxonomyTerm } from "next-drupal"
import { drupal } from "lib/drupal"
import { getGlobalElements } from "lib/get-global-elements"
import siteConfig from "site.config";

import { Pager, PagerProps } from "components/pager"
import { Layout, LayoutProps } from "components/layout"
import { NodeArticleTeaser } from "components/node--article--teaser"


interface ResultsPageProps extends LayoutProps {
  page: Pick<PagerProps, "current" | "total">
  nodes: DrupalNode[]
  topics: DrupalTaxonomyTerm[]
  agencies: DrupalTaxonomyTerm[]
  menus
}

// Define the meta data for the page
const metaItems = [
  {
    title: `Case Results | ${siteConfig.name}`,
    description: "Case outcomes and settlements in California License Board issues.",
  },
];

export const NUMBER_OF_POSTS_PER_PAGE = 10

export default function ResultsPage({ nodes = [], menus = null, blocks = null, page = null, topics = [], agencies = [] }: ResultsPageProps) {
  const meta = metaItems[0];
 
  // create a loading state
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  useEffect(() => {
    const handleStart = () => setIsLoading(true);
    const handleComplete = () => setIsLoading(false);

    router.events.on('routeChangeStart', handleStart);
    router.events.on('routeChangeComplete', handleComplete);
    router.events.on('routeChangeError', handleComplete);

    // Clean up
    return () => {
      router.events.off('routeChangeStart', handleStart);
      router.events.off('routeChangeComplete', handleComplete);
      router.events.off('routeChangeError', handleComplete);
    };
  }, [router]);

  const NodeArticleTeaserSkeleton = () => (
    <Box paddingY="6" boxShadow="sm" marginBottom={4} bg="{selectedTabBg}">
      <Skeleton height="20px" />
      <SkeletonText mt="4" noOfLines={6} spacing="4" />
      <Divider></Divider>
    </Box>
  );

  const selectedTabBg = useColorModeValue("frenchGray.100", "yinmnBlue.800");
  const unselectedTabBg = useColorModeValue("frenchGray.50", "yinmnBlue.900");
  const hoverTabBg = useColorModeValue("frenchGray.100", "yinmnBlue.800");
  const selectedBorderColor = useColorModeValue("frenchGray.300", "yinmnBlue.600");

  return (
    <Layout meta={meta} menus={menus} blocks={blocks}>
      <Container maxW="container.xl" my={10}>
        <Heading as="h1" size="xl" marginBottom={10} textTransform={'uppercase'}>Our Results</Heading>
        <Grid templateColumns={{ base: "1fr", lg: "2fr 1fr" }} gap={6}>
          <Box>
            {nodes?.length > 0 ? (
              nodes.map((node) => (
                <div key={node.id}>
                  <NodeArticleTeaser node={node} />
                  <hr />
                </div>
              ))
            ) : (
              <Text>No nodes found</Text>
            )}
            {page && page.total > 1 ? (
              <Pager
                current={page.current}
                total={page.total}
                href={(page) => (page === 0 ? `/results/` : `/results/${page}`)}
              />
            ) : null}
          </Box>
          <Box>
            <Tabs isLazy>
              <TabList
                fontFamily={'sans-serif'}
                bg={unselectedTabBg}
                borderTopRadius="8px"
              >
                <Tab
                  _selected={{
                    bg: selectedTabBg,
                    borderBottom: "2px solid",
                    borderBottomColor: { selectedBorderColor }
                  }}
                  _hover={{ bg: hoverTabBg }}
                >Topics</Tab>
                <Tab
                  _selected={{
                    bg: selectedTabBg,
                    borderBottom: "2px solid",
                    borderBottomColor: { selectedBorderColor }
                  }}
                >Agencies</Tab>
              </TabList>
              <TabPanels>
                <TabPanel
                  boxShadow="md"
                  bg={selectedTabBg}
                >
                  <List spacing={2} fontFamily={"sans-serif"}>
                    {topics.map((topic) => (
                      <ListItem key={topic.id}>
                        <Link as={NextLink} href={topic.path.alias}>
                          {topic.name}
                        </Link>
                      </ListItem>
                    ))}
                  </List>
                </TabPanel>
                <TabPanel
                  boxShadow="md"
                  bg={selectedTabBg}
                >
                  <List spacing={2} fontFamily={"sans-serif"}>
                    {agencies.map((agency) => (
                      <ListItem key={agency.id}>
                        <Link as={NextLink} href={agency.path.alias}>
                          {agency.name}
                        </Link>
                      </ListItem>
                    ))}
                  </List>
                </TabPanel>
              </TabPanels>
            </Tabs>
          </Box>
        </Grid>
      </Container>
    </Layout>
  )
}

export async function getStaticPaths(): Promise<GetStaticPathsResult> {
  // Use SSG for the first pages, then fallback to SSR for other pages.
  const paths = Array(5)
    .fill(0)
    .map((_, page) => ({
      params: {
        page: `${page + 1}`,
      },
    }))

  return {
    paths,
    fallback: "blocking",
  }
}

export async function getStaticProps(
  context
): Promise<GetStaticPropsResult<ResultsPageProps>> {
  const current = parseInt(context.params.page) || 0;

  const nodes = await drupal.getResourceCollectionFromContext("node--outcome", context) as DrupalNode[];
  const topics = await drupal.getResourceCollection("taxonomy_term--topics") as DrupalTaxonomyTerm[];
  const agencies = await drupal.getResourceCollection("taxonomy_term--agencies") as DrupalTaxonomyTerm[];

  return {
    props: {
      ...(await getGlobalElements(context)),
      nodes,
      topics,
      agencies,
      page: {
        current,
        total: Math.ceil(nodes.length / NUMBER_OF_POSTS_PER_PAGE) || 1,
      },
    },
  }
}


