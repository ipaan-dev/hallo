
let running = false;

function startVirus() {
    if (running) return;
    running = true;

    let progress = 0;
    let seconds = 10;

    const terminal = document.getElementById("terminal");
    const bar = document.getElementById("bar");
    const percent = document.getElementById("percent");
    const countdown = document.getElementById("countdown");
    const popup = document.getElementById("popup");
    const final = document.getElementById("final");
    const button = document.getElementById("start");

    button.disabled = true;
    final.innerText = "";

    const messages = [
        "> SIMULASI: MEMULAI MALWARE...",
        "> SIMULASI: MEMINDAI SISTEM...",
        "> SIMULASI: ANCAMAN PALSU TERDETEKSI!",
        "> SIMULASI: MENGAKTIFKAN HORROR MODE...",
        "> SIMULASI: MENYIAPKAN JUMPSCARE...",
        "> SIMULASI: FILE TETAP AMAN...",
        "> SIMULASI: MENYELESAIKAN PRANK..."
    ];

    let i = 0;

    let logs = setInterval(() => {
        terminal.innerHTML += messages[i % messages.length] + "<br>";
        terminal.scrollTop = terminal.scrollHeight;
        i++;

        if (i % 3 === 0) {
            popup.style.display = "block";
        }
    }, 600);

    let scan = setInterval(() => {
        progress++;

        bar.style.width = progress + "%";
        percent.innerText = progress + "%";

        if (progress >= 100) {
            clearInterval(scan);
            clearInterval(logs);

            popup.style.display = "none";

            let timer = setInterval(() => {
                countdown.innerText = seconds;
                seconds--;

                if (seconds < 0) {
                    clearInterval(timer);

                    document.querySelector(".glitch").innerText =
                        "HAHAHAHA!!!";

                    document.getElementById("warning").innerText =
                        "KAMU TERKENA PRANK!!!";

                    countdown.innerText = "";

                    final.innerText =
                        "anda kurang beruntung 😂☠";

                    terminal.innerHTML =
                        "> SIMULASI SELESAI<br>" +
                        "> TIDAK ADA FILE YANG DIUBAH<br>" +
                        "> KAMU AMAN 😂";

                    button.disabled = false;
                    button.innerText = "COBA LAGI";

                    running = false;
                }
            }, 800);
        }
    }, 100);
}
