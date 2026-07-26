import type { NextApiRequest, NextApiResponse } from 'next'

type ResponseData = {
  success: boolean
  message?: string
  sessionToken?: string
}

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<ResponseData>
) {
  if (req.method !== 'GET') {
    return res.status(405).json({ success: false, message: 'Method not allowed' })
  }

  try {
    const { authorization } = req.headers

    if (!authorization) {
      return res.status(401).json({ success: false, message: 'Missing authorization header' })
    }

    res.status(200).json({
      success: true,
      message: 'Session is valid',
      sessionToken: authorization
    })
  } catch (error) {
    console.error('Session error:', error)
    res.status(500).json({ success: false, message: 'Internal server error' })
  }
}
