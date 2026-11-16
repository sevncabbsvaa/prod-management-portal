import { useEffect, useState } from 'react'

export function useApi<T>(fetcher: () => Promise<T>) {
  const [data, setData] = useState<T | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function load() {
      try {
        setLoading(true)
        setError('')
        const result = await fetcher()
        setData(result)
      } catch {
        setError('Could not load data.')
      } finally {
        setLoading(false)
      }
    }

    load()
  }, [fetcher])

  return { data, loading, error }
}