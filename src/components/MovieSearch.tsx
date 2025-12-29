import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { omdbApi } from '../api/omdb'
import type { Movie } from '../types/Movie'

export function MovieSearch() {
  const [title, setTitle] = useState('')
  const [search, setSearch] = useState('')

  const { data, isLoading, error } = useQuery({
    queryKey: ['movie', search],
    queryFn: async () => {
      const res = await omdbApi.get<Movie>('', {
        params: { t: search },
      })
      if (res.data.Response=== 'False') {
        throw new Error('Movie not found')
      }
      return res.data
    },
    enabled: !!search,
  })

  return (
    <div className="card">
      <h1>Кинопоиск</h1>

      <input
        placeholder="Введите название фильма"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <button onClick={() => setSearch(title)}>Поиск</button>

      {isLoading && <p>Загрузка...</p>}
      {error && <p>Фильм не найден</p>}

      {data && (
        <div className="movie">
          <img src={data.Poster} alt={data.Title} />
          <div>
            <h2>{data.Title} ({data.Year})</h2>
            <p><b>Рейтинг:</b> {data.imdbRating}</p>
            <p><b>Длительность:</b> {data.Runtime}</p>
            <p><b>Режиссёр:</b> {data.Director}</p>
            <p><b>Актёры:</b> {data.Actors}</p>
            <p><b>Описание:</b> {data.Plot}</p>
          </div>
        </div>
      )}
    </div>
  )
}
