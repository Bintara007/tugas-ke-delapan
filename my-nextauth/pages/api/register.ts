import { hash } from 'bcrypt'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end()
  const { name, email, password } = req.body

  const hashed = await hash(password, 10)

  await prisma.user.create({
    data: {
      name,
      email,
      password: hashed
    }
  })

  res.status(200).json({ message: 'User created' })
}