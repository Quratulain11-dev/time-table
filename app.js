
const addItem = document.getElementsByClassName("add-item");
let savedItems = JSON.parse(localStorage.getItem("slot-items")) || [];
// console.log(savedItems);

const actionIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#3F3D3D" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-ellipsis preview-icon"><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/></svg>`
const slots = [
    `6:00 AM- <br> 7:00 AM`, `7:00 AM - <br> 8:00 AM`, `8:00 AM - <br> 9:00 AM`, `9:00 AM - <br> 10:00 AM`, `10:00 AM - <br> 11:00 AM`, `11:00 AM - <br> 12:00 PM`, `12:00 PM - <br> 1:00 PM`, `1:00 PM - <br> 2:00 PM`, `2:00 PM - <br> 3:00 PM`, `3:00 PM - <br> 4:00 PM`, `4:00 PM - <br> 5:00 PM`
];
const timeSlotIds = [
    "6am", "7am", "8am", "9am", "10am", "11am", "12pm", "1pm", "2pm", "3pm", "4pm"];

function onLoad() {
    const bodyContent = document.getElementById("table-content");
    const tableHeader = document.getElementById("table-header");

    const next7Days = Array.from({ length: 7 }, (_, i) => dayjs().add(i, 'day').format('DD'));

    console.log(next7Days);


    // Render Table Header 
    tableHeader.innerHTML = `
                       <tr>
                        <th class="date-slot">Time</th>
                        <th>
                            <h1 class="date-slot">${next7Days[0]}</h1>
                            <p class="day-slot">Monday</p>
                        </th>
                        <th>
                            <h1 class="date-slot">${next7Days[1]}</h1>
                            <p class="day-slot">Tuesday</p>
                        </th>
                        <th>
                            <h1 class="date-slot">${next7Days[2]}</h1>
                            <p class="day-slot">Wednesday</p>
                        </th>
                        <th>
                            <h1 class="date-slot">${next7Days[3]}</h1>
                            <p class="day-slot">Thursday</p>
                        </th>
                        <th>
                            <h1 class="date-slot">${next7Days[4]}</h1>
                            <p class="day-slot">Friday</p>
                        </th>
                        <th>
                            <h1 class="date-slot">${next7Days[5]}</h1>
                            <p class="day-slot">Saturday</p>
                        </th>
                        <th>
                            <h1 class="date-slot">${next7Days[6]}</h1>
                            <p class="day-slot">Sunday</p>
                        </th>
                    </tr>

    `
    // const days = Array.from({ length: 8 }, (_, i) =>
    //     dayjs().add(i, 'day').format('D')
    // );

    // bodyContent.innerHTML = `<tr><td colspan="7" style="display:flex; justify-content: center; align-items:center">Loading...</td></tr>`; // Clear existing content

    slots.map((slot, index) => {
        bodyContent.innerHTML += `<tr style="border-bottom: 2px solid #e5e5e5;">
                        <th class="time_slot">${slot}</th>
                        <td>
                            <button class="add-item" id="addItem-${next7Days[0]}-${timeSlotIds[index]}">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
                                    fill="none" stroke="#ccc" stroke-width="2" stroke-linecap="round"
                                    stroke-linejoin="round" class="lucide lucide-plus preview-icon">
                                    <path d="M5 12h14" />
                                    <path d="M12 5v14" />
                                </svg>
                            </button>
                        </td>
                        <td>
                            <button class="add-item" id="addItem-${next7Days[1]}-${timeSlotIds[index]}">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
                                    fill="none" stroke="#ccc" stroke-width="2" stroke-linecap="round"
                                    stroke-linejoin="round" class="lucide lucide-plus preview-icon">
                                    <path d="M5 12h14" />
                                    <path d="M12 5v14" />
                                </svg>
                            </button>
                        </td>
                        <td>
                            <button class="add-item" id="addItem-${next7Days[2]}-${timeSlotIds[index]}">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
                                    fill="none" stroke="#ccc" stroke-width="2" stroke-linecap="round"
                                    stroke-linejoin="round" class="lucide lucide-plus preview-icon">
                                    <path d="M5 12h14" />
                                    <path d="M12 5v14" />
                                </svg>
                            </button>
                        </td>
                        <td>
                            <button class="add-item" id="addItem-${next7Days[3]}-${timeSlotIds[index]}">

                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
                                    fill="none" stroke="#ccc" stroke-width="2" stroke-linecap="round"
                                    stroke-linejoin="round" class="lucide lucide-plus preview-icon">
                                    <path d="M5 12h14" />
                                    <path d="M12 5v14" />
                                </svg>
                            </button>
                        </td>
                        <td>
                            <button class="add-item" id="addItem-${next7Days[4]}-${timeSlotIds[index]}">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
                                    fill="none" stroke="#ccc" stroke-width="2" stroke-linecap="round"
                                    stroke-linejoin="round" class="lucide lucide-plus preview-icon">
                                    <path d="M5 12h14" />
                                    <path d="M12 5v14" />
                                </svg>
                            </button>
                        </td>
                        <td>
                            <button class="add-item" id="addItem-${next7Days[5]}-${timeSlotIds[index]}">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
                                    fill="none" stroke="#ccc" stroke-width="2" stroke-linecap="round"
                                    stroke-linejoin="round" class="lucide lucide-plus preview-icon">
                                    <path d="M5 12h14" />
                                    <path d="M12 5v14" />
                                </svg>
                            </button>
                        </td>
                        <td>
                            <button class="add-item" id="addItem-${next7Days[6]}-${timeSlotIds[index]}">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
                                    fill="none" stroke="#ccc" stroke-width="2" stroke-linecap="round"
                                    stroke-linejoin="round" class="lucide lucide-plus preview-icon">
                                    <path d="M5 12h14" />
                                    <path d="M12 5v14" />
                                </svg>
                            </button>
                        </td>
                    </tr>                           
                            `
    })
    addItems();
    showItem(savedItems);
}

