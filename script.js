// Animate numbers
function animateCount(id, endValue, duration=1500){
    let start = 0;
    const obj = document.getElementById(id);
    const stepTime = Math.abs(Math.floor(duration / endValue));
    const timer = setInterval(()=>{
        start += 1;
        obj.textContent = start;
        if(start >= endValue) clearInterval(timer);
    }, stepTime);
}

// Animal Vaccine data
const data = {
    animals: 120,
    vaccines: 15,
    appointments: 30,
    administered: 90
};

// Animate card numbers
animateCount("animalsCount", data.animals);
animateCount("vaccinesCount", data.vaccines);
animateCount("appointmentsCount", data.appointments);
animateCount("administeredCount", data.administered);

// Sidebar toggle
const sidebar = document.getElementById("sidebar");
const toggleBtn = document.getElementById("toggleBtn");
toggleBtn.addEventListener("click", ()=>sidebar.classList.toggle("collapsed"));

// Dark mode
const darkModeBtn = document.getElementById("darkModeBtn");
darkModeBtn.addEventListener("click", ()=>document.body.classList.toggle("dark-mode"));

// Charts
const vaccineCtx = document.getElementById('vaccineChart').getContext('2d');
const vaccineChart = new Chart(vaccineCtx, {
    type: 'doughnut',
    data: {
        labels: ['Rabies', 'FMD', 'Distemper', 'Parvo'],
        datasets: [{
            label: 'Vaccine Distribution',
            data: [20, 15, 30, 25],
            backgroundColor: ['#1abc9c','#f39c12','#e74c3c','#3498db']
        }]
    },
    options: { responsive:true, plugins:{legend:{position:'bottom'}} }
});

const appointmentCtx = document.getElementById('appointmentsChart').getContext('2d');
const appointmentsChart = new Chart(appointmentCtx, {
    type: 'bar',
    data: {
        labels: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],
        datasets:[{
            label:'Appointments',
            data:[5,6,4,8,7,3,2],
            backgroundColor:'#16a085'
        }]
    },
    options: { responsive:true, plugins:{legend:{display:false}} }
});
