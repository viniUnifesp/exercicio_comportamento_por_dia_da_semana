# Exercício - Comportamento por Dia da Semana

- Lucas de Oliveira Kwok - 163919
- Vinicius Henrique Dos Santos - 178163

## Estrutura da solução

- dayStrategies.ts: contém a interface DayStrategy, as estratégias concretas para cada dia da semana, a estratégia de fallback e a função runDayBehavior.

- A solução utiliza o padrão Strategy, pois cada dia da semana possui um objeto próprio responsável por executar seu comportamento. Todas as estratégias seguem a mesma interface, mas retornam mensagens e prioridades diferentes.

- A função runDayBehavior recebe os dados do usuário, como nome e tarefa. O dia da semana é opcional: se não for informado, a função usa automaticamente o dia atual do sistema.

- index.ts: contém exemplos de execução para o dia atual, para um dia válido informado manualmente e para um dia inválido.

## Como executar

Execute o projeto com:

- npx tsx index.ts

## Respostas às questões de reflexão

1. Como evitar verificações repetidas de valores nulos no código principal?

   Usando uma estratégia padrão para o caso de não encontrar no strategyMap o dia informado.

2. Qual padrão de projeto pode ser utilizado para representar a ausência de uma estratégia de forma segura?

   O padrão Null Object.

3. Explique brevemente como esse padrão seria incorporado à solução.

   Em vez de retornar null quando não existir estratégia para um dia, cria-se uma estratégia padão que retorna uma implementação segura, chamada de FallbackStrategy, que responde com uma mensagem padrão e permite que o programa continue sem erros.
