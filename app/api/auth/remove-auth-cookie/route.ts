import { NextResponse } from 'next/server';

export async function GET() {
  // Remove the cookie by setting its expiration time in the past
  const response = NextResponse.json({ message: 'Đăng xuất thành công' }, {status: 200});

  const cookieOptions = {
    httpOnly: true, // Cookie can only be accessed by the server
    secure: process.env.NODE_ENV === 'production', // Use HTTPS only in production
    path: '/', // Cookie path
    expires: new Date(0), // Set an expiration time in the past
  };

  response.cookies.set('accessToken', '', cookieOptions);
  response.cookies.set('refreshToken', '', cookieOptions);

  return response;
}
