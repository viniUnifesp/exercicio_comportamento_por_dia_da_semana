export type Priority = "ALTA" | "MÉDIA" | "BAIXA";

export interface DayProps {
  name: string;
  task: string;
}

export interface DayStrategy {
  priority: Priority;
  execute(ctx: { name: string; task: string }): string;
}

const Segunda: DayStrategy = {
  priority: "ALTA",
  execute: ({ name, task }) =>
    name +
    ", segunda-feira é hora de organizar suas prioridades. Comece pela tarefa: " +
    task +
    ".",
};

const Terca: DayStrategy = {
  priority: "ALTA",
  execute: ({ name, task }) =>
    name + ", avance nas tarefas pendentes hoje. Foco em: " + task + ".",
};

const Quarta: DayStrategy = {
  priority: "MÉDIA",
  execute: ({ name, task }) =>
    "Dia de revisão, " +
    name +
    ": verifique o andamento da atividade " +
    task +
    ".",
};

const Quinta: DayStrategy = {
  priority: "MÉDIA",
  execute: ({ name, task }) =>
    name +
    ", quinta é dia de colaborar. Compartilhe o progresso de " +
    task +
    " com alguém da equipe.",
};

const Sexta: DayStrategy = {
  priority: "BAIXA",
  execute: ({ name, task }) =>
    name +
    ", antes de encerrar a semana, registre o que foi concluído em " +
    task +
    ".",
};

const Sabado: DayStrategy = {
  priority: "BAIXA",
  execute: ({ name, task }) =>
    name +
    ", aproveite o sábado para estudo livre ou descanso. Sua tarefa " +
    task +
    " pode esperar até segunda.",
};

const Domingo: DayStrategy = {
  priority: "BAIXA",
  execute: ({ name, task }) =>
    name +
    ", use o domingo para planejar a próxima semana e se preparar para " +
    task +
    ".",
};

const FallbackStrategy: DayStrategy = {
  priority: "BAIXA",
  execute: () =>
    "Dia inválido ou sem estratégia associada. Nenhuma ação foi executada.",
};

const strategyMap: Record<string, DayStrategy> = {
  "segunda-feira": Segunda,
  "terca-feira": Terca,
  "terça-feira": Terca,
  "quarta-feira": Quarta,
  "quinta-feira": Quinta,
  "sexta-feira": Sexta,
  sabado: Sabado,
  sábado: Sabado,
  domingo: Domingo,
};

export function runDayBehavior(
  ctx: DayProps,
  day: string = new Date().toLocaleDateString("pt-BR", { weekday: "long" }),
): void {
  const strategy = strategyMap[day] ? strategyMap[day] : FallbackStrategy;
  const message = strategy.execute(ctx);

  console.log("Usuário: " + ctx.name);
  console.log("Dia consultado: " + day);
  console.log("Prioridade: " + strategy.priority);
  console.log("Mensagem: " + message);
}
