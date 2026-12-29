import { Header } from "./components/Header";
import { TaskBoard } from "./features/tasks/TaskBoard";

export default function App() {
  return (
    <div className="app">
      <Header title="TaskFlow" subtitle="Add it, do it, tick it off." />
      <TaskBoard />
    </div>
  );
}
