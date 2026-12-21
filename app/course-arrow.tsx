export default function CourseArrow({
  direction,
}: {
  direction: "left" | "right" | "diagonal";
}) {
  const paths = {
    left: "M18 10H2m6-6-6 6 6 6",
    right: "M2 10h16m-6-6 6 6-6 6",
    diagonal: "M5 15 15 5M6 5h9v9",
  };
  return (
    <svg
      aria-hidden="true"
      width="1em"
      height="1em"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[direction]} />
    </svg>
  );
}
