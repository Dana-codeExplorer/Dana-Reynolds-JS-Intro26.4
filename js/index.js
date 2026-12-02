const today = new Date();
const thisYear = today.getFullYear();
const footer = document.createElement('footer');
const copyright = document.createElement('p');
const name = 'Dana Reynolds';
copyright.innerHTML = `&copy; ${thisYear} ${name} Portfolio. All rights reserved.`;
footer.style.color = 'var(--primary-color)';
footer.appendChild(copyright);
const scriptTag = document.querySelector("script[src='js/index.js']");
scriptTag.before(footer);

//skills section********
const skillsSection = document.getElementById('skills-section');
const skillsList = skillsSection.querySelector('ul');
skillsList.setAttribute('id', 'skills-list');
let skills = [
  'HTML','CSS','JavaScript','Express','EJS','Node.js', 'Axios', 'Postman',  'Excel','PowerPoint',
];

for (let i = 0; i < skills.length; i++) {
  const skill = document.createElement('li');
  skill.innerText = skills[i];
  skill.style.backgroundColor =
    i % 2 == 0 ? 'var(--form-background-color)' : 'var(--main-background-color)';
  skill.setAttribute('class', 'skill');
  skillsList.appendChild(skill);
}

//new messages section
const messageForm = document.querySelector('form[name="leave_message"]');
// console.log(messageForm);
const messageSection = document.getElementById('messages');
const messageList = messageSection.querySelector('ul#messages-list');

// hides message box on download-initially
messageSection.style.display ='none';

messageForm.addEventListener('submit', function (event) {
  event.preventDefault();

  const usersName = event.target.usersName.value;
  // console.log(usersName);
  const usersEmail = event.target.usersEmail.value;
  //console.log(usersEmail);
  const usersMessage = event.target.usersMessage.value;
  // console.log(usersMessage);

// ************************************
  // const messageSection = document.getElementById('messages');
  // const messageList = messageSection.querySelector('ul#messages-list');

  const newMessage = document.createElement('li');
  newMessage.setAttribute('class', 'new-message');
  newMessage.innerHTML = `<a href="mailto:${usersEmail}" class="users-name">${usersName} </a><br><span class="users-message">${usersMessage}</span>`;

  // set up edit button
  const editButton = document.createElement('button');
  editButton.innerText = 'edit';
  editButton.setAttribute('type', 'button');
  editButton.setAttribute('class', 'button');

  editButton.addEventListener('click', function () {
    const entry = editButton.parentNode;
    const span = entry.querySelector('span.users-message');
    
    if(editButton.innerText === 'edit'){  
      const input = document.createElement('input');
      input.type = 'text';
      input.value = span.innerText;
      entry.replaceChild(input, span);
      editButton.innerText = 'save';
    }else{
      const input = entry.querySelector('input');
      const newSpan = document.createElement('span');
      newSpan.setAttribute('class', 'users-message');
      newSpan.innerText = input.value;
      entry.replaceChild(newSpan, input);
      editButton.innerText = 'edit';
    }
  });
    // set up remove button
  const removeButton = document.createElement('button');
  removeButton.innerText = 'remove';
  removeButton.setAttribute('type', 'button');
  removeButton.setAttribute('class', 'button');
  
  removeButton.addEventListener('click', function () {
    const entry = removeButton.parentNode;
    entry.remove();

    if (messageList.children.length === 0) {
      messageSection.style.display = 'none';
    }
  });
  newMessage.appendChild(editButton);
  newMessage.appendChild(removeButton);
  messageList.appendChild(newMessage);

  messageSection.style.display = 'block';

  messageForm.reset();
});


// Projects section**********//
async function getRepositories(){
  try{
    const url = 'https://api.github.com/users/Dana-codeExplorer/repos';
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error('Failed to fetch repositories');
    }
    const repositories = await response.json();
    const projectSection = document.getElementById('Projects');
    const projectList = projectSection.querySelector('ul');
    projectList.setAttribute('id', 'project-list');

    for (let i = 0; i < repositories.length; i++) {
      // create <li> tag
      const project = document.createElement('li');
      project.setAttribute('class', 'project');
    //  create <a> tag
      const projectLink = document.createElement('a');
      projectLink.setAttribute('href', repositories[i].html_url);
      projectLink.setAttribute('target', '_blank');
      projectLink.setAttribute('rel', 'noopener noreferrer');

      const description = repositories[i].description ? repositories[i].description : 'No description available';
      const pushedDate = repositories[i].pushed_at ? new Date(repositories[i].pushed_at).toLocaleDateString() : 'Unknown date';
      const htmlUrl = repositories[i].html_url ? repositories[i].html_url: 'No url available';
      project.innerText = `${repositories[i].name} :( pushed${pushedDate})\n Description:${description}\n URL: ${htmlUrl}`;
      // append stuff
      projectList.appendChild(projectLink);//moves <a> inside <ul>
      projectLink.appendChild(project); //moves  <li> inside <a>
    }
  }
  catch(error){
    console.error('Fetch error', error);
  }
}
getRepositories();
  
  
  // *****hamburger menu**
  const hamburgerBtn = document.querySelector('.hamburger')
  const navbar = document.querySelector('.nav')
  hamburgerBtn.addEventListener('click', () => {
    const isActive = navbar.classList.toggle('active');
    hamburgerBtn.setAttribute('aria-expanded', isActive);
    hamburgerBtn.textContent = isActive ? '❌' : '☰';
   })