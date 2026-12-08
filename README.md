# Milton Oliveira Júnior · Real Estate Experience

Protótipo funcional da plataforma imobiliária do corretor **Milton Oliveira Júnior — Consultoria Imobiliária · CRECI 6627**.
Primeiro empreendimento cadastrado: **Castanheira Três Três Três** (Cabral Engenharia & Arquitetura), com base exclusiva no book oficial.

> A plataforma pertence ao corretor. Não é um site da construtora e foi estruturada para receber empreendimentos de outras construtoras.

---

## Como abrir (Windows)

1. Descompacte a pasta inteira (não abra direto de dentro do ZIP).
2. Dê dois cliques em **`ABRIR PROJETO.bat`**.
3. O navegador abre em `http://localhost:8333`. Mantenha a janela preta aberta durante a apresentação; feche-a para encerrar.

Funciona **sem internet**: bibliotecas, fontes, imagens e vídeos estão todos na pasta.
Navegadores recomendados: Chrome ou Edge atualizados.

Se o Windows exibir um aviso de segurança na primeira execução, clique em “Mais informações › Executar assim mesmo”.

**Alternativas** (caso o `.bat` não funcione):
- Com Python instalado: abra um terminal na pasta e rode `python -m http.server 8333`, depois acesse `http://localhost:8333`.
- Com Node instalado: `npx serve .`
- Abrir `index.html` diretamente também funciona, mas a textura da implantação na maquete das torres pode não carregar (restrição de segurança do navegador para arquivos locais).

## Atalhos úteis na reunião

| Ação | Como |
|---|---|
| Modo apresentação (tela cheia, capítulos) | botão **Apresentar** ou tecla **P** |
| Avançar / voltar capítulo | **→ / ←** (ou Page Down / Page Up de passadores) |
| Ocultar a barra de capítulos | **H** |
| Sair do modo apresentação | **Esc** |
| Maquetes 3D | arrastar = girar · roda/pinça = zoom · botão direito/2 dedos = mover |

Capítulos do modo apresentação: Abertura → Portfólio → Castanheira 333 → Maquete 3D → Evolução da obra → Lazer → Plantas → Apartamento 3D → Vídeo → Atendimento.

---

## O que foi implementado

**Fase 1 — prioridade máxima**
- Identidade visual proposta: monograma (arco + “M”), paleta petróleo/dourado/off-white/grafite, tipografia editorial (Cormorant + Manrope).
- Página inicial cinematográfica: abertura com monograma animado, cena 3D arquitetônica (Three.js), movimento por mouse e rolagem, retrato, assinatura e os três botões pedidos.
- Portfólio modular (`assets/js/data.js`) com o Castanheira 333 e dois espaços identificados como futuros cadastros.
- Experiência imersiva do Castanheira 333 (identidade bordô/off-white): abertura com cortinas e parallax, localização, lazer em scroll horizontal, maquete 3D, implantação interativa, plantas, apartamento 3D, perfis de comprador, vídeo e chamadas comerciais.
- Maquete 3D conceitual do apartamento (Layout 1): girar, zoom, vistas geral/superior/frontal/lateral/interior, paredes inteiras/cortadas/ocultas, destaque e descrição de cada ambiente.
- Comparador das 4 plantas oficiais: alternar, ampliar, comparar duas lado a lado, diferenças de metragem, finais e orientação solar no pavimento tipo, favorita, compartilhar, “Conhecer esta planta”.
- Modo apresentação presencial.

**Fase 2 — diferenciação**
- Maquete 3D das torres sobre a implantação oficial, com marcadores das áreas comuns nas posições do book, vistas 360°/superior/frontal/lateral/pedestre.
- Simulação ilustrativa da evolução da obra (terreno → finalizado) com linha do tempo.
- Assistente “Encontrar meu imóvel” (9 perguntas, sugestões explicadas, envio do resumo ao WhatsApp com consentimento).
- Estilos de decoração: 4 paletas aplicadas na maquete 3D + espaços para receber imagens produzidas externamente (com briefing pronto).
- Vídeo motion design de 15 s: `assets/video/` (1920×1080 e 1080×1920).
- Três peças 1080×1350: `materiais/pecas/` (PNG + HTML editável).

