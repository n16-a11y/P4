// Edit descriptions and tags here. The calculators themselves (the interactive
// sliders and math) live in App.jsx since they're functional code, not text.

export const projects = {
  drainage: {
    num: '01',
    title: 'Urban drainage design',
    desc: "Catchment-to-outfall drainage sizing using the Rational Method and Manning's equation, with a live flow-path diagram. Try the pipe diameter slider.",
    tags: ["Rational Method", "Manning's equation", 'Live diagram'],
  },
  water: {
    num: '02',
    title: 'Water supply network',
    desc: 'A simplified reservoir-to-household distribution network. Adjust demand and see how pressure and pipe sizing respond downstream.',
    tags: ['Demand estimation', 'Hazen-Williams', 'Network preview'],
  },
  nbs: {
    num: '03',
    title: 'Nature-based solutions comparison',
    desc: 'A 10,000 square meter site comparing stormwater facilities against a conventional-drainage baseline. Toggle a facility to preview it.',
    tags: ['LID / NbS', 'Scenario comparison'],
  },
  culvert: {
    num: '04',
    title: 'Culvert & bridge hydraulic design',
    desc: 'Size-optimization testing across standard culvert sizes, finding the smallest adequate size rather than just any adequate size.',
    tags: ['Inlet control', 'Scour risk', 'Optimization'],
  },
  esia: {
    num: '05',
    title: 'ESIA screening',
    desc: 'Environmental and social risk screening. Select risk factors to see the overall category; the full tool chains each risk to a mitigation and monitoring register.',
    tags: ['Risk matrix', 'World Bank ESF'],
  },
};
