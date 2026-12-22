# Ki-Farma — Documentação do Sistema

## 1. Visão geral

O Ki-Farma é uma plataforma web para gestão de farmácias e serviços relacionados à saúde, com foco em:

- pesquisa e comparação de medicamentos;
- reservas de produtos em farmácias;
- gestão de receitas médicas;
- controlo de stock e inventário;
- faturação e ponto de venda;
- gestão de farmácias e utilizadores;
- dashboards de operação e supervisão administrativa.

A aplicação foi pensada para funcionar em diferentes perfis de acesso, permitindo que cada utilizador veja e utilize apenas as partes do sistema que se relacionam com a sua função.

O projeto está implementado em Next.js com React, TypeScript e Tailwind CSS, e usa um modelo de dados centralizado em contexto para simular fluxos reais de negócio.

---

## 2. Objetivo do sistema

O sistema ajuda a resolver problemas reais do setor farmacêutico, como:

- falta de visibilidade do stock de uma farmácia;
- dificuldade de comparar preços entre diferentes estabelecimentos;
- gestão manual de reservas e receitas;
- pouca organização para faturação e controlo interno;
- ausência de supervisão central para farmácias e administradores.

Em resumo, o Ki-Farma tenta reunir num único sistema a experiência de cliente, da farmácia e da administração.

---

## 3. Como o sistema funciona

### 3.1 Arquitetura geral

A aplicação segue uma estrutura modular:

- Frontend em Next.js
- Componentes reutilizáveis em `src/components`
- Estado global em `src/context/KiFarmaContext.tsx`
- Tipos e modelos em `src/types/index.ts`
- Dados iniciais em `src/data/mockData.ts`
- Lógica de negócio e utilitários em `src/lib`
- Páginas organizadas por roles e módulos em `src/app`

### 3.2 Persistência de dados

O sistema usa LocalStorage para gravar o estado da aplicação no navegador. Isso permite que:

- as alterações feitas no cliente sejam mantidas entre recarregamentos;
- o protótipo funcione sem backend;
- a demonstração de fluxos seja rápida e prática.

Importante: esta abordagem é ideal para demonstrar e validar UX e regras de negócio, mas para produção seria necessário migrar para um backend real com base de dados, autenticação segura e API.

### 3.3 Fluxo principal do produto

O fluxo principal pode ser resumido assim:

1. Cliente pesquisa um medicamento ou farmácia.
2. Consulta disponibilidade, preço, localização e outras informações.
3. Faz uma reserva ou envia uma receita.
4. A farmácia recebe o pedido e valida disponibilidade.
5. O estado da reserva muda entre pendente, em processamento, pronta para levantamento, concluída, rejeitada ou cancelada.
6. O cliente acompanha o processo.
7. A farmácia realiza a gestão de stock, faturação e movimentações.
8. A administração acompanha a rede e valida farmácias, utilizadores e operações.

---

## 4. Funcionalidades principais

### 4.1 Para clientes

Os clientes podem:

- procurar medicamentos por nome ou princípio ativo;
- comparar farmácias por preço e proximidade;
- ver disponibilidade e localização de cada farmácia;
- reservar medicamentos;
- fazer upload de receitas médicas;
- acompanhar o status do pedido;
- consultar produtos e informações relevantes.

### 4.2 Para farmácias

As farmácias podem:

- gerir o stock de medicamentos;
- atualizar preços e quantidade por produto;
- confirmar, rejeitar ou concluir reservas;
- receber e analisar receitas médicas;
- gerir funcionários com diferentes níveis de autorização;
- emitir ou acompanhar faturação;
- controlar movimentações de stock;
- consultar relatórios e indicadores operacionais.

### 4.3 Para administração central

A administração pode:

- validar ou rejeitar farmácias registadas;
- acompanhar a rede de farmácias;
- consultar indicadores regionais e operacionais;
- gerir utilizadores e acessos;
- revisar auditoria e ações do sistema;
- acompanhar o catálogo de medicamentos.

---

## 5. Níveis de acesso e perfis de utilizador

O sistema define os seguintes perfis:

### 5.1 `CLIENT`

Perfil do cliente final.

Permissões típicas:

- procurar medicamentos;
- comparar farmácias;
- criar reservas;
- enviar receitas;
- consultar estado dos pedidos.

Não deve ter acesso às áreas administrativas, de stock da farmácia ou de gestão central.

### 5.2 `PHARMACY_ADMIN`

Perfil de gestor da farmácia.

Permissões típicas:

- controlar operações da farmácia;
- gerir stock;
- confirmar reservas;
- gerir funcionários;
- acompanhar faturação;
- ajustar configuração da farmácia.

### 5.3 `PHARMACIST`

Perfil técnico/assistente farmacêutico.

Permissões típicas:

- validar receitas;
- verificar disponibilidades;
- aprovar medicamentos em receitas;
- analisar ajustes de stock;
- trabalhar na parte clínica e operativa.