**Fase 3 — demonstração comercial** (Área do corretor, dados fictícios)
- Painel com indicadores, funil, plantas e empreendimentos mais procurados, pendências.
- Central de oportunidades (funil em 8 etapas, arrastar entre colunas), lista e ficha de contatos.
- Assistente comercial (mensagens, diferenciais, argumentos, FAQ, acompanhamento, redes sociais, roteiro de vídeo).
- Gerador de apresentações personalizadas navegáveis (com assinatura do corretor).
- Biblioteca de materiais e Configurações (WhatsApp, retratos).

## O que é demonstrativo

- **Área do corretor**: sem login real; dados fictícios; alterações ficam só no navegador. Não cadastre clientes reais nesta versão.
- **Assistente de escolha e assistente comercial**: funcionam por **regras e modelos de texto**, não por inteligência artificial (identificado na interface).
- **Decoração**: não há geração de imagens por IA integrada; os espaços aguardam imagens produzidas externamente.
- **Maquetes 3D e evolução da obra**: conceituais e ilustrativas. Sem DWG/BIM/Revit/SketchUp, volumetria, nº de pavimentos, posição das torres e dimensões são aproximados.
- **Plantas mais selecionadas / painel**: base fictícia somada às interações feitas no navegador durante a demonstração.
- **Retrato**: provisório, tratado a partir da foto enviada (recorte e cor, sem alterar o rosto). Os 3 retratos profissionais têm espaço reservado.

## Depende de recursos externos

- **WhatsApp do corretor**: pendente. Cadastre em *Área do corretor › Configurações* (até lá, nenhum botão encaminha a números).
- **Compartilhamento por link** e exportação PDF de apresentações: dependem de hospedagem (hoje: link local + “Imprimir › Salvar como PDF”).
- **Retratos profissionais** e **imagens de decoração**: produção externa (fotógrafo ou ferramenta de geração de imagem).
- **Preços, disponibilidade e condições**: não cadastrados; somente via tabela oficial vigente.

## Estrutura de pastas

```
ABRIR PROJETO.bat            inicializador Windows
index.html                   aplicação (SPA, sem build)
assets/css/app.css           estilos e identidade
assets/js/data.js            DADOS: corretor + empreendimentos (edite aqui)
assets/js/core.js            roteador, modais, contato/WhatsApp, armazenamento
assets/js/views.js           telas públicas
assets/js/admin.js           área do corretor (demonstração)
assets/js/present.js         modo apresentação
assets/js/scene-*.js         cenas 3D (abertura, apartamento, torres)
assets/img/castanheira/      imagens recortadas do book oficial (+ thumbs)
assets/img/milton/           fotos do corretor (original e tratadas)
assets/img/brand/            monograma
assets/video/                vídeos 15 s + pôsteres
assets/models/               modelos 3D conceituais (.glb) e notas
assets/vendor/               Three.js r147, GSAP, ScrollTrigger (locais)
assets/fonts/                fontes locais
materiais/pecas/             peças comerciais (PNG + HTML editável)
ferramentas/servidor-local.ps1  servidor local usado pelo .bat
```

## Como adicionar um empreendimento

Copie o objeto do Castanheira em `RE.developments` (`assets/js/data.js`), troque `id`, textos, imagens (pasta própria em `assets/img/`), plantas e lazer. O portfólio, a página do empreendimento, o comparador, o assistente e os geradores passam a usá-lo. A maquete 3D é específica de cada projeto.

## Como trocar a foto / cadastrar o WhatsApp

- Foto: salve os retratos em `assets/img/milton/` e atualize `photos` em `data.js`.
- WhatsApp: *Área do corretor › Configurações* (salvo no navegador) ou `whatsapp` em `data.js` (vale para todos).

## Melhorias após a contratação

Hospedagem com domínio próprio e link por empreendimento/planta · login seguro e banco de dados (LGPD) · CRM funcional com histórico, lembretes e integração ao WhatsApp Business · cadastro de empreendimentos pelo painel · IA integrada (assistente de escolha conversacional, textos comerciais, decoração com imagem) · retratos profissionais · modelos 3D fiéis a partir de arquivos técnicos da construtora · tour 360° e vídeo renderizado · métricas reais de acesso.

## Observações técnicas

- Testado em Chrome (desktop 1440×900 e mobile 390×844) sem erros de console. O servidor PowerShell não pôde ser executado no ambiente de criação; se falhar, use uma das alternativas acima.
- Respeita “reduzir movimento” do sistema e oferece imagens oficiais quando o dispositivo não suporta WebGL.
- Fonte das informações: book “Castanheira Três Três Três” (Cabral Engenharia & Arquitetura, v07). Imagens identificadas como perspectivas/plantas ilustrativas, como no material original.
