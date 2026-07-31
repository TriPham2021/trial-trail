export type Victim = {
  name: string
  title: string
  initials: string
  relationship: string
  summary: string
}

export const victims: Victim[] = [
  {
    name: 'Argel Tal',
    title: 'Captain, Gal Vorbak',
    initials: 'AT',
    relationship: 'Brother-in-arms, betrayed',
    summary:
      'Erebus murdered Argel Tal during the Battle of Calth, cutting short one of the setting\'s most tragic attempts at loyalty and redemption.',
  },
  {
    name: 'Lorgar Aurelian',
    title: 'Primarch, Word Bearers',
    initials: 'LA',
    relationship: 'Faith weaponized',
    summary:
      'Erebus played on Lorgar\'s need for faith, helping steer the Word Bearers from humiliation toward the worship of Chaos.',
  },
  {
    name: 'Horus Lupercal',
    title: 'Warmaster of the Imperium',
    initials: 'HL',
    relationship: 'Doubt cultivated',
    summary:
      'At Davin, Erebus helped place the wounded Horus before visions designed to turn suspicion of the Emperor into open rebellion.',
  },
]
