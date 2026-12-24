<script setup lang="ts">
import { nextTick, onMounted, ref, useTemplateRef } from 'vue'
import TabelaChamados from '@/components/TabelaChamados.vue'
import { aprovarChamado, listarChamados, recusarChamado } from '@/services/chamadosService'
import type { Chamado } from '@/types/chamado'

const chamados = ref<Chamado[]>([])
const carregando = ref(true)
const erro = ref('')

// Chamado e ação escolhidos na tabela. Enquanto for null, o formulário não aparece.
const selecionado = ref<Chamado | null>(null)
const acao = ref<'aprovar' | 'recusar'>('aprovar')
const motivo = ref('')
const arquivo = ref<File>()
const erroAcao = ref('')
const enviando = ref(false)

// Uma modal só para as duas ações: a variável "acao" decide o que aparece nela.
const modal = useTemplateRef<HTMLDialogElement>('modal')

async function carregar() {
  erro.value = ''
  try {
    chamados.value = await listarChamados('EmRevisao')
  } catch {
    erro.value = 'Não foi possível carregar os chamados.'
  } finally {
    carregando.value = false
  }
}

async function abrir(chamado: Chamado, novaAcao: 'aprovar' | 'recusar') {
  selecionado.value = chamado
  acao.value = novaAcao
  motivo.value = ''
  arquivo.value = undefined
  erroAcao.value = ''

  await nextTick() // espera o Vue desenhar o formulário dentro da modal
  modal.value?.showModal()
}

// v-model não funciona em input de arquivo, por isso lemos o arquivo no @change.
function escolherArquivo(evento: Event) {
  arquivo.value = (evento.target as HTMLInputElement).files?.[0]
}

async function confirmar() {
  if (!selecionado.value) return
  const { id } = selecionado.value

  erroAcao.value = ''
  enviando.value = true
  try {
    // O serviço valida o motivo e o documento e devolve a mensagem de erro.
    if (acao.value === 'aprovar') {
      await aprovarChamado(id, arquivo.value?.name ?? '')
    } else {
      await recusarChamado(id, motivo.value)
    }
    modal.value?.close()
    selecionado.value = null
    await carregar() // = Refresh Data
  } catch (e) {
    erroAcao.value = e instanceof Error ? e.message : 'Não foi possível concluir a ação.'
  } finally {
    enviando.value = false
  }
}

onMounted(carregar)
</script>

<template>
  <h1>Fila de revisão</h1>

  <TabelaChamados
    :chamados="chamados"
    :carregando="carregando"
    :erro="erro"
    mensagem-vazia="Nenhum chamado em revisão."
  >
    <template #acoes="{ chamado }">
      <div class="acoes">
        <button type="button" class="botao" :disabled="enviando" @click="abrir(chamado, 'aprovar')">Aprovar</button>
        <button type="button" class="botao perigo" :disabled="enviando" @click="abrir(chamado, 'recusar')">Recusar</button>
      </div>
    </template>
  </TabelaChamados>

  <!-- @cancel = tecla Esc: não fecha durante o envio. @close = a modal fechou, por qualquer caminho. -->
  <dialog
    ref="modal"
    aria-labelledby="titulo-modal"
    @cancel="enviando && $event.preventDefault()"
    @close="selecionado = null"
  >
    <!-- O v-if recria o formulário a cada abertura, o que limpa o campo de arquivo. -->
    <form v-if="selecionado" @submit.prevent="confirmar">
      <h2 id="titulo-modal">{{ acao === 'aprovar' ? 'Aprovar' : 'Recusar' }} chamado nº {{ selecionado.id }}</h2>
      <div>{{ selecionado.titulo }}</div>

      <label v-if="acao === 'aprovar'">
        Documento de comprovação
        <input type="file" :disabled="enviando" @change="escolherArquivo" />
      </label>
      <label v-else>
        Motivo da recusa
        <textarea v-model="motivo" rows="3" :disabled="enviando"></textarea>
      </label>

      <p v-if="erroAcao" class="erro" role="alert">{{ erroAcao }}</p>

      <div class="acoes">
        <button type="button" class="botao secundario" :disabled="enviando" @click="modal?.close()">Cancelar</button>
        <button class="botao" :class="{ perigo: acao === 'recusar' }" :disabled="enviando">
          {{ enviando ? 'Enviando...' : acao === 'aprovar' ? 'Confirmar aprovação' : 'Confirmar recusa' }}
        </button>
      </div>
    </form>
  </dialog>
</template>
