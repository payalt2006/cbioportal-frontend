// Curated gene lists keyed by cancer type, offered in the mRNA tab's gene
// list picker for each CANCER_TYPE present in the patient's samples.
//
// Portals configure these with the frontend config property
// `skin_patient_view_mrna_cancer_type_gene_lists_json`: a JSON array of
// ICancerTypeGeneListConfig objects, e.g.
//
//   [
//     {
//       "cancerTypes": ["Breast Cancer"],
//       "label": "Breast cancer genes",
//       "description": "Genes commonly reviewed in breast cancer",
//       "genes": ["ESR1", "PGR", "ERBB2", "GATA3", "FOXA1"]
//     }
//   ]
//
// `cancerTypes` is matched case-insensitively against the samples'
// CANCER_TYPE values; one entry may cover several cancer types, and a cancer
// type may have several entries. When the property is unset or empty, the
// built-in DEFAULT_CANCER_TYPE_GENE_LISTS are used; set it to "[]" to offer no
// cancer-type lists at all.

import _ from 'lodash';
import { getServerConfig } from 'config/config';

export interface ICancerTypeGeneListConfig {
    cancerTypes: string[];
    genes: string[];
    // Defaults to "<cancer type> genes".
    label?: string;
    description?: string;
}

export interface ICancerTypeGeneList {
    id: string;
    cancerType: string;
    label: string;
    genes: string[];
    description?: string;
}

