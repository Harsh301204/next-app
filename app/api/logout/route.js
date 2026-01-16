import { cookies } from 'next/headers'
import { getUserSessionId } from "@/lib/auth";
import Session from "@/models/sessionModel";

export async function POST() {
  const sessionId = await getUserSessionId()
  await Session.findByIdAndDelete(sessionId)

  const cookieStore = await cookies()
  cookieStore.delete("userId")

  return Response.json({
    message : "user Logged Out"
  } , {
    status : 401
  })
}