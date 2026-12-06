let workspaces = [
    {
        id: 1,
        name: "Private Cabin",
        type: "Individual Workspace",
        capacity: 1,
        price: 300
    },
    {
        id: 2,
        name: "Meeting Room",
        type: "Conference Room",
        capacity: 10,
        price: 1000
    },
    {
        id: 3,
        name: "Open Desk",
        type: "Shared Workspace",
        capacity: 1,
        price: 200
    },
    {
        id: 4,
        name: "Creative Room",
        type: "Team Workspace",
        capacity: 5,
        price: 700
    },
    {
        id: 5,
        name: "Training Room",
        type: "Training Workspace",
        capacity: 15,
        price: 1200
    },
    {
        id: 6,
        name: "Discussion Room",
        type: "Group Workspace",
        capacity: 6,
        price: 600
    }
];

let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

let users = JSON.parse(localStorage.getItem("users")) || [];

function saveBookings() {
    localStorage.setItem("bookings", JSON.stringify(bookings));
}
