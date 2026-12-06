// Dashboard Details

function updateDashboard() {

    let totalSpaces = document.getElementById("totalSpaces");

    let availableSpaces = document.getElementById("availableSpaces");

    let totalBookings = document.getElementById("totalBookings");

    if (!totalSpaces) return;

    totalSpaces.innerText = workspaces.length;

    // Count workspaces with no booking for today

    let today = new Date().toLocaleDateString("en-CA");

    let bookedToday = new Set(
        bookings
        .filter(function(item) {
            return item.date === today;
        })
        .map(function(item) {
            return item.workspaceId;
        })
    );

    availableSpaces.innerText =
        workspaces.length - bookedToday.size;

    totalBookings.innerText = bookings.length;

}

updateDashboard();
