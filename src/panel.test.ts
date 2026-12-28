import { assert, mockHost, mount, test } from 'orca/testing'
import * as panel from './panel'
import scenarios from './panel.check'

test('warn about Chat once for focused local assignments, even before a terminal opens', async () => {
  const cases: [keyof typeof scenarios, number][] = [
    ['loaded', 1],
    ['repo assignment without terminals', 1],
    ['codex assignment only', 1],
    ['codex account added', 1],
    ['name in two repos', 1],
    ['unassigned workspace', 0],
    ['remote workspace', 0],
    ['no focused workspace', 0],
    ['unsupported system', 0]
  ]
  for (const [name, expected] of cases) {
    const view = await mount(panel, { host: mockHost(scenarios[name]) })
    try {
      assert.deepEqual(view.errors, [], name)
      const warnings = view.findAll({ type: 'Callout', text: /Chat workers/ })
      assert.equal(warnings.length, expected, name)
    } finally {
      await view.unmount()
    }
  }
})
