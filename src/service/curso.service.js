import cursoRepository from "../repository/curso.repository.js";

async function createCursoService(novoCurso) {
    const cursoSalvo = await cursoRepository.createCursoRepository(novoCurso);

    if (!cursoSalvo) {
        throw new Error("Erro ao criar novo curso!");
    }

    return cursoSalvo;
}
async function readAllCursoService() {
    const cursos = await cursoRepository.readAllCursoRepository();
    
    return cursos;
}

async function updateCursoService(id, cursoAtualizado) {
    const cursoRetorno = await cursoRepository.
    updateCursoRepository(id, cursoAtualizado);

    if (!cursoRetorno) {
        throw new Error("Erro ao atualizar curso!");
    }
    return cursoRetorno;
}

async function deleteCursoService(id) {
    const mensagemRetorno = await cursoRepository.deleteCursoRepository(id);

    if (!mensagemRetorno) {
        throw new Error("Erro ao deletar curso!");
    }
    return mensagemRetorno;
}

export default {
    createCursoService,
    readAllCursoService,
    updateCursoService,
    deleteCursoService
}