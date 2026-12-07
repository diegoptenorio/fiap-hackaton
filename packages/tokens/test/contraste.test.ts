import { describe, expect, it } from 'vitest';
import { contraste, cores, type Esquema } from '../src';

/** Garante WCAG AA (4,5:1) para texto em todos os esquemas, e AAA (7:1) no alto contraste. */
describe('contraste das cores (UX-01)', () => {
  const pares = (c: (typeof cores)[Esquema]) => [
    ['texto/fundo', c.texto, c.fundo],
    ['texto/superfície', c.texto, c.superficie],
    ['texto suave/superfície', c.textoSuave, c.superficie],
    ['botão primário', c.sobrePrimaria, c.primaria],
    ['destaque', c.sobreDestaque, c.destaque],
  ] as const;

  for (const esquema of Object.keys(cores) as Esquema[]) {
    for (const [nome, frente, fundo] of pares(cores[esquema])) {
      const minimo = esquema === 'altoContraste' ? 7 : 4.5;
      it(`${esquema}: ${nome} ≥ ${minimo}:1`, () => {
        expect(contraste(frente, fundo) >= minimo).toBe(true);
      });
    }
  }
});
