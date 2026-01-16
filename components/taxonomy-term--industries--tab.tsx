import * as React from "react"
import { DrupalNode, DrupalTaxonomyTerm } from "next-drupal"
import { Box, Heading, Image, Tag, Text, VStack } from "@chakra-ui/react"
import { HomeConstruction } from 'components/hometabs/home-construction';
import { HomeHealthCare } from 'components/hometabs/home-healthcare';
import { HomeInsurance } from 'components/hometabs/home-insurance';
import { HomeRealEstate } from 'components/hometabs/home-realestate';

interface TaxonomyTermIndustriesTabProps {
  term: DrupalTaxonomyTerm;
  data: {
    articles: DrupalNode[];
    outcomes: DrupalNode[];
    agencies: DrupalTaxonomyTerm[];
    topics: DrupalTaxonomyTerm[];
  };
}

export function TaxonomyTermIndustriesTab({ term, data }: TaxonomyTermIndustriesTabProps) {
  const { articles, outcomes, agencies, topics } = data;
  const body = term.field_body?.processed;
  const imageUrl = term.field_feature_image
    ? term.field_feature_image.field_media_image.image_style_uri.large
    : null;

  const componentMapping = {
    "Construction": HomeConstruction,
    "Health Care": HomeHealthCare,
    "Insurance": HomeInsurance,
    "Real Estate": HomeRealEstate,
  }

  const RelatedComponent = componentMapping[term.name];
  
  return (
    <VStack spacing={2} align="stretch" w="full">
      <Box mt={6}>
        <Box>
          {imageUrl && (
            <Box
              float={{ base: "none", md: "right" }}
              mb={4}
              ml={{ base: 0, md: 4 }}
              mr={{ base: 0, md: 2 }}
              width={{ base: "100%", md: "auto" }}
            >
              <Image
                src={imageUrl}
                alt=""
                width="100%"
                height={{ base: "auto", md: "300px" }}
                borderRadius={8}
                objectFit="cover"
              />
            </Box>
          )}
          <Heading as="h3" mb={5} size="md">
            {term.name}
          </Heading>
          {body && (
            <Box
              dangerouslySetInnerHTML={{ __html: body }}
              className="prose"
              overflow="hidden"
            />
          )}
        </Box>
        {RelatedComponent && <RelatedComponent term={term} data={data} />}
      </Box>
    </VStack>
  );
}

