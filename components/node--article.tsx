
import React from "react";
import NextLink from 'next/link';
import {
  Alert,
  AlertIcon,
  Box,
  Button,
  Container,
  Divider,
  Heading,
  Tag,
  Text,
  Link,
  Grid,
  useDisclosure,
  VStack,
  useBreakpointValue,
  useColorModeValue
} from "@chakra-ui/react";
import {
  Tab,
  Tabs,
  TabList,
  TabPanel,
  TabPanels,
  List,
  ListItem,
} from "@chakra-ui/react";
import { Collapse } from "@chakra-ui/react";
import { DrupalBlock, DrupalNode, DrupalTaxonomyTerm } from "next-drupal"
import { absoluteUrl, formatDate } from "lib/utils"
import { TagList } from "components/list--tags"
import { FaFilePdf } from 'react-icons/fa';
import { GeneralIcon } from "components/icon";

interface NodeArticleProps {
  node: DrupalNode
  relatedContent: DrupalNode[]
  topics: DrupalTaxonomyTerm[]
  agencies: DrupalTaxonomyTerm[]
  articleDisclaimer: any;
  outcomeDisclaimer: any;
}

const CONTENT_TYPE_LABELS = {
  "node--article": "Article",
  "node--outcome": "Case Result",
  "node--faq": "FAQ",
}

/**
 * Renders a Drupal node as an article for full page view. 
 * This is used for articles, outcomes, and FAQs content.
 *
 * @param {object} props - The properties passed to the component. 
 * @param {DrupalNode} props.node - The Drupal node to render as an article.
 * @returns A JSX.Element that represents the article.
 */

export function NodeArticle({node, topics, agencies, relatedContent, outcomeDisclaimer, articleDisclaimer, ...props }: NodeArticleProps) {
  const { isOpen, onToggle } = useDisclosure();
  const isMobileView = useBreakpointValue({ base: true, md: false });
  const label = CONTENT_TYPE_LABELS[node.type];
  const bodyPreview = node.body.substring(0, 400);

  const selectedTabBg = useColorModeValue("frenchGray.100", "yinmnBlue.800");
  const unselectedTabBg = useColorModeValue("frenchGray.50", "yinmnBlue.900");
  const hoverTabBg = useColorModeValue("frenchGray.100", "yinmnBlue.800");
  const selectedBorderColor = useColorModeValue("frenchGray.300", "yinmnBlue.600");
  const iconColor = useColorModeValue("caribbeanCurrent.500", "yinmnBlue.400");

  const disclaimer = (
    <Box my={8}>
      <Alert className="alert" status="info" backgroundColor={selectedTabBg}>
        <AlertIcon color={iconColor} />
        <Text fontFamily="sans-serif" fontSize="md">
          {node.type === 'node--outcome' &&  (
            <Box dangerouslySetInnerHTML={{ __html: outcomeDisclaimer.body }} />
          )}
          {["node--article", "node--faq"].includes(node.type) && articleDisclaimer?.body && (
            <Box dangerouslySetInnerHTML={{ __html: articleDisclaimer.body }} />
          )}
        </Text>
      </Alert>
    </Box>
  );

  return (
    <Container maxW="container.xl" my={10}>
      <Grid templateColumns={{ base: "1fr", lg: "2fr 1fr" }} gap={6}>
        <Box>
          {label && <Tag fontFamily="sansSerif" variant="outline">{label}</Tag>}
          <Heading as="h1" size="xl" my={4}>{node.title}</Heading>
          <Text fontSize="md" color="frenchGray.600">
            Posted by{" "}
            <Text as="span" fontWeight="bold">{node.uid?.display_name || 'Unknown'}</Text>
            {" "} - {formatDate(node.created)}
          </Text>

          <Divider my={4} />

          {isMobileView ? (
            <VStack spacing={4}>
              <Box className="prose" my={2} position="relative" overflow="hidden">
                <Collapse in={isOpen}>
                  <Box dangerouslySetInnerHTML={{ __html: node.body }} />
                  {disclaimer}
                </Collapse>
                {!isOpen &&
                  <Box dangerouslySetInnerHTML={{ __html: bodyPreview }} css={{ maskImage: "linear-gradient(to bottom, black 60%, transparent)" }} />
                }
              </Box>
              <Button
                onClick={onToggle}
                fontSize="md"
                fontFamily="sans-serif"
                fontWeight="normal"
                colorScheme="caribbeanCurrent"
              >
                {isOpen ? "Show Less" : "Show More"}
              </Button>
            </VStack>
          ) : (
            <Box>
              <Box className="prose" dangerouslySetInnerHTML={{ __html: node.body }}  />
              {disclaimer}
            </Box>
          )}

          <Divider my={4} />

          {node.field_documents && node.field_documents.length > 0 && (
            <>
              <Box>
                <Heading as="h3" size="md" mb={2}>Documents</Heading>
                {node.field_documents.map((document) => {
                  return (
                    <Box key={document.id} mb={4}>
                      <GeneralIcon icon={FaFilePdf} boxSize={6} mr={2} />
                      <Link as={NextLink} href={document.field_media_document.uri.url} target="_blank" rel="noopener noreferrer">{document.name}</Link>
                    </Box>
                  );
                })}
              </Box>
              <Divider my={4} />
            </>
          )}
          {node.field_topics.length > 0 && (
            <Box>
              <Heading as="h3" size="md" mb={2}>Topics</Heading>
              <TagList items={node.field_topics.map((item) => ({
                name: item.name,
                path: item.path?.alias || '#' 
              }))} />
            </Box>
          )}

          {node.field_agency.length > 0 && (
            <Box>
              <Heading as="h3" size="md" mb={2}>Agencies</Heading>
              <TagList items={node.field_agency.map((item) => ({
                name: item.name,
                path: item.path?.alias || '#' 
              }))} />
            </Box>
          )}

          {node.field_industry.length > 0 && (
            <Box>
              <Heading as="h3" size="md" mb={2}>Industry</Heading>
              <TagList items={node.field_industry.map((item) => ({
                name: item.name,
                path: item.path?.alias || '#' 
              }))} />
            </Box>
          )}

          {node.field_area.length > 0 && (
            <Box>
              <Heading as="h3" size="md" mb={2}>Practice Area</Heading>
              <TagList items={node.field_area.map((item) => ({
                name: item.name,
                path: item.path?.alias || '#' 
              }))} />
            </Box>
          )}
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
              >Related Content</Tab>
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
                _hover={{ bg: hoverTabBg }}
              >Agencies</Tab>
            </TabList>

            <TabPanels>
              <TabPanel
                boxShadow="md"
                bg={selectedTabBg}
              >
                <List spacing={2} fontFamily={"sans-serif"}>
                  {relatedContent ? relatedContent.map((content, index) => (
                    <React.Fragment key={index}>
                      <ListItem>
                        <Link as={NextLink} href={content.path.alias || '#'}>
                          {content.title}
                        </Link>
                      </ListItem>
                      {/* Don't add a Divider after the last item */}
                      {index !== relatedContent.length - 1 && <Divider />}
                    </React.Fragment>
                  )) : null}
                </List>
              </TabPanel>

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
  );
}

