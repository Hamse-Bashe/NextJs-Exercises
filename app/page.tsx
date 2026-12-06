import Image from "next/image";
import Counter from "./components/Counter";
import SlowComponent from "./components/SlowComponent";
import { Suspense } from "react";

export default async function Home() {

  const data = await fetch("https://jsonplaceholder.typicode.com/todos");
  const todos = await data.json();

  const now = new Date().toLocaleTimeString();

  return (
    <>
    {/* Client Component Exercise */}
    <Counter /> <br />

    {/* Server Component Exercise */}
    <h1>Todos</h1>
      <ul>
          {
            todos.map((todo: any) => (
              todo.id <= 5 && (
               <li key={todo.id}>
               {todo.title}
               </li>
              )
            ))
          }
      </ul> <br />
      
      {/* SSR Simulation Exercise */}
      <p>Time now: {now}</p> <br />

      {/* Streaming Exercise */}
      <Suspense fallback={"Loading..."}>
        <SlowComponent/>
      </Suspense>
      
    </>
  );
}
