import NextLink from 'next/link';
import { GetStaticPropsResult, GetStaticPathsResult } from "next"
import { DrupalNode, DrupalTaxonomyTerm } from "next-drupal"
import { drupal } from "lib/drupal"
import {
  Box,
  Container,
  Grid,
  Heading,
  Link,
  List,
  ListItem,
  Tab,
  TabList,
  TabPanel,
  TabPanels,
  Tabs,
  Text,
  useColorModeValue
} from "@chakra-ui/react";
import { getParams } from "lib/get-params"
import { getGlobalElements } from "lib/get-global-elements"
import siteConfig from "site.config";
import { Pager, PagerProps } from "components/pager"
import { Layout, LayoutProps } from "components/layout"
import { NodeArticleTeaser } from "components/node--article--teaser"

interface ArticlesPageProps extends LayoutProps {
  page: Pick<PagerProps, "current" | "total">
  nodes: DrupalNode[]
  topics: DrupalTaxonomyTerm[]
  agencies: DrupalTaxonomyTerm[]
  menus
}

// Define the meta data for the page
const metaItems = [
  {
    title: `Articles | ${siteConfig.name}`,
    description: "Articles and FAQs about topics related to Administrative Law and California License Board issues.",
  },
];

export const NUMBER_OF_POSTS_PER_PAGE = 10

export default function ArticlesPage({ nodes = [], menus = null, blocks = null, page = null, topics = [], agencies = []}: ArticlesPageProps) {
  const meta = metaItems[0];
  const selectedTabBg = useColorModeValue("frenchGray.100", "yinmnBlue.800");
  const unselectedTabBg = useColorModeValue("frenchGray.50", "yinmnBlue.900");
  const hoverTabBg = useColorModeValue("frenchGray.100", "yinmnBlue.800");
  const selectedBorderColor = useColorModeValue("frenchGray.300", "yinmnBlue.600");

  return (
    <Layout meta={meta} menus={menus} blocks={blocks}>
      <Container maxW="container.xl" my={10}>
        <Heading as="h1" size="xl" marginBottom={10} textTransform={'uppercase'}>Articles</Heading>
        <Grid templateColumns={{ base: "1fr", lg: "2fr 1fr" }} gap={6}>
          <Box>
            {nodes?.length ? (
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
                href={(page) => (page === 0 ? `/articles/` : `/articles/${page}`)}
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
                    borderBottomColor: {selectedBorderColor}
                  }}
                _hover={{ bg: hoverTabBg }}
              >Topics</Tab>
              <Tab
                  _selected={{
                    bg: selectedTabBg,
                    borderBottom: "2px solid",
                    borderBottomColor: {selectedBorderColor}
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
  const paths = Array(2)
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
): Promise<GetStaticPropsResult<ArticlesPageProps>> {
  const current = parseInt(context.params.page) || 0;

  const nodes = await drupal.getResourceCollectionFromContext("node--article", context) as DrupalNode[];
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


