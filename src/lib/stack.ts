export type StackLayer = {
  id: string
  name: string
  tag: string
  desc: string
}

/** Bottom → top. The list in the section renders top → bottom. */
export const STACK_LAYERS: StackLayer[] = [
  {
    id: 'runtime',
    name: 'Runtime',
    tag: 'Sandbox',
    desc: 'MicroVM isolation with a 40 ms cold start and per-run CPU limits.',
  },
  {
    id: 'gateway',
    name: 'Gateway',
    tag: 'Ingress',
    desc: 'One authenticated endpoint for models, tools, queues and APIs.',
  },
  {
    id: 'router',
    name: 'Router',
    tag: 'Dispatch',
    desc: 'Cost- and latency-aware model selection with automatic failover.',
  },
  {
    id: 'memory',
    name: 'Memory',
    tag: 'State',
    desc: 'Durable threads, vector recall and replayable state for every run.',
  },
  {
    id: 'control',
    name: 'Control',
    tag: 'Policy',
    desc: 'Budgets, permissions and audit trails applied at the control plane.',
  },
]
