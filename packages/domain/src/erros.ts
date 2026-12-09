/** Erro de regra de negócio. O `codigo` é estável e pode ser traduzido na interface. */
export class ErroDeDominio extends Error {
  readonly codigo: CodigoDeErro;

  constructor(codigo: CodigoDeErro, mensagem: string) {
    super(mensagem);
    this.name = 'ErroDeDominio';
    this.codigo = codigo;
  }
}

export type CodigoDeErro =
  | 'TITULO_OBRIGATORIO'
  | 'PONTOS_INVALIDOS'
  | 'DURACAO_INVALIDA'
  | 'RECORRENCIA_VAZIA'
  | 'HORA_INVALIDA'
  | 'OPCOES_EU_ESCOLHO'
  | 'ETAPA_VAZIA'
  | 'FOTO_OBRIGATORIA'
  | 'TRANSICAO_INVALIDA'
  | 'SALDO_INSUFICIENTE'
  | 'VALOR_INVALIDO'
  | 'RECOMPENSA_INATIVA'
  | 'CUSTO_INVALIDO'
  | 'DATA_INVALIDA'
  | 'OPCAO_INVALIDA';
