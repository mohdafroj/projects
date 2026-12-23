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

import type { User } from "@/features/users/user-types";
import { AddUserDialog } from "@/features/users/components/add-user-dialog";
import { getUsers } from "../user-api";
import PageContentLoader from "@/components/common/page-content-loader";
import { PageEndponts } from "@/constants/page-endpoints";
import { PaginationData } from "@/constants/data";

export function UsersPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [pageSize, setPageSize] = useState(Number(PaginationData.page));
  const [pageLimit, setPageLimit] = useState(Number(PaginationData.limit));
  const [pagesTotal, setPagesTotal] = useState(0);
  const [search, setSearch] = useState("");
  const [users, setUsers] = useState<User[]>([]);
  const filtered = useMemo(() => users.filter((item) =>
    `${item.full_name} ${item.email}`.toLowerCase().includes(search.toLowerCase())
  ), [search, users]);


  const handlePrevious = () => {
    setPageSize((prev) => Math.max(prev - 1, 1));
  };

  const handleNext = () => {
    setPageSize((prev) => Math.min(prev + 1, pagesTotal));
  };

  const fetchUsers = async () => {
    try {
      setIsLoading(true);
      const { data } = await getUsers({ params: { page: pageSize, limit: pageLimit } });
      const { items, total } = data;
      setUsers(items);
      const pages = PaginationData.totalPages(total, pageLimit)
      setPagesTotal(Number(pages))
    } catch (e) {
      console.log("User fetch: ", e)
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    fetchUsers();
    return;
  }, [pageSize, pageLimit])

  return (
    <>
      <PageHeader
        title="Users"
        description="Manage users information."
        action={<AddUserDialog onSuccess={(user) => setUsers((current) => [user, ...current])} />}
      />
      <Card className="overflow-hidden bg-white">
        <div className="flex flex-col gap-3 border-b p-4 sm:flex-row sm:items-center sm:justify-between">
          <div><p className="font-semibold">All users</p><p className="mt-0.5 text-xs text-slate-500">{filtered.length} records shown.</p></div>
          <div className="flex gap-2"><div className="relative w-full sm:w-72"><Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" /><Input aria-label="Search user" placeholder="Search user..." className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} /></div><Button className="bg-blue-500 text-white rounded-md" variant="outline" size="sm" onClick={() => window.alert("Add CSV export using your approved export service.")}><Download size={15} /> Export</Button></div>
        </div>
        {isLoading && filtered.length == 0 ? <PageContentLoader message="Fetching users..." /> :
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500"><tr>{["S No", "User ID", "User", "Username & Email", "Status", "Action"].map((heading) => <th key={heading} className={`px-5 py-3 font-semibold ${['Action'].includes(heading) ? 'text-center' : 'text-left'} `}> {heading}</th>)}</tr></thead>
              <tbody className="divide-y">
                {filtered.map((item, index) => <tr key={`user-item-${item.id}`} className="hover:bg-slate-50/80">
                  <td className="p-2">{pageSize > 1 ? pageSize * pageLimit + index + 1 : index + 1}</td>
                  <td className="p-2">{item.id}</td>
                  <td className="p-2 text-slate-600"><p className="font-medium text-slate-900">{item.full_name}</p></td>
                  <td className="p-2 text-slate-600"><p className="font-medium text-slate-900">{item.username}</p><p className="mt-0.5 text-xs text-slate-500">{item.email}</p></td>
                  <td className="p-2 items-center text-center">{item.is_active ? <Badge variant={"outline"} className="border-green-500 bg-green-100 text-green-700 rounded-full">Active</Badge> : <Badge variant={"outline"} className="border-red-500 bg-red-100 text-red-700 rounded-full">Inactive</Badge>}</td>
                  <td className="p-2">
                    <div className="flex items-center justify-center">
                      <Link className="px-1 mr-1" to={`${PageEndponts.USERS_URL}/${item.id}/view`}><ViewIcon size={15} color="green" strokeWidth={2}></ViewIcon></Link>
                      <Link className="px-1 mx-1" to={`${PageEndponts.USERS_URL}/${item.id}/edit`}><Edit2Icon size={15} color="blue" strokeWidth={2}></Edit2Icon></Link>
                      <TrashIcon size={15} color="red" strokeWidth={2}></TrashIcon>
                    </div>
                  </td>
                </tr>)}
                {filtered.length === 0 && <tr><td colSpan={6} className="px-5 py-12 text-center text-slate-500">No users match your search.</td></tr>}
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
                      {PaginationData.items.map(item => (<SelectItem key={`select-user-${item}`} value={item}>{item}</SelectItem>))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
                <FieldLabel htmlFor="select-rows-per-page"> {pageSize} / {pagesTotal} Pages</FieldLabel>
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
      </Card >
    </>
  );
}
