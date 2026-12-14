// Code 39 barcode encoder. The student ID on the ID card is drawn as a real, scannable barcode.
// Each character is 9 elements (bar, space, bar, ...); "1" means a wide element, "0" a narrow one.

const PATTERNS = {
  0: '000110100', 1: '100100001', 2: '001100001', 3: '101100000', 4: '000110001',
  5: '100110000', 6: '001110000', 7: '000100101', 8: '100100100', 9: '001100100',
  A: '100001001', B: '001001001', C: '101001000', D: '000011001', E: '100011000',
  F: '001011000', G: '000001101', H: '100001100', I: '001001100', J: '000011100',
  K: '100000011', L: '001000011', M: '101000010', N: '000010011', O: '100010010',
  P: '001010010', Q: '000000111', R: '100000110', S: '001000110', T: '000010110',
  U: '110000001', V: '011000001', W: '111000000', X: '010010001', Y: '110010000',
  Z: '011010000', '*': '010010100',
}

export { PATTERNS }

// Returns a list of { x, width } bars plus the total width, in "narrow bar" units.
export function encodeCode39(text, wide = 3) {
  const value = `*${text.toUpperCase().replace(/[^0-9A-Z]/g, '')}*`
  const bars = []
  let x = 0
  for (let c = 0; c < value.length; c++) {
    const pattern = PATTERNS[value[c]]
    for (let i = 0; i < 9; i++) {
      const width = pattern[i] === '1' ? wide : 1
      if (i % 2 === 0) bars.push({ x, width }) // even positions are bars, odd are spaces
      x += width
    }
    x += 1 // narrow gap between characters
  }
  return { bars, width: x - 1 }
}