### 5.4 `GESTIONARIO`

Perfil de gestão operacional.

Permissões típicas:

- acompanhar operações diárias;
- visualizar relatórios e movimentos de stock;
- apoiar gestão de pessoal;
- monitorizar performance da farmácia.

### 5.5 `ATTENDANT`

Perfil de atendimento ou caixa.

Permissões típicas:

- operar ponto de venda;
- consultar stock;
- fazer vendas e faturação simples;
- apoiar clientes no atendimento.

### 5.6 `SUPER_ADMIN`

Perfil de administrador global.

Permissões típicas:

- visualizar toda a rede;
- supervisionar todas as farmácias;
- aprovar/rejeitar farmácias;
- gerir utilizadores e permissões;
- consultar relatórios de rede;
- controlar lógica global do sistema.

---

## 6. Estrutura das páginas e módulos

A aplicação está organizada em rotas principais.

### 6.1 Página inicial / landing page

Local: `src/app/page.tsx`

Funções:

- apresentar a proposta do sistema;
- explicar o valor do produto;
- dar acesso às áreas do cliente, farmácia e administração;
- introduzir a marca e a proposta de valor.

A landing page é visualmente orientada para marketing e conversão, com destaques de benefícios e navegação principal.

### 6.2 Autenticação e contas

Rotas:

- `/login`
- `/registro`
- `/recuperar-senha`

Estas páginas permitem:

- iniciar sessão com email ou telefone;
- criar conta de cliente;
- resetar palavra-passe;
- acesso às áreas de produto e farmácia.

### 6.3 Área do cliente

O sistema tem um fluxo voltado para o cliente, com páginas dedicadas principalmente ao contexto de compra e acompanhamento.

### 6.4 Área da farmácia

Local: `src/app/pharmacy`

Páginas disponíveis:

- `/pharmacy` — dashboard geral da farmácia
- `/pharmacy/clientes` — gestão de clientes
- `/pharmacy/configuracoes` — configurações da unidade
- `/pharmacy/faturacao` — faturação e emissão de documentos
- `/pharmacy/funcionarios` — gestão de pessoal
- `/pharmacy/medicamentos` — catálogo e produtos da farmácia
- `/pharmacy/ponto-de-venda` — caixa e venda
- `/pharmacy/receitas` — gestão de receitas médicas
- `/pharmacy/relatorios` — indicadores e relatórios
- `/pharmacy/reservas` — reservas e pedidos
- `/pharmacy/stock` — controlo de inventário

Essas páginas reproduzem um ambiente operacional real e são o núcleo do sistema para a farmácia.

### 6.5 Área administrativa

Local: `src/app/admin`

Páginas disponíveis:

- `/admin` — dashboard central
- `/admin/auditoria` — registo de ações e eventos
- `/admin/configuracoes` — configurações do sistema
- `/admin/farmacias` — gestão de farmácias
- `/admin/medicamentos` — catálogo e medicamentos no eco-sistema
- `/admin/reservas` — gestão global de reservas
- `/admin/utilizadores` — gestão de contas e acessos

O painel administrativo centraliza a supervisão da rede e o controlo da operação.

---

## 7. Fluxos de negócio principais

### 7.1 Fluxo de pesquisa e reserva

1. O cliente acessa a área de busca;
2. procura um medicamento;
3. visualiza farmácias com disponibilidade;
4. escolhe uma farmácia;
5. seleciona quantidade e confirma a reserva;
6. a farmácia recebe e valida a solicitação;
7. a reserva muda de estado conforme a operação avança.

### 7.2 Fluxo de receita médica

1. o cliente envia a receita;
2. a farmácia valida o documento;
3. o farmacêutico analisa a prescrição;
4. o sistema pode aprovar medicamentos específicos;
5. a receita passa para o estado concluído ou rejeitado;
6. a farmácia atua sobre o stock conforme a aprovação.

### 7.3 Fluxo de stock

1. a farmácia regista ou ajusta itens no inventário;
2. o sistema guarda o movimento de entrada, saída ou ajuste;
3. a quantidade anterior e nova são registadas;
4. o responsável pode justificar a movimentação;
5. indicadores de stock mínimo e ruptura são monitorizados.

### 7.4 Fluxo de faturação

1. o operador registra venda ou serviço;
2. o sistema define o valor líquido, IVA e total;
3. a fatura pode entrar em estado draft, issued, paid ou cancelled;
4. o pagamento pode ser registrado por diferentes métodos;
5. a farmácia consegue acompanhar o histórico de faturação.

### 7.5 Fluxo de auditoria

Todo o sistema regista logs de ações relevantes, como:

- login;
- alterações de status;
- aprovações e rejeições;
- movimentações de stock;
- alterações de perfil e permissões.

Isso ajuda a manter rastreabilidade e transparência operacional.

