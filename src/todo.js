function createProject (name, description, dueDate, priority, tasks) {
    const id = crypto.randomUUID();
  return {
    id,
    name,
    description,
    dueDate,
    priority,
    tasks,
    completed: false,
  };
}
export { createProject };