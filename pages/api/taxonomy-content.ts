import { NextApiRequest, NextApiResponse } from 'next';
import { drupal } from "lib/drupal";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { termId, page } = req.query;

  try {
    const termContentView = await drupal.getView("taxonomy_term--page", {
      params: { 'views-argument[]': termId, page },
    });

    res.status(200).json({ results: termContentView.results });
  } catch (error) {
    console.error('Error fetching taxonomy content:', error);
    res.status(500).json({ error: 'Failed to fetch taxonomy content' });
  }
}
