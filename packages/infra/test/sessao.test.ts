import { describe, expect, it } from 'vitest';
import { mensagemDeEntrada } from '../src/supabase/sessao';

describe('mensagens de entrada (RN-02)', () => {
  it('traduz os erros mais comuns do Supabase Auth', () => {
    expect(mensagemDeEntrada('Invalid login credentials')).toBe('E-mail ou senha incorretos.');
    expect(mensagemDeEntrada('User already registered')).toContain('já tem conta');
    expect(mensagemDeEntrada('algo novo')).toBe('algo novo');
  });
});
