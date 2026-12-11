function isWithinEditDistance(query, word, maxEdits) {
  if (Math.abs(query.length - word.length) > maxEdits) return false

  let previousRow = Array.from({ length: word.length + 1 }, (_, index) => index)

  for (let queryIndex = 1; queryIndex <= query.length; queryIndex += 1) {
    const currentRow = [queryIndex]

    for (let wordIndex = 1; wordIndex <= word.length; wordIndex += 1) {
      const substitutionCost = query[queryIndex - 1] === word[wordIndex - 1] ? 0 : 1
      currentRow[wordIndex] = Math.min(
        previousRow[wordIndex] + 1,
        currentRow[wordIndex - 1] + 1,
        previousRow[wordIndex - 1] + substitutionCost
      )
    }

    previousRow = currentRow
  }

  return previousRow[word.length] <= maxEdits
}

export function matchesOrganisationSearch(org, searchText) {
  const normalize = value =>
    (value || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replaceAll('_', ' ')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, ' ')
      .trim()
  const query = normalize(searchText)
  if (!query) return true

  const searchableFields = [
    org.name,
    org.short_desc,
    org.city,
    org.state,
    org.country,
    org.region,
    org.type
  ]
  const normalizedFields = searchableFields.map(normalize).filter(Boolean)
  if (normalizedFields.some(value => value.includes(query))) return true

  const searchableWords = normalizedFields.flatMap(value => value.split(/\s+/))
  const queryWords = query.split(/\s+/)

  return queryWords.every(queryWord => {
    const condensedQueryWord = queryWord.replace(/(.)\1+/g, '$1')
    const maxEdits =
      condensedQueryWord.length >= 9 ? 2 : condensedQueryWord.length >= 5 ? 1 : 0
    return searchableWords.some(
      word =>
        word === condensedQueryWord ||
        (maxEdits > 0 && isWithinEditDistance(condensedQueryWord, word, maxEdits))
    )
  })
}

export function filterOrganisations(organisations, searchText, filters) {
  return organisations.filter(org => {
    if (!matchesOrganisationSearch(org, searchText)) return false

    if (
      filters.regions.length > 0 &&
      !filters.regions.includes('worldwide') &&
      !filters.regions.includes(org.region)
    ) {
      return false
    }

    if (filters.types.length > 0 && !filters.types.includes(org.type)) return false
    if (filters.costTypes.length > 0 && !filters.costTypes.includes(org.cost_type)) return false

    if (
      filters.modalities.length > 0 &&
      !filters.modalities.some(modality => org.modalities?.includes(modality))
    ) {
      return false
    }

    if (
      filters.languages.length > 0 &&
      !filters.languages.some(language => org.languages?.includes(language))
    ) {
      return false
    }

    return true
  })
}
