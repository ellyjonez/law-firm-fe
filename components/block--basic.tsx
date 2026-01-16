

import React from "react";
import {
  Box,
  Container,
  Heading,
  Tag,
  Text,
} from "@chakra-ui/react";
import { DrupalBlock } from "next-drupal"
import { builtinModules } from "module";

interface BlockBasicProps {
  block: DrupalBlock
} 

/**
 * Renders a Drupal block as a basic block. 
 * This is mainly used to preview the block in the block library.
 *
 * @param {object} props - The properties passed to the component. 
 * @param {DrupalNode} props.node - The Drupal node to render as an article.
 * @returns A JSX.Element that represents the article.
 */

export function BlockBasic({ block, ...props }: BlockBasicProps) {

  const body = block.body?.processed;
  return (
    <Container maxW="container.xl" my={10}>
    <Box>
      <Heading as="h2" size="lg" mb={4}>{block.title}</Heading>
      <Box className="prose" dangerouslySetInnerHTML={{ __html: body }} />
    </Box>
  </Container>
  )
}

