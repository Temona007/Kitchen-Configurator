/**
 * Demo pricing data — replace with API/CMS in production.
 * Image URLs are stable Unsplash crops for MVP visuals.
 */
const IMG = {
  k1: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=450&fit=crop&q=80",
  k2: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&h=450&fit=crop&q=80",
  k3: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=600&h=450&fit=crop&q=80",
  k4: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=600&h=450&fit=crop&q=80",
  cab: "https://images.unsplash.com/photo-1600210492493-0946911123ea?w=600&h=450&fit=crop&q=80",
  stone: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&h=450&fit=crop&q=80",
  tile: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=600&h=450&fit=crop&q=80",
  sink: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=600&h=450&fit=crop&q=80",
  app: "https://images.unsplash.com/photo-1556909212-d5bd604ed962?w=600&h=450&fit=crop&q=80",
  floor: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=600&h=450&fit=crop&q=80",
  light: "https://images.unsplash.com/photo-1600566752229-5fd772c3d0bf?w=600&h=450&fit=crop&q=80",
  paint: "https://images.unsplash.com/photo-1615874959474-d609969a20ed?w=600&h=450&fit=crop&q=80",
};

function opt(id, label, price, img) {
  return { id, label, price, img };
}

window.KITCHEN_CONFIG = {
  currency: "USD",
  steps: [
    {
      id: "layout",
      title: "Kitchen layout",
      description: "How will we approach the footprint and workflow of your kitchen?",
      type: "single",
      options: [
        opt("keep", "Keep existing layout", 0, IMG.k1),
        opt("upgrade", "Keep layout — cabinet upgrade only", 18500, IMG.k2),
        opt("relocate", "Modify / relocate layout", 32000, IMG.k3),
      ],
    },
    {
      id: "cabinetStyle",
      title: "Cabinet style",
      description: "Door overlay defines the silhouette and reveal lines.",
      type: "single",
      options: [
        opt("full", "Full overlay", 0, IMG.cab),
        opt("partial", "Partial overlay", 2400, IMG.k4),
        opt("inset", "Inset", 6800, IMG.cab),
        opt("frameless", "Frameless (European)", 4200, IMG.k2),
      ],
    },
    {
      id: "cabinetFinish",
      title: "Cabinet finish",
      description: "Finish affects both cost and long-term patina.",
      type: "single",
      options: [
        opt("painted", "Painted", 0, IMG.k1),
        opt("stained", "Stained wood", 3600, IMG.k3),
      ],
    },
    {
      id: "cabinetAccessories",
      title: "Cabinet accessories",
      description: "Select upgrades for each category. Each choice updates your estimate.",
      type: "groups",
      groups: [
        {
          id: "softClose",
          label: "Soft-close hinges",
          options: [opt("sc-no", "Standard", 0, IMG.cab), opt("sc-yes", "Soft-close", 980, IMG.k4)],
        },
        {
          id: "pullout",
          label: "Pull-out drawers",
          options: [opt("po-no", "None", 0, IMG.k1), opt("po-yes", "Add pull-outs", 2200, IMG.k2)],
        },
        {
          id: "lazy",
          label: "Lazy Susan",
          options: [opt("lz-no", "None", 0, IMG.k3), opt("lz-yes", "Corner lazy Susan", 1450, IMG.k3)],
        },
        {
          id: "trash",
          label: "Trash pull-out cabinet",
          options: [opt("tr-no", "None", 0, IMG.k1), opt("tr-yes", "Integrated trash pull-out", 1180, IMG.k4)],
        },
        {
          id: "spice",
          label: "Spice rack pull-out",
          options: [opt("sp-no", "None", 0, IMG.k2), opt("sp-yes", "Spice pull-out", 890, IMG.k2)],
        },
      ],
    },
    {
      id: "hardware",
      title: "Hardware",
      description: "Knobs and pulls complete the look.",
      type: "single",
      options: [
        opt("std", "Standard pulls", 0, IMG.k1),
        opt("designer", "Upgraded designer pulls", 1400, IMG.k4),
        opt("knobs", "Knobs", -200, IMG.k3),
        opt("mixed", "Mixed hardware", 900, IMG.k2),
      ],
    },
    {
      id: "counterMaterial",
      title: "Countertops — material",
      type: "single",
      options: [
        opt("granite", "Granite", 6200, IMG.stone),
        opt("quartz", "Quartz", 7800, IMG.stone),
        opt("quartzite", "Quartzite", 9200, IMG.k4),
        opt("marble", "Marble", 10500, IMG.stone),
      ],
    },
    {
      id: "counterThickness",
      title: "Countertops — thickness",
      type: "single",
      options: [
        opt("t2", '2 cm slab', 0, IMG.stone),
        opt("t3", '3 cm slab', 1800, IMG.stone),
      ],
    },
    {
      id: "counterEdge",
      title: "Countertops — edge profile",
      type: "single",
      options: [
        opt("eased", "Standard eased edge", 0, IMG.stone),
        opt("bevel", "Beveled", 650, IMG.tile),
        opt("waterfall", "Waterfall (premium)", 4200, IMG.k4),
      ],
    },
    {
      id: "backsplash",
      title: "Backsplash",
      type: "single",
      options: [
        opt("tile", "Tile", 2800, IMG.tile),
        opt("slab", "Countertop slab", 5200, IMG.stone),
      ],
    },
    {
      id: "backsplashPattern",
      title: "Tile pattern",
      description: "Pick a layout for your tile backsplash.",
      type: "single",
      showWhen: { stepId: "backsplash", equals: "tile" },
      options: [
        opt("subway", "Subway", 0, IMG.tile),
        opt("stacked", "Stacked", 0, IMG.k1),
        opt("herringbone", "Herringbone", 1200, IMG.tile),
        opt("hex", "Hex / mosaic", 2400, IMG.k2),
      ],
    },
    {
      id: "sink",
      title: "Sink",
      type: "single",
      options: [
        opt("single", "Single bowl", 0, IMG.sink),
        opt("double", "Double bowl", 650, IMG.sink),
        opt("farm", "Farmhouse (apron)", 2200, IMG.k3),
      ],
    },
    {
      id: "faucet",
      title: "Faucet",
      type: "single",
      options: [
        opt("fstd", "Standard", 0, IMG.sink),
        opt("pull", "Pull-down", 420, IMG.sink),
        opt("touch", "Touchless", 980, IMG.k4),
      ],
    },
    {
      id: "plumbing",
      title: "Plumbing add-ons",
      type: "groups",
      groups: [
        {
          id: "disposalSw",
          label: "Garbage disposal switch",
          options: [
            opt("ds-ct", "Countertop button", 320, IMG.k1),
            opt("ds-wall", "Wall switch", 180, IMG.k2),
            opt("ds-cab", "Inside cabinet", 260, IMG.k3),
          ],
        },
        {
          id: "water",
          label: "Drinking water system",
          options: [opt("dw-no", "None", 0, IMG.k1), opt("dw-yes", "Filtered water tap", 1850, IMG.sink)],
        },
        {
          id: "soap",
          label: "Soap dispenser",
          options: [opt("so-no", "None", 0, IMG.k2), opt("so-yes", "Matching dispenser", 240, IMG.sink)],
        },
      ],
    },
    {
      id: "elecLighting",
      title: "Electrical — under-cabinet lighting",
      type: "single",
      options: [
        opt("ucl-no", "No under-cabinet lighting", 0, IMG.light),
        opt("ucl-yes", "Under-cabinet lighting", 2400, IMG.light),
      ],
    },
    {
      id: "elecOutlet",
      title: "Electrical — outlet location",
      type: "single",
      options: [
        opt("out-bs", "Backsplash outlets", 0, IMG.k1),
        opt("out-hidden", "Hidden under cabinet", 850, IMG.k4),
      ],
    },
    {
      id: "stove",
      title: "Appliances — stove",
      type: "single",
      options: [
        opt("st-el", "Electric", 0, IMG.app),
        opt("st-gas", "Gas", 1200, IMG.app),
      ],
    },
    {
      id: "oven",
      title: "Appliances — oven",
      type: "single",
      options: [
        opt("ov-range", "Range combo", 0, IMG.app),
        opt("ov-wall", "Wall oven", 4800, IMG.k2),
      ],
    },
    {
      id: "fridge",
      title: "Appliances — refrigerator",
      type: "single",
      options: [
        opt("fr-std", "Standard", 0, IMG.app),
        opt("fr-dd", "French door / double", 2200, IMG.app),
        opt("fr-bi", "Built-in panel-ready", 8900, IMG.k3),
      ],
    },
    {
      id: "dishwasher",
      title: "Appliances — dishwasher",
      type: "single",
      options: [
        opt("dw-std", "Standard", 0, IMG.app),
        opt("dw-panel", "Panel-ready", 1400, IMG.k4),
      ],
    },
    {
      id: "ventilation",
      title: "Ventilation / hood",
      type: "single",
      options: [
        opt("vent-mw", "Microwave over range", 800, IMG.k1),
        opt("vent-flat", "Flat hood (vented)", 2200, IMG.k2),
        opt("vent-bell", "Bell / custom hood", 4800, IMG.k3),
        opt("vent-dd", "Downdraft", 5600, IMG.k4),
      ],
    },
    {
      id: "lightingMain",
      title: "Lighting — layout",
      type: "single",
      options: [
        opt("lm-keep", "Keep existing", 0, IMG.light),
        opt("lm-mod", "Modify layout", 4200, IMG.light),
      ],
    },
    {
      id: "lightingAddons",
      title: "Lighting — add-ons",
      type: "groups",
      groups: [
        {
          id: "recessed",
          label: "Recessed lighting",
          options: [opt("rec-no", "None", 0, IMG.light), opt("rec-yes", "Add recessed cans", 3800, IMG.light)],
        },
        {
          id: "pendant",
          label: "Pendant lights over island",
          options: [opt("pen-no", "None", 0, IMG.k1), opt("pen-yes", "Pendant package", 1650, IMG.k2)],
        },
      ],
    },
    {
      id: "hvac",
      title: "HVAC",
      type: "single",
      options: [
        opt("hv-keep", "Keep vent locations", 0, IMG.k1),
        opt("hv-mod", "Modify / relocate vents", 2800, IMG.k2),
      ],
    },
    {
      id: "flooring",
      title: "Flooring",
      type: "single",
      options: [
        opt("fl-keep", "Keep existing", 0, IMG.floor),
        opt("fl-rep", "Replace flooring", 0, IMG.floor),
      ],
    },
    {
      id: "flooringMaterial",
      title: "Flooring — material",
      showWhen: { stepId: "flooring", equals: "fl-rep" },
      type: "single",
      options: [
        opt("fl-tile", "Tile", 8400, IMG.tile),
        opt("fl-wood", "Wood", 11200, IMG.floor),
        opt("fl-lvp", "LVP", 6200, IMG.k3),
      ],
    },
    {
      id: "drywall",
      title: "Drywall finish",
      type: "single",
      options: [
        opt("dw-op", "Medium orange peel", 0, IMG.paint),
        opt("dw-l5", "Level 5 smooth", 4800, IMG.paint),
      ],
    },
    {
      id: "trim",
      title: "Trim & finish carpentry",
      type: "groups",
      groups: [
        {
          id: "crown",
          label: "Crown molding",
          options: [opt("cr-no", "No", 0, IMG.k1), opt("cr-yes", "Yes", 2200, IMG.k4)],
        },
        {
          id: "lightRail",
          label: "Light rail under cabinets",
          options: [opt("lr-no", "None", 0, IMG.k2), opt("lr-yes", "Light rail", 980, IMG.k3)],
        },
        {
          id: "toeKick",
          label: "Toe kick style",
          options: [
            opt("tk-std", "Standard", 0, IMG.k1),
            opt("tk-cont", "Contemporary flush", 650, IMG.k2),
            opt("tk-furn", "Furniture toe", 1200, IMG.k4),
          ],
        },
      ],
    },
    {
      id: "elecSwitches",
      title: "Electrical switches",
      type: "single",
      options: [
        opt("sw-std", "Standard", 0, IMG.light),
        opt("sw-dim", "Dimmer switches", 680, IMG.light),
        opt("sw-des", "Designer plates", 1100, IMG.k3),
        opt("sw-smart", "Smart / touchscreen", 2400, IMG.k4),
      ],
    },
    {
      id: "paint",
      title: "Paint",
      type: "single",
      options: [
        opt("pt-same", "Same walls + ceiling", 0, IMG.paint),
        opt("pt-diff", "Different colors / accent", 3200, IMG.paint),
      ],
    },
    {
      id: "baseboards",
      title: "Baseboards",
      type: "single",
      options: [
        opt("bb-match", "Match existing", 0, IMG.k1),
        opt("bb-new", "New upgraded profile", 2400, IMG.k2),
      ],
    },
    {
      id: "additional",
      title: "Additional upgrades",
      description: "High-impact scope adders — priced as typical allowances.",
      type: "groups",
      groups: [
        {
          id: "island",
          label: "Island addition / expansion",
          options: [opt("is-no", "None", 0, IMG.k3), opt("is-yes", "Island scope", 18500, IMG.k2)],
        },
        {
          id: "pantry",
          label: "Pantry build-out",
          options: [opt("pa-no", "None", 0, IMG.k1), opt("pa-yes", "Walk-in / tall pantry", 9200, IMG.k4)],
        },
        {
          id: "shelving",
          label: "Open shelving",
          options: [opt("sh-no", "None", 0, IMG.k2), opt("sh-yes", "Floating shelves", 2800, IMG.k3)],
        },
        {
          id: "microDrawer",
          label: "Built-in microwave drawer",
          options: [opt("md-no", "None", 0, IMG.app), opt("md-yes", "Microwave drawer", 2200, IMG.app)],
        },
      ],
    },
  ],
};
