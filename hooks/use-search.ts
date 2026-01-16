import useSWRImmutable from "swr/immutable"
import { useRouter } from "next/router"
import { JsonApiResource } from "next-drupal"

type SearchResult = Pick<
  JsonApiResource,
  "type" | "id" | "title" | "name" | "path" | "body" | "field_body"
>

interface Search {
  isLoading?: boolean
  isError?: boolean
  results: SearchResult[]
  keys: string
}

export function useSearch(keys: string): Search {
  const { data, error } = useSWRImmutable<SearchResult[]>(
    keys ? `${keys}` : null,
    async function () {
      const searchParams = {
        params: {
          fields: {
            "node--article": "id,title,created,path,body,field_industry,field_agency,field_area,field_topics",
            "node--outcome": "id,title,created,path,body,field_industry,field_agency,field_area,field_topics",
            "node--faq": "id,title,created,path,body,field_industry,field_agency,field_area,field_topics",
            "taxonomy_term--topics": "id,name,path,field_body",
            "taxonomy_term--agencies": "id,name,path,field_body",
            "taxonomy_term--industry": "id,name,path,field_body",
            "taxonomy_term--practice_areas": "id,name,path,field_body"
          },
          filter: {
            fulltext: keys,
          },
        }
      };

      const response = await fetch(`/api/search/content_and_terms/`, {
        method: "POST",
        body: JSON.stringify(searchParams),
      });

      return await response.json();
    }
  )

  return {
    isLoading: !error && !data,
    isError: error,
    results: data,
    keys: keys,
  }
}

