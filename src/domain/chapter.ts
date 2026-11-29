export type Priority = 'P0' | 'P1' | 'P2'
export type SourceTag = 'courseware' | 'sample' | 'extension' | 'generated'

export interface KnowledgePoint {
  id: string
  title: string
  priority: Priority
  source: SourceTag
}

export interface Section {
  id: string
  title: string
  knowledgePoints: KnowledgePoint[]
}

export interface Chapter {
  id: string
  order: number
  title: string
  sections: Section[]
}
