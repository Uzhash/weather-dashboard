import { useState } from 'react'
import { Search } from 'lucide-react'

interface SearchBarProps {
  onSearch: (city: string) => void
}

function SearchBar({ onSearch }: SearchBarProps) {
  const [city, setCity] = useState('')

  const handleSubmit = () => {
    const trimmedCity = city.trim()

    if (!trimmedCity) return

    onSearch(trimmedCity)
  }

  return (
    <div className="mt-8 flex w-full max-w-2xl gap-3">
      <div className="flex flex-1 items-center rounded-xl border border-white/10 bg-white/5 px-4 backdrop-blur-md">
        <Search className="mr-3 h-5 w-5 text-slate-400" />

        <input
          type="text"
          placeholder="Search for a city..."
          value={city}
          onChange={(event) => setCity(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter') {
              handleSubmit()
            }
          }}
          className="w-full bg-transparent py-4 text-white outline-none placeholder:text-slate-500"
        />
      </div>

      <button
        type="button"
        onClick={handleSubmit}
        className="rounded-xl bg-white px-6 font-medium text-slate-950 transition hover:bg-slate-200"
      >
        Search
      </button>
    </div>
  )
}

export default SearchBar