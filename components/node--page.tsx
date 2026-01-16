import { Box, Button,   Tag, Divider, Heading, Image, SimpleGrid, VStack, Container, Flex } from "@chakra-ui/react";
import { DrupalBlock, DrupalNode } from "next-drupal";
import { CardNode } from "components/card--node";
import { EmailModal } from "components/email-modal";

interface NodeBasicPageProps {
  node: DrupalNode;
  attorneyNodes?: DrupalNode[];
  emailDisclaimer?: any;
}

export function NodeBasicPage({ node, attorneyNodes, emailDisclaimer }: NodeBasicPageProps) {
  const subtitle = node.field_subtitle?.value;

  let isAttorney = false;
  let attorneyEmail = null;
  if (node.field_attorney_profile === true) {
    isAttorney = true;
    attorneyEmail = node.field_attorney_email;
  }
  let imageUrl;
  if (node.field_media_image?.field_media_image.image_style_uri.banner) {
    imageUrl = node.field_media_image.field_media_image.image_style_uri.banner;
  }
  let attorneyImageUrl;
  if (node.field_attorney_image?.field_media_image.image_style_uri.large) {
    attorneyImageUrl = node.field_attorney_image.field_media_image.image_style_uri.large;;
  }

  let emailDisclaimerBody;
  if (emailDisclaimer?.body) {
    emailDisclaimerBody = emailDisclaimer.body;
  }

  return (
    <VStack spacing={2} align="stretch" w="full">

      {!isAttorney && imageUrl && (
        <Box w="full" h={{ base: "150px", md: "auto" }} overflow="hidden">
          <Image src={imageUrl} alt="Decorative banner" width="100%" height="100%" objectFit="cover" />
        </Box>
      )}

      <Container maxW="container.lg" my={6}>
        {isAttorney && (
          <>
            <Tag fontFamily="sansSerif" variant="outline" marginBottom={4}>Attorney</Tag>
          </>
        )}
        <Heading as="h1" size="xl" textTransform={'uppercase'}>{node.title}</Heading>
        {subtitle && (
          <Heading as="h2" size="lg">{subtitle}</Heading>
        )}

        {/* Conditional rendering for Attorney Image */}
        {isAttorney && attorneyImageUrl && (
          <Box
            display={{ base: 'block', md: 'inline' }}
            float={{ md: 'right' }}
            mt={{ base: 4, md: 0 }}
            ml={{ md: 6 }}
            mb={{ base: 4, md: 0 }}
            width={{ base: '100%', md: '40%', lg: '30%' }}
            overflow="hidden"
          >
            <Image src={attorneyImageUrl} alt={node.title} objectFit="cover" boxSize="100%" />
            <Box paddingY={4}>
              {/* Extract and display only the first name from node.title for the button */}
              {attorneyEmail && (
                <EmailModal attorneyName={node.title.split(' ')[0]} emailAddress={attorneyEmail} disclaimerText={emailDisclaimerBody} />
              )}
            </Box>
          </Box>

        )}

        {/* Text Content */}
        <Box mt={6} overflow="hidden">
          {node.body && (
            <Box
              dangerouslySetInnerHTML={{ __html: node.body?.processed }}
              className="prose"
            />
          )}
        </Box>
      </Container>

      <Container maxW="container.xl" marginTop={0} marginBottom={8}>
        {attorneyNodes && attorneyNodes.length > 0 && (
          <Box paddingX={4} paddingY={4}>
            <Divider />
            <Heading as="h2" marginY={4} textTransform={'uppercase'} fontSize={"x-large"}>Our Attorneys</Heading>
            <SimpleGrid columns={{ base: 1, md: 2, lg: 4 }} spacing={10}>
              {attorneyNodes.map((node, index) => (
                <CardNode key={index} node={node} />
              ))}
            </SimpleGrid>
          </Box>
        )}
      </Container>
    </VStack>


  );
}

