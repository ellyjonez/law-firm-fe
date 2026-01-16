import { NextApiRequest, NextApiResponse } from "next"

export default async function handler(
  request: NextApiRequest,
  response: NextApiResponse
) {
  // Preview mode is not available with mock data
  response.status(501).json({ message: "Preview mode not available with mock data" })
}
