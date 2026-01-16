import { Box, Card, CardHeader, CardBody, Heading, SimpleGrid, useColorModeValue } from '@chakra-ui/react'
import { DrupalNode } from "next-drupal"

import { ArticleCardList } from 'components/article--card--list';

interface homeAllAreasProps {
  term: string;
  articles: DrupalNode[];
}


export const HomeAllAreas: React.FC<homeAllAreasProps> = ({ term, articles }) => {

  return (
    <Box py={8}>
      <SimpleGrid columns={{ base: 1 }} spacing={4} w="full">
        <Card>
          <CardHeader>
            <Heading size='md'>Most Recent</Heading>
          </CardHeader>
          <CardBody>
            <ArticleCardList articles={articles} />
          </CardBody>
        </Card>
      </SimpleGrid>
    </Box>
  );
};
