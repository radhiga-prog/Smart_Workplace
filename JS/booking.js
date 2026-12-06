// Display Workspaces

function displayWorkspaces(data = workspaces) {

    let output = "";

    data.forEach(function(space) {

        output += `
            <div class="col-md-4">
                <div class="workspace-card">

                    <h5>${space.name}</h5>

                    <p>${space.type}</p>

                    <p>Capacity: ${space.capacity} Persons</p>

                    <h6>₹${space.price} / Hour</h6>

                    <a href="booking.html?workspace=${space.id}"
                    class="btn btn-primary mt-2">
                        Book Now
                    </a>

                </div>
            </div>
        `;

    });

    document.getElementById("workspaceList").innerHTML = output;

}


// Search Workspace

function searchWorkspace() {

    let search = document.getElementById("searchInput")
    .value.toLowerCase();

    let filtered = workspaces.filter(function(space) {

        return space.name.toLowerCase().includes(search);

    });

    displayWorkspaces(filtered);

}


// Load Workspace Dropdown

function loadDropdown() {

    let dropdown = document.getElementById("workspaceName");

    if (!dropdown) return;

    workspaces.forEach(function(space) {

        dropdown.innerHTML += `
            <option value="${space.id}">
                ${space.name}
            </option>
        `;

    });

    // Select workspace from URL

    let params = new URLSearchParams(window.location.search);

    let selectedId = params.get("workspace");

    if (selectedId) {
        dropdown.value = selectedId;
    }

}


// Book Workspace

function bookWorkspace(event) {

    event.preventDefault();

    let name = document.getElementById("userName").value;

    let workspaceId = Number(
        document.getElementById("workspaceName").value
    );

    let date = document.getElementById("bookingDate").value;

    let start = document.getElementById("startTime").value;

    let end = document.getElementById("endTime").value;

    let today = new Date();
    today.setHours(0, 0, 0, 0);

    let selectedDate = new Date(date + "T00:00:00");

    if (selectedDate < today) {
        alert("Please select a valid booking date!");
        return;
    }

    if (start >= end) {
        alert("End time must be after start time!");
        return;
    }

    let space = workspaces.find(function(item) {
        return item.id === workspaceId;
    });

    if (!space) {
        alert("Please select a workspace!");
        return;
    }

    // Check Booking Availability

    let alreadyBooked = bookings.some(function(item) {

        return item.workspaceId === workspaceId &&
               item.date === date &&
               start < item.end &&
               end > item.start;

    });

    if (alreadyBooked) {
        alert("Workspace already booked for this time!");
        return;
    }

    // Create Booking

    let booking = {

        id: Date.now(),
        name: name,
        workspaceId: workspaceId,
        workspace: space.name,
        date: date,
        start: start,
        end: end

    };

    bookings.push(booking);

    saveBookings();

    alert("Workspace booked successfully!");

    window.location.href = "my-bookings.html";

}


// Display My Bookings

function displayBookings() {

    let table = document.getElementById("bookingTable");

    if (!table) return;

    let output = "";

    bookings.forEach(function(item) {

        output += `
            <tr>

                <td>${item.id}</td>

                <td>${item.name}</td>

                <td>${item.workspace}</td>

                <td>${item.date}</td>

                <td>${item.start} - ${item.end}</td>

                <td>
                    <button class="btn btn-danger btn-sm"
                    onclick="cancelBooking(${item.id})">
                        Cancel
                    </button>
                </td>

            </tr>
        `;

    });

    table.innerHTML = output || `
        <tr>
            <td colspan="6" class="text-center">
                No bookings available
            </td>
        </tr>
    `;

}


// Cancel Booking

function cancelBooking(id) {

    let confirmCancel = confirm(
        "Are you sure you want to cancel?"
    );

    if (confirmCancel) {

        bookings = bookings.filter(function(item) {
            return item.id !== id;
        });

        saveBookings();

        displayBookings();

        alert("Booking cancelled successfully!");

    }

}


// Run Functions Based on Current Page

if (document.getElementById("workspaceList")) {
    displayWorkspaces();
}

if (document.getElementById("workspaceName")) {
    loadDropdown();
}

if (document.getElementById("bookingTable")) {
    displayBookings();
}

// Set default user name if logged in

let currentUser = JSON.parse(
    localStorage.getItem("currentUser") || "null"
);

let nameInput = document.getElementById("userName");

if (nameInput && currentUser) {
    nameInput.value = currentUser.name;
}
