// Sample projects for the demo. They are not real completed work.
export const projects = [
  {
    slug: "kitchen-leak-repair",
    image: { src: "/images/projects/finished-kitchen.png", alt: "Stainless steel kitchen sink and tap set in a stone worktop" }, title: "Kitchen leak repair", sector: "residential",
    service: "leak-detection-repair", location: "stockport",
    problem: "Water collecting beneath a kitchen sink unit.",
    result: "Failed joint replaced and the run tested under pressure.", isSample: true,
  },
  {
    slug: "family-bathroom-upgrade",
    image: { src: "/images/projects/finished-bathroom.png", alt: "Modern bathroom with walk-in shower, basin unit and toilet" }, title: "Family bathroom upgrade", sector: "residential",
    service: "bathroom-plumbing", location: "altrincham",
    problem: "Dated fittings and weak shower flow.",
    result: "New pipework and fittings with improved flow.", isSample: true,
  },
  {
    slug: "cafe-drainage-clearance",
    image: { src: "/images/projects/finished-pipe-installation.png", alt: "Neatly clipped copper and steel pipework with valves" }, title: "Café pipework renewal", sector: "commercial",
    service: "pipe-repair-replacement", location: "manchester",
    problem: "Ageing supply pipes and seized valves.",
    result: "Pipework renewed with accessible isolation valves.", isSample: true,
  },
  {
    slug: "outdoor-drain-survey", title: "Outdoor drain survey", sector: "residential",
    service: "sewer-line-services", location: "bury",
    problem: "Repeated backing up at an outside drain.",
    result: "Camera survey located the obstruction and it was cleared.", isSample: true,
    image: { src: "/images/services/sewer-line-services.png", alt: "Plumber guiding a drain camera into an access point" },
  },
  {
    slug: "water-heater-replacement", title: "Water heater replacement", sector: "residential",
    service: "water-heater", location: "salford",
    problem: "An unreliable heater with weeping connections.",
    result: "Replacement unit fitted and connections tested.", isSample: true,
    image: { src: "/images/services/water-heater-service.png", alt: "Plumber adjusting pipework under a water heater" },
  },
  {
    slug: "office-maintenance-visit", title: "Office maintenance visit", sector: "commercial",
    service: "preventive-maintenance", location: "trafford",
    problem: "No record of valve condition across the premises.",
    result: "Valves checked and a written list of recommendations supplied.", isSample: true,
    image: { src: "/images/services/preventive-maintenance.png", alt: "Plumber with a clipboard inspecting pipework" },
  },
];
