import React, { useState, useEffect, useRef, useCallback } from 'react';
import { GetStaticPathsResult, GetStaticPropsResult } from "next"
import { DrupalBlock, DrupalNode, DrupalTaxonomyTerm } from "next-drupal"
import { drupal } from "lib/drupal"

import { getGlobalElements } from "lib/get-global-elements"
import { getParams } from "lib/get-params";
import { Layout, LayoutProps } from "components/layout"

import { NodeArticle } from "components/node--article"
import { NodeBasicPage } from "components/node--page"
import { NodeContactPage } from "components/node--page--contact"
import { TaxonomyTermTopics } from "components/taxonomy-term--topics"
import { TaxonomyTermAgencies } from "components/taxonomy-term--agencies"
import { TaxonomyTermIndustries } from "components/taxonomy-term--industries"
import { TaxonomyTermPracticeAreas } from "components/taxonomy-term--practice-areas"

const RESOURCE_TYPES = [
  "node--page",
  "node--article",
  "node--faq",
  "node--outcome",
  "taxonomy_term--topics",
  "taxonomy_term--agencies",
  "taxonomy_term--practice_areas",
  "taxonomy_term--industries"
]

interface ResourcePageProps extends LayoutProps {
  resource: DrupalNode | DrupalTaxonomyTerm 
  termContent: DrupalNode[]
  relatedContent: DrupalNode[]
  allTopics: DrupalTaxonomyTerm[]
  contextualTopics: DrupalTaxonomyTerm[]
  allAgencies: DrupalTaxonomyTerm[]
  topicsByIndustry: DrupalTaxonomyTerm[]
  agenciesByIndustry: DrupalTaxonomyTerm[]
  agenciesByPracticeArea: DrupalTaxonomyTerm[]
  topicsByPracticeArea: DrupalTaxonomyTerm[]
  attorneyNodes: DrupalNode[],
  isContactPage,
  articleDisclaimer: DrupalBlock,
  outcomeDisclaimer: DrupalBlock,
  emailDisclaimer: DrupalBlock,
  totalPages: number,
  currentPage: number
  page: { current: number, total: number }
}

const NUMBER_OF_POSTS_PER_PAGE = 10;

