<script setup lang="ts">
import { onMounted, ref, computed } from 'vue'
import TabelaChamados from '@/components/TabelaChamados.vue'
import { listarChamados } from '@/services/chamadosService'
import type { Chamado } from '@/types/chamado'
import type { StatusChamado } from '@/types/chamado'
import { RotulosStatus } from '@/types/chamado'

// ref() = variável local da tela. Quando o valor muda, a tela se atualiza sozinha.
// No script você usa chamados.value; no template, só chamados.
const chamados = ref<Chamado[]>([])
const carregando = ref(true)
const erro = ref('')
const pesquisa = ref('')
const filtrostatus = ref<StatusChamado | ''>('') // v-model do select de filtro de status

const chamadosFiltrados = computed(() => {
  return chamados.value.filter((chamado) => {
    const titulo = chamado.titulo.toLowerCase()
    const pesquisaLower = pesquisa.value.toLowerCase()
    const statusOk = !filtrostatus.value || chamado.status === filtrostatus.value
    return titulo.includes(pesquisaLower) && statusOk
  })
})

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


  <div class="margin-bottom-base display-flex gap-base"> 
    <input type="text" placeholder="Pesquisar por título..." class="campo-pesquisa" v-model="pesquisa" />
    <select v-model="filtrostatus" class="campo-pesquisa">
      <option value="">Selecione um status</option>
      <option v-for="(rotulo, valor) in RotulosStatus" :key="rotulo" :value="valor">
        {{ rotulo }}
      </option>
    </select>
  </div> 
  <TabelaChamados
    :chamados="chamadosFiltrados"
    :carregando="carregando"
    :erro="erro"
    mensagem-vazia="Nenhum chamado encontrado."
  />
</template>
