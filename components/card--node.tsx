import NextLink from "next/link";
import { DrupalNode } from "next-drupal";
import { Heading, Card, CardBody, CardFooter, Button, Image, Link, LinkBox, LinkOverlay, Stack, Text } from "@chakra-ui/react";
import { absoluteUrl } from "lib/utils";

interface CardNodeProps {
  node: DrupalNode;
}

export function CardNode({ node }: CardNodeProps) {

  let imageUrl;
  if (node.field_media_image?.field_media_image?.uri) {
    imageUrl = absoluteUrl(node.field_media_image.field_media_image.uri.url);
  }
  let attorneyImageUrl = null;
  if (node.field_attorney_image?.field_media_image.image_style_uri.large) {
    attorneyImageUrl = node.field_attorney_image.field_media_image.image_style_uri.large;
  }
  return (
      <LinkBox as={Card}>
      <CardBody>
        <LinkOverlay as={NextLink} href={node.path.alias || `node/${node.id}`}>
          {!attorneyImageUrl && imageUrl && (
              <Image src={imageUrl} alt={node.title} objectFit="cover" />
            )}
            {attorneyImageUrl && (
              <Image src={attorneyImageUrl} alt={node.title} objectFit="cover" />
            )}
            <Stack mt='6' spacing='3'>
              <Heading size='md'>
                {node.title}
              </Heading>
              <Text>{node.body.summary}</Text>
            </Stack>
        </LinkOverlay>
      </CardBody>
      <LinkOverlay as={NextLink} href={node.path.alias || `node/${node.id}`}>
        <CardFooter>
          <Button fontFamily="sans-serif" fontWeight="normal">Read full bio</Button>
        </CardFooter>
      </LinkOverlay>
      </LinkBox>
  );
}

