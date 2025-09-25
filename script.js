let currentDate = new Date();
let currentMonth = currentDate.getMonth();
let currentYear = currentDate.getFullYear();

const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

// ...existing code...
function buildCalendar(month, year) {
    const calendarBody = document.getElementById('calendar-body');
    calendarBody.innerHTML = '';

    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    document.getElementById('month-year').innerText = `${months[month]} ${year}`;

    function saveEvent(key, reminder) {
        localStorage.setItem(key, reminder);
    }

    function loadEvent(key) {
        return localStorage.getItem(key);
    }

    let date = 1;
    for (let i = 0; i < 6; i++) {
        const row = document.createElement('tr');
        for (let j = 0; j < 7; j++) {
            const cell = document.createElement('td');
            if (i === 0 && j < firstDay) {
                cell.classList.add('empty');
            } else if (date > daysInMonth) {
                break;
            } else {
                cell.innerText = date;
                if (date === currentDate.getDate() && month === currentDate.getMonth() && year === currentDate.getFullYear()) {
                    cell.classList.add('today');
                }
                const eventKey = `${year}-${month + 1}-${date}`;
                const savedReminder = loadEvent(eventKey);
                if (savedReminder) {
                    cell.innerHTML = `${date} <span title="${savedReminder}">📝</span>`;
                }
                cell.addEventListener('click', function () {
                    const reminder = prompt('הוסף תזכורת ליום זה:');
                    if (reminder) {
                        cell.innerHTML = `${date} <span title="${reminder}">📝</span>`;
                        saveEvent(eventKey, reminder);
                    }
                });
                date++;
            }
            row.appendChild(cell);
        }
        calendarBody.appendChild(row);
    }
}

buildCalendar(currentMonth, currentYear);


document.getElementById('prev').addEventListener('click', () => {
    currentMonth--;
    if (currentMonth < 0) { currentMonth = 11; currentYear--; }
    buildCalendar(currentMonth, currentYear);
});

document.getElementById('next').addEventListener('click', () => {
    currentMonth++;
    if (currentMonth > 11) { currentMonth = 0; currentYear++; }
    buildCalendar(currentMonth, currentYear);
});