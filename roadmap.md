# Otimização de performance da Home

# Meta Pixel GS Cartões

- [x] Investigar PageView: substituir trackSingle por track padrão e deduplicar por endereço real; 30 testes passaram e navegador confirmou aceite, âncoras, produto, mesma URL e retorno sem erros. Reclassificação no Gerenciador da Meta deve ser conferida após publicação.

- [x] Desvincular aviso de espera assíncrona e testar tempo, rolagem, navegação, preferências e carrinho em celular/computador (25 testes; navegador em 393px e 1280px)

- [x] Refinar aviso com identidade visual e opções Aceitar, Recusar e Personalizar
- [x] Exigir consentimento explícito mundial e preservar histórico de preferências
- [x] Verificar computadores, celulares e eventos do produto/carrinho/WhatsApp (transporte simulado; biblioteca real carregada)

- [x] Verificar instalações existentes e decidir consentimento
- [x] Instalar Pixel e eventos sem duplicação e sem compras fictícias
- [x] Adicionar consentimento revogável e política de privacidade
- [x] Validar eventos, recusa, retirada e fluxo do carrinho (14 testes; navegador com transporte simulado)
- [x] Explicar teste na Meta e necessidade de republicação
- [x] Recebimento de ViewContent, AddToCart e WhatsAppQuoteClick no domínio publicado confirmado pelo usuário

- [x] Otimizar descoberta e variantes responsivas do hero/LCP
- [x] Criar e aplicar imagens responsivas para mascotes prioritários
- [x] Revisar categorias e logos sem alteração visual
- [x] Otimizar carregamento das fontes usadas
- [x] Reduzir JavaScript inicial com carregamento sob demanda seguro
- [x] Adicionar o ponto de referência semântico principal
- [x] Validar visual, rede, CLS, links, tipos e compilação

# Segunda rodada de otimização da Home

- [x] Auditar LCP, Speed Index, cache, imagens, CSS, JavaScript e fontes
- [x] Versionar assets públicos e alinhar preloads responsivos do hero
- [x] Refinar variantes responsivas de mascotes, categorias e logo
- [x] Remover dependências globais e pacotes de fonte sem uso
- [x] Validar visual, rede, CLS, SEO, acessibilidade, interações, tipos e compilação

# Correção da regressão de performance da Home

- [x] Auditar tarefas longas, módulos iniciais e possíveis refluxos forçados
- [x] Adiar notificações e seções fora da tela sem alterar a aparência
- [x] Evitar leituras diretas de largura da janela e reduzir atualizações dos contadores
- [x] Validar visual, rede, CLS, SEO, interações, tipos, testes e compilação

# Otimização global das páginas de produto

- [x] Auditar galeria, LCP, cache, JavaScript, SEO e acessibilidade do modelo global
- [x] Gerar variantes WebP responsivas para imagens principais e miniaturas
- [x] Limitar prioridade alta e preload à primeira imagem
- [x] Validar galeria, zoom, carrinho, rede, CLS, SEO, tipos, testes e compilação

# Ajustes finais e conservadores de performance

- [x] Restringir cache imutável aos assets efetivamente versionados
- [x] Confirmar pesos, preloads e `font-display` sem alterar tipografia
- [x] Preservar CSS crítico e evitar uma fragmentação com risco de flash visual
- [x] Manter JavaScript funcional sem refatorações de baixo retorno
- [x] Corrigir e validar landmarks, estados e nomes acessíveis
- [x] Validar visual, interações, tipos, testes e compilação

# Catálogo solicitado
- [x] Finalizar conferência das novas tags Hot Stamping.
- [x] Ordenar Cartões: visitas, garantia equivalente, mini agradecimento, mini garantia e demais.
