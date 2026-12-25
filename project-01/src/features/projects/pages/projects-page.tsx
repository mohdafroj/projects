import { useEffect, useMemo, useState } from "react";
import { Search, Download, ViewIcon, Edit2Icon, TrashIcon } from "lucide-react";
import { Link } from "react-router-dom";
import { PageHeader } from "@/components/common/page-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Field, FieldLabel } from "@/components/ui/field"
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

import type { Project } from "../types";
import { AddDialog } from "../components/add-dialog";
import { getProjects } from "../api";
import PageContentLoader from "@/components/common/page-content-loader";
import { PageEndponts } from "@/constants/page-endpoints";
import { PaginationData } from "@/constants/data";

export function ProjectsPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [pageSize, setPageSize] = useState(Number(PaginationData.page));
  const [pageLimit, setPageLimit] = useState(Number(PaginationData.limit));
  const [pagesTotal, setPagesTotal] = useState(0);
  const [search, setSearch] = useState("");
  const [listItems, setListItems] = useState<Project[]>([]);
  const filtered = useMemo(() => listItems.filter((item) =>
    `${item.name} ${item.title}`.toLowerCase().includes(search.toLowerCase())
  ), [search, listItems]);

  const handlePrevious = () => {
    setPageSize((prev) => Math.max(prev - 1, 1));
  };

  const handleNext = () => {
    setPageSize((prev) => Math.min(prev + 1, pagesTotal));
  };

  const fetchList = async () => {
    try {
      setIsLoading(true);
      const { data } = await getProjects();
      const { items, total } = data;
      const pages = PaginationData.totalPages(total, pageLimit)
      setPagesTotal(Number(pages))
      setListItems(items);
    } catch (e) {
      console.log("Project fetch: ", e)
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    fetchList();
    return;
  }, [pageSize, pageLimit])

  return (
    <>
      <PageHeader
        title="Project"
        description="Manage information."
        action={<AddDialog onSuccess={(item) => setListItems((current) => [item, ...current])} />}
      />
      <div className="overflow-hidden bg-white">
        <div className="flex flex-col gap-3 border-b p-4 sm:flex-row sm:items-center sm:justify-between">
          <div><p className="font-semibold">All projects</p><p className="mt-0.5 text-xs text-slate-500">{filtered.length} records shown.</p></div>
          <div className="flex gap-2"><div className="relative w-full sm:w-72"><Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" /><Input aria-label="Search" placeholder="Search..." className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} /></div><Button className="bg-blue-500 text-white rounded-md" variant="outline" size="sm" onClick={() => window.alert("Add CSV export using your approved export service.")}><Download size={15} /> Export</Button></div>
        </div>
        {isLoading && filtered.length == 0 ? <PageContentLoader message="Fetching project..." /> :
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500"><tr>{["S No", "Name", "Code", "Description", "Status", "Action"].map((heading) => <th key={heading} className={`px-5 py-3 font-semibold ${['Action'].includes(heading) ? 'text-center' : 'text-left'} `}> {heading}</th>)}</tr></thead>
              <tbody className="divide-y">
                {filtered.map((item, index) => <tr key={`item-${item.id}`} className="hover:bg-slate-50/80">
                  <td className="p-2">{index + 1}</td>
                  <td className="p-2">{item.name}</td>
                  <td className="p-2">{item.code}</td>
                  <td className="p-2 text-slate-600"><p className="mt-0.5 text-xs text-slate-500">{item.description}</p></td>
                  <td className="p-2 items-center text-center">{item.is_active ? <Badge variant={"outline"} className="border-green-500 bg-green-100 text-green-700 rounded-full">Active</Badge> : <Badge variant={"outline"} className="border-red-500 bg-red-100 text-red-700 rounded-full">Inactive</Badge>}</td>
                  <td className="p-2">
                    <div className="flex items-center justify-center">
                      <Link className="px-1 mr-1" to={`${PageEndponts.PROJECTS_URL}/${item.id}/view`}><ViewIcon size={15} color="green" strokeWidth={2}></ViewIcon></Link>
                      <Link className="px-1 mx-1" to={`${PageEndponts.PROJECTS_URL}/${item.id}/edit`}><Edit2Icon size={15} color="blue" strokeWidth={2}></Edit2Icon></Link>
                      <TrashIcon size={15} color="red" strokeWidth={2}></TrashIcon>
                    </div>
                  </td>
                </tr>)}
                {filtered.length === 0 && <tr><td colSpan={6} className="px-5 py-12 text-center text-slate-500">No record found or match your search.</td></tr>}
              </tbody>
            </table>
            <div className="flex items-center justify-between gap-4 p-2 border-t">
              <Field orientation="horizontal" className="w-fit">
                <Select defaultValue={PaginationData.limit} onValueChange={(value) => setPageLimit(Number(value))}>
                  <SelectTrigger className="w-20" id="select-rows-per-page">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent align="start" className="bg-white">
                    <SelectGroup>
                      {PaginationData.items.map(item => (<SelectItem key={`select-${item}`} value={item}>{item}</SelectItem>))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
                <FieldLabel htmlFor="select-rows-per-page">{pageSize} / {pagesTotal} Pages</FieldLabel>
              </Field>
              <Pagination className="mx-0 w-auto">
                <PaginationContent>
                  <PaginationItem>
                    <PaginationPrevious href="#" onClick={(e) => {
                      e.preventDefault();
                      handlePrevious();
                    }}
                      className={
                        pageSize === 1
                          ? "pointer-events-none opacity-50"
                          : "cursor-pointer"
                      } />
                  </PaginationItem>
                  <PaginationItem>
                    <PaginationNext href="#" onClick={(e) => {
                      e.preventDefault();
                      handleNext();
                    }}
                      className={
                        pageSize === pagesTotal
                          ? "pointer-events-none opacity-50"
                          : "cursor-pointer"
                      } />
                  </PaginationItem>
                </PaginationContent>
              </Pagination>
            </div>
          </div>
        }
      </div>
    </>
  );
}
