// Backend de mentira: guarda tudo na memória, então recarregar a página zera os dados.
// Quando a API .NET existir, só este arquivo muda. As telas continuam iguais.
import type { Chamado, NovoChamado, StatusChamado } from '@/types/chamado'

const chamados: Chamado[] = [
  {
    id: 1,
    titulo: 'Acesso ao sistema financeiro',
    categoria: 'Acesso',
    descricao: 'Preciso consultar os relatórios mensais.',
    solicitante: 'Ana Souza',
    criadoEm: '2026-12-18T09:30:00',
    status: 'EmRevisao',
  },
  {
    id: 2,
    titulo: 'Troca de notebook',
    categoria: 'Equipamento',
    descricao: 'O equipamento atual desliga sozinho.',
    solicitante: 'Bruno Lima',
    criadoEm: '2026-12-17T14:10:00',
    status: 'AguardandoAssinatura',
    documentoNome: 'laudo-tecnico.pdf',
  },
  {
    id: 3,
    titulo: 'Segundo monitor',
    categoria: 'Equipamento',
    descricao: 'Gostaria de um monitor extra.',
    solicitante: 'Ana Souza',
    criadoEm: '2026-12-15T11:00:00',
    status: 'Recusado',
    motivoRecusa: 'Sem orçamento neste trimestre.',
  },
]

// Simula o tempo de resposta da rede, para as telas já tratarem o "carregando".
const esperar = () => new Promise((resolve) => setTimeout(resolve, 400))

// Devolve cópias, como uma API faria: a tela não altera o "banco" sem chamar o serviço.
const copiar = (chamado: Chamado): Chamado => ({ ...chamado })

function buscarNoStatus(id: number, esperado: StatusChamado): Chamado {
  const chamado = chamados.find((c) => c.id === id)
  if (!chamado) throw new Error('Chamado não encontrado.')
  if (chamado.status !== esperado) throw new Error('O chamado não está mais nesta etapa.')
  return chamado
}

export async function listarChamados(status?: StatusChamado): Promise<Chamado[]> {
  await esperar()
  return chamados.filter((c) => !status || c.status === status).map(copiar)
}

export async function obterChamado(id: number): Promise<Chamado | undefined> {
  await esperar()
  const chamado = chamados.find((c) => c.id === id)
  return chamado && copiar(chamado)
}

export async function criarChamado(dados: NovoChamado): Promise<Chamado> {
  await esperar()
  const chamado: Chamado = {
    ...dados,
    id: Math.max(0, ...chamados.map((c) => c.id)) + 1,
    criadoEm: new Date().toISOString(),
    status: 'EmRevisao',
  }
  chamados.unshift(chamado)
  return copiar(chamado)
}

// As três funções abaixo já funcionam. Você vai usá-las nas telas do revisor e do gestor.

export async function aprovarChamado(id: number, documentoNome: string): Promise<void> {
  await esperar()
  if (!documentoNome) throw new Error('Anexe o documento de comprovação.')
  const chamado = buscarNoStatus(id, 'EmRevisao')
  chamado.documentoNome = documentoNome
  chamado.status = 'AguardandoAssinatura'
}

export async function recusarChamado(id: number, motivo: string): Promise<void> {
  await esperar()
  if (!motivo.trim()) throw new Error('Informe o motivo da recusa.')
  const chamado = buscarNoStatus(id, 'EmRevisao')
  chamado.motivoRecusa = motivo.trim()
  chamado.status = 'Recusado'
}

export async function assinarChamado(id: number, nomeGestor: string): Promise<void> {
  await esperar()
  if (!nomeGestor.trim()) throw new Error('Informe o nome do gestor.')
  const chamado = buscarNoStatus(id, 'AguardandoAssinatura')
  chamado.assinadoPor = nomeGestor.trim()
  chamado.status = 'Finalizado'
}
