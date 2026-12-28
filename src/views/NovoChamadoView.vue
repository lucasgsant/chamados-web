<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { criarChamado } from '@/services/chamadosService'
import type { NovoChamado } from '@/types/chamado'

const router = useRouter()

// reactive() serve para um objeto inteiro, como o Record de um Form. Não usa .value.
const form = reactive<NovoChamado>({
  titulo: '',
  categoria: 'Acesso',
  descricao: '',
  solicitante: '',
})

const erro = ref('')
const enviando = ref(false)

async function enviar() {
  erro.value = ''
  if (!form.titulo.trim() || !form.descricao.trim() || !form.solicitante.trim()) {
    erro.value = 'Preencha todos os campos.'
    return
  }

  enviando.value = true
  try {
    const criado = await criarChamado({ ...form })
    await router.push(`/chamados/${criado.id}`) // = Destination
  } catch {
    erro.value = 'Não foi possível criar o chamado. Tente de novo.'
  } finally {
    enviando.value = false
  }
}
</script>

<template>
  <h1>Novo chamado</h1>

  <!-- @submit = On Click do botão Submit. O .prevent evita que o navegador recarregue a página. -->
  <form class="cartao" @submit.prevent="enviar">
    <!-- v-model = propriedade Variable do Input: liga o campo à variável nos dois sentidos -->
    <label>
      Seu nome
      <input v-model="form.solicitante" autocomplete="name" />
    </label>

    <label>
      Título
      <input v-model="form.titulo" maxlength="100" />
    </label>

    <label>
      Categoria
      <select v-model="form.categoria">
        <option>Acesso</option>
        <option>Equipamento</option>
        <option>Sistema</option>
        <option>Outros</option>
      </select>
    </label>

    <label>
      Descrição
      <textarea v-model="form.descricao" rows="5"></textarea>
    </label>

    <p v-if="erro" class="erro" role="alert">{{ erro }}</p>

    <div  class="acoes margin-top-base">
      <button type="submit" class="botao" :disabled="enviando">
        {{ enviando ? 'Enviando...' : 'Enviar chamado' }}
      </button>
      <button type="button" class="botao secundario" @click="router.back()">Voltar</button>
    </div>
  </form>
</template>
