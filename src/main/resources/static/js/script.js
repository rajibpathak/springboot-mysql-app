function submitData() {
    const name = document.getElementById("name").value;
    const city = document.getElementById("city").value;

    if(name === "" || city === "") {
        alert("Please fill in all fields");
        return;
    }

    const userData = {
        name: name,
        city: city
    };

    fetch('/addUser', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(userData)
    })
    .then(response => {
        if (response.ok) {
            return response.text();
        } else {
            throw new Error('Something went wrong');
        }
    })
    .then(data => {
        alert(data); // Show success message
        // Clear inputs
        document.getElementById("name").value = "";
        document.getElementById("city").value = "";
    })
    .catch(error => {
        console.error('Error:', error);
        alert("Failed to save data.");
    });
	
	
}

function loadUsers() {
    fetch('/users')
        .then(response => response.json())
        .then(users => {
            const tableBody = document.getElementById("tableBody");
            const table = document.getElementById("userTable");
            
            // Clear any existing rows to prevent duplicates
            tableBody.innerHTML = ""; 

            // Loop through each user and add a row
            users.forEach(user => {
                const row = `<tr>
                    <td style="padding: 8px; text-align: center;">${user.id}</td>
                    <td style="padding: 8px;">${user.name}</td>
                    <td style="padding: 8px;">${user.city}</td>
                </tr>`;
                tableBody.innerHTML += row;
            });

            // Make the table visible
            table.style.display = "table";
        })
        .catch(error => console.error('Error loading users:', error));
}