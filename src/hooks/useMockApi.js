import { useEffect, useMemo, useState } from 'react'
import { getDeptStore, setDeptStore } from '../services/api'

// Dynmically synchronized department state hook
export function useMockApi(key, initialData) {
  const [data, setData] = useState(initialData)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let active = true
    async function loadData(isSilent = false) {
      if (!isSilent) setLoading(true)
      try {
        const res = await getDeptStore(key)
        if (active) {
          if (!res || res.length === 0) {
            // Initialize on the backend if no records exist yet
            setData(initialData)
            await setDeptStore(key, initialData, key.split(':')[0])
          } else {
            setData(prev => {
              if (JSON.stringify(prev) === JSON.stringify(res)) return prev
              return res
            })
          }
        }
      } catch (err) {
        if (active) {
          setError(err.message || 'Failed to fetch department data')
          setData(initialData)
        }
      } finally {
        if (active) setLoading(false)
      }
    }
    loadData(false)

    const interval = setInterval(() => {
      loadData(true)
    }, 5000)

    return () => {
      active = false
      clearInterval(interval)
    }
  }, [key, initialData])

  const api = useMemo(() => ({
    async refresh() {
      setLoading(true)
      setError(null)
      try {
        const res = await getDeptStore(key)
        setData(res || [])
        return res
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    },
    async add(item) {
      setLoading(true)
      setError(null)
      try {
        const newData = [...data, item]
        const res = await setDeptStore(key, newData, key.split(':')[0])
        setData(res || newData)
        return item
      } catch (err) {
        setError(err.message)
        throw err
      } finally {
        setLoading(false)
      }
    },
    async update(matchFn, updater) {
      setLoading(true)
      setError(null)
      try {
        const newData = data.map(it => (matchFn(it) ? { ...it, ...updater(it) } : it))
        const res = await setDeptStore(key, newData, key.split(':')[0])
        setData(res || newData)
      } catch (err) {
        setError(err.message)
        throw err
      } finally {
        setLoading(false)
      }
    },
    async remove(matchFn) {
      setLoading(true)
      setError(null)
      try {
        const newData = data.filter(it => !matchFn(it))
        const res = await setDeptStore(key, newData, key.split(':')[0])
        setData(res || newData)
      } catch (err) {
        setError(err.message)
        throw err
      } finally {
        setLoading(false)
      }
    },
  }), [data, key])

  return { data, setData, api, loading, error }
}

export function useSearch(source, fields, query) {
  return useMemo(() => {
    if (!query) return source
    const q = query.toLowerCase()
    return source.filter(item =>
      fields.some(f => String(item[f] ?? '').toLowerCase().includes(q))
    )
  }, [source, fields, query])
}

export function useSort(source, field, dir = 'asc') {
  return useMemo(() => {
    if (!field) return source
    const sorted = [...source].sort((a, b) => {
      const av = a[field]
      const bv = b[field]
      if (typeof av === 'number' && typeof bv === 'number') {
        return av - bv
      }
      return String(av).localeCompare(String(bv))
    })
    return dir === 'desc' ? sorted.reverse() : sorted
  }, [source, field, dir])
}
