let cursos = [];

let currentCursoId = null;

function openModal(modalId) {
    document.getElementById(modalId).style.display = 'block';
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

const btAddCurso = document.getElementById('addCurso');
btAddCurso.addEventListener('click', function () {
    currentCursoId = null;
    document.getElementById('cursoForm').reset();
    openModal('cursoModal');
})


document.querySelectorAll('.close').forEach(function (closeBtn) {
    closeBtn.addEventListener('click', function () {
        closeModal('cursoModal')
    })
})

// Funções para Cursos
function renderCursos() {
    const tbody = document.querySelector("#cursosTable tbody")
    tbody.innerHTML = '';

    fetch('http://localhost:3000/cursos')
    .then(response => response.json())
    .then(dadosCurso => {
        cursos = dadosCurso
        console.log(dadosCurso)
        dadosCurso.forEach((curso, index) => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${curso.codigo}</td>
                <td>${curso.nomecurso}</td>
                <td>${curso.sigla}</td>
                <td>${curso.descricao}</td>
                <td>${curso.coordenador}</td>
                <td> 
                    <button onclick="editCurso(${curso.codigo})">Editar</button>
                    <button onclick="deleteCurso(${curso.codigo})">Excluir</button>
                </td>
            `;
            tbody.appendChild(row);
        });

    })
}

/*
function renderTabelaCursos() {
    const tbody = document.querySelector("#cursosTable tbody")
    
    tbody.innerHTML = '';

    cursos.forEach((curso, index) => {
        const row = document.createElement('tr');

        row.innerHTML = ` 
            <td>${curso.codigo}</td>
            <td>${curso.nomeCurso}</td>
            <td>${curso.sigla}</td>
            <td>${curso.descricao}</td>
            <td>${curso.coordenador}</td>
            <td> 
                <button onclick="editCurso(${index})">Editar</button>
                <button onclick="deleteCurso(${index})">Excluir</button>
            </td>
        `;

        tbody.appendChild(row);
    })
}
*/

function updateCurso(codigo, nomecurso, sigla, descricao, coordenador) {
    let curso = {codigo, nome : nomecurso, sigla, descricao, id_coordenador : coordenador}; 
    //put
    fetch('http://localhost:3000/cursos/'+codigo,
        {
            method: 'PUT',
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(curso)
        })
        .then(response => response.json())
        .then(dados => {
            console.log(dados) 
            renderCursos();
        })
}

// WJKEWJWJIEJIWJE
function editCurso(id) {
    const curso = cursos.find(c => c.codigo == id);
    document.getElementById('codigo').value = curso.codigo;
    document.getElementById('nomecurso').value = curso.nomecurso;
    document.getElementById('sigla').value = curso.sigla;
    document.getElementById('descricao').value = curso.descricao;
    document.getElementById('coordenador').value = curso.coordenador;
    currentCursoId = id;
    openModal('cursoModal')
}


function deleteCurso(id) {
    if (confirm('Tem certeza que deseja excluir este curso?')) {
        //cursos.splice(index, 1);
        fetch('http://localhost:3000/cursos/'+ id,
            {
                method: 'DELETE', 
                headers: {"Content-Type": "application/json"}
            })
            .then(response => response.json())
            .then(dados => {
                console.log(dados) 
                renderCursos();
            })
        renderCursos();
    }
}

/*
function deleteCurso(index) {
    if (confirm('Tem certeza que deseja excluir este curso?')) {
        cursos.splice(index, 1);
        renderTabelaCursos();
    }
}
*/

function addCurso(codigo, nomecurso, sigla, descricao, coordenador) {
    //cursos.push({ codigo, nomeCurso, sigla, descricao, coordenador });

    let curso = {codigo, nome : nomecurso, sigla, descricao, id_coordenador : coordenador}
    console.log(curso)

    fetch('http://localhost:3000/cursos',

        {
            method: 'POST', 
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(curso)
        }) 
        .then(response => response.json())
        .then(dados => {
            console.log(dados) 
            renderCursos();
        })
}

/*
function addCurso(codigo, nomeCurso, sigla, descricao, coordenador) {
    let novoCodigo = 1;

    if(cursos.length > 0) {
        novoCodigo = Math.max(...cursos.map(curso => Number(curso.codigo))) + 1;
    }

    cursos.push({ codigo: novoCodigo, nomeCurso, sigla, descricao, coordenador });


    renderTabelaCursos();
}
*/

const cursoForm = document.getElementById('cursoForm');
cursoForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const codigo = document.getElementById('codigo').value;
    const nomecurso = document.getElementById('nomecurso').value;
    const sigla = document.getElementById('sigla').value;
    const descricao = document.getElementById('descricao').value;
    const coordenador = document.getElementById('coordenador').value;
    // inclusão ou alteração
    if (currentCursoId !== null) {
        updateCurso(currentCursoId, nomecurso, sigla, descricao, coordenador)
    } else {
        addCurso(codigo, nomecurso, sigla, descricao, coordenador);
    }
    closeModal('cursoModal');
});

renderCursos();