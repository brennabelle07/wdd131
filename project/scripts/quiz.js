const form = document.getElementById('mailingList');
const container = document.getElementById('userfile');

const savedRole = localStorage.getItem('userRole');
const savedFirst = localStorage.getItem('firstName');
const savedLast = localStorage.getItem('lastName');

if (savedRole !== null) {
    if (userRole === 'Officer') {
        document.getElementById('userfile').innerHTML = `
            <h2>Officer ${lastName}</h2>
            <p class="large">Verified WEB Personnel</p>
        `
    }
    else if (userRole === 'Civilian') {
        document.getElementById('userfile').innerHTML = `
            <h2>${firstName} ${lastName}</h2>
            <p class="large">Registered WEB Civilian</p>
        `
    }
}

form.addEventListener('submit', (event) => {
    event.preventDefault()
    
    const formData = new FormData(form);
    const first = formData.get('firstName');
    const last = formData.get('lastName');

    const roles = ['Officer', 'Civilian']
    
    const roleIndex = Math.floor(Math.random() * roles.length);
    const role = roles.at(roleIndex)

    localStorage.setItem('userRole', role)
    localStorage.setItem('firstName', first)
    localStorage.setItem('lastName', last)
    if (role === 'Officer') {
        document.getElementById('userfile').innerHTML = `
            <h2>Officer ${last}</h2>
            <p class="large">Verified WEB Personnel</p>
        `
    }
    else if (role === 'Civilian') {
        document.getElementById('userfile').innerHTML = `
            <h2>${first} ${last}</h2>
            <p class="large">Registered WEB Civilian</p>
        `
    }
});
