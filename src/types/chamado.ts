// Equivale às Entities e Static Entities do OutSystems.
// Aqui só descrevem o formato dos dados; não existe banco ainda.

export type StatusChamado = 'EmRevisao' | 'Recusado' | 'AguardandoAssinatura' | 'Finalizado'

export type Categoria = 'Acesso' | 'Equipamento' | 'Sistema' | 'Outros'

export interface Chamado {
  id: number
  titulo: string
  categoria: Categoria
  descricao: string
  solicitante: string
  criadoEm: string
  status: StatusChamado
  // O "?" indica campo opcional: só é preenchido ao longo do fluxo.
  motivoRecusa?: string
  documentoNome?: string
  assinadoPor?: string
}

export const RotulosStatus: Record<StatusChamado, string> = {
  EmRevisao: 'Em revisão',
  Recusado: 'Recusado',
  AguardandoAssinatura: 'Aguardando assinatura',
  Finalizado: 'Finalizado',
}

// O que o formulário envia. O resto (id, status, data) quem define é o "servidor".
export type NovoChamado = Pick<Chamado, 'titulo' | 'categoria' | 'descricao' | 'solicitante'>
