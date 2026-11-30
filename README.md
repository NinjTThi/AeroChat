# Atualizador do AeroChat

O Claude continua trabalhando no HTML completo. Este programa transforma cada nova versão nos arquivos organizados do site.

## Primeira vez

1. Extraia o ZIP inteiro. Ele já inclui o último HTML enviado e o frontend gerado.
2. Abra esta pasta no VS Code (a pasta que contém `atualizar_site.py`).
3. Tenha Python 3 instalado. Não é necessário instalar bibliotecas.

## Quando o Claude entregar uma versão nova

1. Substitua `entrada/site.html` pelo HTML completo novo. Mantenha esse nome.
2. Dê dois cliques em `ATUALIZAR.bat`, ou execute no terminal do VS Code:

```powershell
python atualizar_site.py
```

Também pode usar Ctrl+Shift+B no VS Code, ou importar um HTML de outro caminho:

```powershell
python atualizar_site.py "C:\Users\SeuNome\Downloads\AeroChat_novo.html"
```

3. Abra `frontend/index.html` e confira o site.
4. Em Controle do Código-Fonte, revise as mudanças, faça o commit e use Push/Sincronizar Alterações. O programa não executa comandos Git nem publica sozinho.

## O que é atualizado

- `frontend/index.html`: página pronta para abrir ou hospedar.
- `frontend/html/`: partes do HTML para manutenção.
- `frontend/css/`: folhas de estilo e suas partes por seção.
- `frontend/js/`: scripts prontos e suas partes por seção.
- `frontend/assets/imagens/`: imagens exportadas com nomes derivados do conteúdo.
- `frontend/organizacao.json`: ordem de montagem e lista dos arquivos gerados.

Os scripts prontos mantêm o mesmo conteúdo, ordem de execução e escopo do HTML importado. As partes em `js/partes` são trechos para manutenção, não módulos ES independentes. Imagens incorporadas ao JavaScript e à interface continuam incorporadas quando necessário para preservar perfis, mensagens e jogos; cópias são exportadas para consulta. A extração não reescreve dependências externas nem transforma serviços em backend.

## Backup e edições manuais

Antes de atualizar, uma cópia ZIP do frontend anterior é salva em `backups/`. Essa pasta fica fora do Git. Para restaurar, extraia o backup sobre a pasta do projeto.

A importação substitui arquivos gerados. Se você editar as partes manualmente e quiser apenas juntá-las, execute:

```powershell
python atualizar_site.py --recompor
```

Uma nova importação do Claude substitui essas edições manuais: faça as alterações no HTML completo para mantê-las nas próximas importações. Arquivos antigos e arquivos particulares não são apagados automaticamente; os antigos que deixam de ser usados podem permanecer na pasta.

## Usar no repositório atual

Copie os arquivos deste pacote para a raiz do projeto AeroChat já aberto no VS Code, mantendo a pasta Git existente. Na primeira atualização, o programa fará backup do frontend existente. Não é preciso criar outro repositório.

O site já gerado fica em `frontend/`. Use essa pasta como diretório público na hospedagem.

## Limites da conferência

Cada importação confere se é possível reconstruir o código original a partir dos arquivos extraídos. Isso detecta perda de conteúdo na separação, mas não corrige erros trazidos pelo HTML do Claude nem substitui testes de chamadas, câmera, jogos e conexão no navegador. HTMLs com imagens ou arquivos externos locais também precisam desses arquivos junto ao site; este pacote foi preparado para o HTML completo anexado.
