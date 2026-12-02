        document.getElementById('myForm').addEventListener('submit',function(event) {
            event.preventDefault();

        const fullname = document.getElementById('fullname').value;
        const email = document.getElementById('email').value;
        const choice = document.getElementById('choice').value;
        const comments = document.getElementById('comments').value;

        if (!fullname || !email) {
            alert("You need a name and email.");
            return;
        }

        const formData = {
            name: fullname,
            email: email,
            choice: choice,
            comments: comments
        };

        const xhr = new XMLHttpRequest();
        xhr.open("GET", "submit.json", true);
        xhr.setRequestHeader("Content-Type", "application/json;charset=UTF-8");
        xhr.onreadystatechange = function () {
            if (xhr.readyState === 4 && xhr.status === 200) {
               const response = JSON.parse(xhr.responseText);
               document.getElementById("message").innerHTML = response.message;
               document.getElementById("myForm").innerHTML = "";
            } else if (xhr.readyState === 4) {
                alert('Error submitting form.');
            }
        };
        xhr.send(JSON.stringify(formData));
        console.log(formData);
        });