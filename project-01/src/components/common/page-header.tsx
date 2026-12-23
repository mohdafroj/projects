import { Card } from "@/components/ui/card";
export function PageHeader({ title, description, action }: { title: string; description: string; action?: React.ReactNode }) {
  return <Card className="py-2 mb-2 bg-white"><div className="mb-2 px-2 flex flex-col justify-between gap-4 sm:flex-row sm:items-center"><div><h1 className="text-2xl font-bold tracking-tight text-slate-950">{title}</h1><p className="mt-1 text-sm text-slate-500">{description}</p></div>{action}</div></Card>;
}
