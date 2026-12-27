/**
 * Sample coverage areas. Each client needs its own approved areas and local copy.
 * A location page describes coverage; it does not imply an office there.
 */
export const locations = [
  {
    "slug": "manchester",
    "name": "Manchester",
    "intro": "From city-centre apartments to suburban terraces, we plan each visit around access, parking and building rules.",
    "nearby": [
      "salford",
      "stockport",
      "trafford"
    ],
    "heading": "Working in apartments and managed buildings",
    "local": "Flats often share risers, stopcocks and drainage with neighbours. Before a visit, it helps to know who manages the building, where the water can be isolated and whether access needs to be booked.",
    "popularServices": [
      "leak-detection-repair",
      "drain-cleaning",
      "water-pressure"
    ],
    "faqs": [
      {
        "question": "I live in a flat. Do I need permission for plumbing work?",
        "answer": "Work on shared pipes or drains usually involves the managing agent or freeholder. Check before booking anything beyond your own fittings."
      }
    ]
  },
  {
    "slug": "salford",
    "name": "Salford",
    "intro": "New waterside flats and older family homes need different approaches to pipework and isolation points.",
    "nearby": [
      "manchester",
      "trafford",
      "bolton"
    ],
    "heading": "Newer flats and older houses",
    "local": "Recently built properties tend to use push-fit and plastic pipe behind panels, while older houses may have a mix of materials added over many years. A photo of your stopcock and visible pipework helps us prepare.",
    "popularServices": [
      "tap-faucet-repair",
      "toilet-repair-installation",
      "leak-detection-repair"
    ],
    "faqs": [
      {
        "question": "Where will I find my stopcock in a flat?",
        "answer": "Often under the kitchen sink, in a hallway cupboard or in a service cupboard outside the front door."
      }
    ]
  },
  {
    "slug": "stockport",
    "name": "Stockport",
    "intro": "Help for households and local businesses, from a dripping tap to a full bathroom refit.",
    "nearby": [
      "manchester",
      "sale"
    ],
    "heading": "Home improvements",
    "local": "Bathroom and kitchen changes go more smoothly when the plumbing is planned before fittings are ordered. Tell us what you want to move and we can talk through what the pipework will allow.",
    "popularServices": [
      "bathroom-plumbing",
      "kitchen-plumbing",
      "water-heater"
    ],
    "faqs": [
      {
        "question": "Can you help me plan before I buy a new suite?",
        "answer": "Yes. Send measurements and photos of the room so we can discuss supply, waste and pressure."
      }
    ]
  },
  {
    "slug": "trafford",
    "name": "Trafford",
    "intro": "Support for homes and commercial units, with planned maintenance available for business premises.",
    "nearby": [
      "manchester",
      "salford",
      "sale",
      "altrincham"
    ],
    "heading": "Business premises",
    "local": "Commercial units often have higher water use, grease in kitchen wastes and set opening hours. Planned visits can be arranged to limit disruption to your working day.",
    "popularServices": [
      "preventive-maintenance",
      "drain-cleaning",
      "pipe-repair-replacement"
    ],
    "faqs": [
      {
        "question": "Can work be arranged outside business hours?",
        "answer": "Tell us your opening times in the enquiry and we will confirm what is possible."
      }
    ]
  },
  {
    "slug": "bolton",
    "name": "Bolton",
    "intro": "Older properties often hide ageing pipework, so we check its condition before recommending a repair or replacement.",
    "nearby": [
      "bury",
      "salford"
    ],
    "heading": "Ageing pipework",
    "local": "Older supply pipes and joints can corrode or scale up, which shows as leaks or weak flow. Where one section has failed, it is worth checking the rest of the run.",
    "popularServices": [
      "pipe-repair-replacement",
      "water-pressure",
      "sewer-line-services"
    ],
    "faqs": [
      {
        "question": "How do I know if my pipes are old?",
        "answer": "Dull grey supply pipe can be lead. If you suspect it, ask your water company about testing and replacement."
      }
    ]
  },
  {
    "slug": "bury",
    "name": "Bury",
    "intro": "Drainage, heating-water and fitting work for homes, shops and small offices.",
    "nearby": [
      "bolton",
      "rochdale"
    ],
    "heading": "Drainage around the property",
    "local": "Leaves, silt and roots can all restrict outside drains. If several fittings drain slowly at once, the problem is likely to be further down the line than any single waste pipe.",
    "popularServices": [
      "drain-cleaning",
      "sewer-line-services",
      "toilet-repair-installation"
    ],
    "faqs": [
      {
        "question": "My outside gully overflows when it rains. What should I do?",
        "answer": "Clear any leaves from the grate. If it still backs up, have the drain run checked."
      }
    ]
  },
  {
    "slug": "oldham",
    "name": "Oldham",
    "intro": "Practical repairs and installations, with clear advice on what is urgent and what can wait.",
    "nearby": [
      "rochdale",
      "manchester"
    ],
    "heading": "Preparing for cold weather",
    "local": "Pipes in lofts, garages and outside walls are the most exposed in a cold spell. Lagging them and knowing where to turn off the water reduces the risk of damage.",
    "popularServices": [
      "pipe-repair-replacement",
      "preventive-maintenance",
      "water-heater"
    ],
    "faqs": [
      {
        "question": "What should I do if a pipe freezes?",
        "answer": "Turn off the water, open the nearest tap and warm the area gently. Never use a naked flame."
      }
    ]
  },
  {
    "slug": "rochdale",
    "name": "Rochdale",
    "intro": "Blocked drains, leaks and water pressure problems investigated at the source.",
    "nearby": [
      "oldham",
      "bury"
    ],
    "heading": "Repeat problems",
    "local": "A fault that keeps returning usually has a cause that has not been dealt with. Keeping a note of when it happens, and what else was running, makes diagnosis easier.",
    "popularServices": [
      "drain-cleaning",
      "leak-detection-repair",
      "water-pressure"
    ],
    "faqs": [
      {
        "question": "Why is my pressure worse at certain times?",
        "answer": "Demand on the supply varies through the day. A pressure test helps separate that from a fault inside the property."
      }
    ]
  },
  {
    "slug": "altrincham",
    "name": "Altrincham",
    "intro": "Bathroom and kitchen upgrades alongside everyday repairs for family homes.",
    "nearby": [
      "sale",
      "trafford"
    ],
    "heading": "Extensions and refits",
    "local": "Adding an en-suite, utility room or larger kitchen changes the demand on your water system. It is worth checking flow and hot water capacity early in the planning.",
    "popularServices": [
      "bathroom-plumbing",
      "kitchen-plumbing",
      "water-pressure"
    ],
    "faqs": [
      {
        "question": "Will my hot water cope with a second shower?",
        "answer": "It depends on your heater, pipe sizes and pressure. We can assess these before you commit to a layout."
      }
    ]
  },
  {
    "slug": "sale",
    "name": "Sale",
    "intro": "Routine maintenance and quick fixes for houses, flats and landlord-managed property.",
    "nearby": [
      "altrincham",
      "trafford",
      "stockport"
    ],
    "heading": "Rental property",
    "local": "Landlords and agents benefit from a record of stopcock locations, recent repairs and recurring faults. Include tenant contact details only with their permission.",
    "popularServices": [
      "preventive-maintenance",
      "tap-faucet-repair",
      "toilet-repair-installation"
    ],
    "faqs": [
      {
        "question": "Can you arrange access with my tenant?",
        "answer": "Say so in your enquiry and confirm the tenant is happy for their details to be shared."
      }
    ]
  }
];
