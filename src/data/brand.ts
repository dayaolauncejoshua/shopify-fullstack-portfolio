// Original LJ monogram: nested angular strokes with an offset upper terminal.
// One geometry source for the inline mark, loading aperture and exported SVGs.
export const brand = {
  name: 'LJ', fullName: 'Launce Joshua Dayao',
  viewBox: '0 0 128 128', size: 128,
  fills: ['currentColor', '#164dff', 'currentColor'],
  // A point safely inside J's upright, used to expand the aperture completely.
  aperture: { x: 102, y: 46, clearance: 8 },
  paths: [
    'M16 16H36V92H92V112H24L16 104Z',
    'M92 16H112V76L104 84H52V52H72V64H92Z',
    'M52 16H84V36H52Z',
  ],
} as const;
