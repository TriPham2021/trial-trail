export type CrimeIcon = 'crown' | 'blade' | 'serpent' | 'fire' | 'oath' | 'mask'

export type Crime = {
  title: string
  summary: string
  index: string
  icon: CrimeIcon
}

export const crimes: Crime[] = [
  {
    index: '01',
    title: 'Corrupted Horus',
    summary:
      'He helped lead the wounded Warmaster into a vision engineered to turn mistrust into rebellion.',
    icon: 'crown',
  },
  {
    index: '02',
    title: 'Murdered Argel Tal',
    summary:
      'He killed his brother-in-arms at the moment of victory, proving even loyalty was only another tool.',
    icon: 'blade',
  },
  {
    index: '03',
    title: 'Manipulated Lorgar',
    summary:
      "He cultivated Lorgar's wounded faith and directed it toward the gods that would consume the XVII Legion.",
    icon: 'serpent',
  },
  {
    index: '04',
    title: 'Ignited the Heresy',
    summary:
      'Not its sole architect, but one of its most tireless accelerants: a man with a torch near every powder keg.',
    icon: 'fire',
  },
  {
    index: '05',
    title: 'Made betrayal habitual',
    summary:
      'Allies, brothers, primarchs, humanity: no allegiance was too sacred to exploit when the moment suited him.',
    icon: 'oath',
  },
  {
    index: '06',
    title: 'Murdered a boy for his name',
    summary:
      'On Colchis, he killed a boy named Erebus and assumed his identity, making the name itself an early stolen possession.',
    icon: 'mask',
  },
]
