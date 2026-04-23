const API = "http://localhost:5000/api";

async function register(){
  await fetch(API+"/auth/register",{
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body:JSON.stringify({
      email:email.value,
      password:password.value
    })
  });
}

async function login(){
  const res = await fetch(API+"/auth/login",{
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body:JSON.stringify({
      email:email.value,
      password:password.value
    })
  });

  const data = await res.json();
  localStorage.setItem("token",data.token);
}

async function upload(){
  const form = new FormData();
  form.append("title",title.value);
  form.append("file",file.files[0]);

  await fetch(API+"/resources/upload",{
    method:"POST",
    headers:{"auth-token":localStorage.getItem("token")},
    body:form
  });

  load();
}

async function load(){
  const res = await fetch(API+"/resources");
  const data = await res.json();

  list.innerHTML="";
  data.forEach(r=>{
    const li=document.createElement("li");
    li.innerHTML = `<a href="${r.fileUrl}" target="_blank">${r.title}</a>`;
    list.appendChild(li);
  });
}

load();