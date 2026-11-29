// 代码实验室数据模型：状态机驱动的分步模拟

export type VarKind = 'scalar' | 'array' | 'pointer' | 'string' | 'struct'

export interface VarState {
  name: string
  value: string
  kind?: VarKind
  elements?: string[]
  address?: string
  target?: string
  changed?: boolean
}

export interface TraceStep {
  line: number
  vars: VarState[]
  condition?: string
  outputDelta?: string
  note?: string
  warning?: string
}

export type EditableType = 'int' | 'float' | 'text' | 'select'

export interface EditableVar {
  name: string
  label: string
  type: EditableType
  default: string
  min?: number
  max?: number
  options?: string[]
}

export interface CodeLabDemo {
  id: string
  chapter: number
  title: string
  description: string
  code: string[]
  editable: EditableVar[]
  prediction: { prompt: string; answer: string }
  run: (initial: Record<string, string>) => { initialVars: VarState[]; steps: TraceStep[] }
}

// 用于编写演示的状态机记录器：模拟 C 语义并记录每一步
export class Tracer {
  private map = new Map<string, VarState>()
  private initial: VarState[] = []
  steps: TraceStep[] = []

  constructor(initialVars: VarState[]) {
    for (const v of initialVars) this.map.set(v.name, { ...v, changed: false })
    this.initial = initialVars.map((v) => ({ ...v, changed: false }))
  }

  getInitial(): VarState[] {
    return this.initial.map((v) => ({ ...v }))
  }

  snapshot(): VarState[] {
    return [...this.map.values()].map((v) => ({ ...v, changed: false }))
  }

  set(
    name: string,
    value: string,
    opts?: { kind?: VarKind; elements?: string[]; address?: string; target?: string; changed?: boolean },
  ) {
    const prev = this.map.get(name)
    this.map.set(name, {
      name,
      value,
      kind: opts?.kind ?? prev?.kind ?? 'scalar',
      elements: opts?.elements ?? prev?.elements,
      address: opts?.address ?? prev?.address,
      target: opts?.target ?? prev?.target,
      changed: opts?.changed ?? true,
    })
  }

  get(name: string): string {
    return this.map.get(name)?.value ?? ''
  }

  num(name: string): number {
    return Number(this.get(name))
  }

  step(line: number, opts?: { condition?: string; output?: string; note?: string; warning?: string }) {
    this.steps.push({
      line,
      vars: this.snapshot(),
      condition: opts?.condition,
      outputDelta: opts?.output,
      note: opts?.note,
      warning: opts?.warning,
    })
  }
}

