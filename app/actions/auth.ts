'use server'

import { z } from 'zod'
import bcrypt from 'bcryptjs'
import prisma from '@/lib/prisma'
import { createSession, deleteSession } from '@/lib/session'
import { redirect } from 'next/navigation'

type FormState = {
  errors?: Record<string, string[] | undefined>
} | undefined

const signupSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(50),
  email: z.string().email('Please enter a valid email'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
})

export async function signup(prevState: FormState, formData: FormData): Promise<FormState> {
  const result = signupSchema.safeParse(Object.fromEntries(formData))

  if (!result.success) {
    return {
      errors: result.error.flatten().fieldErrors,
    }
  }

  const { name, email, password } = result.data

  try {
    const existingUser = await prisma.user.findUnique({ where: { email } })

    if (existingUser) {
      return { errors: { email: ['Email already in use'] } }
    }

    const hashedPassword = await bcrypt.hash(password, 10)
    const user = await prisma.user.create({
      data: { name, email, password: hashedPassword },
    })

    await createSession(user.id)
  } catch (error) {
    console.error('[signup] error:', error)
    return { errors: { _form: ['An unexpected error occurred. Please try again.'] } }
  }

  redirect('/')
}

const signinSchema = z.object({
  email: z.string().email('Please enter a valid email'),
  password: z.string().min(1, 'Password is required'),
})

export async function signin(prevState: FormState, formData: FormData): Promise<FormState> {
  const result = signinSchema.safeParse(Object.fromEntries(formData))

  if (!result.success) {
    return { errors: result.error.flatten().fieldErrors }
  }

  const { email, password } = result.data

  try {
    const user = await prisma.user.findUnique({ where: { email } })

    if (!user) {
      return { errors: { email: ['Invalid credentials'] } }
    }

    const passwordMatch = await bcrypt.compare(password, user.password)

    if (!passwordMatch) {
      return { errors: { email: ['Invalid credentials'] } }
    }

    await createSession(user.id)
  } catch (error) {
    console.error('[signin] error:', error)
    return { errors: { _form: ['An unexpected error occurred. Please try again.'] } }
  }

  redirect('/')
}

export async function logout() {
  await deleteSession()
  redirect('/login')
}

