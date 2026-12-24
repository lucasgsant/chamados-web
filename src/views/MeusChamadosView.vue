<script setup lang="ts">
import { onMounted, ref } from 'vue'
import TabelaChamados from '@/components/TabelaChamados.vue'
import { listarChamados } from '@/services/chamadosService'
import type { Chamado } from '@/types/chamado'

// ref() = variável local da tela. Quando o valor muda, a tela se atualiza sozinha.
// No script você usa chamados.value; no template, só chamados.
const chamados = ref<Chamado[]>([])
const carregando = ref(true)
const erro = ref('')

// onMounted = evento On Ready da tela
onMounted(async () => {
  try {
    chamados.value = await listarChamados()
  } catch {
    erro.value = 'Não foi possível carregar os chamados.'
  } finally {
    carregando.value = false
  }
})
</script>

<template>
  <header class="topo">
    <h1>Chamados</h1>
    <RouterLink to="/chamados/novo" class="botao">Novo chamado</RouterLink>
  </header>

  <TabelaChamados
    :chamados="chamados"
    :carregando="carregando"
    :erro="erro"
    mensagem-vazia="Nenhum chamado encontrado."
  />
</template>
