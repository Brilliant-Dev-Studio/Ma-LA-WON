import { notFound } from "next/navigation";
import { courses } from "../../course-data";
import Overview from "./overview";
export function generateStaticParams() {
  return courses.map(({ id }) => ({ course: id }));
}
type Props = { params: Promise<{ course: string }> };
async function findCourse({ params }: Props) {
  const { course } = await params;
  return courses.find((item) => item.id === course) ?? notFound();
}
export async function generateMetadata(props: Props) {
  return { title: (await findCourse(props)).title + " | Ma La Won" };
}
export default async function Page(props: Props) {
  const course = await findCourse(props);
  return <Overview key={course.id} course={course} />;
}
