let data;
let step = 1;

let selectedService = "";
let selectedMaster = "";
let selectedDate = "";
let selectedTime = "";

fetch("api.json")
    .then(r => r.json())
    .then(d => data = d);

function openBooking(){
    document.getElementById("modal").style.display="flex";
    step=1;
    renderStep();
}

function closeModal(){
    document.getElementById("modal").style.display="none";
}

function setTitle(text){
    document.getElementById("stepTitle").innerHTML =
        `<div class="step-title">${text}</div>`;
}

function renderStep(){
    let box=document.getElementById("stepContent");
    box.innerHTML="";

    if(step===1){
        setTitle("Выберите услугу");

        data.services.forEach(s=>{
            let div=document.createElement("div");
            div.className="card-btn";
            div.innerText=s.name;

            div.onclick=()=>{
                selectedService=s.name;
                step++;
                renderStep();
            };

            box.appendChild(div);
        });
    }

    if(step===2){
        setTitle("Выберите мастера");

        data.masters.forEach(m=>{
            let div=document.createElement("div");
            div.className="card-btn master";

            div.innerHTML=`
        <img src="${m.avatar}">
        <div>
          <b>${m.name}</b><br>
          <small>${m.phone}</small>
        </div>
      `;

            div.onclick=()=>{
                selectedMaster=m.name;
                step++;
                renderStep();
            };

            box.appendChild(div);
        });
    }

    if(step===3){
        setTitle("Выберите дату");

        let select=document.createElement("select");
        let today=new Date();

        for(let i=0;i<7;i++){
            let d=new Date();
            d.setDate(today.getDate()+i);

            let opt=document.createElement("option");
            opt.value=d.toISOString().split("T")[0];
            opt.textContent=d.toLocaleDateString("ru-RU");

            select.appendChild(opt);
        }

        let btn=document.createElement("button");
        btn.innerText="Далее";

        btn.onclick=()=>{
            selectedDate=select.value;
            step++;
            renderStep();
        };

        box.appendChild(select);
        box.appendChild(btn);
    }

    if(step===4){
        setTitle("Выберите время");

        data.times.forEach(t=>{
            let div=document.createElement("div");
            div.className="card-btn";
            div.innerText=t;

            div.onclick=()=>{
                selectedTime=t;
                step++;
                renderStep();
            };

            box.appendChild(div);
        });
    }

    if(step===5){
        setTitle("Данные клиента");

        box.innerHTML=`
      <input id="name" placeholder="Ваше имя">
      <input id="phone" placeholder="Телефон">
      <button onclick="saveBooking()">Подтвердить</button>
    `;
    }
}

function saveBooking(){
    let name=document.getElementById("name").value;
    let phone=document.getElementById("phone").value;

    let booking={
        id:Date.now(),
        service:selectedService,
        master:selectedMaster,
        date:selectedDate,
        time:selectedTime,
        name,
        phone
    };

    let all=JSON.parse(localStorage.getItem("bookings"))||[];
    all.push(booking);

    localStorage.setItem("bookings",JSON.stringify(all));

    closeModal();
    alert("Запись создана!");
}

function showBookings(){
    document.getElementById("home").style.display="none";
    document.getElementById("myBookings").style.display="block";

    let box=document.getElementById("bookingsList");
    box.innerHTML="";

    let all=JSON.parse(localStorage.getItem("bookings"))||[];

    if(all.length===0){
        box.innerHTML="<p>Нет записей</p>";
        return;
    }

    all.forEach(b=>{
        let div=document.createElement("div");
        div.className="card";

        div.innerHTML=`
      <b>${b.service}</b><br>
      👩‍💼 ${b.master}<br>
      📅 ${b.date} ⏰ ${b.time}<br>
      👤 ${b.name} ${b.phone}<br>
      <button onclick="cancelBooking(${b.id})">Отменить</button>
    `;

        box.appendChild(div);
    });
}

function cancelBooking(id){
    let all=JSON.parse(localStorage.getItem("bookings"))||[];
    all=all.filter(b=>b.id!==id);

    localStorage.setItem("bookings",JSON.stringify(all));
    showBookings();
}

function goHome(){
    document.getElementById("home").style.display="block";
    document.getElementById("myBookings").style.display="none";
}