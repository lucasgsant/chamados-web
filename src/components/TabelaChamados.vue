<script setup lang="ts">
import StatusBadge from '@/components/StatusBadge.vue'
import type { Chamado } from '@/types/chamado'

defineProps<{
  chamados: Chamado[]
  carregando: boolean
  erro: string
  mensagemVazia: string
  mostrarDocumento?: boolean
}>()
</script>

<template>
  <!-- v-if = widget If -->
  <p v-if="carregando">Carregando...</p>
  <p v-else-if="erro" class="erro" role="alert">{{ erro }}</p>
  <p v-else-if="chamados.length === 0">{{ mensagemVazia }}</p>

  <div v-else class="tabela">
    <table>
      <thead>
        <tr>
          <th>Nº</th>
          <th>Título</th>
          <th>Solicitante</th>
          <th v-if="mostrarDocumento">Documento</th>
          <th>Status</th>
          <th v-if="$slots.acoes">Ações</th>
        </tr>
      </thead>
      <tbody>
        <!-- v-for = widget Table/List. A :key identifica cada linha. -->
        <tr v-for="chamado in chamados" :key="chamado.id">
          <td>{{ chamado.id }}</td>
          <td><RouterLink :to="`/chamados/${chamado.id}`">{{ chamado.titulo }}</RouterLink></td>
          <td>{{ chamado.solicitante }}</td>
          <td class="texto" v-if="mostrarDocumento">{{ chamado.documentoNome }}</td>
          <td><StatusBadge :status="chamado.status" /></td>
          <td v-if="$slots.acoes"><slot name="acoes" :chamado="chamado" /></td>
        </tr>
      </tbody>
    </table>
  </div>
</template>