function sortTasks(tasks) {
    return tasks.toSorted((a, b) => {
        return a.priority - b.priority;
    });
}

function filterCompletedTasks(tasks) {
    return tasks.filter(task => task.completed);
}

module.exports = {
    sortTasks,
    filterCompletedTasks
};