'use server'

import { z } from 'zod'
import prisma from '@/lib/prisma'
import { verifySession } from '@/lib/session'
import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'

type FormState = {
  errors?: Record<string, string[] | undefined>
} | undefined

const bookSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  author: z.string().min(1, 'Author is required'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  category: z.string().min(1, 'Category is required'),
  condition: z.string().min(1, 'Condition is required'),
  type: z.string().min(1, 'Type is required'),
  price: z.string().optional().transform((val) => val ? parseFloat(val) : null),
  location: z.string().min(1, 'Location is required'),
  images: z.string().min(1, 'At least one image URL is required'),
})

export async function addBook(prevState: FormState, formData: FormData): Promise<FormState> {
  const session = await verifySession()
  if (!session?.userId) {
    redirect('/login')
  }

  const data = Object.fromEntries(formData)
  const result = bookSchema.safeParse(data)

  if (!result.success) {
    return {
      errors: result.error.flatten().fieldErrors,
    }
  }

  const { title, author, description, category, condition, type, price, location, images } = result.data

  try {
    await prisma.book.create({
      data: {
        title,
        author,
        description,
        category,
        condition,
        type,
        price,
        location,
        images,
        userId: session.userId,
      },
    })
  } catch (error) {
    console.error('[addBook] Prisma error:', error)
    return {
      errors: {
        _form: ['Failed to create the listing. Please try again.'],
      },
    }
  }

  revalidatePath('/browse')
  redirect('/browse')
}

