
export const StatusItems = [
    { label: 'Active', value: true },
    { label: 'In Active', value: false }
]

export const PaginationData = {
    items: [10, 20, 30, 40, 50, 100],
    page: 1,
    limit: 10,
    totalPages: (totalRecord: number, limit: number) => Math.ceil(totalRecord / limit),
};
