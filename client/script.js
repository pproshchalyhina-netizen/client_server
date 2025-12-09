const output = document.getElementById("output");

function show(data) {
    if (typeof data === "object") {
        output.innerHTML = `<pre>${JSON.stringify(data, null, 2)}</pre>`;
    } else {
        output.innerHTML = data;
    }
}

// GET /
document.getElementById("btnMain").onclick = () => {
    fetch("http://localhost:3000/")
        .then(res => res.text())
        .then(html => {
            output.innerHTML = html;
        })
        .catch(err => show({ error: err.toString() }));
};

// GET /status
document.getElementById("btnStatus").onclick = () => {
    fetch("http://localhost:3000/status")
        .then(res => res.json())
        .then(data => show(data))
        .catch(err => show({ error: err.toString() }));
};

// POST /data
document.getElementById("btnSendData").onclick = () => {
    const payload = { name: "Поліна", city: "Київ" };

    fetch("http://localhost:3000/data", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
    })
        .then(res => res.json())
        .then(data => show(data))
        .catch(err => show({ error: err.toString() }));
};
