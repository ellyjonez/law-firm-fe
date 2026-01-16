import type { NextApiRequest, NextApiResponse } from "next"

export default async function handler(
  request: NextApiRequest,
  response: NextApiResponse
) {
  try {
    let path = request.query.path as string
    const secret = request.query.secret as string

    // Log incoming request details (helpful for debugging)
    console.log('Revalidation request received:', {
      path,
      hasSecret: !!secret,
      query: request.query
    })

    // Validate secret
    if (secret !== process.env.DRUPAL_REVALIDATE_SECRET) {
      console.error('Invalid revalidation secret provided')
      return response.status(401).json({ message: "Invalid secret." })
    }

    // Validate path
    if (!path) {
      console.error('No path provided in revalidation request')
      return response.status(400).json({ message: "Invalid path." })
    }

    // Fix for homepage
    if (path === process.env.DRUPAL_FRONT_PAGE) {
      path = "/"
    }

    // Ensure path starts with /
    if (!path.startsWith('/')) {
      path = `/${path}`
    }

    // Attempt revalidation
    console.log(`Attempting to revalidate path: ${path}`)
    await response.revalidate(path)
    console.log(`Successfully revalidated path: ${path}`)

    return response.json({
      revalidated: true,
      path
    })
  } catch (error) {
    console.error('Revalidation error:', error)
    return response.status(404).json({
      message: error instanceof Error ? error.message : "Unknown error occurred",
      path: request.query.path
    })
  }
}