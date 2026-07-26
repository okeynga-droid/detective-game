const startBtn = document.getElementById("startBtn");

startBtn.addEventListener("click", function(){

    document.body.innerHTML = `

    <div class="loading">

        <h1>ACCESS GRANTED</h1>

        <p>Decrypting Police Database...</p>

        <div class="bar">
            <div class="progress"></div>
        </div>

    </div>

    `;

    setTimeout(function(){

        window.location.href="case1.html";

    },3000);

});