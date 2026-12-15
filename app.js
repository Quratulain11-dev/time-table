

const slots = [
    `6:00 AM- <br> 7:00 AM`, `7:00 AM - <br> 8:00 AM`, `8:00 AM - <br> 9:00 AM`, `9:00 AM - <br> 10:00 AM`, `10:00 AM - <br> 11:00 AM`, `11:00 AM - <br> 12:00 PM`, `12:00 PM - <br> 1:00 PM`, `1:00 PM - <br> 2:00 PM`, `2:00 PM - <br> 3:00 PM`, `3:00 PM - <br> 4:00 PM`, `4:00 PM - <br> 5:00 PM`
];
const timeSlotIds = [
    "6am", "7am", "8am", "9am", "10am", "11am","12pm", "1pm", "2pm", "3pm", "4pm"];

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

    // AddItems();

}
