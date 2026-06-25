let professores = [];

let currentProfessorId = null;

function openModal(modalId) {
    document.getElementById(modalId).style.display = 'block';
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

const btAddProfessor = document.getElementById('addProfessor');
btAddProfessor.addEventListener('click', function () {
    currentProfessorId = null;
    document.getElementById('professorForm').reset();
    openModal('professorModal');
})


document.querySelectorAll('.close').forEach(function (closeBtn) {
    closeBtn.addEventListener('click', function () {
        closeModal('professorModal')
    })
})

// Funções para Professores
function renderProfessores() {
    const tbody = document.querySelector("#professoresTable tbody")
    tbody.innerHTML = '';

    fetch('http://localhost:3000/professores')
    .then(response => response.json())
    .then(profs => {
        professores = profs 
        console.log(profs)
        profs.forEach((professor, index) => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${professor.codigo}</td>
                <td>${professor.nomeprofessor}</td>
                <td>${professor.emailprofessor}</td>
                <td> 
                    <button onclick="editProfessor(${professor.codigo})">Editar</button>
                    <button onclick="deleteProfessor(${professor.codigo})">Excluir</button>
                </td>
            `;
            tbody.appendChild(row);
        });

    })
}

/*
function renderTabelaProfessores() {
    const tbody = document.querySelector("#professoresTable tbody");

    tbody.innerHTML = '';

    professores.forEach((professor, index) => {
        const row = document.createElement('tr');

        row.innerHTML = ` 
            <td>${professor.codigo}</td>
            <td>${professor.nomeProfessor}</td>
            <td>${professor.emailProfessor}</td>
            <td> 
                <button onclick="editProfessor(${index})">Editar</button>
                <button onclick="deleteProfessor(${index})">Excluir</button>
            </td>
        `;

        tbody.appendChild(row);
    })
}
*/

function updateProfessor(codigo, nomeprofessor, emailprofessor) {
    let professor = {codigo, nome : nomeprofessor, email : emailprofessor}; 
    //put
    fetch('http://localhost:3000/professores/'+codigo,
        {
            method: 'PUT',
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(professor)
        })
        .then(response => response.json())
        .then(dados => {
            console.log(dados) 
            renderProfessores();
        })
}

// WJKEWJWJIEJIWJE
function editProfessor(id) {
    const professor = professores.find(p => p.codigo == id);
    document.getElementById('codigo').value = professor.codigo;
    document.getElementById('nomeprofessor').value = professor.nomeprofessor;
    document.getElementById('emailprofessor').value = professor.emailprofessor;
    currentProfessorId = id;
    openModal('professorModal')
}


function deleteProfessor(id) {
    if (confirm('Tem certeza que deseja excluir este professor?')) {
        //professores.splice(index, 1);
        fetch('http://localhost:3000/professores/'+id,
            {
                method: 'DELETE', 
                headers: {"Content-Type": "application/json"}
            })
            .then(response => response.json())
            .then(dados => {
                console.log(dados) 
                renderProfessores();
            })
        renderProfessores();
    }
}

/*
function deleteProfessor(index) {
    if (confirm('Tem certeza que deseja excluir este professor?')) {
        professores.splice(index, 1);
        renderProfessores();
    }
}
*/

function addProfessor(codigo, nomeprofessor, emailprofessor) {
    //professores.push({ codigo, nomeProfessor, emailProfessor});

    let professor = {codigo, nome : nomeprofessor, email : emailprofessor}
    console.log(professor)

    fetch('http://localhost:3000/professores',

        {
            method: 'POST', 
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(professor)
        }) 
        .then(response => response.json())
        .then(dados => {
            console.log(dados) 
            renderProfessores();
        })
}

/*
function addProfessor(codigo, nomeProfessor, emailProfessor) {
    let novoCodigo = 1;

    if(professores.length > 0) {
        novoCodigo = Math.max(...professores.map(professor => Number(professor.codigo))) + 1;
    }
    professores.push({ codigo: novoCodigo, nomeProfessor, emailProfessor });

    
    renderProfessores();
}
*/

const professorForm = document.getElementById('professorForm');
professorForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const codigo = document.getElementById('codigo').value;
    const nomeprofessor = document.getElementById('nomeprofessor').value;
    const emailprofessor = document.getElementById('emailprofessor').value;
    // inclusão ou alteração
    if (currentProfessorId !== null) {
        updateProfessor(currentProfessorId, nomeprofessor, emailprofessor)
    } else {
        addProfessor(codigo, nomeprofessor, emailprofessor);
    }
    closeModal('professorModal');
});

renderProfessores();
