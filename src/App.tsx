import "./App.css";
import { useLocalStorage } from "@mantine/hooks";
import { MinusIcon, PlusIcon } from "@heroicons/react/24/solid";

function App() {
  const [count, setCount] = useLocalStorage({
    key: "sushi-count",
    defaultValue: 0,
  });

  return (
    <main className="flex min-h-screen min-w-screen flex-col items-center justify-center p-24 bg-blue-950 text-white">
      <h1 className="text-5xl mb-10">Sushi counter</h1>
      <img src="/sushi.png" alt="sushi" className="h-48 mb-14" />
      <span className="text-2xl">You have eaten</span>
      <span className="text-4xl">{count} sushi</span>
      <div className="flex flex-row gap-5">
        <button
          className="bg-red-800 py-5 px-14 rounded-md mt-8 cursor-pointer"
          type="button"
          onClick={() => setCount(count - 1)}
        >
          <MinusIcon className="size-8" />
        </button>
        <button
          className="bg-lime-700 text-3xl py-5 px-14 rounded-md mt-8 cursor-pointer"
          type="button"
          onClick={() => setCount(count + 1)}
        >
          <PlusIcon className="size-8" />
        </button>
      </div>
    </main>
  );
}

export default App;
