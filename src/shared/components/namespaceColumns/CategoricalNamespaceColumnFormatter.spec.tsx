import { assert } from 'chai';
import { shallow } from 'enzyme';
import CategoricalNamespaceColumnFormatter from './CategoricalNamespaceColumnFormatter';
import { WithNamespaceColumns } from './NumericNamespaceColumnFormatter';

const makeRow = (
    namespaceColumns: Record<string, Record<string, unknown>>
): WithNamespaceColumns[] => [{ namespaceColumns }];

describe('CategoricalNamespaceColumnFormatter', () => {
    it('returns null/empty string when data is empty or missing', () => {
        assert.isNull(
            CategoricalNamespaceColumnFormatter.getData([], 'custom', 'label')
        );
        assert.isNull(
            CategoricalNamespaceColumnFormatter.sortValue([], 'custom', 'label')
        );
        assert.strictEqual(
            CategoricalNamespaceColumnFormatter.download([], 'custom', 'label'),
            ''
        );
        assert.strictEqual(
            CategoricalNamespaceColumnFormatter.download(
                makeRow({ custom: {} }),
                'custom',
                'label'
            ),
            ''
        );
        assert.strictEqual(
            CategoricalNamespaceColumnFormatter.download(
                makeRow({}),
                'custom',
                'label'
            ),
            ''
        );
    });

    it('returns string values across getData, sortValue, download, and renderFunction', () => {
        const row = makeRow({ custom: { label: 'Driver' } });

        assert.strictEqual(
            CategoricalNamespaceColumnFormatter.getData(row, 'custom', 'label'),
            'Driver'
        );
        assert.strictEqual(
            CategoricalNamespaceColumnFormatter.sortValue(
                row,
                'custom',
                'label'
            ),
            'Driver'
        );
        assert.strictEqual(
            CategoricalNamespaceColumnFormatter.download(
                row,
                'custom',
                'label'
            ),
            'Driver'
        );

        const rendered = shallow(
            CategoricalNamespaceColumnFormatter.renderFunction(
                row,
                'custom',
                'label'
            )
        );
        assert.strictEqual(rendered.text(), 'Driver');
        rendered.unmount();
    });

    it('handles namespace and column names containing dots', () => {
        const row = makeRow({ 'ns.v1': { 'col.name': 'Present' } });

        assert.strictEqual(
            CategoricalNamespaceColumnFormatter.getData(
                row,
                'ns.v1',
                'col.name'
            ),
            'Present'
        );
        assert.strictEqual(
            CategoricalNamespaceColumnFormatter.download(
                row,
                'ns.v1',
                'col.name'
            ),
            'Present'
        );
    });

    it('preserves falsy non-nil values such as 0 and false in mixed-type columns', () => {
        const zeroRow = makeRow({ custom: { score: 0 } });
        assert.strictEqual(
            CategoricalNamespaceColumnFormatter.download(
                zeroRow,
                'custom',
                'score'
            ),
            '0'
        );

        const falseRow = makeRow({ custom: { flag: false } });
        assert.strictEqual(
            CategoricalNamespaceColumnFormatter.download(
                falseRow,
                'custom',
                'flag'
            ),
            'false'
        );
    });
});
