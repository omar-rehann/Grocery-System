import { Suspense } from "react";
import Categoreybyid from "./CategoryClient";

export default function Page({ params }) {
  return (
    <Suspense fallback={<p>Loading category...</p>}>
      <CategoryWrapper params={params} />
    </Suspense>
  );
}

async function CategoryWrapper({ params }) {
  const { name } = await params;

  return <Categoreybyid name={name} />;
}