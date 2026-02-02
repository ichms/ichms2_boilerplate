"use client";

import * as React from "react";
import { Badge, Button, Input } from "@ichms/design-system";

type Filter = "all" | "active" | "done";

type Todo = {
  id: string;
  text: string;
  done: boolean;
};

const seedTodos: Todo[] = [
  { id: "t1", text: "Design tokens sync", done: true },
  { id: "t2", text: "Build Input/Badge primitives", done: false },
  { id: "t3", text: "Wire Tailwind preset", done: false }
];

export default function TodoPage() {
  const [todos, setTodos] = React.useState<Todo[]>(seedTodos);
  const [filter, setFilter] = React.useState<Filter>("all");
  const [value, setValue] = React.useState("");

  const filtered = React.useMemo(() => {
    if (filter === "active") return todos.filter((t) => !t.done);
    if (filter === "done") return todos.filter((t) => t.done);
    return todos;
  }, [todos, filter]);

  const remaining = todos.filter((t) => !t.done).length;

  const addTodo = () => {
    const text = value.trim();
    if (!text) return;
    setTodos((prev) => [
      { id: crypto.randomUUID(), text, done: false },
      ...prev
    ]);
    setValue("");
  };

  const toggleTodo = (id: string) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  };

  const removeTodo = (id: string) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <div className="min-h-screen bg-[var(--background-primary)] px-6 py-10 text-[var(--text-primary-700]">
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-6">
        <header className="flex flex-col gap-2">
          <h1 className="text-3xl font-semibold">Design System Todo</h1>
          <p className="text-orange-400">
            libs/design-system 패키지를 사용하는 예시 페이지입니다.
          </p>
          <p className="text-yellow-200">
            libs/design-system 패키지를 사용하는 예시 페이지입니다.
          </p>
        </header>

        <section className="rounded-[var(--radius-xl)] border border-[var(--border-default)] bg-[var(--surface-default)] p-5 shadow-sm">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
            <div className="flex-1">
              <Input
                label="새 작업"
                placeholder="예: Storybook 세팅"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") addTodo();
                }}
              />
            </div>
            <Button variant="primary" size="md" onClick={addTodo}>
              추가
            </Button>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <Badge variant="primary" className="rounded-(--radius-lg) text-(--color-gray-100)">남은 작업 {remaining}</Badge>
            <div className="ml-auto flex gap-2">
              {([
                ["all", "전체"],
                ["active", "진행중"],
                ["done", "완료"]
              ] as const).map(([key, label]) => (
                <Button
                  key={key}
                  variant={filter === key ? "secondary" : "outline"}
                  size="sm"
                  onClick={() => setFilter(key)}
                >
                  {label}
                </Button>
              ))}
            </div>
          </div>

          <ul className="mt-5 flex flex-col gap-2">
            {filtered.length === 0 ? (
              <li className="rounded-[var(--radius-lg)] border border-dashed border-[var(--border-default)] p-6 text-center text-[var(--text-tertiary)]">
                표시할 항목이 없습니다.
              </li>
            ) : (
              filtered.map((todo) => (
                <li
                  key={todo.id}
                  className="flex items-center justify-between gap-3 rounded-[var(--radius-lg)] border border-[var(--border-default)] bg-[var(--background-secondary)] px-4 py-3"
                >
                  <button
                    className="flex flex-1 items-center gap-3 text-left"
                    onClick={() => toggleTodo(todo.id)}
                    type="button"
                  >
                    <span
                      className={`h-2.5 w-2.5 rounded-full ${
                        todo.done
                          ? "bg-[var(--color-success-500)]"
                          : "bg-[var(--color-warning-500)]"
                      }`}
                    />
                    <span
                      className={
                        todo.done
                          ? "text-[var(--text-tertiary)] line-through"
                          : "text-[var(--text-primary)]"
                      }
                    >
                      {todo.text}
                    </span>
                  </button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeTodo(todo.id)}
                  >
                    삭제
                  </Button>
                </li>
              ))
            )}
          </ul>
        </section>

        <footer className="text-sm text-[var(--text-tertiary)]">
          Tip: design-system에서 제공하는 Input / Button / Badge를 직접 사용합니다.
        </footer>
      </div>
    </div>
  );
}
