import mockData from "../data/mock-data.json"

// Mock DrupalClient that returns local JSON data
class MockDrupalClient {
  baseUrl: string

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl
  }

  async getMenu(name: string) {
    const menu = mockData.menus[name] || { items: [], tree: [] }
    return menu
  }

  async getResource(type: string, id: string) {
    if (type === "block_content--basic") {
      return mockData.blocks.footerAddress
    }
    return null
  }

  async getResourceCollection(type: string) {
    return this.getResourceCollectionFromContext(type, {})
  }

  async getResourceCollectionFromContext(type: string, context: any, options?: any) {
    switch (type) {
      case "taxonomy_term--industries":
        return mockData.industries
      case "taxonomy_term--topics":
        return mockData.topics
      case "taxonomy_term--agencies":
        return mockData.agencies
      case "node--article":
        return mockData.articles
      case "node--outcome":
        return mockData.outcomes
      case "node--page":
        return Object.values(mockData.pages)
      default:
        return []
    }
  }

  async getResourceFromContext(path: any, context: any, options?: any) {
    const alias = path?.alias || path?.jsonapi?.individual || ""

    // Check pages
    for (const [key, page] of Object.entries(mockData.pages)) {
      if (alias.includes(key) || (page as any).path?.alias === alias) {
        return page
      }
    }

    // Check articles
    for (const article of mockData.articles) {
      if (article.path?.alias === alias) {
        return article
      }
    }

    // Check taxonomy terms
    for (const term of [...mockData.industries, ...mockData.topics, ...mockData.agencies]) {
      if (term.path?.alias === alias) {
        return term
      }
    }

    return null
  }

  async translatePathFromContext(context: any) {
    const slug = context.params?.slug?.join("/") || ""
    const alias = `/${slug}`

    // Check if path exists in our mock data
    for (const [key, page] of Object.entries(mockData.pages)) {
      if (key === alias || (page as any).path?.alias === alias) {
        return {
          alias,
          redirect: [],
          jsonapi: {
            resourceName: (page as any).type,
            individual: alias
          }
        }
      }
    }

    for (const article of mockData.articles) {
      if (article.path?.alias === alias) {
        return {
          alias,
          redirect: [],
          jsonapi: {
            resourceName: article.type,
            individual: alias
          }
        }
      }
    }

    for (const term of [...mockData.industries, ...mockData.topics, ...mockData.agencies]) {
      if (term.path?.alias === alias) {
        return {
          alias,
          redirect: [],
          jsonapi: {
            resourceName: term.type,
            individual: alias
          }
        }
      }
    }

    return null
  }

  async getStaticPathsFromContext(types: string[], context: any) {
    const paths: { params: { slug: string[] } }[] = []

    // Add page paths
    for (const page of Object.values(mockData.pages)) {
      const alias = (page as any).path?.alias
      if (alias) {
        paths.push({ params: { slug: alias.split("/").filter(Boolean) } })
      }
    }

    // Add article paths
    for (const article of mockData.articles) {
      if (article.path?.alias) {
        paths.push({ params: { slug: article.path.alias.split("/").filter(Boolean) } })
      }
    }

    // Add taxonomy paths
    for (const term of [...mockData.industries, ...mockData.topics, ...mockData.agencies]) {
      if (term.path?.alias) {
        paths.push({ params: { slug: term.path.alias.split("/").filter(Boolean) } })
      }
    }

    return paths
  }

  async getView(name: string, options?: any) {
    return { results: [], meta: { count: 0 } }
  }

  async getSearchIndex(name: string, options?: any) {
    return []
  }
}

const baseUrl: string = process.env.NEXT_PUBLIC_DRUPAL_BASE_URL || ""

export const drupal = new MockDrupalClient(baseUrl)
