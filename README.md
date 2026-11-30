# AeroChat 1.3

Abra **frontend/index.html** depois de extrair o ZIP inteiro.

## Organização

- `frontend/html/`: cabeçalho, interface, carregamento de scripts e jogo incorporado.
- `frontend/css/base/`: 14 partes dos estilos principais, por assunto.
- `frontend/css/componentes/`: estilos de perfil, temas, vidro e player.
- `frontend/js/modulos/`: 26 partes do código, como conexão, chat, chamadas, contas, arquivos, aplicativos e calendário.
- `frontend/js/vendor/`: carregador da biblioteca externa PeerJS.
- `frontend/assets/imagens/`: fundos, perfil, emoticons, aplicativos, interface e ícones SVG.

## Como editar

Edite os arquivos das pastas acima. Depois execute `python organizar.py` na pasta principal para atualizar `frontend/index.html`, `frontend/js/app.js` e `frontend/css/base.css`.

Esses três arquivos já estão prontos no ZIP. A junção do JavaScript preserva a ordem, o escopo e a disponibilidade das funções do código original. As partes são arquivos de manutenção; não são módulos ES independentes. A junção do CSS preserva a ordem dos estilos. Não é necessário instalar pacotes.

O jogo incorporado e os recursos gerados dinamicamente continuam em seu formato original. Os serviços externos seguem dependendo da internet. Não foi criado backend nem alterado o fluxo do site.

Verificação: a concatenação dos arquivos reproduz os arquivos de execução, e todas as referências locais extraídas apontam para arquivos existentes. Não foi realizado teste completo das funções no navegador.
