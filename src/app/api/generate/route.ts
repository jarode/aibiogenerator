import { OpenAI } from 'openai'
import { NextRequest, NextResponse } from 'next/server'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
})

export async function POST(req: NextRequest) {
  try {
    const { name, industry, style } = await req.json()

    if (!name || !industry || !style) {
      return NextResponse.json(
        { error: 'Wszystkie pola są wymagane' },
        { status: 400 }
      )
    }

    const prompt = `Napisz krótkie bio zawodowe dla osoby o imieniu ${name}, pracującej w branży ${industry}, w stylu ${style}. Bio powinno być zwięzłe, atrakcyjne i gotowe do użycia np. na LinkedIn. Maksymalnie 2-3 zdania.`

    const chatCompletion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.7,
      max_tokens: 150,
    })

    const result = chatCompletion.choices[0].message.content
    return NextResponse.json({ result })
  } catch (error) {
    console.error('Błąd generowania bio:', error)
    return NextResponse.json(
      { error: 'Wystąpił błąd podczas generowania bio' },
      { status: 500 }
    )
  }
} 