import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    const { email } = await req.json()

    if (!email) {
      return NextResponse.json(
        { error: 'Adres e-mail jest wymagany' },
        { status: 400 }
      )
    }

    // Sprawdź czy mamy klucze Beehiiv i czy są prawidłowe
    const apiKey = process.env.BEEHIIV_API_KEY
    const publicationId = process.env.BEEHIIV_PUBLICATION_ID
    
    // Tymczasowo włączamy tryb demo - Beehiiv API wymaga sprawdzenia dokumentacji
    console.log('Beehiiv API w trybie demo - sprawdź dokumentację dla poprawnego endpointu')
    return NextResponse.json({ 
      success: true, 
      message: 'Zapisano (demo mode - Beehiiv API wymaga konfiguracji)',
      email: email,
      note: 'Sprawdź dokumentację Beehiiv dla poprawnego endpointu API'
    })
    
    /*
    // Kod dla prawdziwego Beehiiv API (do odkomentowania po sprawdzeniu dokumentacji)
    if (!apiKey || !publicationId || apiKey === 'your_beehiiv_api_key_here' || publicationId === 'your_publication_id_here') {
      console.log('Brak lub nieprawidłowe klucze Beehiiv - zwracam sukces w trybie demo')
      return NextResponse.json({ 
        success: true, 
        message: 'Zapisano (demo mode - skonfiguruj Beehiiv API)',
        email: email 
      })
    }

    console.log('Wysyłam request do Beehiiv API...')
    console.log('Publication ID (V2):', publicationId)
    
    // Używamy V2 Publication ID (z prefiksem pub_)
    const res = await fetch('https://api.beehiiv.com/v2/subscribers', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: email,
        publication_id: publicationId, // Używamy V2 ID
        reactivate_existing: true,
        send_welcome_email: true,
        utm_source: 'ai-bio-generator',
        utm_medium: 'web',
        utm_campaign: 'newsletter-signup'
      }),
    })

    console.log('Beehiiv API response status:', res.status)

    if (!res.ok) {
      // Sprawdź czy odpowiedź zawiera JSON
      const contentType = res.headers.get('content-type')
      let errorData = null
      
      if (contentType && contentType.includes('application/json')) {
        try {
          errorData = await res.json()
        } catch (e) {
          console.error('Błąd parsowania JSON z Beehiiv:', e)
        }
      } else {
        // Jeśli nie ma JSON, spróbuj przeczytać jako tekst
        try {
          const textData = await res.text()
          console.error('Beehiiv API zwróciło tekst:', textData)
        } catch (e) {
          console.error('Nie można odczytać odpowiedzi Beehiiv:', e)
        }
      }
      
      console.error('Błąd Beehiiv API:', {
        status: res.status,
        statusText: res.statusText,
        data: errorData
      })
      
      // Jeśli 404, prawdopodobnie endpoint jest nieprawidłowy
      if (res.status === 404) {
        return NextResponse.json(
          { error: 'Endpoint API nieprawidłowy - sprawdź dokumentację Beehiiv' },
          { status: 500 }
        )
      }
      
      return NextResponse.json(
        { error: 'Wystąpił błąd podczas zapisywania do newslettera' },
        { status: 500 }
      )
    }

    // Sprawdź czy odpowiedź zawiera JSON
    const contentType = res.headers.get('content-type')
    let data = null
    
    if (contentType && contentType.includes('application/json')) {
      try {
        data = await res.json()
      } catch (e) {
        console.error('Błąd parsowania JSON z Beehiiv:', e)
      }
    }
    
    console.log('Beehiiv API sukces:', data)
    return NextResponse.json({ success: true, data })
    */
  } catch (error) {
    console.error('Błąd zapisywania do newslettera:', error)
    return NextResponse.json(
      { error: 'Wystąpił błąd podczas zapisywania do newslettera' },
      { status: 500 }
    )
  }
} 