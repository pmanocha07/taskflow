# TaskFlow

React 18 Training, Assignment 1: the static board. Built with Vite, TypeScript and React 18.

## Run it

```
npm install
npm run dev
```

## Features

- Add, toggle and delete tasks
- All / Active / Done filter and a count of open tasks
- Tasks and filter survive a refresh (`useLocalStorage`)
- Inline title editing: Enter or Save keeps the change, Escape or Cancel drops it
- Empty-state message for each filter

## Structure

```
src/
  components/      Header, TaskCard
  features/tasks/  TaskBoard, TaskList, AddTaskForm
  hooks/           useLocalStorage
  types/           Task, Filter
```

`TaskBoard` owns the tasks and the filter. Data goes down as props and changes come back up through callbacks.
