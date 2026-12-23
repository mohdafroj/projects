"use client"
import { useNavigate } from "react-router-dom"
import { createColumnHelper } from "@tanstack/react-table"

import { type DataTableFeatures } from "./data-table-features"

import { ArrowUpDown, ViewIcon, Edit2Icon, TrashIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"

// This type is used to define the shape of our data.
// You can use a Zod schema here if you want.
export type Payment = {
    id: string
    amount: number
    status: string
    email: string
}

// Use `accessor` for data columns and `display` for columns without one.
const columnHelper = createColumnHelper<DataTableFeatures, Payment>()

export const getColumns = () => {
    const navigate = useNavigate()
    return columnHelper.columns([
        columnHelper.display({
            id: "select",
            header: ({ table }) => (
                <Checkbox
                    checked={table.getIsAllPageRowsSelected()}
                    className="bg-gray-50 text-blue-700 font-semibold cursor-pointer"
                    indeterminate={
                        table.getIsSomePageRowsSelected() && !table.getIsAllPageRowsSelected()
                    }
                    onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
                    aria-label="Select all"
                />
            ),
            cell: ({ row }) => (
                <Checkbox
                    checked={row.getIsSelected()}
                    className="bg-gray-50 text-blue-700 cursor-pointer"
                    onCheckedChange={(value) => row.toggleSelected(!!value)}
                    aria-label="Select row"
                />
            ),
            enableSorting: false,
            enableHiding: false,
        }),
        columnHelper.accessor("status", {
            header: ({ column }) => {
                return (
                    <Button
                        variant="ghost"
                        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                    >
                        Status
                        <ArrowUpDown className="ml-2 h-4 w-4" />
                    </Button>
                )
            },
        }),
        columnHelper.accessor("email", {
            header: ({ column }) => {
                return (
                    <Button
                        variant="ghost"
                        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                    >
                        Email
                        <ArrowUpDown className="ml-2 h-4 w-4" />
                    </Button>
                )
            },
        }),
        columnHelper.accessor("amount", {
            header: () => <div className="text-right">Amount</div>,
            cell: ({ row }) => {
                const amount = parseFloat(row.getValue("amount"))
                const formatted = new Intl.NumberFormat("en-US", {
                    style: "currency",
                    currency: "USD",
                }).format(amount)

                return <div className="text-right font-medium">{formatted}</div>
            },
        }),
        columnHelper.display({
            header: () => <div className="text-end pr-5">Action</div>,
            id: "action",
            cell: ({ row }) => {
                const rowData = row.original
                return (
                    <div className="flex p-2 gap-2 items-center justify-end">
                        <Button className="rounded p-1 text-green-600 hover:bg-green-100" title="View" onClick={() => navigate(`/users/${rowData.id}/view`)}><ViewIcon size={15} color="green" strokeWidth={2}></ViewIcon></Button>
                        <Button className="rounded p-1 text-blue-600 hover:bg-blue-100" title="Edit" onClick={() => navigate(`/users/${rowData.id}/edit`)}><Edit2Icon size={15} color="blue" strokeWidth={2}></Edit2Icon></Button>
                        <Button className="rounded p-1 text-red-600 hover:bg-red-100" title="Delete" onClick={() => navigate(`/users/${rowData.id}/delete`)}><TrashIcon size={15} color="red" strokeWidth={2}></TrashIcon></Button>
                    </div>
                );
            },
        }),
    ]);
}

export const columns = columnHelper.columns([
    columnHelper.display({
        id: "select",
        header: ({ table }) => (
            <Checkbox
                checked={table.getIsAllPageRowsSelected()}
                className="bg-gray-50 text-blue-700 font-semibold cursor-pointer"
                indeterminate={
                    table.getIsSomePageRowsSelected() && !table.getIsAllPageRowsSelected()
                }
                onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
                aria-label="Select all"
            />
        ),
        cell: ({ row }) => (
            <Checkbox
                checked={row.getIsSelected()}
                className="bg-gray-50 text-blue-700 cursor-pointer"
                onCheckedChange={(value) => row.toggleSelected(!!value)}
                aria-label="Select row"
            />
        ),
        enableSorting: false,
        enableHiding: false,
    }),
    columnHelper.accessor("status", {
        header: ({ column }) => {
            return (
                <Button
                    variant="ghost"
                    onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                >
                    Status
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
            )
        },
    }),
    columnHelper.accessor("email", {
        header: ({ column }) => {
            return (
                <Button
                    variant="ghost"
                    onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                >
                    Email
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
            )
        },
    }),
    columnHelper.accessor("amount", {
        header: () => <div className="text-right">Amount</div>,
        cell: ({ row }) => {
            const amount = parseFloat(row.getValue("amount"))
            const formatted = new Intl.NumberFormat("en-US", {
                style: "currency",
                currency: "USD",
            }).format(amount)

            return <div className="text-right font-medium">{formatted}</div>
        },
    }),
    columnHelper.display({
        header: () => <div className="text-end pr-5">Action</div>,
        id: "action",
        cell: ({ row }) => {
            const rowData = row.original
            return (
                <div className="flex p-2 gap-2 items-center justify-end">
                    <Button className="rounded p-1 text-green-600 hover:bg-green-100" title="View" onClick={() => alert('View')}><ViewIcon size={15} color="green" strokeWidth={2}></ViewIcon></Button>
                    <Button className="rounded p-1 text-blue-600 hover:bg-blue-100" title="Edit" onClick={() => alert('View')}><Edit2Icon size={15} color="blue" strokeWidth={2}></Edit2Icon></Button>
                    <Button className="rounded p-1 text-red-600 hover:bg-red-100" title="Delete" onClick={() => alert('View')}><TrashIcon size={15} color="red" strokeWidth={2}></TrashIcon></Button>
                </div>
            );
        },
    }),
])


export const demoData: Payment[] = [
    {
        id: "728ed52f",
        amount: 100,
        status: "pending",
        email: "m@example.com",
    },
    {
        id: "728ed52f",
        amount: 100,
        status: "pending",
        email: "m@example.com",
    },
    {
        id: "728ed52f",
        amount: 100,
        status: "pending",
        email: "m@example.com",
    },
    {
        id: "728ed52f",
        amount: 100,
        status: "pending",
        email: "m@example.com",
    },
    {
        id: "728ed52f",
        amount: 100,
        status: "pending",
        email: "m@example.com",
    },
    {
        id: "728ed52f",
        amount: 100,
        status: "pending",
        email: "m@example.com",
    },
    {
        id: "728ed52f",
        amount: 100,
        status: "pending",
        email: "m@example.com",
    },
    {
        id: "728ed52f",
        amount: 100,
        status: "pending",
        email: "m@example.com",
    },
    {
        id: "728ed52f",
        amount: 100,
        status: "processing",
        email: "m@example.com",
    },
    {
        id: "728ed52f",
        amount: 100,
        status: "failed",
        email: "m@example.com",
    },
    {
        id: "728ed52f",
        amount: 100,
        status: "pending",
        email: "m@example.com",
    },
    {
        id: "728ed52f",
        amount: 100,
        status: "pending",
        email: "m@example.com",
    },
    {
        id: "728ed52f",
        amount: 100,
        status: "pending",
        email: "m@example.com",
    },
    {
        id: "728ed52f",
        amount: 100,
        status: "success",
        email: "m1@example.com",
    },
    {
        id: "728ed52f",
        amount: 100,
        status: "pending",
        email: "m@example.com",
    },
];
