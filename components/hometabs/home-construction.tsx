import { Box, Link, List, ListItem, Grid, Tab, TabList, TabPanel, TabPanels, Tabs, useColorModeValue } from '@chakra-ui/react';
import NextLink from 'next/link';
import { ArticleCardListDetailed } from 'components/article--card-list-detailed';
import { DrupalNode, DrupalTaxonomyTerm } from "next-drupal"
interface homeConstructionProps { 
  term: DrupalTaxonomyTerm;
  data: {
    articles: DrupalNode[];
    outcomes: DrupalNode[];
    agencies: DrupalTaxonomyTerm[];
    topics: DrupalTaxonomyTerm[];
  };
}

export const HomeConstruction: React.FC<homeConstructionProps> = ({ term, data }) => {
  const selectedTabBg = useColorModeValue("frenchGray.100", "yinmnBlue.700");
  const unselectedTabBg = useColorModeValue("frenchGray.50", "yinmnBlue.800");
  const hoverTabBg = useColorModeValue("frenchGray.100", "yinmnBlue.600");
  const selectedBorderColor = useColorModeValue("frenchGray.100", "yinmnBlue.100");

  return (
    <Grid
      marginY={8}
      templateColumns={{ base: '1fr', lg: '1fr 2fr' }}
      gap={8}
    >
      <Box boxShadow="md" bg={selectedTabBg}>
        <Tabs isLazy>
          <TabList fontFamily={'sans-serif'} bg={unselectedTabBg} borderTopRadius="8px">
            <Tab
              fontSize={'lg'}
              _selected={{
                bg: selectedTabBg,
                borderBottom: "2px solid",
                borderBottomColor: { selectedBorderColor }
              }}
              _hover={{ bg: hoverTabBg }}
            > Topics</Tab>
            <Tab
              fontSize={'lg'}
              _selected={{
                bg: selectedTabBg,
                borderBottom: "2px solid",
                borderBottomColor: { selectedBorderColor }
              }}
              _hover={{ bg: hoverTabBg }}
            >Agencies</Tab>
          </TabList>
          <TabPanels>
            <TabPanel>
              <List spacing={2} fontFamily={"sans-serif"}>
                {data.topics.map((topic) => (
                  <ListItem key={topic.id}>
                    <Link as={NextLink} href={topic.path.alias}>
                      {topic.name}
                    </Link>
                  </ListItem>
                ))}
              </List>
            </TabPanel>
            <TabPanel>
              <List spacing={2} fontFamily={"sans-serif"}>
                {data.agencies?.map((agency, index) => (
                  <ListItem key={index}>
                    <Link as={NextLink} href={agency.path.alias} passHref>
                      {agency.name}
                    </Link>
                  </ListItem>
                ))}
              </List>
            </TabPanel>
          </TabPanels>
        </Tabs>
      </Box>
      <Box boxShadow="md" bg={selectedTabBg}>
        <Tabs variant="enclosed" isLazy>
          <TabList
            fontFamily={'sans-serif'}
            bg={unselectedTabBg}
            borderTopRadius="8px"
          >
            <Tab
              fontSize={'lg'}
              _selected={{
                bg: selectedTabBg,
                borderBottom: "2px solid",
                borderBottomColor: { selectedBorderColor }
              }}
              _hover={{ bg: hoverTabBg }}
            >Articles</Tab>
            <Tab
              fontSize={'lg'}
              _selected={{
                bg: selectedTabBg,
                borderBottom: "2px solid",
                borderBottomColor: { selectedBorderColor }
              }}
              _hover={{ bg: hoverTabBg }}
            >Case Results</Tab>
          </TabList>
          <TabPanels>
            <TabPanel bg={selectedTabBg}>
              {data.articles && data.articles.length > 0 && (
                <Box>
                  <ArticleCardListDetailed articles={data.articles} />
                </Box>
              )}
            </TabPanel>
            <TabPanel bg={selectedTabBg}>
              <Box>
                {data.outcomes && data.outcomes.length > 0 && (
                  <ArticleCardListDetailed articles={data.outcomes} />
                )}
              </Box>
            </TabPanel>
          </TabPanels>
        </Tabs>
      </Box>
    </Grid>
  );
};

