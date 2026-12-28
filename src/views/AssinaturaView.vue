<script setup lang="ts">
import { onMounted, ref, useTemplateRef } from 'vue'
import TabelaChamados from '@/components/TabelaChamados.vue'
import ModalAcoes from '@/components/ModalAcoes.vue'
import { assinarChamado, listarChamados } from '@/services/chamadosService'
import type { Chamado } from '@/types/chamado'

const chamados = ref<Chamado[]>([])
const carregando = ref(true)
const enviando = ref(false)
const erro = ref('') // erro ao carregar a lista
const erroAcao = ref('') // erro ao assinar, mostrado dentro da modal

const modal = useTemplateRef<InstanceType<typeof ModalAcoes>>('modal')
const selecionado = ref<Chamado | null>(null)
const nomeGestor = ref('') // Nome do gestor que assina o chamado

function abrirModal(chamado: Chamado) {
  selecionado.value = chamado
  nomeGestor.value = ''
  erroAcao.value = ''
  modal.value?.showModal()
}

function fecharModal() {
  modal.value?.close()
  selecionado.value = null
}

async function carregar() {
  erro.value = ''
  try {
    chamados.value = await listarChamados('AguardandoAssinatura')
  } catch {
    erro.value = 'Não foi possível carregar os chamados.'
  } finally {
    carregando.value = false
  }
}

async function confirmar() {
  if (!selecionado.value) return
  const { id } = selecionado.value

  erroAcao.value = ''
  enviando.value = true
  try {
    await assinarChamado(id, nomeGestor.value)
    fecharModal()
    await carregar()
  } catch (e) {
    erroAcao.value = e instanceof Error ? e.message : 'Não foi possível assinar o chamado.'
  } finally {
    enviando.value = false
  }
}

onMounted(carregar)
</script>

<template>
  <header class="topo">
    <h1>Aguardando assinatura</h1>
  </header>

  <TabelaChamados
    :chamados="chamados"
    :carregando="carregando"
    :erro="erro"
    mensagem-vazia="Nenhum chamado aguardando assinatura."
    mostrar-documento
  >
    <template #acoes="{ chamado }">
      <button type="button" class="botao" :disabled="enviando" @click="abrirModal(chamado)">Assinar</button>
    </template>
  </TabelaChamados>


  <ModalAcoes
    ref="modal"
    titulo="Assinar chamado"
    texto-confirmar="Confirmar assinatura"
    :erro="erroAcao"
    :enviando="enviando"
    @confirmar="confirmar"
    @fechou="fecharModal"
  > 

  <template #conteudo>
    <p>Chamado nº {{ selecionado?.id }}: {{ selecionado?.titulo }}</p>
    <label>
      Nome do gestor
      <input v-model="nomeGestor" type="text" :disabled="enviando" />
    </label>  
  </template>
  </ModalAcoes>

  <!-- @cancel = tecla Esc: não fecha durante o envio. @close = a modal fechou, por qualquer caminho. -->
  <dialog
    ref="modal"
    aria-labelledby="titulo-modal"
    @cancel="enviando && $event.preventDefault()"
    @close="selecionado = null"
  >
    <form @submit.prevent="confirmar">
      <h2 id="titulo-modal">Assinar chamado nº {{ selecionado?.id }}</h2>
      <div>{{ selecionado?.titulo }}</div>

      <label>
        Nome do gestor
        <input v-model="nomeGestor" type="text" :disabled="enviando" />
      </label>

      <p v-if="erroAcao" class="erro" role="alert">{{ erroAcao }}</p>

      <div class="acoes">
        <button type="button" class="botao secundario" :disabled="enviando" @click="fecharModal">Cancelar</button>
        <button type="submit" class="botao" :disabled="enviando">{{ enviando ? 'Enviando...' : 'Confirmar assinatura' }}</button>
      </div>
    </form>
  </dialog>
</template>
