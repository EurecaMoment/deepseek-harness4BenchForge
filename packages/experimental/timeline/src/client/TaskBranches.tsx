import type { ReactNode } from 'react'
import type { PropsLocale } from '@deepseek-ai/dsh-client-ui-slots'
import { IconCheckOutlineRegular, IconChevronRightOutlineRegular, Tag } from '@deepseek-ai/dsh-client-ui-primitives'
import type { Task, Tree } from '../records.ts'
import type { measureAll, prioritiesOf } from '../tasks.ts'
import type { ProgressPrecision } from '../policy.ts'
import { Progress, formatProgress } from './Progress.tsx'
import { statusTones } from './status.ts'

interface TaskBranchesProps extends PropsLocale<'timeline'> {
  tree: Tree
  selected?: string
  collapsed?: readonly string[] | undefined
  parents: ReadonlySet<string | null>
  measures: ReturnType<typeof measureAll>
  priorities: ReturnType<typeof prioritiesOf>
  decimals: ProgressPrecision
  toggle: (tree: Tree['id'], task: Task['id']) => void
  openTask: (tree: Tree['id'], task: Task['id']) => void
}

/** Shared presentation of a projected task hierarchy. Navigation belongs to the consuming panel. */
export function TaskBranches({
  tree, selected, collapsed, parents, measures, priorities, decimals, toggle, openTask, t,
}: TaskBranchesProps): ReactNode {
  const rows = (parent: Task['id'] | null): ReactNode =>
    tree.tasks
      .filter(item => item.parent === parent && item.status !== 'retired')
      .map((item) => {
        // Rows are reached through the same non-retired branches as measureAll.
        // oxlint-disable-next-line typescript/no-non-null-assertion
        const measure = measures.get(item.id)!
        const nested = parents.has(item.id)
        const expanded = !collapsed?.includes(item.id)
        const status = measure.status
        const priority = priorities.get(item.id) ?? null
        return (
          <li key={item.id}>
            <div className="timeline-task" data-status={status}>
              {nested ? (
                <button
                  className="timeline-disclosure"
                  aria-label={item.title}
                  aria-expanded={expanded}
                  onClick={() => { toggle(tree.id, item.id) }}
                >
                  <span className="timeline-caret" data-expanded={expanded}>
                    <IconChevronRightOutlineRegular size={14} />
                  </span>
                </button>
              ) : (
                <span className="timeline-leaf" data-status={status} aria-hidden="true">
                  {status === 'done' ? (
                    <IconCheckOutlineRegular size={14} />
                  ) : (
                    <span className="timeline-status-dot" />
                  )}
                </span>
              )}
              <button
                className="timeline-task-title"
                aria-current={selected === item.id ? true : undefined}
                data-tree-id={tree.id}
                data-task-id={item.id}
                onClick={() => { openTask(tree.id, item.id) }}
              >
                <span>{item.title}</span>
                <small>
                  <Tag tone={statusTones[status]}>{t(status)}</Tag>
                  {priority === null ? null : (
                    <span className="timeline-priority-badge" data-priority={priority}>
                      {priority}
                    </span>
                  )}
                  {item.note ? <span className="timeline-task-note">{item.note}</span> : null}
                </small>
              </button>
              <Progress
                label={`${item.title} ${t('progress')}`}
                value={measure.progress}
                status={status}
                decimals={decimals}
                parts={measure.parts}
                t={t}
              />
              <span className="timeline-percent">{formatProgress(measure.progress, decimals)}%</span>
            </div>
            {nested && expanded ? <ul>{rows(item.id)}</ul> : null}
          </li>
        )
      })
  return <ul className="timeline-tasks">{rows(null)}</ul>
}
