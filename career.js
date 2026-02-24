// DASHBOARD REDIRECT
function goDashboard(){
    window.location.href="index.html";
}

/* Resume Download */
document.getElementById("resumeForm")
.addEventListener("submit", function(e){

    e.preventDefault();

    let name=document.getElementById("name").value;
    let email=document.getElementById("email").value;
    let skills=document.getElementById("skills").value;
    let experience=document.getElementById("experience").value;

    let content=
`Resume

Name: ${name}
Email: ${email}
Skills: ${skills}
Experience: ${experience}`;

    let blob=new Blob([content],{type:"text/plain"});
    let link=document.createElement("a");

    link.href=URL.createObjectURL(blob);
    link.download="resume.txt";
    link.click();
});

/* Job Data */
const jobs=[
  {title:"Frontend Developer", category:"tech"},
  {title:"UI/UX Designer", category:"design"},
  {title:"Digital Marketer", category:"marketing"},
  {title:"React Developer", category:"tech"},
  {title:"Graphic Designer", category:"design"}
];

const container=document.getElementById("jobContainer");
const filter=document.getElementById("jobFilter");

function displayJobs(category){
    container.innerHTML="";

    let filtered=category==="all" ? jobs :
    jobs.filter(job=>job.category===category);

    filtered.forEach(job=>{
        let div=document.createElement("div");
        div.classList.add("job-card");
        div.innerHTML=`
          <h3>${job.title}</h3>
          <p>Category: ${job.category}</p>
          <button onclick="alert('Applied Successfully 💜')">Apply</button>
        `;
        container.appendChild(div);
    });
}

displayJobs("all");

filter.addEventListener("change",()=>{
    displayJobs(filter.value);
});

/* Scroll Animation */
const hiddenElements=document.querySelectorAll(".hidden");

const observer=new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
        if(entry.isIntersecting){
            entry.target.classList.add("show");
        }
    });
});

hiddenElements.forEach(el=>observer.observe(el));