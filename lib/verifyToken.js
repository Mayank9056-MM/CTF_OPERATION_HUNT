import { jwtVerify } from "jose";

export async function verifyTokenEdge(token) {
  try {
    const secret = new TextEncoder().encode(
      process.env.ACCESS_TOKEN_SECRET
    );

    const { payload } = await jwtVerify(token, secret);
    return payload;
  } catch (err) {
    console.log("[verifyTokenEdge] Invalid token");
    return null;
  }
}
