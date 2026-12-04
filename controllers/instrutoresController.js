import service from '../services/instrutoresService.js'

async function listar(req, res) {
    try {
        const { nome_inst } = req.body
        const resultado = await service.listar(nome_inst)

        if (resultado.erro) {
            return res.status(resultado.status).json({
                mensagem: resultado.mensagem
            })
        }
        res.json(resultado.dados)

    } catch (error) {
        return res.status(500).json({
            mensagem: 'Erro ao buscar instrutores no banco de dados'
        })
    }

}

async function listarPorId(req, res) {
    try {
        const { codInst } = req.params
        const resultado = await service.listarPorId(codInst)

        if (resultado.erro) {
            return res.status(resultado.status).json({
                mensagem: resultado.mensagem
            })
        }
        res.json(resultado.dados)

    } catch (error) {
        return res.status(500).json({
            mensagem: 'Erro ao buscar instrutores no banco de dados'
        })

    }
}
async function cadastrar(req, res) {
    try {
        const { nome_inst, especialidade, telefone } = req.body
        const resultado = await service.cadastrar(nome_inst, especialidade, telefone)

        if (resultado.erro) {
            return res.status(resultado.status).json({
                mensagem: resultado.mensagem
            })
        }
        res.status(201).json({
            mensagem: 'Instrutores cadastrados com sucesso.',
            instrutores: resultado.dados
        })

    } catch (error) {
        return res.status(500).json({
            mensagem: 'Erro ao cadastrar instrutores no banco de dados'
        })
    }
}

async function alterar(req, res) {
    try {
        const { codInst } = req.params
        const { nome_inst, especialidade, telefone } = req.body
        const resultado = await service.alterar(codInst, nome_inst, especialidade, telefone)

        if (resultado.erro) {
            return res.status(resultado.status).json({
                mensagem: resultado.mensagem
            })
        }
        res.status(201).json({
            mensagem: 'Instrutores cadastrados com sucesso.',
            instrutores: resultado.dados
        })

    } catch (error) {
        return res.status(500).json({
            mensagem: 'Erro ao alterar instrutores no banco de dados'
        })
    }
}

async function excluir(req, res) {
    try {
        const { codInst } = req.params
        const resultado = await service.excluir(codInst)

        if (resultado.erro) {
            return res.status(resultado.status).json({
                mensagem: resultado.mensagem
            })
        }
        res.json({
            mensagem: 'Instrutor excluído com sucesso.'
        })

    } catch (error) {
        return res.status(500).json({
            mensagem: 'Erro ao exclir instrutores no banco de dados'
        })
    }

}

export default {
    listar,
    listarPorId,
    cadastrar,
    alterar,
    excluir

}
