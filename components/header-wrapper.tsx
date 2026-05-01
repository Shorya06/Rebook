import { verifySession } from '@/lib/session'
import { Header } from '@/components/header'
import prisma from '@/lib/prisma'

export async function HeaderWrapper() {
  const session = await verifySession()
  let user = null

  if (session?.userId) {
    user = await prisma.user.findUnique({
      where: { id: session.userId },
      select: { id: true, name: true, email: true },
    })
  }

  return <Header user={user} />
}
