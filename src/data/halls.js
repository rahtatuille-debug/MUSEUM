// Content for each hall. Add new halls here: the scene reads everything from this file.

export const halls = [
  {
    id: 'cradle',
    number: 1,
    title: 'Cradle of Humankind',
    subtitle: 'East Africa, 3.7 million to 1.5 million years ago',
    mood: {
      wall: '#a8643a',
      floor: '#c9a46b',
      ceiling: '#2a1a12',
      fog: '#3b2416',
      ambient: '#ffcf9a',
    },
    exhibits: [
      {
        id: 'turkana-boy',
        model: 'skeleton',
        title: 'Turkana Boy',
        era: 'About 1.5 million years ago · Nariokotome, Lake Turkana, Kenya',
        position: [0, 0, -7],
        story: [
          'In 1984, fossil hunter Kamoya Kimeu spotted a small piece of skull on a dry slope near Lake Turkana. Over the next few years, the team led by Richard Leakey and Alan Walker uncovered almost an entire skeleton.',
          'He was a boy of the species Homo erectus, probably between 8 and 12 years old, and already around 1.6 metres tall. He is one of the most complete early human skeletons ever found.',
          'His long legs and narrow hips show a body built for walking and running long distances across open savannah, much like ours.',
        ],
      },
      {
        id: 'lomekwi-tools',
        model: 'tools',
        title: 'Lomekwi Stone Tools',
        era: 'About 3.3 million years ago · West Turkana, Kenya',
        position: [-6, 0, -1],
        story: [
          'In 2011, a team led by archaeologist Sonia Harmand took a wrong turn in the West Turkana desert and found stone tools lying on the surface at a site now called Lomekwi 3.',
          'At around 3.3 million years old, they are the oldest stone tools known, roughly 700,000 years older than the next oldest.',
          'They are older than our own genus, Homo. Whoever made them was striking stone on stone long before the first humans appeared.',
        ],
      },
      {
        id: 'laetoli-footprints',
        model: 'footprints',
        title: 'Laetoli Footprints',
        era: 'About 3.66 million years ago · Laetoli, Tanzania',
        position: [6, 0, 3],
        story: [
          'Around 3.66 million years ago, a nearby volcano covered the ground in fine ash. Rain turned it to mud, and early humans walked across it. The ash hardened, and their steps were sealed in stone.',
          "Mary Leakey's team uncovered the trail in 1978: around 70 footprints, made by Australopithecus afarensis.",
          'The prints show a heel strike and a big toe in line with the others, the clearest early evidence that our ancestors walked upright on two feet. Follow them across the floor of this hall.',
        ],
      },
    ],
  },
]
