export interface TaskDetail{
    id: number;
    desc: string;
}

export interface TaskTypes{
    id: number;
    title: string;
    data:TaskDetail[]
}

export const ColumnData:TaskTypes[] = [
    {
        id: 12,
        title: "To do",
        data: [
            {
                id: 90,
                desc: "This is task one"
            }
        ]
    },
    {
        id: 2,
        title: "In Progress",
        data: [
            {
                id: 2,
                desc: "This is task two"
            }
        ]
    },
    {
        id: 3,
        title: "Done",
        data: [
            {
                id: 3,
                desc: "This is task three"
            }
        ]
    }
]