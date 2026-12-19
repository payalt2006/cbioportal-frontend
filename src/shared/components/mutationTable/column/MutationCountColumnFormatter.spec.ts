import { Mutation } from 'cbioportal-ts-api-client';
import MutationCountCache from 'shared/cache/MutationCountCache';
import MutationCountColumnFormatter from './MutationCountColumnFormatter';

function makeMutation(sampleId = 'S1', studyId = 'study_1'): Mutation {
    return { sampleId, studyId } as Mutation;
}

function makeCache(value: string | null): MutationCountCache {
    return ({
        get: () =>
            value === null
                ? { status: 'complete', data: null }
                : { status: 'complete', data: { value } },
    } as unknown) as MutationCountCache;
}

describe('MutationCountColumnFormatter', () => {
    it('preserves 0 in sortBy and download', () => {
        const cache = makeCache('0');
        const rows = [makeMutation()];

        expect(MutationCountColumnFormatter.sortBy(rows, cache)).toBe(0);
        expect(MutationCountColumnFormatter.download(rows, cache)).toBe('0');
    });

    it('returns positive integer counts in sortBy and download', () => {
        const cache = makeCache('42');
        const rows = [makeMutation()];

        expect(MutationCountColumnFormatter.sortBy(rows, cache)).toBe(42);
        expect(MutationCountColumnFormatter.download(rows, cache)).toBe('42');
    });

    it('returns null / empty string for empty data, missing cache, null data, or non-numeric value', () => {
        expect(
            MutationCountColumnFormatter.sortBy([], makeCache('5'))
        ).toBeNull();
        expect(MutationCountColumnFormatter.download([], makeCache('5'))).toBe(
            ''
        );
        expect(
            MutationCountColumnFormatter.sortBy([makeMutation()], undefined)
        ).toBeNull();
        expect(
            MutationCountColumnFormatter.download([makeMutation()], undefined)
        ).toBe('');
        expect(
            MutationCountColumnFormatter.sortBy(
                [makeMutation()],
                makeCache(null)
            )
        ).toBeNull();
        expect(
            MutationCountColumnFormatter.download(
                [makeMutation()],
                makeCache(null)
            )
        ).toBe('');
        expect(
            MutationCountColumnFormatter.sortBy(
                [makeMutation()],
                makeCache('NA')
            )
        ).toBeNull();
        expect(
            MutationCountColumnFormatter.download(
                [makeMutation()],
                makeCache('NA')
            )
        ).toBe('');
    });
});
