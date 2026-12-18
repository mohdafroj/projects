import { PageHeader } from "./page-header";
import { Card, CardContent } from "@/components/ui/card";

export function PlaceholderPage({ title, description }: { title: string; description: string }) {
  return <><PageHeader title={title} description={description} /><Card><CardContent className="py-16 text-center"><p className="font-medium text-slate-800">{title} module is ready for implementation</p><p className="mt-2 text-sm text-slate-500">Add feature-owned pages, API services, hooks, types, and tests here.</p></CardContent></Card></>;
}
