import * as model from '../models/agendamentos.model.js'

export async function listar() {

    const documentos = await model.buscarTodas();
    return documentos;

}

export async function buscarPorId(id) {

    const documento = await model.buscarPorId(id);
    return documento;

}

export async function listarHorarios(profissionalId) {

    const horarios = await model.buscarPorProfissional(profissionalId);
    return horarios;

}

export async function criar(dados) {

    const conflito = await model.buscarConflito(
        dados.profissionalId,
        dados.dataHora
    );

    if (conflito) {

        return {
            erro: "Esse horário já está ocupado."
        };

    }

    const novoAgendamento = await model.criar(dados);

    return novoAgendamento;

}

export async function atualizar(id, dados) {

    const agendamento = await model.buscarPorId(id);

    if (!agendamento) {

        return null;

    }

    const conflito = await model.buscarConflitoAtualizacao(
        dados.profissionalId,
        dados.dataHora,
        id
    );

    if (conflito) {

        return {
            erro: "Horário indisponível."
        };

    }

    await model.atualizar(id, dados);

    return await model.buscarPorId(id);

}

export async function excluir(id) {

    const agendamento = await model.buscarPorId(id);

    if (!agendamento) {

        return null;

    }

    const dataAgendamento = new Date(
        agendamento.dataHora
    );

    const agora = new Date();

    const diferencaHoras =
        (dataAgendamento - agora) / (1000 * 60 * 60);

    if (diferencaHoras < 24) {

        return {
            erro: "Cancelamento permitido apenas com 24 horas de antecedência."
        };

    }

    await model.excluir(id);

    return true;

}