// Edit this file directly on GitHub to add, remove, or rewrite research entries.
// Each entry needs: title, status (a short tag, not a date), desc, tags (array).
// Order here is the order they appear on the site.

export const research = [
  {
    title: 'What survives when a mangrove forest becomes a shrimp pond',
    status: 'M.Sc. thesis, ongoing',
    desc: "Four coastal unions in the historic Chakaria Sundarbans, where shrimp aquaculture has steadily replaced mangrove forest. The question this thesis asks: once an ecosystem service is lost, can a nature-based intervention bring it back, or does the landscape settle into a new, poorer equilibrium? Applies the IPCC SREX/AR5 risk framework and a Coastal Flood Hazard Index, with Random Forest land-use classification in Google Earth Engine and a three-stage participatory rural appraisal weighing four nature-based solutions, including integrated mangrove aquaculture and tidal river management.",
    tags: ['Google Earth Engine', 'IPCC risk framework', 'Participatory appraisal'],
  },
  {
    title: 'A depth signature hiding in 368 groundwater samples',
    status: 'Targeting journal publication',
    desc: "Twenty-seven water chemistry parameters, stratified by season and aquifer depth, across coastal and delta Bangladesh. Statistical testing surfaced a pattern that hadn't been isolated this cleanly before: seasonal effects on water chemistry are strong near the surface and fade with depth, a signature with real implications for how deep a well needs to be drilled before seasonal variation stops being the dominant risk.",
    tags: ['Python / SciPy', 'Non-parametric statistics', 'Aquifer stratification'],
  },
  {
    title: 'Reconstructing a flood from other people\u2019s photographs',
    status: 'HEC-HMS modeling, R Shiny tools',
    desc: "Dhaka has almost no gauge data for its worst waterlogging events. So the question became: can a flood be measured after the fact from what residents happened to photograph? A companion R Shiny application reconstructs flood depth for a major 2025 waterlogging event from photographic evidence and elevation data, borrowing depth-estimation methods from citizen-science hydrology. Alongside it, thirteen sub-basins of Dhaka are modeled in HEC-HMS to test how much of that flooding a bio-retention retrofit could realistically have prevented.",
    tags: ['HEC-HMS', 'R Shiny', 'Citizen science hydrology'],
  },
  {
    title: 'Betting on green infrastructure before it was the obvious answer',
    status: 'Conference publication, ICWFM 2023',
    desc: "An early study of bioswales, retention ponds, permeable pavement, and vegetated drainage corridors as a complement to Dhaka's conventional stormwater network, written before blue-green infrastructure became the default recommendation it is now. It's the direct research basis for the nature-based solutions tool below.",
    tags: ['Conference publication', 'Blue-green infrastructure'],
  },
  {
    title: 'Putting a number on what a wetland is worth',
    status: 'Satkhira, Khulna, Bagerhat, Chakaria & Pekua',
    desc: "Coastal ecosystems provide services that rarely show up on a balance sheet until they're gone. This work built a spatial ecosystem service valuation approach across five coastal districts, an attempt to make the economic case for conservation legible to the people who actually decide land use. Methodology details to follow.",
    tags: ['Ecosystem valuation', 'Coastal Bangladesh'],
  },
];
