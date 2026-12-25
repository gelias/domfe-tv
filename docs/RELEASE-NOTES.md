## Domfe TV 2.3.5 — Windows e Mac Apple Silicon

### Como usar

1. Baixe **Domfe-TV-2.3.5-windows-x64.exe** nos arquivos desta Release.
2. Coloque o executável em uma pasta própria, como `Documentos/Domfe TV`.
3. Dê dois cliques. Não é necessário instalar Python ou Node.js.
4. Na primeira abertura, mantenha a conexão com a internet enquanto o aplicativo prepara a música e o vídeo (aproximadamente 266 MB).
5. Clique em **Iniciar programação**. As próximas execuções funcionam offline.

### macOS — Apple Silicon

1. Baixe **Domfe-TV-2.3.5-mac-arm64.zip** (M1 ou posterior; não serve para Intel).
2. Extraia e mova **Domfe TV.app** para uma pasta própria ou Aplicativos.
3. Abra e aguarde a preparação das mídias; não requer Python ou Node.js.
4. Se o macOS bloquear, confira a origem e o checksum e use **Ajustes do Sistema → Privacidade e Segurança → Abrir Mesmo Assim**. O aplicativo não é assinado nem notarizado pela Apple. Não desative o Gatekeeper.
5. Clique em **Iniciar programação**. Depois da preparação, funciona offline.

### Novidades

- Programação de dezembro de 2026: 18 datas e 22 palestras.
- Retiradas as divulgações encerradas da Palestra Jovem e do galeto.
- Cards mensais compactos e uniformes; maior contraste em Acolhimento e serviço.
- Corrigido o salto de volume no vídeo Evangelho no Lar: ganhos calibrados e diferença de apenas 0,2 LU entre música e vídeo.
- Testes de volume, mute, pausa/retomada e ciclo da playlist incluídos.

### Compatibilidade e observações

- Pacotes para **Windows 10/11 x64** e **macOS Apple Silicon**; requerem conferência da reprodução no computador de destino.
- Executável sem assinatura digital nesta versão; o Windows pode indicar que o aplicativo não é reconhecido.
- Para mover a instalação portátil sem repetir os downloads, copie o `.exe` e a pasta `assets` juntos.
- O arquivo `.sha256` permite conferir a integridade do executável. Os arquivos **Source code** gerados pelo GitHub são destinados a desenvolvimento; para executar, baixe o `.exe` (Windows) ou o ZIP `mac-arm64` (Mac).
