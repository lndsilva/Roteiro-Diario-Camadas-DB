import repository from '../repository/equipamentosRepository.js'

async function listar(nome_equip) {
    if (!nome_equip) {
        const linhas = await repository.buscarPorNome(nome_equip)
        if (linhas.length === 0) {
            return {
                erro: true,
                status: 404,
                mensagem: 'Nenhum equipamento foi encontrado'
            }
        }
        return { dados: linhas }
    }
    const linhas = await repository.buscarTodos()
    return { dados: linhas }
}

async function listarPorId(codEquip) {
    const equipamento = await repository.buscarPorId(codEquip)
    if (!equipamento) {
        return {
            erro: true,
            status: 404,
            mensagem: 'Equipamaneto não encontrado.'
        }
    }
    return { dados: equipamento }

}
async function cadastrar(nome_equip, quantidade, status_equip) {
    if (!nome_equip) {
        return {
            erro: true,
            status: 400,
            mensagem: 'Erro ao cadastrar equipamento.'
        }
    }
    const novoEquipamento = await repository.inserir(nome_equip, quantidade, status_equip)
    return { dados: novoEquipamento }

}

async function alterar(codEquip, nome_equip, quantidade, status_equip) {
    const atualizado = await repository.atualizar(codEquip, nome_equip, quantidade, status_equip)
    if (!atualizado) {
        return {
            erro: true,
            status: 404,
            mensagem: 'Equipamento não encontrado para ser alterado.'
        }
    }
    return {
        dados: {
            codEquip: Number(codEquip),
            nome_equip,
            quantidade,
            status_equip
        }
    }

}

async function excluir(codEquip) {
    const excluido = await repository.deletar(codEquip)
    if (!excluido) {
        return {
            erro: true,
            status: 404,
            mensagem: 'Equipamento não encontrado para ser excluído.'
        }
    }
    return {
        erro: false
    }
}

export default {
    listar,
    listarPorId,
    cadastrar,
    alterar,
    excluir
}