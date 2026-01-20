export function exportToCSV(categories: Category[], filteredTransactions: Ref<Transaction[]>) {
  const headers = ['Date', 'Description', 'Catégorie', 'Type', 'Montant']
  const rows = filteredTransactions.value.map(t => [
    t.date,
    t.additionalInfo,
    categories.find(c => c.id === t.category)?.name || t.category,
    t.type === 'depense' ? 'Dépense' : 'Revenu',
    t.amount,
  ])

  const csvContent =
    'data:text/csv;charset=utf-8,' +
    headers.join(';') +
    '\n' +
    rows.map(e => e.join(';')).join('\n')

  const encodedUri = encodeURI(csvContent)
  const link = document.createElement('a')
  link.setAttribute('href', encodedUri)
  link.setAttribute('download', 'transactions.csv')
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}
