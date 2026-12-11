import React from "react";
import { List } from "react-window";

const employees = Array.from(
    { length: 10000 },
    (_, index) => ({
        id: index + 1,
        name: `Employee ${index + 1}`,
    })
);

function Row({ index, style }) {
    const employee = employees[index];

    const backgroundColor =
        index % 2 === 0 ? "#f2f2f2" : "#ffffff";

    return (
        <div style={{
            ...style, backgroundColor,
            padding: "2px",
            boxSizing: "border-box",
        }}>
            {employee.id} - {employee.name}
        </div>
    );
}

function EmployeeList() {
    return (
        <List
            rowComponent={Row}
            rowCount={employees.length}
            rowHeight={30}
            rowProps={{}}
            style={{ height: 300 }}
            className="tw-border tw-border-gray-300 tw-rounded tw-overflow-y-auto"
        />
    );
}

export default EmployeeList;