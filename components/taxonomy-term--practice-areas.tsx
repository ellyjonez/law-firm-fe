import * as React from "react"
import NextLink from 'next/link';
import { deserialize, DrupalNode, DrupalTaxonomyTerm } from "next-drupal"
import { absoluteUrl } from "lib/utils";
import { Box, Container, Grid, Divider, Heading, Image, Link, Tag, Text, useColorModeValue } from "@chakra-ui/react"
import {
  Tab,
  Tabs,
  TabList,
  TabPanel,
  TabPanels,
  List,
  ListItem,
} from "@chakra-ui/react";
import { NodeArticleTeaser } from "components/node--article--teaser"
import { PagerTaxonomy, PagerTaxonomyProps } from "components/pager--taxonomy"

export interface TaxonomyTermPracticeAreasProps {
  term: DrupalTaxonomyTerm
  node?: DrupalNode
  topics: DrupalTaxonomyTerm[]
  agencies: DrupalTaxonomyTerm[]
  termContent?: DrupalNode[]
  page: Pick<PagerTaxonomyProps, "current" | "total">
  onPageChange: (page: number) => void;
}

export const TaxonomyTermPracticeAreas = React.forwardRef<HTMLHeadingElement, TaxonomyTermPracticeAreasProps>(
  ({ term, topics, agencies, termContent, page, onPageChange }, ref) => {
    const label = "Practice Area";
    const body = term.field_body?.processed;
    const imageUrl = term.field_feature_image
      ? absoluteUrl(term.field_feature_image.field_media_image?.uri?.url)
      : null;

    const selectedTabBg = useColorModeValue("frenchGray.100", "yinmnBlue.800");
    const unselectedTabBg = useColorModeValue("frenchGray.50", "yinmnBlue.900");
    const hoverTabBg = useColorModeValue("frenchGray.100", "yinmnBlue.800");
    const selectedBorderColor = useColorModeValue("frenchGray.300", "yinmnBlue.600");

    const nodes = deserialize(termContent) as DrupalNode[]

    // Check if there are agencies to display
    const hasAgencies = agencies && agencies.length > 0;

    const TabsContent = (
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
          >{term.name} Topics</Tab>
          {hasAgencies && (
            <Tab
              _selected={{
                bg: selectedTabBg,
                borderBottom: "2px solid",
                borderBottomColor: { selectedBorderColor }
              }}
              _hover={{ bg: hoverTabBg }}
            >Agencies</Tab>
          )}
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

          {hasAgencies && (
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
          )}
        </TabPanels>
      </Tabs>
    );


    return (
      <>
        <Container maxW="container.xl" my={10}>
          {label && <Tag fontFamily="sansSerif" variant="outline">{label}</Tag>}
          <Heading as="h1" size="xl" my={4}>
            {term.name}
          </Heading>
          <Grid templateColumns={{ base: "1fr", lg: "2fr 1fr" }} gap={6}>
            <Box>
              {imageUrl && (
                <Box pl={{ md: 6 }} float={{ md: "right" }} mb={4} ml={{ md: 4 }}>
                  <Image src={imageUrl} alt="" maxWidth="100%" boxSize="300px" borderRadius={8} objectFit="cover" />
                </Box>
              )}
              {body && (
                <Box
                  dangerouslySetInnerHTML={{ __html: body }}
                  className="prose"
                />
              )}
              <Box display={{ base: 'block', md: 'none' }} marginY={6}>
                {TabsContent}
              </Box>
              <Divider my={4} />
              <Heading ref={ref} as="h2" size="lg" my={4}>Articles and Case Results
                {page.current > 0 ? ` - Page ${page.current + 1}` : ''}
              </Heading>
              {nodes?.length ? (
                nodes.map((node) => (
                  <React.Fragment key={node.id}>
                    <NodeArticleTeaser node={node as DrupalNode} displayIndustries={false} displayTopics={false} />
                    <Divider />
                  </React.Fragment>
                ))
              ) : (
                <Text>There are no posts about this practice area yet.</Text>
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
            <Box display={{ base: 'none', md: 'block' }}>
              {TabsContent}
            </Box>
          </Grid>
        </Container>
      </>
    )
  }
)

TaxonomyTermPracticeAreas.displayName = 'TaxonomyTermPracticeAreas';