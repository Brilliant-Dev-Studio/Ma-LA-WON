import Checklist from "./checklist";
export const metadata = { title: "Trading Tools | Ma La Won" };
export default function Page() {
  return (
    <main className="inside">
      <p className="hello">Before your next trade</p>
      <h1 className="display-title">
        Trading <em>Tools</em>
      </h1>
      <Checklist />
    </main>
  );
}