//  <input  id="swal-category" class="swal2-input"
//                         placeholder="Category: Workout, Reading"></input>
function addItems() {
    document.querySelectorAll(".add-item").forEach(function (button) {
        button.addEventListener("click", function () {
            const clickedButton = button;

            Swal.fire({
                title: "Add Task to list",
                background: '#F5F3F3',
                color: ' #3F3D3D',
                html: `
                    <select id="swal-category" class="swal2-select">
                        <option  value="" disabled selected>Select a category</option>
                        <option id="workout" >workout</option>
                        <option id="reading" >reading</option>
                        <option id="writing" >writing</option>
                        <option id="learning" >learning</option>
                        <option id="crafting" >crafting</option>
                        <option id="coding" >coding</option>

                   </select>
    
                    <input id="swal-item" class="swal2-input"
                        placeholder="Title:  Morning Routine">
                `,
                showCancelButton: true,
                confirmButtonText: "Save Item",
                cancelButtonText: "Cancel",
                focusConfirm: false,


                didOpen: () => {
                    const categoryInput =
                        document.getElementById("swal-category");
                    const titleInput =
                        document.getElementById("swal-item");

                    categoryInput.focus();

                    categoryInput.addEventListener("keydown", function (event) {
                        if (event.key === "Enter") {
                            event.preventDefault();
                            titleInput.focus();
                        }
                    });

                    titleInput.addEventListener("keydown", function (event) {
                        if (event.key === "Enter") {
                            event.preventDefault();
                            Swal.clickConfirm();
                        }
                    });
                },

                preConfirm: () => {
                    const category = document.getElementById("swal-category").value.trim();
                    const title =
                        document.getElementById("swal-item").value.trim();

                    if (!title) {
                        Swal.showValidationMessage("Title");
                        return false;
                    }

                    return { category, title };
                }

            }).then((result) => {
                if (result.isConfirmed) {

                    const idParts = clickedButton.id.split("-");
                    const date = idParts[1];
                    const time = idParts[2];

                    const newItem = {
                        id: clickedButton.id,
                        category: result.value.category,
                        title: result.value.title,
                        date: date,
                        time: time
                    };

                    const oldIndex = savedItems.findIndex(function (item) {
                        return item.id === clickedButton.id;
                    });

                    if (oldIndex !== -1) {
                        savedItems[oldIndex] = newItem;
                    } else {
                        savedItems.push(newItem);
                    }

                    localStorage.setItem(
                        "slot-items", JSON.stringify(savedItems)
                    );

                    console.log(savedItems);

                    showItem(savedItems);

                }
            });
        });
    });
}


