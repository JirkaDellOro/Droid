export namespace Agent00 {
  type STATE = { [module: string]: unknown };
  type COMMAND = { module: string, method: string, data?: unknown };

  export function getCommand(_state: STATE): COMMAND {
    console.log(_state);
    // let command: COMMAND = {module: "Chassis", method: "move", data: "forward"}
    const command: COMMAND = { module: "Chassis", method: "logDescription" };
    return command;
  }
}