const test = require('node:test');
const assert = require('node:assert/strict');

const {
    sortTasks,
    filterCompletedTasks
} = require('../src/task-service');

test('sort tasks by priority', () => {
    const tasks = [
        { name: 'Task C', priority: 3 },
        { name: 'Task A', priority: 1 },
        { name: 'Task B', priority: 2 }
    ];

    const result = sortTasks(tasks);

    assert.deepEqual(
        result.map(task => task.name),
        ['Task A', 'Task B', 'Task C']
    );
});

test('filter completed tasks', () => {
    const tasks = [
        { name: 'Task A', completed: true },
        { name: 'Task B', completed: false },
        { name: 'Task C', completed: true }
    ];

    const result = filterCompletedTasks(tasks);

    assert.equal(result.length, 2);
});