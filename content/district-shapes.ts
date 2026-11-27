/** Schematic map geometry. Each district has a path and one label position. */
export const districtShapes: Record<string, { path: string; x: number; y: number }> = {
  gungahlin: { path: 'M236 18Q278 7 342 25L386 64Q392 85 356 103L264 101Q224 91 219 59Z', x: 302, y: 62 },
  belconnen: { path: 'M80 80Q126 47 202 54L229 101 221 141Q213 155 176 151L98 144Q59 134 80 80Z', x: 151, y: 110 },
  'inner-north': { path: 'M237 105Q303 115 354 109Q379 106 396 129L400 167Q374 179 317 170L244 161Q221 155 227 130Z', x: 308, y: 142 },
  'inner-south': { path: 'M238 202Q281 176 327 193L392 182Q417 199 395 233L356 259 259 255Q234 244 238 202Z', x: 329, y: 227 },
  molonglo: { path: 'M88 155Q156 148 216 166L229 186 204 213 126 220Q91 216 74 193Z', x: 147, y: 187 },
  'woden-weston': { path: 'M106 231 218 219Q228 219 235 251L276 270 253 294 143 285Q112 275 106 231Z', x: 181, y: 253 },
  tuggeranong: { path: 'M140 300Q173 291 248 301L284 312 275 360Q254 384 191 371L146 349Q125 330 140 300Z', x: 207, y: 338 },
  queanbeyan: { path: 'M424 220Q487 191 542 215L556 250 543 282Q522 305 462 294L413 269Q406 246 424 220Z', x: 485, y: 255 },
  surrounds: { path: 'M452 55Q475 28 536 40L581 70 580 142Q561 165 507 150L450 125Q433 95 452 55Z', x: 514, y: 98 },
};
