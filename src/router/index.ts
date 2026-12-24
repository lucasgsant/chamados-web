import { createRouter, createWebHistory } from 'vue-router'
import AssinaturaView from '@/views/AssinaturaView.vue'
import DetalheChamadoView from '@/views/DetalheChamadoView.vue'
import MeusChamadosView from '@/views/MeusChamadosView.vue'
import NovoChamadoView from '@/views/NovoChamadoView.vue'
import RevisaoView from '@/views/RevisaoView.vue'

// Cada rota liga uma URL a uma tela.
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', redirect: '/chamados' },
    { path: '/chamados', component: MeusChamadosView },
    { path: '/chamados/novo', component: NovoChamadoView },
    { path: '/chamados/:id', component: DetalheChamadoView, props: true },
    { path: '/revisao', component: RevisaoView },
    { path: '/assinatura', component: AssinaturaView },
  ],
})

export default router
