import { GetStaticPropsContext, GetStaticPropsResult } from "next"
import siteConfig from "site.config";
import { Layout, LayoutProps } from "components/layout"
import { Box, Button, Container, Heading, Text, useColorModeValue } from "@chakra-ui/react";
import { getGlobalElements } from "lib/get-global-elements";

interface ContactPageProps extends LayoutProps {
  menus
}

// Define the meta data for the page
const metaItems = [
  {
    title: `Page Not Found | ${siteConfig.name}`,
    description: "404",
  },
];

// Main layout
export default function NotFoundPage({ menus, blocks }: ContactPageProps) {

  const meta = metaItems[0];
  const bgColor = useColorModeValue("frenchGray.50", "yinmnBlue.900");
  return (
    <Layout meta={meta} menus={menus} blocks={blocks}>
      <Box w="full">
        <Container maxW="container.lg" my={10}>
            <Heading as="h1" size="xl" paddingTop={8} paddingBottom={4}>
              Not Found
            </Heading>
            <Text>
              The page you are looking for does not exist.
              We recently redesigned our website and some pages may have been moved or deleted.
            </Text>
            <Box my={8}>
              <Button href="/" as="a" variant="link" fontFamily="sans-serif" fontWeight="normal" colorScheme="caribbeanCurrent">
                Return to Home Page
              </Button>
            </Box>
        </Container>
      </Box>
    </Layout>
  );
}

export async function getStaticProps(context: GetStaticPropsContext): Promise<GetStaticPropsResult<ContactPageProps>> {

  return {
    props: {
      ...(await getGlobalElements(context)),
    },
  };
}



