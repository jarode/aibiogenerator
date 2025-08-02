# 🧠 AI Bio Generator

**Dzień 1** z 10-dniowego challenge - aplikacja do generowania profesjonalnych bio zawodowych z pomocą AI + newsletter.

## 🚀 Funkcje

- ✅ Formularz z polami: Imię, Branża, Styl wypowiedzi
- ✅ Generowanie bio z OpenAI GPT-3.5-turbo
- ✅ **Newsletter z Beehiiv** - zbieranie e-maili
- ✅ Piękny UI z Tailwind CSS
- ✅ Przycisk kopiowania do schowka
- ✅ Obsługa błędów i loading states
- ✅ Responsywny design
- ✅ **Gotowe do deploymentu na Vercel**

## 🛠️ Technologie

- **Frontend**: Next.js 14 (App Router) + TypeScript
- **Styling**: Tailwind CSS
- **AI**: OpenAI API (GPT-3.5-turbo)
- **Newsletter**: Beehiiv API (darmowy plan)
- **Deployment**: Vercel (darmowy)

## 📦 Instalacja

1. **Sklonuj projekt**
```bash
git clone <repo-url>
cd aibiogenerator
```

2. **Zainstaluj zależności**
```bash
npm install
```

3. **Skonfiguruj API Keys**
```bash
# Edytuj .env.local i dodaj swoje klucze:
OPENAI_API_KEY=sk-your-openai-key-here
BEEHIIV_API_KEY=your_beehiiv_api_key_here
BEEHIIV_PUBLICATION_ID=your_publication_id_here
```

4. **Uruchom w trybie deweloperskim**
```bash
npm run dev
```

5. **Otwórz [http://localhost:3000](http://localhost:3000)**

## 🔑 Konfiguracja API

### OpenAI API
1. Wejdź na [OpenAI Platform](https://platform.openai.com/api-keys)
2. Utwórz nowy API key
3. Dodaj do `.env.local`:
```
OPENAI_API_KEY=sk-your-key-here
```

### Beehiiv API (opcjonalne)
1. Wejdź na [Beehiiv](https://beehiiv.com) i utwórz konto
2. Utwórz nową publikację
3. Wejdź w Settings → API Keys
4. Skopiuj API Key i Publication ID
5. Dodaj do `.env.local`:
```
BEEHIIV_API_KEY=your_beehiiv_api_key
BEEHIIV_PUBLICATION_ID=your_publication_id
```

## 🎯 Jak używać

1. Wprowadź swoje **imię**
2. Wybierz **branżę** (np. IT, Marketing, Finanse)
3. Wybierz **styl wypowiedzi** (formalny, kreatywny, żartobliwy, profesjonalny, przyjazny)
4. Kliknij **"Generuj bio"**
5. Skopiuj wynik do schowka
6. **Zapisz się do newslettera** (opcjonalnie)

## 🚀 Deployment na Vercel

### 1. Przygotuj projekt
```bash
# Upewnij się, że wszystko działa lokalnie
npm run dev
```

### 2. Push do GitHub
```bash
git add .
git commit -m "Add newsletter functionality"
git push origin main
```

### 3. Deploy na Vercel
1. Wejdź na [vercel.com](https://vercel.com)
2. Kliknij **"Add Project"**
3. Wybierz repo z GitHub lub drag'n'drop folder
4. W **Environment Variables** dodaj:
   - `OPENAI_API_KEY`
   - `BEEHIIV_API_KEY` (opcjonalne)
   - `BEEHIIV_PUBLICATION_ID` (opcjonalne)
5. Kliknij **"Deploy"**

### 4. Gotowe! 🎉
Twoja aplikacja będzie dostępna pod adresem:
```
https://twoja-nazwa.vercel.app
```

## 📁 Struktura projektu

```
src/
├── app/
│   ├── api/
│   │   ├── generate/
│   │   │   └── route.ts          # OpenAI API endpoint
│   │   └── subscribe/
│   │       └── route.ts          # Beehiiv API endpoint
│   ├── page.tsx                  # Główna strona
│   ├── layout.tsx                # Layout
│   └── globals.css               # Style globalne
├── .env.local                    # API Keys (nie commitowany)
└── package.json
```

## 🎨 Funkcje UI

- **Responsywny design** - działa na mobile i desktop
- **Loading states** - animowany spinner podczas generowania
- **Error handling** - wyświetlanie błędów użytkownikowi
- **Smooth animations** - hover effects i transitions
- **Accessibility** - proper labels i focus states
- **Newsletter section** - piękna sekcja zapisu do newslettera

## 🔮 Możliwe rozszerzenia

- [ ] Historia generowanych bio
- [ ] Więcej stylów wypowiedzi
- [ ] Export do PDF
- [ ] Integracja z LinkedIn
- [ ] Dark mode
- [ ] Więcej języków
- [ ] Analytics (Vercel Analytics)
- [ ] A/B testing różnych wersji bio

## 💰 Koszty

- **Vercel**: Darmowy (do 100GB transferu/miesiąc)
- **Beehiiv**: Darmowy (do 2500 subskrybentów)
- **OpenAI**: ~$0.002/1000 tokenów (GPT-3.5-turbo)

---

**Dzień 1/10** ✅ Gotowe z newsletterem!

Następny dzień: [Dzień 2 - TODO App z AI] 🚀
