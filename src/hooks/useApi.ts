import { useCallback, useEffect, useState } from 'react'

export function useApi<T>(fetcher: () => Promise<T>) {
  const [data, setData] = useState<T | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [version, setVersion] = useState(0)

  // Call reload() to fetch the data again (e.g. after an edit or delete)
  const reload = useCallback(() => setVersion((current) => current + 1), [])

  useEffect(() => {
    async function load() {
      try {
        // Only show the loading state on the first load, not on reloads
        if (version === 0) {
          setLoading(true)
        }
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
  }, [fetcher, version])

  return { data, loading, error, reload }
}