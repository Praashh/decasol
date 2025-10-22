import { NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'
import { auth } from '~/server/auth'

const prisma = new PrismaClient()

export async function POST(request: Request) {
  const session = await auth()
  
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const data = await request.json()
    
    const submission = await prisma.methodSubmission.create({
      data: {
        ...data,
        userId: session.user.id,
      },
    })
    
    return NextResponse.json(submission)
  } catch (error: any) {
    if (error.code === 'P2002') {
      return NextResponse.json(
        { error: 'This method identifier already exists for the program' },
        { status: 400 }
      )
    }
    return NextResponse.json(
      { error: 'Submission failed' },
      { status: 400 }
    )
  }
}

export async function GET() {
  try {
    const methods = await prisma.methodSubmission.findMany({
      where: {
        status: 'APPROVED'
      },
      include: {
        submittedBy: {
          select: {
            name: true,
            email: true,
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    })

    return NextResponse.json(methods)
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch methods' },
      { status: 500 }
    )
  }
}