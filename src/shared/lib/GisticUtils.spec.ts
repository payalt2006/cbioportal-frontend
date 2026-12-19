import { sortByCytoband } from './GisticUtils';

describe('sortByCytoband', () => {
    it('sorts chromosomes, arms, and major bands numerically', () => {
        const bands = ['17p12', '8q24', '2p11', '8p23', '8q9'];
        expect([...bands].sort(sortByCytoband)).toEqual([
            '2p11',
            '8p23',
            '8q9',
            '8q24',
            '17p12',
        ]);
    });

    it('sorts sub-bands in cytogenetic decimal order', () => {
        const bands = [
            '8q24.3',
            '8q24.11',
            '8q24',
            '8q24.21',
            '8q24.1',
            '8q24.2',
        ];
        expect([...bands].sort(sortByCytoband)).toEqual([
            '8q24',
            '8q24.1',
            '8q24.11',
            '8q24.2',
            '8q24.21',
            '8q24.3',
        ]);
        expect(sortByCytoband('17p12.1', '17p12.3')).toBeLessThan(0);
        expect(sortByCytoband('17p12.3', '17p12.1')).toBeGreaterThan(0);
        expect(sortByCytoband('17p12.1', '17p12.1')).toBe(0);
    });

    it('rejects malformed sub-band separators', () => {
        expect(sortByCytoband('17p12.1', '17p12X1')).toBe(1);
        expect(sortByCytoband('17p12.1', '17p121')).toBe(1);
        expect(sortByCytoband('17p12.1', '17p12.')).toBe(1);
    });
});
