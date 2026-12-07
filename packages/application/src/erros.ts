/** Erros de aplicação (não são regras de negócio): algo não foi encontrado. */
export class NaoEncontrado extends Error {
  constructor(oque: string, id: string) {
    super(`${oque} não encontrado(a): ${id}`);
    this.name = 'NaoEncontrado';
  }
}
