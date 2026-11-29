import { createLocalStorageAdapter, type StorageAdapter } from './storage'
import { STORAGE_KEYS } from './keys'
import type { StudyProgress } from '../domain/progress'
import type { MistakeRecord } from '../domain/mistake'
import type { KpMastery } from '../domain/mastery'
import type { PlacementResult, StudyPlan } from '../domain/plan'
import type { GamificationState } from '../domain/gamification'
import type { ExamHistoryEntry } from '../domain/examHistory'
import type { KpLearningRecord } from '../domain/learning'

class Store {
  private adapter: StorageAdapter

  constructor(adapter: StorageAdapter) {
    this.adapter = adapter
  }

  getProgress(): StudyProgress | null {
    return this.adapter.get<StudyProgress>(STORAGE_KEYS.progress)
  }

  saveProgress(progress: StudyProgress): void {
    this.adapter.set(STORAGE_KEYS.progress, progress)
  }

  getLearningRecords(): Record<string, KpLearningRecord> {
    return this.adapter.get<Record<string, KpLearningRecord>>(STORAGE_KEYS.learning) ?? {}
  }

  getLearningRecord(kpId: string): KpLearningRecord | undefined {
    return this.getLearningRecords()[kpId]
  }

  saveLearningRecord(record: KpLearningRecord): void {
    const records = this.getLearningRecords()
    records[record.kpId] = record
    this.adapter.set(STORAGE_KEYS.learning, records)
  }

  getMistakes(): MistakeRecord[] {
    return this.adapter.get<MistakeRecord[]>(STORAGE_KEYS.mistakes) ?? []
  }

  saveMistakes(mistakes: MistakeRecord[]): void {
    this.adapter.set(STORAGE_KEYS.mistakes, mistakes)
  }

  getMastery(): Record<string, KpMastery> {
    return this.adapter.get<Record<string, KpMastery>>(STORAGE_KEYS.mastery) ?? {}
  }

  saveMastery(mastery: Record<string, KpMastery>): void {
    this.adapter.set(STORAGE_KEYS.mastery, mastery)
  }

  getSettings(): { examDate?: number } {
    return this.adapter.get<{ examDate?: number }>(STORAGE_KEYS.settings) ?? {}
  }

  saveSettings(settings: { examDate?: number }): void {
    this.adapter.set(STORAGE_KEYS.settings, settings)
  }

  getPlacement(): PlacementResult | null {
    return this.adapter.get<PlacementResult>(STORAGE_KEYS.placement)
  }

  savePlacement(p: PlacementResult): void {
    this.adapter.set(STORAGE_KEYS.placement, p)
  }

  getPlan(): StudyPlan | null {
    return this.adapter.get<StudyPlan>(STORAGE_KEYS.plan)
  }

  savePlan(p: StudyPlan): void {
    this.adapter.set(STORAGE_KEYS.plan, p)
  }

  getGamification(): GamificationState {
    return this.adapter.get<GamificationState>(STORAGE_KEYS.gamification) ?? { streakDays: 0, lastActiveDate: '', achievements: [], chapterCleared: [], stageCleared: [] }
  }

  saveGamification(g: GamificationState): void {
    this.adapter.set(STORAGE_KEYS.gamification, g)
  }

  getExamHistory(): ExamHistoryEntry[] {
    return this.adapter.get<ExamHistoryEntry[]>(STORAGE_KEYS.examHistory) ?? []
  }

  saveExamHistory(h: ExamHistoryEntry[]): void {
    this.adapter.set(STORAGE_KEYS.examHistory, h)
  }
}

export const store = new Store(createLocalStorageAdapter())
