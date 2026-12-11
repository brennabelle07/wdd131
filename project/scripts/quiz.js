function retriveCard(savedFirst, savedLast){
    if (savedRole === 'Officer') {
        document.getElementById('userfile').innerHTML = `
            <article id="usercard">
                <h2>Officer ${savedLast}</h2>
                <p class="large">Verified WEB Personnel</p>
            </article>
        `
    }
    else if (savedRole === 'Civilian') {
        document.getElementById('userfile').innerHTML = `
            <article id="usercard">
                <h2>${savedFirst} ${savedLast}</h2>
                <p class="large">Registered WEB Civilian</p>
            </article>
        `
    }
}

function generateCard(first, last){
    const roles = ['Officer', 'Civilian']
    
    const roleIndex = Math.floor(Math.random() * roles.length);
    const role = roles.at(roleIndex)

    localStorage.setItem('userRole', role)
    localStorage.setItem('firstName', first)
    localStorage.setItem('lastName', last)
    if (role === 'Officer') {
        document.getElementById('userfile').innerHTML = `
            <article id="usercard">
                <h2>Officer ${last}</h2>
                <p class="large">Verified WEB Personnel</p>
            </article>`}
     else if (role === 'Civilian') {
        document.getElementById('userfile').innerHTML = `
            <article id="usercard">
                <h2>${first} ${last}</h2>
                <p class="large">Registered WEB Civilian</p>
            <article id="usercard">`
            
    }
}


const form = document.getElementById('mailingList');
const container = document.getElementById('userfile');

const savedRole = localStorage.getItem('userRole');
const savedFirst = localStorage.getItem('firstName');
const savedLast = localStorage.getItem('lastName');

if (savedRole !== null) {
    retriveCard(savedFirst, savedLast)
} else {form.addEventListener('submit', (event) => {
    event.preventDefault()
    const formData = new FormData(form);
    const first = formData.get('firstName');
    const last = formData.get('lastName');
    generateCard(first, last);
})};