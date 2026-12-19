
function mulai() {
    let angka = 0;

    document.getElementById("akhir").innerText = "";
    document.querySelector("button").disabled = true;

    let interval = setInterval(() => {
        angka += 2;

        document.getElementById("progress").style.width = angka + "%";
        document.getElementById("persen").innerText = angka + "%";

        if (angka >= 100) {
            clearInterval(interval);

            document.getElementById("judul").innerText = "SYSTEM HACKED!";
            document.getElementById("pesan").innerText =
                "SELAMAT! KAMU TERKENA PRANK!";
            document.getElementById("status").innerText =
                "Tenang, ini cuma virus bohongan 😂";

            document.getElementById("akhir").innerText = "HIHU 😈";

            document.querySelector("button").disabled = false;
            document.querySelector("button").innerText = "ULANGI";
            document.getElementById("progress").style.background = "lime";
        }
    }, 100);
}