// ADC targets and diagnostic markers for each cancer type.
export const DEFAULT_CANCER_TYPE_GENE_LISTS: ICancerTypeGeneListConfig[] = [
    {
        cancerTypes: ['Breast Cancer'],
        label: 'Breast cancer genes',
        genes: [
            // ADC targets and diagnostic markers
            'ERBB2',
            'TACSTD2',
            'ERBB3',
            'NECTIN4',
            'SLC39A6',
            'VTCN1',
            'FOLR1',
            'PTK7',
            'CD276',
            'ROR1',
            'LY6E',
            'CDH3',
            'ESR1',
            'PGR',
            'AR',
            'GATA3',
            'FOXA1',
            'TRPS1',
            'MKI67',
            'KRT5',
            'KRT14',
            'KRT17',
            'EGFR',
            'KRT7',
            'SOX10',
            'TFF1',
            'XBP1',
            'CDH1',
        ],
    },
    {
        cancerTypes: ['Non-Small Cell Lung Cancer'],
        label: 'Non-small cell lung cancer genes',
        genes: [
            // ADC targets and diagnostic markers
            'TACSTD2',
            'ERBB2',
            'ERBB3',
            'MET',
            'CEACAM5',
            'CD276',
            'ITGB6',
            'PTK7',
            'AXL',
            'F3',
            'NECTIN4',
            'MSLN',
            'CD274',
            'NKX2-1',
            'NAPSA',
            'SFTPC',
            'SFTPB',
            'KRT7',
            'TP63',
            'KRT5',
            'SOX2',
            'DSG3',
            'HNF4A',
        ],
    },
    {
        cancerTypes: ['Colorectal Cancer'],
        label: 'Colorectal cancer genes',
        genes: [
            // ADC targets and diagnostic markers
            'CEACAM5',
            'CEACAM6',
            'TACSTD2',
            'ERBB2',
            'GUCY2C',
            'CDH17',
            'LY6G6D',
            'EPCAM',
            'MET',
            'EGFR',
            'CD276',
            'CDX2',
            'CDX1',
            'SATB2',
            'VIL1',
            'KRT20',
            'KRT7',
            'LGR5',
            'MUC2',
            'AREG',
            'EREG',
            'MLH1',
            'MSH2',
            'MSH6',
            'PMS2',
        ],
    },
    {
        cancerTypes: [
            'Prostate Cancer',
            'Prostate Adenocarcinoma',
            'Prostate Cancer, NOS',
        ],
        label: 'Prostate cancer genes',
        genes: [
            // ADC targets and diagnostic markers
            'FOLH1',
            'DLL3',
            'STEAP1',
            'STEAP2',
            'KLK2',
            'TACSTD2',
            'CD276',
            'AR',
            'NKX3-1',
            'KLK3',
            'ERG',
            'SLC45A3',
            'AMACR',
            'ERBB2',
            'ERBB3',
            'SYP',
            'CHGA',
            'MKI67',
            // Androgen production, uptake and conversion (APUC-6) signature
            'HSD3B1',
            'HSD3B2',
            'CYP11A1',
            'CYP11B1',
            'CYP17A1',
            'CYP3A43',
        ],
    },
    {
        cancerTypes: ['Melanoma', 'Cutaneous Melanoma'],
        label: 'Melanoma genes',
        genes: [
            // ADC targets and diagnostic markers
            'PMEL',
            'PRAME',
            'CTAG1B',
            'MAGEA4',
            'MAGEA3',
            'GPNMB',
            'CD276',
            'CSPG4',
            'AXL',
            'CD274',
            'PDCD1LG2',
            'LAG3',
            'SOX10',
            'MITF',
            'MLANA',
            'TYR',
            'DCT',
            'S100B',
        ],
    },
    {
        cancerTypes: ['Glioma', 'Glioblastoma'],
        label: 'Glioma genes',
        genes: [
            // ADC targets and diagnostic markers
            'EGFR',
            'IL13RA2',
            'CD276',
            'EPHA2',
            'ERBB2',
            'PDGFRA',
            'MET',
            'GFAP',
            'OLIG2',
            'SOX2',
            'NES',
            'SOX10',
            'IDH1',
            'IDH2',
            'ATRX',
            'H3-3A',
            'MGMT',
            'CHI3L1',
            'DLL3',
        ],
    },
    {
        cancerTypes: ['Ovarian Cancer', 'Ovarian Epithelial Tumor'],
        label: 'Ovarian cancer genes',
        genes: [
            // ADC targets and diagnostic markers
            'FOLR1',
            'MSLN',
            'MUC16',
            'SLC34A2',
            'TACSTD2',
            'CDH6',
            'ERBB2',
            'VTCN1',
            'CLDN6',
            'F3',
            'CD276',
            'NECTIN4',
            'PAX8',
            'WT1',
            'ESR1',
            'PGR',
            'CDKN2A',
            'HNF1B',
            'NAPSA',
            'KRT7',
        ],
    },
    {
        cancerTypes: ['Pancreatic Cancer'],
        label: 'Pancreatic cancer genes',
        genes: [
            // ADC targets and diagnostic markers
            'TACSTD2',
            'MSLN',
            'CLDN18',
            'MUC1',
            'MUC16',
            'CEACAM5',
            'ITGB6',
            'F3',
            'CDH17',
            'CD276',
            'NECTIN4',
            'GPC1',
            'KRT7',
            'KRT19',
            'MUC5AC',
            'S100P',
            'GATA6',
            'HNF1A',
            'KRT5',
            'KRT17',
            'S100A2',
        ],
    },
    {
        cancerTypes: ['Bladder Cancer'],
        label: 'Bladder cancer genes',
        genes: [
            // ADC targets and diagnostic markers
            'NECTIN4',
            'TACSTD2',
            'ERBB2',
            'EGFR',
            'CD276',
            'F3',
            'CD274',
            'GATA3',
            'KRT7',
            'KRT20',
            'UPK1B',
            'UPK2',
            'UPK3A',
            'PPARG',
            'FOXA1',
            'TP63',
            'KRT5',
            'KRT14',
        ],
    },
    {
        cancerTypes: [
            'Renal Cell Carcinoma',
            'Renal Clear Cell Carcinoma',
            'Renal Non-Clear Cell Carcinoma',
            'Papillary Renal Cell Carcinoma',
            'Chromophobe Renal Cell Carcinoma',
        ],
        label: 'Renal cell carcinoma genes',
        genes: [
            // ADC targets and diagnostic markers
            'CA9',
            'SLC2A1',
            'EGFR',
            'CD70',
            'GPNMB',
            'MET',
            'ENPP3',
            'HAVCR1',
            'TACSTD2',
            'NECTIN4',
            'CDH6',
            'CDH17',
            'CD276',
            'HHLA2',
            'AXL',
            'KDR',
            'KIT',
            'HLA-G',
            'CDCP1',
            'CLDN6',
            'MUC16',
            'MUC20',
            'EPO',
            'TRIM63',
            'FH',
            'KEAP1',
            'HIF1A',
            'EPAS1',
            'ARNT',
            'PAX8',
            'FOXI1',
            'NF2',
            'KRT7',
            'GATA3',
            'SOSTDC1',
            'TFAP2A',
            'SLC12A3',
            'VSTM2A',
            'AURKA',
            'AURKB',
            'AURKC',
        ],
    },
    {
        cancerTypes: [
            'Germ Cell Tumor',
            'Non-Seminomatous Germ Cell Tumor',
            'Seminoma',
        ],
        label: 'Germ cell tumor genes',
        genes: [
            // ADC targets and diagnostic markers
            'CLDN6',
            'GPC3', // also a yolk sac tumor marker
            'EGFR',
            'ERBB2',
            'ERBB3',
            'NECTIN4',
            'TACSTD2',
            'CD276',
            'VTCN1',
            'ROR1',
            'SLITRK6',
            'MET',
            'F3',
            'FOLR1',
            // Lineage markers
            'TNFRSF8', // CD30: embryonal carcinoma
            'ALPP', // PLAP: mainly seminoma
            'ALPG', // ALPPL2: mainly seminoma
            'KIT', // seminoma
            'POU5F1', // OCT3/4: embryonal carcinoma and seminoma
            'CGB5', // beta-hCG: choriocarcinoma
            'AFP', // yolk sac tumor
            'NANOG',
            'SOX17',
            'SOX2',
            'FOXA2',
            'HNF1B',
            'GATA3',
            'CDX2',
            'SALL4',
        ],
    },
];

