const API = 'http://localhost:3000/students';
const table = document.getElementById('table');
const search = document.getElementById('search');

async function loadStudents() {
  const res = await fetch(API);
  const data = await res.json();

  const keyword = search.value.toLowerCase();

  table.innerHTML = '';

  data
    .filter(s =>
      `${s.firstName} ${s.lastName}`.toLowerCase().includes(keyword) ||
      s.course.toLowerCase().includes(keyword) ||
      s.yearLevel.toLowerCase().includes(keyword) ||
      s.email.toLowerCase().includes(keyword)
    )
    .forEach(s => {
      const row = `
        <tr>
          <td>${s.firstName} ${s.lastName}</td>
          <td>${s.course}</td>
          <td>${s.yearLevel}</td>
          <td>${s.email}</td>
          <td>
            <span class="student-link" onclick="showProfile(${s.id})">
                 ${s.firstName} ${s.lastName}
             </span>
        </td>
          <td>
            <button onclick="deleteStudent(${s.id})">Delete</button>
          </td>
        </tr>
      `;
      table.innerHTML += row;
    });
}

async function addStudent(){

  const firstName = prompt("First Name")
  const lastName = prompt("Last Name")
  const course = prompt("Course")
  const yearLevel = prompt("Year Level")
  const email = prompt("Email")

  const photoInput = document.createElement("input")
  photoInput.type = "file"
  photoInput.accept = "image/*"
  photoInput.click()

  photoInput.onchange = async () => {

    const file = photoInput.files[0]

    const reader = new FileReader()

    reader.onload = async function(){

      const photo = reader.result

      await fetch(API,{
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify({
          firstName,
          lastName,
          course,
          yearLevel,
          email,
          photo
        })
      })

      loadStudents()
    }

    reader.readAsDataURL(file)
  }
}

async function showProfile(id){

  const res = await fetch(API + "/" + id)
  const s = await res.json()

  document.getElementById("profileName").innerText =
    s.firstName + " " + s.lastName

  document.getElementById("profileCourse").innerText = s.course
  document.getElementById("profileYear").innerText = s.yearLevel
  document.getElementById("profileEmail").innerText = s.email
  document.getElementById("profilePhoto").src = s.photo

  document.getElementById("profileCard").style.display = "flex"
}

function closeProfile(){
  document.getElementById("profileCard").style.display = "none"
}