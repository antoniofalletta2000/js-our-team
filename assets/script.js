const teamMembers = [
  {
    name: "Marco Bianchi",
    role: "Designer",
    email: "marcobianchi@team.com",
    img: "./assets/img/male1.png"
  },
  {
    name: "Laura Rossi",
    role: "Front-end Developer",
    email: "laurarossi@team.com",
    img: "./assets/img/female1.png"
  },
  {
    name: "Giorgio Verdi",
    role: "Back-end Developer",
    email: "giorgioverdi@team.com",
    img: "./assets/img/male2.png"
  },
  {
    name: "Marta Ipsum",
    role: "SEO Specialist",
    email: "martarossi@team.com",
    img: "./assets/img/female2.png"
  },
  {
    name: "Roberto Lorem",
    role: "SEO Specialist",
    email: "robertolorem@team.com",
    img: "./assets/img/male3.png"
  },
  {
    name: "Daniela Amet",
    role: "Analyst",
    email: "danielaamet@team.com",
    img: "./assets/img/female3.png"
  }
];


/* PASSAGGI DA FARE*/

//creare una costanti per agganciare il nodo html

const rowEl = document.querySelector("div.container .row") //abbiamo agganciato il div class 
// row figlio del div class container
const nomeUser=document.getElementById("nameUser")
const roleUser=document.getElementById("roleUser")
const emailUser=document.getElementById("emailUser")
const fileUser=document.getElementById("fileUser")
const formEl=document.getElementById("form")

function renderMemberCard (member){
  //destrutturiamo l'obj
  const{name,role,img,email}=member
  //variabile per il markup in cui incolleremo quello scritto in html
  const markup =`
    <div class="col">
      <div class="row d-flex bg-dark">
          <div class="col">
              <img src="${img} " class="card-img" alt="...">
          </div>
          <div class="col-md-8 p-3">
              <div class="card-body">
                  <h5 class="card-title text-white">${name}</h5>
                  <p class="card-text text-white">${role}</p>
                  <a class="email">${email}</a>
              </div>
          </div>

      </div>
    </div>
  `
  return markup
}
  
function renderTeam(teamMembers, rowEl){
  //creamo una variabile let vuota
  let cards = ""

  //facciamo un ciclo for sull'array
  for (let i = 0; i < teamMembers.length; i++) {
  const member = teamMembers[i];

  const markup = renderMemberCard(member)
  cards+=markup

   }

   rowEl.innerHTML=cards
}

renderTeam(teamMembers,rowEl)

formEl.addEventListener("submit", (e)=>{
  e.preventDefault()

  const name = nomeUser.value
  const role = roleUser.value
  const email = emailUser.value
  const img = fileUser.value

  const newUser = {
    name,
    role,
    email,
    img
  }

  teamMembers.push(newUser)

  
  renderTeam(teamMembers,rowEl)
  
  
})