function isValidEntry(entry: any): entry is ICancerTypeGeneListConfig {
    return (
        !!entry &&
        Array.isArray(entry.cancerTypes) &&
        entry.cancerTypes.every((t: any) => typeof t === 'string') &&
        Array.isArray(entry.genes) &&
        entry.genes.every((g: any) => typeof g === 'string') &&
        (entry.label === undefined || typeof entry.label === 'string') &&
        (entry.description === undefined ||
            typeof entry.description === 'string')
    );
}

// Parses the config property. Returns undefined when it's unset or blank, so
// the caller can fall back to the defaults; invalid entries are skipped.
export function parseCancerTypeGeneListsConfig(
    json: string | null | undefined
): ICancerTypeGeneListConfig[] | undefined {
    if (!json || !json.trim()) {
        return undefined;
    }
    let parsed: any;
    try {
        parsed = JSON.parse(json);
    } catch (e) {
        console.error(
            'skin_patient_view_mrna_cancer_type_gene_lists_json is not valid JSON',
            e
        );
        return [];
    }
    if (!Array.isArray(parsed)) {
        console.error(
            'skin_patient_view_mrna_cancer_type_gene_lists_json must be a JSON array'
        );
        return [];
    }
    return parsed.filter(isValidEntry);
}

export function getCancerTypeGeneListsConfig(): ICancerTypeGeneListConfig[] {
    return (
        parseCancerTypeGeneListsConfig(
            getServerConfig().skin_patient_view_mrna_cancer_type_gene_lists_json
        ) || DEFAULT_CANCER_TYPE_GENE_LISTS
    );
}

// The configured lists that apply to the given cancer types, one per
// (cancer type, config entry) pair, in the order the cancer types are given.
export function cancerTypeGeneListsFor(
    cancerTypes: string[],
    config: ICancerTypeGeneListConfig[]
): ICancerTypeGeneList[] {
    const out: ICancerTypeGeneList[] = [];
    _.uniqBy(cancerTypes, t => t.toLowerCase()).forEach(cancerType => {
        const key = cancerType.toLowerCase();
        config
            .filter(entry =>
                entry.cancerTypes.some(t => t.toLowerCase() === key)
            )
            .forEach((entry, i) => {
                const genes = _.uniqBy(
                    entry.genes.map(g => g.trim()).filter(g => g.length > 0),
                    g => g.toUpperCase()
                );
                if (genes.length === 0) return;
                out.push({
                    id: `cancer-type:${key}:${i}`,
                    cancerType,
                    label: entry.label || `${cancerType} genes`,
                    genes,
                    description: entry.description,
                });
            });
    });
    return out;
}
