export type TimelineEvent = {
  era: string
  title: string
  summary: string
  affected: string
}

export const timelineEvents: TimelineEvent[] = [
  {
    era: 'Late Great Crusade',
    title: 'Faith finds a weapon',
    summary:
      'Within the Word Bearers, Erebus helps turn Lorgar\'s rejection by the Emperor into a search for gods who will accept worship.',
    affected: 'Lorgar Aurelian and the XVII Legion',
  },
  {
    era: 'Davin, 31st Millennium',
    title: 'The Warmaster is turned',
    summary:
      'After Horus is wounded by the anathame, Erebus uses the Serpent Lodge and a crafted vision to deepen the Warmaster\'s fear and resentment.',
    affected: 'Horus Lupercal and the Imperium',
  },
  {
    era: 'Opening of the Horus Heresy',
    title: 'A war is given its spark',
    summary:
      'Erebus serves as an emissary and conspirator in the chain of deceptions that helps convert Horus\'s private doubt into a galactic civil war.',
    affected: 'The Imperium, loyalists, and traitors alike',
  },
  {
    era: 'Battle of Calth',
    title: 'Argel Tal is sacrificed',
    summary:
      'Erebus kills Argel Tal with the anathame after the Word Bearer captain has served his purpose, a betrayal that also condemns Cyrene to lasting grief.',
    affected: 'Argel Tal, Cyrene Valantion, and Kharn',
  },
  {
    era: 'The long aftermath',
    title: 'Even the traitors tire of him',
    summary:
      'Erebus survives the Heresy, but his schemes earn contempt from allies as readily as enemies. His legacy remains useful, never trusted.',
    affected: 'The traitor legions and everyone else',
  },
]