export default function ResourcePage({
  resource,
  allTopics,
  contextualTopics,
  allAgencies,
  topicsByIndustry,
  agenciesByIndustry,
  topicsByPracticeArea,
  agenciesByPracticeArea,
  termContent,
  relatedContent,
  menus,
  blocks,
  attorneyNodes,
  isContactPage,
  articleDisclaimer,
  outcomeDisclaimer,
  emailDisclaimer,
  page
}: ResourcePageProps) {
  const [currentPage, setCurrentPage] = useState(page.current);
  const [currentTermContent, setCurrentTermContent] = useState(termContent);
  const contentHeaderRef = useRef<HTMLHeadingElement>(null);
  const [shouldScroll, setShouldScroll] = useState(false);  // Add this line

  const fetchPageContent = useCallback(async (pageNumber: number) => {
    const termId = resource.drupal_internal__tid;
    const response = await fetch(`/api/taxonomy-content?termId=${termId}&page=${pageNumber}`);
    const data = await response.json();
    setCurrentTermContent(data.results);
  }, [resource.drupal_internal__tid]);

  const scrollToRefWithOffset = (ref: React.RefObject<HTMLElement>, offset: number) => {
    if (ref.current) {
      const elementPosition = ref.current.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  useEffect(() => {
    if (["taxonomy_term--topics", "taxonomy_term--practice_areas", "taxonomy_term--agencies", "taxonomy_term--industries"].includes(resource.type)) {
      fetchPageContent(currentPage);
    }
  }, [currentPage, resource.type, fetchPageContent]);

  useEffect(() => {
    if (shouldScroll && contentHeaderRef.current) {
      setTimeout(() => {
        scrollToRefWithOffset(contentHeaderRef, 180);
        setShouldScroll(false);
      }, 100);
    }
  }, [currentPage, shouldScroll]);

  // reset current page when the term changes in case someone navigates to related terms

  useEffect(() => {
    setCurrentPage(0);
    setCurrentTermContent(termContent);
  }, [resource.drupal_internal__tid, termContent]); 

  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
    setShouldScroll(true);
  };

  if (!resource) return null
  return (
    <Layout
      menus={menus}
      meta={{
        title: resource.title || resource.name,
        metatag: resource.metatag,
      }}
      blocks={blocks}
    >

    {resource.type === "node--page" && isContactPage === true && (
      <NodeContactPage node={resource as DrupalNode} footerAddress={blocks.footerAddress}/>
    )}

    {resource.type === "node--page" && isContactPage === false && (
      <NodeBasicPage node={resource as DrupalNode} attorneyNodes={attorneyNodes} emailDisclaimer={emailDisclaimer} />
    )}

    {["node--article", "node--outcome", "node--faq"].includes(resource.type) && (
      <NodeArticle
        node={resource as DrupalNode}
        topics={contextualTopics.length ? contextualTopics : allTopics}
        agencies={allAgencies}
        relatedContent={relatedContent}
        articleDisclaimer={articleDisclaimer}
        outcomeDisclaimer={outcomeDisclaimer}
      />
    )}

    {resource.type === "taxonomy_term--topics" && (
      <TaxonomyTermTopics
        term={resource as DrupalTaxonomyTerm}
        ref={contentHeaderRef}
        topics={allTopics}
        agencies={allAgencies}
        termContent={currentTermContent}
        page={{ current: currentPage, total: page.total }}
        onPageChange={handlePageChange}
      />
    )}

    {resource.type === "taxonomy_term--agencies" && (
      <TaxonomyTermAgencies
        term={resource as DrupalTaxonomyTerm}
        ref={contentHeaderRef}
        topics={allTopics}
        agencies={allAgencies}
        termContent={currentTermContent}
        page={{ current: currentPage, total: page.total }}
        onPageChange={handlePageChange}
      />
    )}

    {resource.type === "taxonomy_term--industries" && (
      <TaxonomyTermIndustries
        term={resource as DrupalTaxonomyTerm}
        ref={contentHeaderRef}
        topics={topicsByIndustry}
        agencies={agenciesByIndustry}
        termContent={currentTermContent}
        page={{ current: currentPage, total: page.total }}
        onPageChange={handlePageChange}
      />
    )}

    {resource.type === "taxonomy_term--practice_areas" && (
      <TaxonomyTermPracticeAreas
        term={resource as DrupalTaxonomyTerm}
        ref={contentHeaderRef}
        topics={topicsByPracticeArea}
        agencies={agenciesByPracticeArea}
        termContent={currentTermContent} // Changed from termContent to currentTermContent
        page={{ current: currentPage, total: page.total }}
        onPageChange={handlePageChange}
      />
    )}
    </Layout>
  )
}

export async function getStaticPaths(context): Promise<GetStaticPathsResult> {
  return {
    paths: await drupal.getStaticPathsFromContext(RESOURCE_TYPES, context),
    fallback: "blocking",
  };
}

export async function getStaticProps(
  context
): Promise<GetStaticPropsResult<ResourcePageProps>> {
  const path = await drupal.translatePathFromContext(context)

  // Check for redirect.
  if (path) {
    if (path.redirect?.length) {
      const [redirect] = path.redirect;
      return {
        redirect: {
          destination: redirect.to,
          permanent: redirect.status === "301",
        },
      };
    }
    // normal return for existing paths
  } else {
    return {
      notFound: true,
    };
  }

  // If path is not found or the resource is not one we care about,
  // return a 404.
  if (!path || !RESOURCE_TYPES.includes(path.jsonapi.resourceName)) {
    return {
      notFound: true,
    }
  }

  const type = path.jsonapi.resourceName

  let params = {};
  if (RESOURCE_TYPES.includes(type)) {
    params = getParams(type);
  }
  const resource = await drupal.getResourceFromContext(
    path,
    context,
    {
      params,
      withAuth: context.preview || false,
    }
  ) as any

  // At this point, we know the path exists and it points to a resource.
  // If we receive an error, it means something went wrong on Drupal.
  // We throw an error to tell revalidation to skip this for now.
  // Revalidation can try again on next request.
  if (!resource) {
    throw new Error(`Failed to fetch resource: ${path.jsonapi.individual}`)
  }

  // If we're not in preview mode and the resource is not published,
  // Return page not found.
  if (!context.preview && resource?.status === false) {
    return {
      notFound: true,
    }
  }

  // set up the attorneys for the about pages
  let attorneyNodes = [];
  const pathSlug = context.params.slug.join('/'); 
  const isAboutPage = pathSlug.startsWith('about');
  const isContactPage = pathSlug.startsWith('contact');

  if (isAboutPage) {
    const paramsAttorney = getParams("node--page", "by-attorney").getQueryObject();
    attorneyNodes = await drupal.getResourceCollectionFromContext(
      "node--page",
      context,
      { params: paramsAttorney },
    );
  }


  // Set up a lot of related content types 
  let termContent: DrupalNode[] = [];
  let allTopics: DrupalTaxonomyTerm[] = [];
  let allAgencies: DrupalTaxonomyTerm[] = [];
  let topicsByIndustry: DrupalTaxonomyTerm[] = [];
  let agenciesByIndustry: DrupalTaxonomyTerm[] = [];
  let topicsByPracticeArea: DrupalTaxonomyTerm[] = [];
  let agenciesByPracticeArea: DrupalTaxonomyTerm[] = [];
  let termCount = 0;
  let currentPage = 0;
  let totalPages = 0;


  if (["taxonomy_term--agencies", "taxonomy_term--topics"].includes(resource.type)) {

    // Get the term id
    const termId = resource.drupal_internal__tid;

    // Load the term content view
    const termContentView = await drupal.getView("taxonomy_term--page", {
      params: { 'views-argument[]': termId, page: currentPage },
    });

    // Get the term content from results
    termContent = termContentView.results as DrupalNode[];
    termCount = termContentView.meta?.count || 0;
    totalPages = Math.ceil(termCount / NUMBER_OF_POSTS_PER_PAGE);

    // Load all the Topics and Agencies for sidebars
    allTopics = await drupal.getResourceCollection("taxonomy_term--topics") as DrupalTaxonomyTerm[];
    allAgencies = await drupal.getResourceCollection("taxonomy_term--agencies") as DrupalTaxonomyTerm[];
  }

  if (["taxonomy_term--industries","taxonomy_term--practice_areas"].includes(resource.type)) {

    const termId = resource.drupal_internal__tid;

    const termContentView = await drupal.getView("taxonomy_term--page", {
      params: { 'views-argument[]': termId, page: currentPage },
    });

    termContent = termContentView.results as DrupalNode[];
    termCount = termContentView.meta?.count || 0;
    totalPages = Math.ceil(termCount / NUMBER_OF_POSTS_PER_PAGE);

    const agenciesByIndustryParams = getParams("taxonomy_term--agencies", "by-industry", { term: resource.id });
    const agenciesByIndustryResult = await drupal.getResourceCollectionFromContext(
      "taxonomy_term--agencies",
      context,
      {
        params: agenciesByIndustryParams,
      }
    );

    const topicsByIndustryParams = getParams("taxonomy_term--topics", "by-industry", { term: resource.id });
    const topicsByIndustryResult = await drupal.getResourceCollectionFromContext(
      "taxonomy_term--topics",
      context,
      {
        params: topicsByIndustryParams,
      }
    );

    const agenciesByPracticeAreaParams = getParams("taxonomy_term--agencies", "by-practicearea", { term: resource.id });
    const agenciesByPracticeAreaResult = await drupal.getResourceCollectionFromContext(
      "taxonomy_term--agencies",
      context,
      {
        params: agenciesByPracticeAreaParams,
      }
    );

    const topicsByPracticeAreaParams = getParams("taxonomy_term--topics", "by-practicearea", { term: resource.id });
    const topicsByPracticeAreaResult = await drupal.getResourceCollectionFromContext(
      "taxonomy_term--topics",
      context,
      {
        params: topicsByPracticeAreaParams,
      }
    );

    topicsByIndustry = topicsByIndustryResult;
    agenciesByIndustry = agenciesByIndustryResult;
    topicsByPracticeArea = topicsByPracticeAreaResult;
    agenciesByPracticeArea = agenciesByPracticeAreaResult;
    termContent = termContentView.results as DrupalNode[];
  }

  let relatedContent: DrupalNode[] = [];
  let contextualTopics: DrupalTaxonomyTerm[] = [];

  // For articles, faqs, and outcome nodes, fetch related content view
  if (["node--article", "node--faq", "node--outcome"].includes(resource.type)) {
    const topicIds = resource.field_topics.map(term => term.resourceIdObjMeta.drupal_internal__target_id).join(',');
    const nodeId = resource.drupal_internal__nid;

    const filters = {
      params: {
        'views-argument[0]': topicIds,
        'views-argument[1]': nodeId,
      },
    };

    const relatedContentView = await drupal.getView('related--topic', filters);
    relatedContent = relatedContentView.results as unknown as DrupalNode[];

    const industryIds = resource.field_industry.map(term => term.resourceIdObjMeta.drupal_internal__target_id).join(',');

    const industryFilters = {
      params: {
        'views-argument[0]': industryIds,
      },
    };

    const contextualTopicsView = await drupal.getView('topics--industry', industryFilters);
    contextualTopics = contextualTopicsView.results as unknown as DrupalTaxonomyTerm[];

    allAgencies = await drupal.getResourceCollection("taxonomy_term--agencies") as DrupalTaxonomyTerm[];

  }

  let articleDisclaimer = null;
  let outcomeDisclaimer = null;
  let emailDisclaimer = null;

  // If the resource type is outcome, load the outcome disclaimer
  if (resource.type === "node--outcome") {
    outcomeDisclaimer = await drupal.getResource(
      "block_content--basic",
      "ab5f235f-2216-4b69-b8ec-ffa03484dfd1"
    );
  }

  // If the resource type is article or faq, load the article disclaimer
  if (["node--article", "node--faq"].includes(resource.type)) {
    articleDisclaimer = await drupal.getResource(
      "block_content--basic",
      "2dae0407-85fb-4ac1-9c5a-8248c0f85638"
    );
  }

  // if the resource type is page and is attorney, load the email disclaimer block
  // TODO it would be good if we could check if the page is an attorney page
  if (resource.type === "node--page") {
    emailDisclaimer = await drupal.getResource(
      "block_content--basic",
      "b2d90f62-a843-4523-860c-fd0ca9ae96d9"
    );
  }

  return {
    props: {
      ...(await getGlobalElements(context)),
      resource,
      allTopics,
      contextualTopics,
      allAgencies,
      agenciesByIndustry,
      topicsByIndustry,
      agenciesByPracticeArea,
      topicsByPracticeArea,
      relatedContent,
      termContent,
      attorneyNodes,
      isContactPage,
      articleDisclaimer,
      outcomeDisclaimer,
      emailDisclaimer,
      page : {
        current: currentPage,
        total: totalPages
      },
      totalPages,
      currentPage
    },
  }
}