// show items to browser

function showItem(itemList) {
    itemList.forEach(function (item) {
        const button = document.getElementById(item.id);

        if (!button) return;

        const cell = button.parentElement;


        cell.innerHTML = `
           <div class="saved-item ${item.category}">
              <div class="cardHeader">
                  <p class="category  ${item.category}">${item.category}</p>
                  <button class="actionIcon" id="action-${item.id}">${actionIcon}</button>
              </div>

             <div class="cardTitle">${item.title}</div>
             <div class="cardFoot">
                          <p class="cardTime">${item.time}</p>
             </div>
          </div>
        `;

    });

    addAction(itemList);
}

// lets add action functionality

function addAction(itemlist) {

    document.querySelectorAll(".actionIcon").forEach(function (button) {

        button.addEventListener("click", function () {
            const itemId = button.id.replace("action-", "");
            const selectedItem = itemlist.find(function (item) {
                return item.id === itemId;
            });

            if (!selectedItem) return;
            Swal.fire({
                title: selectedItem.category,
                text: selectedItem.title,
                showDenyButton: true,
                showCancelButton: true,
                confirmButtonText: "View",
                denyButtonText: "Edit",
                cancelButtonText: "Delete"
            }).then(function (result) {

                if (result.isConfirmed) {
                    viewItem(selectedItem);
                }

                else if (result.isDenied) {
                    editItem(selectedItem);
                }

                else if (result.dismiss === Swal.DismissReason.cancel) {
                    deleteItem(selectedItem);
                }

            });

        });

    });
}
function viewItem(item) {

    Swal.fire({
        title: item.title,
        background: '#F5F3F3',
        color: ' #3F3D3D',
        
        html: `
              <div class="viewItemContainer">
            <p><strong>Category:</strong> ${item.category}</p>
            <p><strong>Date:</strong> ${item.date}</p>
            <p><strong>Time:</strong> ${item.time}</p>
                </div>

        `,
        icon: "info",
        confirmButtonText: "Close"
    });

}


function editItem(item) {
    Swal.fire({
        title: "Edit Task",
        html: `
            <select id="swal-category" class="swal2-select">
                <option value="workout">workout</option>
                <option value="reading">reading</option>
                <option value="writing">writing</option>
                <option value="learning">learning</option>
                <option value="crafting">crafting</option>
                <option value="coding">coding</option>
            </select>

            <input id="swal-item" class="swal2-input"
                placeholder="Title: Morning Routine">
        `,
        showCancelButton: true,
        confirmButtonText: "Save Item",
        cancelButtonText: "Cancel",

        didOpen: () => {
            document.getElementById("swal-category").value = item.category;
            document.getElementById("swal-item").value = item.title;
        },

        preConfirm: () => {
            const category = document.getElementById("swal-category").value.trim();
            const title = document.getElementById("swal-item").value.trim();

            if (!category || !title) {
                Swal.showValidationMessage("Please fill in all fields");
                return false;
            }
            
            return { category, title };
        }

    }).then(function (result) {

        if (result.isConfirmed) {

            const index = savedItems.findIndex(function (savedItem) {
                return savedItem.id === item.id;
            });

            if (index !== -1) {
                savedItems[index].category = result.value.category;
                savedItems[index].title = result.value.title;

                localStorage.setItem("slot-items", JSON.stringify(savedItems));
                location.reload();
            }
        }
    });

}

function deleteItem(item) {
    Swal.fire({
        title: "Are you sure?",
        text: item.title,
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Delete",
        cancelButtonText: "Not now"
    }).then(function (result) {

        if (!result.isConfirmed) return;

        const index = savedItems.findIndex(function (i) {
            return i.id === item.id;
        });

        if (index !== -1) {
            savedItems.splice(index, 1);
            localStorage.setItem("slot-items", JSON.stringify(savedItems));
            location.reload();
        }
    });
}

 


