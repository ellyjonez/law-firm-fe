import * as React from "react"
import { GetStaticPropsContext, GetStaticPropsResult } from "next"
import { htmlToText } from 'html-to-text';
import { useRouter } from "next/router"
import Highlighter from "react-highlight-words"
import siteConfig from "site.config";
import { formatDate } from "lib/utils"
import { getGlobalElements } from "lib/get-global-elements";
import { useSearch } from "hooks/use-search"
import { Layout, LayoutProps } from "components/layout"
import { Box, LinkBox, LinkOverlay, Container, Text, Heading, Alert, Spinner, AlertDescription, Tag, useColorModeValue } from "@chakra-ui/react";
import { Card, CardHeader, CardBody } from '@chakra-ui/react'

interface SearchPageProps extends LayoutProps {}

// Define the meta data for the page
const metaItems = [
  {
    title: `Search | ${siteConfig.name}`,
    description: "Search our articles and case results. We have over 25 Years Experience in California Administrative Law",
  },
];

export default function SearchPage({ menus, blocks }: SearchPageProps) {
  const router = useRouter()
  const [keys, setKeys] = React.useState<string | null>(null);
  const { isLoading, results } = useSearch(keys)

  const infoBackground = useColorModeValue("frenchGray.100", "yinmnBlue.800");
  const iconColor = useColorModeValue("caribbeanCurrent.500", "yinmnBlue.400");

  const meta = metaItems[0];
  React.useEffect(() => {
    if (router.query?.keys) {
      setKeys(router.query.keys as string)
    }
  }, [router]) 
  return (
    <Layout meta={meta} menus={menus} blocks={blocks}>
    <Container maxW="container.lg" my={10}>
      <Box>
          <Heading as="h2" marginY={4}> {keys ? <>Search for <em>{keys}</em></> : "Search"} </Heading>
          {!keys || keys.trim() === "" ? (
            <Alert status="warning">
              <AlertDescription>Please enter some search terms.</AlertDescription>
            </Alert>
          ) : null}
          {isLoading && keys && (
            <>
              <Alert status="info" display="flex" backgroundColor={infoBackground} alignItems="center" gap="2">
                <Spinner speed='0.85s' size="md" /><AlertDescription>   Searching for: <strong>{keys}</strong>...</AlertDescription>
              </Alert>
            </>
          )}
          {results?.length ? (
            <div>
              <Alert status="success" mb={8}>
                <AlertDescription>
                  Found {results.length} result(s) for <strong>{keys}</strong>.
                </AlertDescription>
              </Alert>
              {results.map((result: any, index: number) => {

                const highlightStyle = {
                  backgroundColor: "transparent",
                  color: "#032982",
                  fontWeight: "bold",
                };

                // Determine which property exists and use it, default to an empty string if neither exists
                const bodyContent = result.body || result.field_body?.value || '';

                // Convert the HTML content to plain text
                const plainTextBody = htmlToText(bodyContent, {
                  wordwrap: false,
                });

                const trimmedPlainText = plainTextBody.length > 400 ? plainTextBody.substring(0, 400) + '...' : plainTextBody;

              return (
                <LinkBox key={index} mb={8}>
                  <Card>
                    <CardHeader my={0} pb={0}> 
                      {result.type === "node--article" ? (
                        <Tag fontFamily="sansSerif" variant="outline" mb={2}>Article</Tag>
                      ) : null}
                      {result.type === "node--outcome" ? (
                        <Tag fontFamily="sansSerif" variant="outline" mb={2}>Case Result</Tag>
                      ) : null}
                      {result.type === "node--faq" ? (
                        <Tag fontFamily="sansSerif" variant="outline" mb={2}>FAQ</Tag>
                      ) : null}
                      {result.type === "taxonomy_term--topics" ? (
                        <Tag fontFamily="sansSerif" variant="outline" mb={2}>Topic</Tag>
                      ) : null}
                      {result.type === "taxonomy_term--agencies" ? (
                        <Tag fontFamily="sansSerif" variant="outline" mb={2}>Agency</Tag>
                      ) : null}
                      {result.type === "taxonomy_term--industry" ? (
                        <Tag fontFamily="sansSerif" variant="outline" mb={2}>Industry</Tag>
                      ) : null}
                      {result.type === "taxonomy_term--practice_areas" ? (
                        <Tag fontFamily="sansSerif" variant="outline" mb={2}>Practice Area</Tag>
                      ) : null}
                      <Heading m={0} as="h3" size="md" fontWeight="semibold">
                        <LinkOverlay href={result.path.alias}>
                          {result.title} {result.name}
                        </LinkOverlay>
                      </Heading>
                    </CardHeader>
                    <CardBody mt={0} pt={2}> 
                      <Text fontSize="sm">
                        <Highlighter
                          highlightClassName="highlight"
                          searchWords={keys.split(" ")}
                          autoEscape={true}
                          highlightStyle={highlightStyle}
                          textToHighlight={trimmedPlainText}
                        />
                      </Text>
                      {result.created && (
                        <Text mt={2} fontSize="sm" fontFamily="sans-serif" color="gray.500">
                          {formatDate(result.created)}
                        </Text>
                      )}
                    </CardBody>
                  </Card>
                </LinkBox>
                );
              })}
            </div>
          ) : null}
          {!isLoading && !results?.length ? (
            <Alert status="error">
              <AlertDescription>
                Sorry, no search results found for <strong>{keys}</strong>.
              </AlertDescription>
            </Alert>
          ) : null}

      </Box>
    </Container>
    </Layout>
  )
}

export async function getStaticProps(
  context: GetStaticPropsContext
): Promise<GetStaticPropsResult<SearchPageProps>> {
  return {
    props: {
      ...(await getGlobalElements(context)),
    },
  }
}