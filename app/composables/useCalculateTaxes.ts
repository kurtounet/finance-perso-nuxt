export function useCalculateTaxes() {
  const ttc = ref<number>(0)
  const taxRate = ref<number>(0)
  const ht = ref<number>(0)
  const tva = ref<number>(0)

  /**
   * Convertit un montant TTC en HT et calcule la TVA correspondante
   * @param ttc Montant toutes taxes comprises
   * @param taxRate Taux de TVA en pourcentage (ex: 20 pour 20%)
   * @returns Un objet contenant TTC, HT et TVA
   */
  function calculateTTCToHt(ttc: number, taxRate: number) {
    if (ttc < 0) throw new Error(`TTC amount cannot be negative`)
    if (taxRate < 0) throw new Error(`Tax rate cannot be negative`)

    ht.value = ttc / (1 + taxRate / 100)
    tva.value = ttc - ht.value
  }

  /**
   * Convertit un montant HT en TTC
   * @param ht Montant hors taxe
   * @param taxRate Taux de TVA en pourcentage (ex: 20 pour 20%)
   * @returns Un objet contenant HT, TVA et TTC
   */
  function calculateHtToTTC(ht: number, taxRate: number) {
    if (ht < 0) throw new Error(`HT amount cannot be negative`)
    if (taxRate < 0) throw new Error(`Tax rate cannot be negative`)

    tva.value = (ht * taxRate) / 100
    ttc.value = ht + tva.value
  }

  return {
    ttc,
    taxRate,
    ht,
    tva,
    calculateTTCToHt,
    calculateHtToTTC,
  }
}
