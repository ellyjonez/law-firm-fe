import { GetServerSidePropsContext, GetStaticPropsContext } from "next"

import { drupal } from "lib/drupal"
import { LayoutProps } from "components/layout"

type GlobalElements = LayoutProps

// This is a helper function to fetch global elements for layout.
export async function getGlobalElements(
  context: GetStaticPropsContext | GetServerSidePropsContext
): Promise<GlobalElements> {
  // Fetch menu items.
  const mainMenu = await drupal.getMenu("main")
  const footerMenu = await drupal.getMenu("footer")
  const footerIndustries = await drupal.getMenu("footer-industries")
  const footerPracticeAreas = await drupal.getMenu("footer-practice-areas")

  // Fetch the footer address block.
  const footerAddress = await drupal.getResource(
    "block_content--basic",
    "footer-address",
  );

  return {
    menus: {
      main: mainMenu.tree || [],
      footer: footerMenu.items || [],
      footerIndustries: footerIndustries.items || [],
      footerPracticeAreas: footerPracticeAreas.items || [],
    },
    blocks: {
      footerAddress,
    },
  }
}
