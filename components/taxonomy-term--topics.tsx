import * as React from "react"
import NextLink from 'next/link';
import { deserialize, DrupalNode, DrupalTaxonomyTerm } from "next-drupal"
import {
  Box,
  Container,
  Divider,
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
  Tag,
  Text,
  useColorModeValue
} from "@chakra-ui/react"
import { NodeArticleTeaser } from "components/node--article--teaser"
import { PagerTaxonomy, PagerTaxonomyProps } from "components/pager--taxonomy"

export interface TaxonomyTermTopicsProps {
  term: DrupalTaxonomyTerm
  node?: DrupalNode
  topics: DrupalTaxonomyTerm[]
  agencies: DrupalTaxonomyTerm[]
  termContent?: DrupalNode[],
  page: Pick<PagerTaxonomyProps, "current" | "total">
  onPageChange: (page: number) => void;
}

export const TaxonomyTermTopics = React.forwardRef<HTMLHeadingElement, TaxonomyTermTopicsProps>(
  ({ term, topics, agencies, termContent, page, onPageChange }, ref) => {
    const label = "Topic";
    const body = term.field_body?.processed;

    const selectedTabBg = useColorModeValue("frenchGray.100", "yinmnBlue.800");
    const unselectedTabBg = useColorModeValue("frenchGray.50", "yinmnBlue.900");
    const hoverTabBg = useColorModeValue("frenchGray.100", "yinmnBlue.800");
    const selectedBorderColor = useColorModeValue("frenchGray.300", "yinmnBlue.600");

    const nodes = deserialize(termContent) as DrupalNode[]

    return (
      <>
        <Container maxW="container.xl" my={10}>
          {label && <Tag fontFamily="sansSerif" variant="outline">{label}</Tag>}
          <Heading ref={ref} as="h1" size="xl" my={4}>
            {term.name}
            {page.current > 0 ? ` - Page ${page.current + 1}` : ''}
          </Heading>
          <Grid templateColumns={{ base: "1fr", lg: "2fr 1fr" }} gap={6}>
            <Box>
              {body && (
                <Box
                  dangerouslySetInnerHTML={{ __html: body }}
                  className="prose"
                />
              )}
              <Divider my={4} />

              {nodes?.length ? (
                nodes.map((node) => (
                  <React.Fragment key={node.id}>
                    <NodeArticleTeaser node={node as DrupalNode} displayIndustries={false} displayTopics={false} />
                    <Divider />
                  </React.Fragment>
                ))
              ) : (
                <Text>There are no posts about this topic yet.</Text>
              )}

              {page && page.total > 1 ? (
                <PagerTaxonomy
                  onPageChange={onPageChange}
                  current={page.current}
                  total={page.total}
                  href={(page) => (page === 0 ? `${term.path.alias}` : `${term.path.alias}/${page}`)}
                />
              ) : null}

            </Box>
            <Box>
              <Tabs variant="enclosed" isLazy>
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
                  >All Topics</Tab>
                  <Tab
                    _selected={{
                      bg: selectedTabBg,
                      borderBottom: "2px solid",
                      borderBottomColor: { selectedBorderColor }
                    }}
                    _hover={{ bg: hoverTabBg }}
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
      </>
    )
  }
)

TaxonomyTermTopics.displayName = 'TaxonomyTermTopics';