---

## 8. Dados e entidades principais

O sistema trabalha com entidades centrais como:

- `User` — utilizador do sistema
- `Pharmacy` — farmácia
- `Medicine` — medicamento principal
- `PharmacyMedicine` — produto disponível na farmácia
- `Reservation` — reserva de medicamentos
- `Prescription` — receita médica
- `Employee` — colaborador da farmácia
- `StockMovement` — movimento de stock
- `Invoice` — faturação
- `AuditLog` — registo de auditoria

Esses modelos estão bem definidos em `src/types/index.ts` e dão a base para toda a lógica de negócio.

---

## 9. Contexto global e gestão de estado

O arquivo principal `src/context/KiFarmaContext.tsx` concentra a lógica de negócio e estado da aplicação.

Funções principais do contexto:

- `switchUser`: troca de utilizador para teste de perfis
- `switchPharmacy`: selecção da farmácia ativa
- `login`: autenticação simulada
- `registerClient`: registo do cliente
- `registerPharmacy`: registo da farmácia
- `updateReservationStatus`: altera estado da reserva
- `updatePrescriptionStatus`: altera status da receita
- `updateMedicineStock`: ajusta o stock
- `savePharmacyMedicine`: grava produto da farmácia
- `saveEmployee`: gestão de funcionários
- `createInvoice`: criação de fatura
- `addToast`: mensagens de feedback ao utilizador
- `resetToDefaults`: repõe dados iniciais

Esse padrão é muito útil para protótipos e produtos em fase de validação, porque centraliza regras e facilita o desenvolvimento.

---

## 10. Componentes visuais e UX

O projeto possui uma interface moderna com:

- cards informativos;
- dashboards com gráficos;
- menus mega-menu;
- modais e caixas de diálogo;
- alerts e toast notifications;
- micro-interações e animações com framer-motion;
- navegação por tabs e filtros.

A estética é focada em clareza e profissionalismo, com aspecto de software SaaS para gestão farmacêutica.

---

## 11. Pontos fortes do sistema

- estrutura clara e fácil de evoluir;
- boa separação entre dashboards por perfil;
- visão completa do negócio farmacêutico;
- interface bem pensada para demonstração;
- componentes reutilizáveis e organização por módulos;
- foco em experiência realista e funcional.

---

## 12. Limitações e cuidados importantes

O sistema está em nível de protótipo/demo e ainda tem algumas limitações:

- não há backend real;
- não há autenticação segura com JWT ou sessão real;
- não há base de dados persistente;
- as regras de negócio continuam parcialmente simuladas;
- as validações e permissões devem ser reforçadas para produção;
- as páginas e fluxos dependem de dados estáticos/mocks.

Para evoluir para produção, seria necessário add:

- API REST ou GraphQL;
- banco de dados (PostgreSQL, MySQL ou similar);
- autenticação com NextAuth ou equivalente;
- upload real de documentos e arquivos;
- regras de permissão mais rígidas;
- testes automatizados;
- deploy em ambiente seguro e escalável.

---

## 13. Como o sistema se comporta em produção em termos de visão de negócio

Em termos de negócio, o Ki-Farma pode ser visto como uma solução de:

- marketplace farmacêutico local;
- gestão interna de farmácias;
- plataforma de distribuição digital de medicamentos;
- painel administrativo para redes de farmácias.

O valor principal está em conectar 3 atores principais:

- cliente (procura e reserva);
- farmácia (valida e entrega);
- administração (controla e supervisa a rede).

---

## 14. Resumo executivo

O Ki-Farma é um sistema bem estruturado, visualmente forte e funcional como MVP de gestão farmacêutica. Ele reúne os módulos essenciais de um negócio de farmácia moderna:

- catálogo de medicamentos;
- stock;
- reservas;
- receitas;
- faturação;
- gestão de farmácias;
- gestão de utilizadores e permissões;
- dashboard e auditoria.

O maior diferencial do projeto é a forma como ele simula um ecossistema real com diferentes níveis de acesso e áreas operacionais bem separadas.

Se o objetivo for transformar este projeto num produto real, o caminho natural é seguir para backend, autenticação real, banco de dados e testes de qualidade.

---

## 15. Estrutura de diretórios relevante

Principais pastas do projeto:

- `src/app` — rotas e páginas
- `src/components` — UI e blocos reutilizáveis
- `src/context` — provider global
- `src/data` — dados iniciais mockados
- `src/lib` — utilitários e regras auxiliares
- `src/types` — tipos TypeScript

---

## 16. Conclusão

O Ki-Farma já apresenta uma base muito boa para um sistema de gestão farmacêutica. Ele tem boa lógica de produto, boa composição visual, organização clara e visão de negócio bem definida.

A principal evolução futura deve ser a transição de um protótipo funcional para um sistema completo com backend real, autenticação segura e dados persistentes.
