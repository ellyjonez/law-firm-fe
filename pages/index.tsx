import { GetStaticPropsContext, GetStaticPropsResult } from "next"
import { DrupalTaxonomyTerm, DrupalNode, DrupalBlock } from "next-drupal";
import { drupal } from "lib/drupal"
import siteConfig from "site.config";
import { Layout, LayoutProps } from "components/layout"
import { Box, Container, useColorModeValue } from "@chakra-ui/react";
import { Banner } from "components/banner";
import { HomeTabs } from "components/hometabs/home-tabs";
import { getParams } from "lib/get-params";
import { getGlobalElements } from "lib/get-global-elements";
interface TabData {
  articles: DrupalNode[];
  outcomes: DrupalNode[];
  agencies: DrupalTaxonomyTerm[];
  topics: DrupalTaxonomyTerm[];
}
interface IndexPageProps extends LayoutProps {
  tabTerms: DrupalTaxonomyTerm[];
  dataForTabs: TabData[];
}


// Define the meta data for the page
const metaItems = [
  {
    title: `${siteConfig.name}`,
    description: "Over 25 Years Experience in California Administrative Law",
  },
];

// Main layout for the home page
export default function IndexPage({ menus, tabTerms, dataForTabs, blocks }: IndexPageProps) {
  const meta = metaItems[0];
  const bgColor = useColorModeValue("frenchGray.50", "yinmnBlue.900");
  return (
    <Layout meta={meta} menus={menus} blocks={blocks}>
      <Box w="full" position="relative">
        <Banner
          image="lighthouse-full-uncropped.jpg"
          title="Navigating California administrative law takes knowledge, experience and skill."
        />
      </Box>
      <Container maxW="container.xl" paddingX={2} paddingTop={0}>
        <Box 
          bg={bgColor} 
          mx="auto"
          marginTop={{ base: "-5", lg: "-10", xl: "-20", '2xl': "-20"}}
          marginBottom={"10"}
          px={0} 
          maxW="container.xl" 
          borderRadius={8} 
          width="98%">
          <HomeTabs tabTerms={tabTerms} dataForTabs={dataForTabs} />
        </Box>
      </Container>
    </Layout>
  );
}

export async function getStaticProps(context: GetStaticPropsContext): Promise<GetStaticPropsResult<IndexPageProps>> {
  // Fetch tab terms
  const industryParams = getParams("taxonomy_term--industries").getQueryObject();
  const tabTerms = await drupal.getResourceCollectionFromContext(
    "taxonomy_term--industries",
    context,
    {
      params: industryParams,
    }
  );

  // Fetch additional data for each tab term
  const dataForTabsPromiseArray = tabTerms.map(async (term) => {

    const paramsArticles = getParams("node--article", "by-industry", { term: term.id, limit: 5 });

    const articles = await drupal.getResourceCollectionFromContext(
      "node--article",
      context,
      {
        params: paramsArticles,
      }
    );

    const paramsOutcomes = getParams("node--outcome", "by-industry", { term: term.id, limit: 5 });
    const outcomes = await drupal.getResourceCollectionFromContext(
      "node--outcome",
      context,
      {
        params: paramsOutcomes,
      }
    );

    const paramsAgencies = getParams("taxonomy_term--agencies", "by-industry", { term: term.id });
    const agencies = await drupal.getResourceCollectionFromContext(
      "taxonomy_term--agencies",
      context,
      {
        params: paramsAgencies,
      }
    );

    const paramsTopics = getParams("taxonomy_term--topics", "by-industry", { term: term.id });
    const topics = await drupal.getResourceCollectionFromContext(
      "taxonomy_term--topics",
      context,
      {
        params: paramsTopics,
      }
    );

    // Return a data object for each tab term
    return {
      articles,
      outcomes,
      agencies,
      topics,
    };
  });

  const dataForTabs = await Promise.all(dataForTabsPromiseArray);

  return {
    props: {
      ...(await getGlobalElements(context)),
      tabTerms,
      dataForTabs, 
    },
  };
}



