import { runDayBehavior } from "./dayStrategies";

console.log("Dia atual");
runDayBehavior({ name: "Vinicius", task: "Fazer atividade de PROJPOO" });

console.log("Passando o dia");
runDayBehavior(
  { name: "Lucas", task: "Subir código de PROJPOO" },
  "quarta-feira",
);

console.log("Dia inválido");
runDayBehavior({ name: "SAmuel", task: "Ir pra escola" }, "sétima-feira");
