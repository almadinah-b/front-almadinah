export const useApi = () => {
  const config = useRuntimeConfig()
  const apiBase = config.public.apiBase

  // Diagnostic: log la valeur de apiBase (uniquement en développement)
  if (process.dev) {
    console.log('[useApi] apiBase configuré:', apiBase)
    console.log('[useApi] config.public:', config.public)
  }

  const apiCall = async <T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> => {
    const token = useCookie('admin-token')
    
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...(options.headers as Record<string, string> || {}),
    }

    if (token.value) {
      headers['Authorization'] = `Bearer ${token.value}`
    }

    const fullUrl = `${apiBase}/api${endpoint}`
    
    // Diagnostic: log l'URL complète (uniquement en développement)
    if (process.dev) {
      console.log('[useApi] Requête vers:', fullUrl)
    }

    const response = await fetch(fullUrl, {
      ...options,
      headers: headers as HeadersInit,
    })

    if (!response.ok) {
      let error
      const contentType = response.headers.get('content-type')
      if (contentType && contentType.includes('application/json')) {
        try {
          const text = await response.text()
          error = text ? JSON.parse(text) : { message: `Error ${response.status}: ${response.statusText}` }
        } catch {
          error = { message: `Error ${response.status}: ${response.statusText}` }
        }
      } else {
        const text = await response.text()
        error = { message: text || `Error ${response.status}: ${response.statusText}` }
      }
      throw new Error(error.message || 'Request failed')
    }

    // Vérifier si la réponse a du contenu avant de parser le JSON
    const contentType = response.headers.get('content-type')
    if (!contentType || !contentType.includes('application/json')) {
      const text = await response.text()
      return (text ? text : null) as T
    }

    const text = await response.text()
    if (!text || text.trim() === '') {
      return null as T
    }

    try {
      return JSON.parse(text) as T
    } catch (e) {
      throw new Error('Invalid JSON response from server')
    }
  }

  return {
    apiBase,
    apiCall,
  }
}

