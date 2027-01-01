/* Codex Research - shared data (catalog, articles, FAQ).
   Catalog = current available inventory with real prices.
   Each product: `mg` = strength, `sizes` = purchase options (single vial / 3-vial pack).
   Exposed on window.REA for every page to use. */

const PRODUCTS = [
  {
    slug: 'tirzepatide', name: 'GLP2-T', alias: 'tirzepatide', nameEs: 'Tirzepatida', altEs: ['Tirzepatide', 'GLP2-T'], altEn: ['Tirzepatide'], cas: '2023788-19-2', tag: 'CAS # 2023788-19-2',
    mg: '20 mg', from: 149, formula: 'C225H348N48O68', weight: '4813.45 g/mol', pubchem: '156588324',
    photo: 'assets/products/tirzepatide.jpg',
    photo2: 'assets/products/tirzepatide-2.jpg',
    video: 'assets/products/tirzepatide.mp4', videoPoster: 'assets/products/tirzepatide-video.jpg',
    sizes: [
      { label: 'Single vial', price: 149 },
      { label: 'Pack · 3 vials', price: 411.24, save: '8%' },
      { label: 'Pack · 5 vials', price: 633.25, save: '15%' },
      { label: 'Pack · 10 vials', price: 1117.50, save: '25%' },
    ],
    overview: 'A dual GIP and GLP-1 receptor agonist studied in models of metabolic signaling, glucose regulation and energy balance.',
    overviewEs: 'Agonista dual de los receptores GIP y GLP-1, estudiado en modelos de señalización metabólica, regulación de la glucosa y balance energético.',
    research: ['GIP signaling', 'GLP-1 signaling', 'Glucose regulation', 'Metabolism'],
  },
  {
    slug: 'retatrutide', name: 'GLP3-R', alias: 'retatrutide', nameEs: 'Retatrutide', altEs: ['Retatrutida', 'GLP3-R'], altEn: ['Retatrutide'], cas: '', tag: 'Research use only',
    mg: '10 mg', from: 150, formula: 'C221H342N46O68', weight: '4731.4 g/mol', pubchem: 'N/A',
    photo: 'assets/products/retatrutide.jpg',
    photo2: 'assets/products/retatrutide-2.jpg',
    video: 'assets/products/retatrutide.mp4', videoPoster: 'assets/products/retatrutide-video.jpg',
    sizes: [
      { label: 'Single vial', price: 150 },
      { label: 'Pack · 3 vials', price: 414.00, save: '8%' },
      { label: 'Pack · 5 vials', price: 637.50, save: '15%' },
      { label: 'Pack · 10 vials', price: 1125.00, save: '25%' },
    ],
    overview: 'A triple GIP / GLP-1 / glucagon receptor agonist studied in models of metabolic signaling, glucose regulation and energy balance.',
    overviewEs: 'Agonista triple de los receptores GIP / GLP-1 / glucagón, estudiado en modelos de señalización metabólica, regulación de la glucosa y balance energético.',
    research: ['GIP signaling', 'GLP-1 signaling', 'Glucagon signaling', 'Metabolism'],
  },
  {
    slug: 'retatrutide-20mg', name: 'GLP3-R', alias: 'retatrutide', nameEs: 'Retatrutide', altEs: ['Retatrutida', 'GLP3-R'], altEn: ['Retatrutide'], cas: '', tag: 'Research use only',
    mg: '20 mg', from: 194, formula: 'C221H342N46O68', weight: '4731.4 g/mol', pubchem: 'N/A',
    photo: 'assets/products/retatrutide-20mg.jpg', outOfStock: true,
    photo2: 'assets/products/retatrutide-20mg-2.jpg',
    video: 'assets/products/retatrutide-20mg.mp4', videoPoster: 'assets/products/retatrutide-20mg-video.jpg',
    sizes: [
      { label: 'Single vial', price: 194 },
      { label: 'Pack · 3 vials', price: 535.44, save: '8%' },
      { label: 'Pack · 5 vials', price: 824.50, save: '15%' },
      { label: 'Pack · 10 vials', price: 1455.00, save: '25%' },
    ],
    overview: 'A triple GIP / GLP-1 / glucagon receptor agonist studied in models of metabolic signaling, glucose regulation and energy balance.',
    overviewEs: 'Agonista triple de los receptores GIP / GLP-1 / glucagón, estudiado en modelos de señalización metabólica, regulación de la glucosa y balance energético.',
    research: ['GIP signaling', 'GLP-1 signaling', 'Glucagon signaling', 'Metabolism'],
  },
  {
    slug: 'retatrutide-30mg', name: 'GLP3-R', alias: 'retatrutide', nameEs: 'Retatrutide', altEs: ['Retatrutida', 'GLP3-R'], altEn: ['Retatrutide'], cas: '', tag: 'Research use only',
    mg: '30 mg', from: 214, formula: 'C221H342N46O68', weight: '4731.4 g/mol', pubchem: 'N/A',
    photo: 'assets/products/retatrutide-30mg.jpg',
    photo2: 'assets/products/retatrutide-30mg-2.jpg',
    video: 'assets/products/retatrutide-30mg.mp4', videoPoster: 'assets/products/retatrutide-30mg-video.jpg',
    sizes: [
      { label: 'Single vial', price: 214 },
      { label: 'Pack · 3 vials', price: 590.64, save: '8%' },
      { label: 'Pack · 5 vials', price: 909.50, save: '15%' },
      { label: 'Pack · 10 vials', price: 1605.00, save: '25%' },
    ],
    overview: 'A triple GIP / GLP-1 / glucagon receptor agonist studied in models of metabolic signaling, glucose regulation and energy balance.',
    overviewEs: 'Agonista triple de los receptores GIP / GLP-1 / glucagón, estudiado en modelos de señalización metabólica, regulación de la glucosa y balance energético.',
    research: ['GIP signaling', 'GLP-1 signaling', 'Glucagon signaling', 'Metabolism'],
  },
  {
    slug: 'bpc-157', name: 'BPC-157', cas: '137525-51-0', tag: 'CAS # 137525-51-0',
    mg: '10 mg', from: 79, formula: 'C62H98N16O22', weight: '1419.53 g/mol', pubchem: '9941957',
    photo: 'assets/products/bpc-157.jpg',
    photo2: 'assets/products/bpc-157-2.jpg',
    video: 'assets/products/bpc-157.mp4', videoPoster: 'assets/products/bpc-157-video.jpg',
    sizes: [
      { label: 'Single vial', price: 79 },
      { label: 'Pack · 3 vials', price: 218.04, save: '8%' },
      { label: 'Pack · 5 vials', price: 335.75, save: '15%' },
      { label: 'Pack · 10 vials', price: 592.50, save: '25%' },
    ],
    overview: 'BPC-157 is a pentadecapeptide derived from a protective protein found in gastric juice. In research settings it has been studied for its interaction with signaling pathways associated with tissue repair and angiogenesis.',
    overviewEs: 'BPC-157 es un pentadecapéptido derivado de una proteína protectora presente en el jugo gástrico. En investigación se ha estudiado por su interacción con vías de señalización asociadas a la reparación de tejidos y a la angiogénesis.',
    research: ['Tissue repair', 'Angiogenesis', 'Nitric oxide signaling', 'Gastrointestinal integrity'],
  },
  {
    slug: 'mots-c', name: 'MOTS-c', cas: '1627580-64-6', tag: 'CAS # 1627580-64-6',
    mg: '10 mg', from: 85, formula: 'C101H152N28O22S2', weight: '2174.6 g/mol', pubchem: '146675088',
    photo: 'assets/products/mots-c.jpg',
    photo2: 'assets/products/mots-c-2.jpg',
    video: 'assets/products/mots-c.mp4', videoPoster: 'assets/products/mots-c-video.jpg',
    sizes: [
      { label: 'Single vial', price: 85 },
      { label: 'Pack · 3 vials', price: 234.60, save: '8%' },
      { label: 'Pack · 5 vials', price: 361.25, save: '15%' },
      { label: 'Pack · 10 vials', price: 637.50, save: '25%' },
    ],
    overview: 'MOTS-c is a mitochondrial-derived peptide studied in models of metabolic homeostasis and cell signaling.',
    overviewEs: 'MOTS-c es un péptido de origen mitocondrial estudiado en modelos de homeostasis metabólica y señalización celular.',
    research: ['Metabolic homeostasis', 'Mitochondrial function', 'Cell signaling'],
  },
  {
    slug: 'ipamorelin', name: 'Ipamorelin', nameEs: 'Ipamorelina', cas: '170851-70-4', tag: 'CAS # 170851-70-4',
    mg: '10 mg', from: 135, formula: 'C38H49N9O5', weight: '711.86 g/mol', pubchem: '9831659',
    photo: 'assets/products/ipamorelin.jpg',
    photo2: 'assets/products/ipamorelin-2.jpg',
    video: 'assets/products/ipamorelin.mp4', videoPoster: 'assets/products/ipamorelin-video.jpg',
    sizes: [
      { label: 'Single vial', price: 135 },
      { label: 'Pack · 3 vials', price: 372.60, save: '8%' },
      { label: 'Pack · 5 vials', price: 573.75, save: '15%' },
      { label: 'Pack · 10 vials', price: 1012.50, save: '25%' },
    ],
    overview: 'Ipamorelin is a selective growth hormone secretagogue and ghrelin receptor agonist studied in models of growth hormone regulation.',
    overviewEs: 'Ipamorelina es un secretagogo selectivo de hormona de crecimiento y agonista del receptor de grelina, estudiado en modelos de regulación de la hormona de crecimiento.',
    research: ['GH secretagogues', 'Ghrelin receptor', 'Endocrine regulation'],
  },
  {
    slug: 'ghk-cu', name: 'GHK-Cu', cas: '89030-95-5', tag: 'CAS # 89030-95-5',
    mg: '100 mg', from: 95, formula: 'C14H24CuN6O4', weight: '403.9 g/mol', pubchem: 'N/A',
    photo: 'assets/products/ghk-cu.jpg',
    photo2: 'assets/products/ghk-cu-2.jpg',
    // Video 3D del vial (4:5, 6 s, sin audio). Va primero en la galería de la ficha.
    video: 'assets/products/ghk-cu.mp4', videoPoster: 'assets/products/ghk-cu-video.jpg',
    sizes: [
      { label: 'Single vial', price: 95 },
      { label: 'Pack · 3 vials', price: 262.20, save: '8%' },
      { label: 'Pack · 5 vials', price: 403.75, save: '15%' },
      { label: 'Pack · 10 vials', price: 712.50, save: '25%' },
    ],
    overview: 'GHK-Cu (copper tripeptide-1, Gly-His-Lys-copper) is a naturally occurring copper-binding peptide studied in models of tissue remodeling, collagen synthesis and wound repair.',
    overviewEs: 'GHK-Cu (tripéptido de cobre-1, Gli-His-Lis-cobre) es un péptido natural con afinidad por el cobre, estudiado en modelos de remodelación de tejidos, síntesis de colágeno y reparación de heridas.',
    research: ['Tissue remodeling', 'Collagen synthesis', 'Wound repair', 'Skin biology'],
  },
  {
    slug: 'ghk-cu-50mg', name: 'GHK-Cu', cas: '89030-95-5', tag: 'CAS # 89030-95-5',
    mg: '50 mg', from: 64, formula: 'C14H24CuN6O4', weight: '403.9 g/mol', pubchem: 'N/A',
    photo: 'assets/products/ghk-cu-50mg.jpg', outOfStock: true,
    photo2: 'assets/products/ghk-cu-50mg-2.jpg',
    video: 'assets/products/ghk-cu-50mg.mp4', videoPoster: 'assets/products/ghk-cu-50mg-video.jpg',
    sizes: [
      { label: 'Single vial', price: 64 },
      { label: 'Pack · 3 vials', price: 176.64, save: '8%' },
      { label: 'Pack · 5 vials', price: 272.00, save: '15%' },
      { label: 'Pack · 10 vials', price: 480.00, save: '25%' },
    ],
    overview: 'GHK-Cu (copper tripeptide-1, Gly-His-Lys-copper) is a naturally occurring copper-binding peptide studied in models of tissue remodeling, collagen synthesis and wound repair.',
    overviewEs: 'GHK-Cu (tripéptido de cobre-1, Gli-His-Lis-cobre) es un péptido natural con afinidad por el cobre, estudiado en modelos de remodelación de tejidos, síntesis de colágeno y reparación de heridas.',
    research: ['Tissue remodeling', 'Collagen synthesis', 'Wound repair', 'Skin biology'],
  },
  {
    slug: 'pt-141', name: 'PT-141', altEn: ['Bremelanotide'], altEs: ['Bremelanotida'], cas: '189691-06-3', tag: 'CAS # 189691-06-3',
    mg: '10 mg', from: 85, formula: 'C50H68N14O10', weight: '1025.16 g/mol', pubchem: '9941379',
    photo: 'assets/products/pt-141.jpg',
    photo2: 'assets/products/pt-141-2.jpg',
    video: 'assets/products/pt-141.mp4', videoPoster: 'assets/products/pt-141-video.jpg',
    sizes: [
      { label: 'Single vial', price: 85 },
      { label: 'Pack · 3 vials', price: 234.60, save: '8%' },
      { label: 'Pack · 5 vials', price: 361.25, save: '15%' },
      { label: 'Pack · 10 vials', price: 637.50, save: '25%' },
    ],
    overview: 'PT-141 (bremelanotide) is a melanocortin receptor agonist studied in models of receptor signaling and neurobehavioral pathways.',
    overviewEs: 'PT-141 (bremelanotida) es un agonista de los receptores de melanocortina, estudiado en modelos de señalización de receptores y vías neuroconductuales.',
    research: ['Melanocortin signaling', 'Receptor binding', 'Neurobehavioral models'],
  },
  {
    slug: 'nad-plus', name: 'NAD+', cas: '53-84-9', tag: 'CAS # 53-84-9',
    mg: '1000 mg', from: 130, formula: 'C21H27N7O14P2', weight: '663.43 g/mol', pubchem: '5892',
    photo: 'assets/products/nad-plus.jpg',
    video: 'assets/products/nad-plus.mp4', videoPoster: 'assets/products/nad-plus-video.jpg',
    sizes: [
      { label: 'Single vial', price: 130 },
      { label: 'Pack · 3 vials', price: 358.80, save: '8%' },
      { label: 'Pack · 5 vials', price: 552.50, save: '15%' },
      { label: 'Pack · 10 vials', price: 975.00, save: '25%' },
    ],
    overview: 'NAD+ (nicotinamide adenine dinucleotide) is an essential coenzyme studied in models of cellular metabolism, mitochondrial function and sirtuin signaling.',
    overviewEs: 'NAD+ (nicotinamida adenina dinucleótido) es una coenzima esencial estudiada en modelos de metabolismo celular, función mitocondrial y señalización de sirtuinas.',
    research: ['Cellular metabolism', 'Mitochondrial function', 'Sirtuin signaling'],
  },
  {
    slug: 'ahk-cu', name: 'AHK-Cu', cas: '682809-81-0', tag: 'CAS # 682809-81-0',
    mg: '50 mg', from: 120, formula: 'N/A', weight: 'N/A', pubchem: 'N/A',
    photo: 'assets/products/ahk-cu.jpg',
    photo2: 'assets/products/ahk-cu-2.jpg',
    video: 'assets/products/ahk-cu.mp4', videoPoster: 'assets/products/ahk-cu-video.jpg',
    sizes: [
      { label: 'Single vial', price: 120 },
    ],
    overview: 'AHK-Cu (copper tripeptide-3, Ala-His-Lys-copper) is a copper-binding peptide studied in models of dermal cell proliferation, collagen deposition and hair follicle biology.',
    overviewEs: 'AHK-Cu (tripéptido de cobre-3, Ala-His-Lis-cobre) es un péptido con afinidad por el cobre, estudiado en modelos de proliferación de células dérmicas, depósito de colágeno y biología del folículo piloso.',
    research: ['Dermal proliferation', 'Collagen deposition', 'Hair follicle biology', 'Tissue repair'],
  },
  {
    slug: 'tesamorelin', name: 'Tesamorelin', nameEs: 'Tesamorelina', cas: '218949-48-5', tag: 'CAS # 218949-48-5',
    mg: '10 mg', from: 164, formula: 'C221H366N72O67S', weight: '5135.9 g/mol', pubchem: '16137828',
    photo: 'assets/products/tesamorelin.jpg', outOfStock: true,
    photo2: 'assets/products/tesamorelin-2.jpg',
    video: 'assets/products/tesamorelin.mp4', videoPoster: 'assets/products/tesamorelin-video.jpg',
    sizes: [
      { label: 'Single vial', price: 164 },
      { label: 'Pack · 3 vials', price: 452.64, save: '8%' },
      { label: 'Pack · 5 vials', price: 697.00, save: '15%' },
      { label: 'Pack · 10 vials', price: 1230.00, save: '25%' },
    ],
    overview: 'Tesamorelin is a synthetic analog of growth hormone-releasing hormone (GHRH 1-44) carrying an N-terminal trans-3-hexenoyl group. It is studied in models of GHRH receptor signaling and growth hormone regulation.',
    overviewEs: 'Tesamorelina es un análogo sintético de la hormona liberadora de hormona de crecimiento (GHRH 1-44) con un grupo trans-3-hexenoilo en el extremo N-terminal. Se estudia en modelos de señalización del receptor de GHRH y regulación de la hormona de crecimiento.',
    research: ['GHRH receptor', 'GH regulation', 'Endocrine regulation'],
  },
  {
    slug: 'tesamorelin-20mg', name: 'Tesamorelin', nameEs: 'Tesamorelina', cas: '218949-48-5', tag: 'CAS # 218949-48-5',
    mg: '20 mg', from: 279, formula: 'C221H366N72O67S', weight: '5135.9 g/mol', pubchem: '16137828',
    photo: 'assets/products/tesamorelin-20mg.jpg',
    photo2: 'assets/products/tesamorelin-20mg-2.jpg',
    video: 'assets/products/tesamorelin-20mg.mp4', videoPoster: 'assets/products/tesamorelin-20mg-video.jpg',
    sizes: [
      { label: 'Single vial', price: 279 },
      { label: 'Pack · 3 vials', price: 770.04, save: '8%' },
      { label: 'Pack · 5 vials', price: 1185.75, save: '15%' },
      { label: 'Pack · 10 vials', price: 2092.50, save: '25%' },
    ],
    overview: 'Tesamorelin is a synthetic analog of growth hormone-releasing hormone (GHRH 1-44) carrying an N-terminal trans-3-hexenoyl group. It is studied in models of GHRH receptor signaling and growth hormone regulation.',
    overviewEs: 'Tesamorelina es un análogo sintético de la hormona liberadora de hormona de crecimiento (GHRH 1-44) con un grupo trans-3-hexenoilo en el extremo N-terminal. Se estudia en modelos de señalización del receptor de GHRH y regulación de la hormona de crecimiento.',
    research: ['GHRH receptor', 'GH regulation', 'Endocrine regulation'],
  },
  {
    slug: 'cjc-1295-no-dac', name: 'CJC-1295 no DAC', nameEs: 'CJC-1295 sin DAC', altEn: ['Mod GRF 1-29'], cas: '863288-34-0', tag: 'CAS # 863288-34-0',
    mg: '10 mg', from: 129, formula: 'C152H252N44O42', weight: '3367.9 g/mol', pubchem: 'N/A',
    photo: 'assets/products/cjc-1295-no-dac.jpg', outOfStock: true,
    photo2: 'assets/products/cjc-1295-no-dac-2.jpg',
    video: 'assets/products/cjc-1295-no-dac.mp4', videoPoster: 'assets/products/cjc-1295-no-dac-video.jpg',
    sizes: [
      { label: 'Single vial', price: 129 },
      { label: 'Pack · 3 vials', price: 356.04, save: '8%' },
      { label: 'Pack · 5 vials', price: 548.25, save: '15%' },
      { label: 'Pack · 10 vials', price: 967.50, save: '25%' },
    ],
    overview: 'CJC-1295 without DAC (modified GRF 1-29) is a tetrasubstituted analog of the first 29 amino acids of growth hormone-releasing hormone, studied in models of GHRH receptor signaling and growth hormone regulation.',
    overviewEs: 'CJC-1295 sin DAC (GRF 1-29 modificado) es un análogo con cuatro sustituciones de los primeros 29 aminoácidos de la hormona liberadora de hormona de crecimiento, estudiado en modelos de señalización del receptor de GHRH y regulación de la hormona de crecimiento.',
    research: ['GHRH receptor', 'GH secretagogues', 'Endocrine regulation'],
  },
  {
    // El CAS 946870-92-4 que figuraba aquí resuelve en PubChem (CID 168009904) a un
    // lípido ionizable sin relación con IGF-1. Pasa el dígito de control, que es
    // justo lo que /tools/cas-number-check/ advierte: la comprobación nunca ve el
    // nombre. Se retira hasta tener uno verificable. [REVISAR HUMANO]
    slug: 'igf-1-lr3', name: 'IGF-1 LR3', cas: '', tag: 'Research use only',
    mg: '1 mg', from: 159, formula: 'N/A', weight: '9111 g/mol', pubchem: 'N/A',
    // Sin marca de agotado desde el 2026-12-26: el dueño confirmó que hay stock en EE. UU.
    photo: 'assets/products/igf-1-lr3.jpg',
    photo2: 'assets/products/igf-1-lr3-2.jpg',
    video: 'assets/products/igf-1-lr3.mp4', videoPoster: 'assets/products/igf-1-lr3-video.jpg',
    sizes: [
      { label: 'Single vial', price: 159 },
      { label: 'Pack · 3 vials', price: 438.84, save: '8%' },
      { label: 'Pack · 5 vials', price: 675.75, save: '15%' },
      { label: 'Pack · 10 vials', price: 1192.50, save: '25%' },
    ],
    overview: 'IGF-1 LR3 is a recombinant analog of insulin-like growth factor 1 with an arginine substitution at position 3 and a 13-amino-acid N-terminal extension, which lowers its affinity for IGF-binding proteins. It is studied in cell culture and in models of IGF-1 receptor signaling.',
    overviewEs: 'IGF-1 LR3 es un análogo recombinante del factor de crecimiento similar a la insulina tipo 1, con una arginina en la posición 3 y una extensión N-terminal de 13 aminoácidos que reduce su afinidad por las proteínas de unión a IGF. Se estudia en cultivo celular y en modelos de señalización del receptor de IGF-1.',
    research: ['IGF-1 receptor', 'Cell proliferation', 'Cell culture'],
  },
  {
    slug: 'tb-500', name: 'TB-500', cas: 'N/A', tag: 'Research use only',
    mg: '10 mg', from: 119, formula: 'N/A', weight: 'N/A', pubchem: 'N/A',
    photo: 'assets/products/tb-500.jpg',
    photo2: 'assets/products/tb-500-2.jpg',
    video: 'assets/products/tb-500.mp4', videoPoster: 'assets/products/tb-500-video.jpg',
    sizes: [
      { label: 'Single vial', price: 119 },
      { label: 'Pack · 3 vials', price: 328.44, save: '8%' },
      { label: 'Pack · 5 vials', price: 505.75, save: '15%' },
      { label: 'Pack · 10 vials', price: 892.50, save: '25%' },
    ],
    overview: 'TB-500 is a synthetic peptide derived from thymosin beta-4, an actin-sequestering protein. It is studied in models of actin regulation, cell migration and tissue repair.',
    overviewEs: 'TB-500 es un péptido sintético derivado de la timosina beta-4, una proteína que secuestra actina. Se estudia en modelos de regulación de la actina, migración celular y reparación de tejidos.',
    research: ['Actin regulation', 'Cell migration', 'Tissue repair'],
  },
  {
    slug: 'ss-31', name: 'SS-31', cas: '736992-21-5', tag: 'CAS # 736992-21-5',
    // Los que salen primero en «ss-31 panama» y en «ss-31 10mg» llevan las dos palabras.
    altEs: ['Elamipretida'], altEn: ['Elamipretide'],
    mg: '10 mg', from: 99, formula: 'C32H49N9O5', weight: '639.8 g/mol', pubchem: 'N/A',
    photo: 'assets/products/ss-31.jpg',
    photo2: 'assets/products/ss-31-2.jpg',
    video: 'assets/products/ss-31.mp4', videoPoster: 'assets/products/ss-31-video.jpg',
    sizes: [
      { label: 'Single vial', price: 99 },
      { label: 'Pack · 3 vials', price: 273.24, save: '8%' },
      { label: 'Pack · 5 vials', price: 420.75, save: '15%' },
      { label: 'Pack · 10 vials', price: 742.50, save: '25%' },
    ],
    overview: 'SS-31 (elamipretide) is a mitochondria-targeted tetrapeptide that associates with cardiolipin in the inner mitochondrial membrane. It is studied in models of mitochondrial function and oxidative stress.',
    overviewEs: 'SS-31 (elamipretida) es un tetrapéptido dirigido a la mitocondria que se asocia a la cardiolipina de la membrana mitocondrial interna. Se estudia en modelos de función mitocondrial y estrés oxidativo.',
    research: ['Mitochondrial function', 'Cardiolipin', 'Oxidative stress'],
  },
  {
    slug: 'epithalon', name: 'Epithalon', nameEs: 'Epitalón', altEn: ['Epitalon'], cas: '307297-39-8', tag: 'CAS # 307297-39-8',
    mg: '10 mg', from: 74, formula: 'C14H22N4O9', weight: '390.35 g/mol', pubchem: 'N/A',
    photo: 'assets/products/epithalon.jpg', outOfStock: true,
    photo2: 'assets/products/epithalon-2.jpg',
    video: 'assets/products/epithalon.mp4', videoPoster: 'assets/products/epithalon-video.jpg',
    sizes: [
      { label: 'Single vial', price: 74 },
      { label: 'Pack · 3 vials', price: 204.24, save: '8%' },
      { label: 'Pack · 5 vials', price: 314.50, save: '15%' },
      { label: 'Pack · 10 vials', price: 555.00, save: '25%' },
    ],
    overview: 'Epithalon (Ala-Glu-Asp-Gly) is a synthetic tetrapeptide modeled on epithalamin, a pineal gland extract. It is studied in models of telomerase activity and cellular aging.',
    overviewEs: 'Epithalon (Ala-Glu-Asp-Gli) es un tetrapéptido sintético basado en la epitalamina, un extracto de la glándula pineal. Se estudia en modelos de actividad de la telomerasa y envejecimiento celular.',
    research: ['Telomerase', 'Pineal biology', 'Cellular aging'],
  },
  {
    slug: 'kisspeptin', name: 'Kisspeptin-10', nameEs: 'Kisspeptina-10', cas: '374675-21-5', tag: 'CAS # 374675-21-5',
    mg: '10 mg', from: 94, formula: 'C63H83N17O14', weight: '1302.4 g/mol', pubchem: 'N/A',
    photo: 'assets/products/kisspeptin.jpg',
    photo2: 'assets/products/kisspeptin-2.jpg',
    video: 'assets/products/kisspeptin.mp4', videoPoster: 'assets/products/kisspeptin-video.jpg',
    sizes: [
      { label: 'Single vial', price: 94 },
      { label: 'Pack · 3 vials', price: 259.44, save: '8%' },
      { label: 'Pack · 5 vials', price: 399.50, save: '15%' },
      { label: 'Pack · 10 vials', price: 705.00, save: '25%' },
    ],
    overview: 'Kisspeptin-10 is the C-terminal decapeptide of kisspeptin and an agonist of the KISS1 receptor (GPR54). It is studied in models of hypothalamic-pituitary-gonadal signaling.',
    overviewEs: 'Kisspeptina-10 es el decapéptido C-terminal de la kisspeptina y agonista del receptor KISS1 (GPR54). Se estudia en modelos de señalización del eje hipotálamo-hipófisis-gónadas.',
    research: ['KISS1R signaling', 'GnRH regulation', 'Neuroendocrine models'],
  },
  {
    slug: 'bac-water', name: 'Bacteriostatic Water', nameEs: 'Agua bacteriostática', cas: 'N/A', tag: 'Laboratory diluent · 3 ml',
    mg: '3 ml', from: 10, formula: 'Water + 0.9% benzyl alcohol', weight: 'N/A', pubchem: 'N/A',
    photo: 'assets/products/bac-water.jpg',
    video: 'assets/products/bac-water.mp4', videoPoster: 'assets/products/bac-water-video.jpg',
    sizes: [
      { label: 'Single vial', price: 10 },
      { label: 'Pack · 3 vials', price: 27.60, save: '8%' },
      { label: 'Pack · 5 vials', price: 42.50, save: '15%' },
      { label: 'Pack · 10 vials', price: 75.00, save: '25%' },
    ],
    overview: 'Bacteriostatic water is sterile, nonpyrogenic water with 0.9% benzyl alcohol added as a preservative, to USP specification. It is supplied as a general laboratory diluent; the label states its composition, pH and storage conditions.',
    overviewEs: 'El agua bacteriostática es agua estéril y apirógena con alcohol bencílico al 0,9% como conservante, según la especificación USP. Se suministra como diluyente general de laboratorio; la etiqueta indica su composición, pH y condiciones de almacenamiento.',
    research: ['Sterile diluent', '0.9% benzyl alcohol', 'USP specification'],
  },
  {
    slug: 'bac-water-10ml', name: 'Bacteriostatic Water', nameEs: 'Agua bacteriostática', cas: 'N/A', tag: 'Laboratory diluent · 10 ml',
    mg: '10 ml', from: 17, formula: 'Water + 0.9% benzyl alcohol', weight: 'N/A', pubchem: 'N/A',
    photo: 'assets/products/bac-water-10ml.jpg',
    video: 'assets/products/bac-water-10ml.mp4', videoPoster: 'assets/products/bac-water-10ml-video.jpg',
    sizes: [
      { label: 'Single vial', price: 17 },
      { label: 'Pack · 3 vials', price: 46.92, save: '8%' },
      { label: 'Pack · 5 vials', price: 72.25, save: '15%' },
      { label: 'Pack · 10 vials', price: 127.50, save: '25%' },
    ],
    overview: 'Bacteriostatic water is sterile, nonpyrogenic water with 0.9% benzyl alcohol added as a preservative, to USP specification. It is supplied as a general laboratory diluent; the label states its composition, pH and storage conditions. This is the 10 ml presentation.',
    overviewEs: 'El agua bacteriostática es agua estéril y apirógena con alcohol bencílico al 0,9% como conservante, según la especificación USP. Se suministra como diluyente general de laboratorio; la etiqueta indica su composición, pH y condiciones de almacenamiento. Es la presentación de 10 ml.',
    research: ['Sterile diluent', '0.9% benzyl alcohol', 'USP specification'],
  },
];


const FAQS = [
  { q: 'What is Codex Research?', a: 'Codex Research (codexresearchlab.com) is an online supplier of research peptides for laboratory use. Orders ship from local stock in the United States (48-72 hours) and in Panama (1-2 hours in Panama City). Every batch carries a number that links the vial to a certificate of analysis from an independent laboratory. Sold for research use only, to buyers 21 or older.' },
  { q: 'Are your products verified?', a: 'Yes. Every batch comes with a certificate of analysis (COA) from an independent lab, with HPLC and mass spectrometry testing. Your vial’s batch number can be checked at codexresearchlab.com/verify/, and the full COA is available on request, before you order if you want to see it first.' },
  { q: 'How can I confirm a lab result without relying on this site?', a: 'Each lab result we publish carries the verification key issued by the laboratory that ran the test. Enter that key on the laboratory’s own site (janoshik.com/verify for Janoshik reports) and you see the laboratory’s record of that test, so the check does not depend on our pages. The published results and their keys are listed at codexresearchlab.com/verify/.' },
  { q: 'Where do you ship from and how long does it take?', a: 'Orders ship from local stock in each country. United States: $20 shipping from our U.S. stock, delivered in 48-72 hours, free over $250. Panama: $4 shipping, delivered in 1-2 hours in Panama City (interior cities like David, Chitré and Colón: next business day via Fergunson transport), free over $100. Always in sealed, protective packaging.' },
  { q: 'Are these products for human consumption?', a: 'No. All products are sold strictly for research and development purposes and are not intended for human or animal consumption.' },
  { q: 'Who can buy from Codex Research?', a: 'Adults 21 or older buying for laboratory research. At checkout you confirm that the order is for research use only and not for human or animal consumption. We do not sell for personal use, and we cancel any order that refers to human use, dosing or administration.' },
  { q: 'Do you ship internationally?', a: 'Message us on WhatsApp with your destination country and we’ll confirm coverage, timing and cost before you pay.' },
  { q: 'What payment methods do you accept?', a: 'United States: Zelle, credit card or crypto (USDC or USDT on Ethereum). Panama: Yappy, ACH Express, cash on delivery (Panama City only), credit card or crypto. Crypto is paid on our own checkout from your wallet. With a credit card you place the order on the site and we email you a secure payment link; a 3% card fee is added to the total. With Yappy, ACH Express or Zelle you place the order on the site and we send you the payment details (Yappy and ACH Express on WhatsApp, Zelle by email); the order ships once the payment is confirmed. With cash on delivery you pay the courier when the order arrives.' },
  { q: 'How should I store the products?', a: 'Lyophilized vials are stored cool and protected from light, and kept refrigerated (2-8 °C) once in solution. Every vial label shows its storage conditions.' },
  { q: 'Is Codex Research affiliated with other sites that use the name Codex?', a: 'No. Our only website is codexresearchlab.com and our email is sales@codexresearchlab.com. Our accounts are @codexresearchlab and @codexresearch.usa on Instagram, @codexresearch.usa on Threads, @codexresearchus on X, codexresearchlab on Pinterest, u/codexresearchlab on Reddit, Codex-Research-Lab on Quora and @codexresearchlab on Substack. Other stores with similar names are separate companies. Our vials carry batch numbers that begin with CDX (for example, CDX-1017), and those are the numbers you can look up at codexresearchlab.com/verify/.' },
];

// Mismo FAQ en español. Las dos listas tienen que decir lo mismo: el JSON-LD
// FAQPage de cada portada declara justo estas preguntas.
const FAQS_ES = [
  { q: '¿Qué es Codex Research?', a: 'Codex Research (codexresearchlab.com) es un proveedor en línea de péptidos de investigación para uso de laboratorio. Los pedidos salen de stock local en Panamá (1-2 horas en Ciudad de Panamá) y en Estados Unidos (48-72 horas). Cada lote lleva un número que enlaza el vial con un certificado de análisis de un laboratorio independiente. Se vende solo para investigación, a mayores de 21 años.' },
  { q: '¿Sus productos están verificados?', a: 'Sí. Cada lote viene con un certificado de análisis (COA) de un laboratorio independiente, con pruebas de HPLC y espectrometría de masas. El número de lote de tu vial se puede comprobar en codexresearchlab.com/verify/, y el COA completo está disponible si lo pides, también antes de comprar.' },
  { q: '¿Cómo confirmo un resultado de laboratorio sin depender de este sitio?', a: 'Cada resultado de laboratorio que publicamos lleva la clave de verificación que emitió el laboratorio que hizo el análisis. Al introducir esa clave en el sitio del propio laboratorio (janoshik.com/verify para los informes de Janoshik) ves el registro que el laboratorio guarda de ese análisis, así que la comprobación no depende de nuestras páginas. Los resultados publicados y sus claves están en codexresearchlab.com/verify/.' },
  { q: '¿Desde dónde envían y cuánto tarda?', a: 'Los pedidos salen de stock local en cada país. Panamá: $4 de envío, entrega en 1-2 horas en Ciudad de Panamá (interior como David, Chitré y Colón: siguiente día hábil por transporte Fergunson). Estados Unidos: $20 de envío desde nuestro stock en EE.UU., entrega en 48-72 horas. Envío gratis sobre $100 (Panamá) o $250 (EE.UU.). Siempre en empaque sellado y protegido.' },
  { q: '¿Estos productos son para consumo humano?', a: 'No. Todos los productos se venden estrictamente para fines de investigación y desarrollo, y no están destinados al consumo humano ni animal.' },
  { q: '¿Quién puede comprar en Codex Research?', a: 'Mayores de 21 años que compran para investigación de laboratorio. Al finalizar la compra confirmas que el pedido es solo para uso en investigación y no para consumo humano ni animal. No vendemos para uso personal y cancelamos cualquier pedido que hable de uso humano, dosis o administración.' },
  { q: '¿Hacen envíos internacionales?', a: 'Escríbenos por WhatsApp con tu país de destino y te confirmamos cobertura, tiempo y costo antes de que pagues.' },
  { q: '¿Qué métodos de pago aceptan?', a: 'Panamá: Yappy, ACH Express, efectivo contra entrega (solo en Ciudad de Panamá), tarjeta de crédito o cripto (USDC o USDT en Ethereum). Estados Unidos: Zelle, tarjeta de crédito o cripto. La cripto se paga en nuestro propio checkout desde tu wallet. Con tarjeta de crédito haces el pedido en el sitio y te enviamos por correo un enlace de pago seguro; se suma un cargo del 3% al total. Con Yappy, ACH Express o Zelle haces el pedido en el sitio y te mandamos los datos de pago (Yappy y ACH Express por WhatsApp, Zelle por correo); el pedido sale en cuanto se confirma el pago. Con efectivo contra entrega le pagas al mensajero cuando recibes el pedido.' },
  { q: '¿Cómo debo almacenar los productos?', a: 'Los viales liofilizados se guardan en un lugar fresco y protegidos de la luz, y refrigerados (2-8 °C) una vez en disolución. La etiqueta de cada vial indica sus condiciones de almacenamiento.' },
  { q: '¿Codex Research tiene relación con otros sitios que usan el nombre Codex?', a: 'No. Nuestro único sitio web es codexresearchlab.com y nuestro correo es sales@codexresearchlab.com. Nuestras cuentas son @codexresearchlab y @codexresearch.usa en Instagram, @codexresearch.usa en Threads, @codexresearchus en X, codexresearchlab en Pinterest, u/codexresearchlab en Reddit, Codex-Research-Lab en Quora y @codexresearchlab en Substack. Otras tiendas con nombres parecidos son empresas distintas. Nuestros viales llevan números de lote que empiezan por CDX (por ejemplo, CDX-1017), y esos son los números que se pueden consultar en codexresearchlab.com/verify/.' },
];


// Existencias reales POR BODEGA. Panamá y Estados Unidos son almacenes
// distintos: un vial en Panamá no sirve para despachar un pedido de Miami.
//
// GENERADO desde el panel de inventario (inventory.php → "Llevar estos
// números a la tienda"). No editar a mano: lo que aquí se escriba se pierde
// en la siguiente copia, y peor, dejaría de coincidir con lo que el servidor
// permite cobrar.
//
// Con menos de 10 se muestra "Only N left" y la cantidad no puede pasar de
// ahí. Con cero, el producto queda agotado para ese país.
const STOCK_BY_COUNTRY = {
  PA: { 'ahk-cu': 1, 'bac-water': 5, 'bac-water-10ml': 59, 'bpc-157': 0, 'ghk-cu': 21, 'ipamorelin': 11, 'mots-c': 13, 'nad-plus': 9, 'pt-141': 19, 'retatrutide': 5, 'ss-31': 19, 'tb-500': 17, 'tirzepatide': 0 },
  US: { 'ahk-cu': 0, 'bac-water': 140, 'bac-water-10ml': 0, 'bpc-157': 20, 'ghk-cu': 30, 'ipamorelin': 0, 'mots-c': 30, 'nad-plus': 0, 'pt-141': 0, 'retatrutide': 80, 'tb-500': 0, 'tirzepatide': 0 },
};

// Lo que el inventario todavía no controla sigue como antes, con 25: un
// producto ausente de la tabla no debe quedar bloqueado por omisión.
const STOCK_DEFAULT = 25;

/* Las páginas de producto y los artículos son los MISMOS para los dos países
   (build-seo.js genera un solo HTML). Para ese marcado vale el mejor caso:
   algo con existencias en cualquier bodega está disponible. Quien decide de
   verdad es el servidor cuando se va a cobrar. */
STOCK_BY_COUNTRY.ANY = PRODUCTS.reduce((acc, p) => {
  const pa = STOCK_BY_COUNTRY.PA[p.slug], us = STOCK_BY_COUNTRY.US[p.slug];
  if (pa != null || us != null) acc[p.slug] = Math.max(pa || 0, us || 0);
  return acc;
}, {});

// El catálogo puede marcar un producto agotado a mano (outOfStock en el
// producto). Esa decisión manda siempre sobre el conteo.
PRODUCTS.forEach((p) => { p.catalogOut = !!p.outOfStock; });

/* Aplica las existencias de una bodega. Se llama al cargar y cada vez que el
   visitante cambia de país, desde country.js. Además de p.stock ajusta
   p.outOfStock, que es lo que ya respetan el catálogo, la ficha y el carrito:
   así un cero en la bodega bloquea la compra sin tocar cada vista. */
function applyStock(code) {
  const tabla = STOCK_BY_COUNTRY[code] || STOCK_BY_COUNTRY.ANY || {};
  PRODUCTS.forEach((p) => {
    const n = tabla[p.slug];
    p.stock = n != null ? n : STOCK_DEFAULT;
    p.outOfStock = p.catalogOut || p.stock === 0;
  });
}

/* Reemplaza la tabla de existencias con la que manda el servidor.
   La de arriba es una foto del día en que se publicó el sitio; esta es la de
   ahora. Solo entra si trae las dos bodegas: media tabla haría desaparecer
   productos que sí hay. El país lo vuelve a aplicar quien llama. */
let STOCK_LIVE = false;
function stockIsLive() { return STOCK_LIVE; }
function setStock(tabla) {
  if (!tabla || !tabla.PA || !tabla.US) return false;
  STOCK_LIVE = true;
  STOCK_BY_COUNTRY.PA = tabla.PA;
  STOCK_BY_COUNTRY.US = tabla.US;
  STOCK_BY_COUNTRY.ANY = PRODUCTS.reduce((acc, p) => {
    const pa = tabla.PA[p.slug], us = tabla.US[p.slug];
    if (pa != null || us != null) acc[p.slug] = Math.max(pa || 0, us || 0);
    return acc;
  }, {});
  return true;
}

// Base hasta que country.js diga cuál es el país: el mejor caso, para que una
// página que se pinta antes de resolver el país no marque nada agotado de más.
applyStock('ANY');

// ---------------------------------------------------------------------------
// REBAJA GENERAL DE LA TIENDA
// ---------------------------------------------------------------------------
// Para APAGAR la oferta: `active: false`. Los precios vuelven solos a los de
// lista, sin tener que tocar ningún producto.
//
// El descuento se aplica UNA sola vez, aquí: cada presentación guarda su precio
// de lista en `list` y `price` pasa a ser el precio rebajado. Todo lo demás
// (tarjetas, página de producto, carrito, checkout y el prices.json que usa el
// servidor para cotizar los pagos en cripto) sigue leyendo `price` sin
// enterarse de que hay oferta. Es importante que sea así: si el navegador y el
// servidor calcularan el descuento por separado, un centavo de diferencia
// tumbaría el pago en cripto.
// `until` es la fecha en que termina (inclusive). Solo se usa para el texto
// que ve el cliente: la oferta NO se apaga sola, hay que poner active en
// false, re-generar prices.json y volver a subirlo a Hostinger.
const SALE = { active: false, percent: 20, until: '2026-08-20', label: '20% OFF everything' };

const salePrice = (list) => Math.round(list * (100 - SALE.percent)) / 100;

if (SALE.active) {
  PRODUCTS.forEach((p) => {
    p.listFrom = p.from;
    p.from = salePrice(p.from);
    p.sizes.forEach((s) => { s.list = s.price; s.price = salePrice(s.price); });
  });
}

// ---------------------------------------------------------------------------
// PROMOS POR PRODUCTO, CON FECHA
// ---------------------------------------------------------------------------
// Una línea por promo: producto, presentación, % y último día (inclusive, hora
// de Panamá). Igual que la rebaja general, el descuento se aplica UNA sola vez,
// aquí: la presentación guarda su precio de lista en `list` y `price` pasa a ser
// el rebajado, así que tarjetas, ficha, carrito y prices.json leen lo mismo.
// Los packs no se tocan: siguen saliendo del precio de lista del vial.
//
// La ficha pinta el contador con `promoEnd` y lo apaga sola al vencer, pero el
// PRECIO sigue rebajado hasta que se borre la línea y se republique (el
// servidor cobra con prices.json, que sólo cambia al publicar). Para terminar
// una promo: borrar su línea, `node build-seo.js` y publicar.
const PROMOS = [
  { slug: 'tesamorelin-20mg', size: 'Single vial', percent: 12, until: '2027-01-15' },
];

// Fin del último día en Panamá (UTC-5 todo el año; coincide con la hora del
// este de EE. UU. en enero). El contador y la etiqueta usan el mismo instante.
const promoEndsAt = (s) => new Date(s.promoEnd + 'T23:59:59-05:00');

if (!SALE.active) {
  PROMOS.forEach((pr) => {
    const p = PRODUCTS.find((x) => x.slug === pr.slug);
    const s = p && p.sizes.find((z) => z.label === pr.size);
    if (!s || s.list != null) return;
    s.list = s.price;
    s.price = Math.round(s.list * (100 - pr.percent)) / 100;
    s.promoEnd = pr.until;
    s.promoPct = pr.percent;
    const min = Math.min(...p.sizes.map((z) => z.price));
    if (min < p.from) { p.listFrom = p.from; p.from = min; }
  });
}

// Per-country config: shipping, delivery promise and payment methods.
// Both countries use USD, product prices are identical.
const COUNTRIES = {
  US: {
    code: 'US', label: 'United States', flag: '🇺🇸',
    shipping: { flat: 20, freeThreshold: 250 },
    eta: 'Delivery in 48-72 h', etaShort: '48-72 h',
    etaFigure: '48-72 h', etaFigureLabel: 'Delivery in the U.S.',
    payments: [
      { id: 'zelle', label: 'Zelle', sub: 'Details by email' },
      // Tarjeta (2026-12-20): no se cobra en el sitio. El pedido se registra y
      // el dueño manda por correo el enlace de pago. `fee` es el recargo que se
      // suma al total (0.03 = 3%); lo aplica compute() en cart-page.js.
      { id: 'card', label: 'Credit card', short: 'Card', sub: 'Link by email · +3%', fee: 0.03,
        hint: 'We email you a secure payment link. A 3% card fee is added to the total.' },
      { id: 'crypto', label: 'Crypto · USDC or USDT (Ethereum)', short: 'Crypto', sub: 'USDC · USDT' },
    ],
  },
  PA: {
    code: 'PA', label: 'Panamá', flag: '🇵🇦',
    shipping: { flat: 4, freeThreshold: 100 },
    eta: 'Panama City: 1-2 h · Interior: next-day', etaShort: '1-2 h in Panama City',
    etaFigure: '1-2 h', etaFigureLabel: 'Delivery in Panama City',
    // `short` es el nombre corto (fichas de pago, barra fija del carrito, pie);
    // `sub`, la segunda línea de la ficha; `hint`, la frase que explica el
    // método elegido bajo la rejilla del checkout.
    // Efectivo: contra entrega, solo en Ciudad de Panamá (al interior va por
    // transporte y no hay quien cobre). ACH Express y efectivo desde 2026-12-03.
    payments: [
      { id: 'yappy', label: 'Yappy', sub: 'Mobile payment',
        hint: 'We send you the payment details on WhatsApp as soon as you order.' },
      { id: 'ach', label: 'ACH Express', sub: 'Bank transfer',
        hint: 'Bank transfer from your online banking. We send you the account details on WhatsApp.' },
      { id: 'cash', label: 'Cash on delivery', short: 'Cash', sub: 'On delivery',
        hint: 'You pay the courier when the order arrives. Panama City only.' },
      { id: 'card', label: 'Credit card', short: 'Card', sub: 'Link by email · +3%', fee: 0.03,
        hint: 'We email you a secure payment link. A 3% card fee is added to the total.' },
      { id: 'crypto', label: 'Crypto · USDC or USDT (Ethereum)', short: 'Crypto', sub: 'USDC · USDT' },
    ],
  },
};

/* Datos para pagar con Zelle (US) o con Yappy / ACH Express (PA). Son pagos
   manuales: el pedido se registra en el sitio y se confirma a mano al ver el
   dinero. Si se rellenan, la confirmación del pedido los enseña; vacíos, dice
   que se mandan por WhatsApp (Yappy, ACH Express) o por correo (Zelle). El
   efectivo contra entrega no lleva datos: se paga al recibir. La tarjeta
   tampoco: el sitio no la cobra (sin procesador propio desde el 2026-10-17);
   el pedido se registra y el enlace de pago se manda por correo. */
const MANUAL_PAY = {
  zelle: { to: '', name: '' },   // correo o teléfono de Zelle, y a nombre de quién
  yappy: { to: '', name: '' },   // número de Yappy (o @directorio), y a nombre de quién
  ach: { to: '', name: '' },     // banco + número de cuenta, y a nombre de quién
};

const COUPONS = {
  // Un cupón de porcentaje lleva `packs: false` para que el % sólo cuente los
  // viales sueltos (los packs ya llevan su descuento; sin eso un pack de 10 con
  // un 10% quedaba en 32,5%). Lo lee también el servidor: va en prices.json
  // (quote-lib.php). Hoy no hay ninguno.
  FREESHIP: { type: 'freeship', label: 'Free shipping' },
};

// Lotes válidos (/verify/). Clave = número de lote. Valor = datos del producto
// (o null para un lote genérico/universal). Agrega o actualiza aquí.
/* Lotes reales en registro. Cada entrada admite además tres campos OPCIONALES
   copiados del certificado real: `purity` ('99.1%'), `date` ('Jul 10, 2026') y
   `lab` (nombre del laboratorio). La ficha los muestra solo si existen: sin
   ellos enseña la especificación de compra, nunca un resultado inventado. */
const BATCHES = {
  'CDX-2607-001': { product: 'Retatrutide', slug: 'retatrutide', mg: '10 mg' },
  'CDX-2607-002': { product: 'BPC-157',     slug: 'bpc-157',     mg: '10 mg' },
  'CDX-2607-003': { product: 'GHK-Cu',      slug: 'ghk-cu',      mg: '100 mg' },
  'CDX-2607-004': { product: 'AHK-Cu',      slug: 'ahk-cu',      mg: '50 mg' },
  'CDX-2607-005': { product: 'Tirzepatide', slug: 'tirzepatide', mg: '20 mg' },
  'CDX-2607-006': { product: 'MOTS-c',      slug: 'mots-c',      mg: '10 mg' },
  'CDX-2607-007': { product: 'Ipamorelin',  slug: 'ipamorelin',  mg: '10 mg' },
  'CDX-2607-008': { product: 'PT-141',      slug: 'pt-141',      mg: '10 mg' },
  'CDX-2607-009': { product: 'Retatrutide', slug: 'retatrutide', mg: '30 mg' },
  // Lote universal: aplica a todos los productos. El COA en cambio es por
  // compuesto, así que los resultados van por slug en `results` y la ficha solo
  // pinta los del producto que los tiene; los demás siguen con la especificación.
  'CDX-1017': {
    results: {
      retatrutide: {
        purity: '99.777%', content: '10.33 mg', date: 'Oct 2, 2026', lab: 'Janoshik',
        labKey: '9UIDR6QE68DG', coa: 'assets/coa/cdx-1017-retatrutide-10mg.webp',
      },
      tirzepatide: {
        purity: '99.660%', content: '19.10 mg', date: 'Nov 10, 2026', lab: 'Janoshik',
        labKey: 'BTPWYJX55835', coa: 'assets/coa/cdx-1017-tirzepatide-20mg.webp',
      },
      'tesamorelin-20mg': {
        purity: '97.851%', content: '20.15 mg', date: 'Nov 10, 2026', lab: 'Janoshik',
        labKey: 'DPLC1HX8HFRR', coa: 'assets/coa/cdx-1017-tesamorelin-20mg.webp',
      },
      'bpc-157': {
        purity: '99.833%', content: '11.74 mg', date: 'Nov 11, 2026', lab: 'Janoshik',
        labKey: 'DETSERG74515', coa: 'assets/coa/cdx-1017-bpc-157-10mg.webp',
      },
    },
  },
};

/* Lote vigente que muestran TODAS las fichas. Los CDX-2607-* de arriba quedan
   solo como registro para que /verify/ siga validando viales ya entregados.
   Vacío ('') = volver a mostrar el lote propio de cada producto. */
const CURRENT_BATCH = 'CDX-1017';

/* Lote en stock de un producto, para que la ficha muestre un número que el
   visitante puede comprobar en /verify/ sin escribirle a nadie. Empareja por
   concentración cuando hay más de uno (retatrutide tiene 10 y 30 mg). */
function batchFor(slug, mg) {
  if (CURRENT_BATCH) {
    const b = BATCHES[CURRENT_BATCH] || {};
    return Object.assign({ code: CURRENT_BATCH }, (b.results && b.results[slug]) || {});
  }
  const hits = Object.keys(BATCHES).filter((c) => BATCHES[c] && BATCHES[c].slug === slug);
  if (!hits.length) return null;
  const code = (mg && hits.find((c) => BATCHES[c].mg === mg)) || hits[0];
  return Object.assign({ code }, BATCHES[code]);
}

const SHIPPING_LINE_ES = 'Los pedidos salen de stock local en cada país. Panamá: $4 de envío, entrega en 1-2 horas en ' +
  'Ciudad de Panamá (interior como David, Chitré y Colón: siguiente día hábil por transporte Fergunson). ' +
  'Estados Unidos: $20 desde nuestro stock en EE.UU., 48-72 horas. Envío gratis sobre $100 (Panamá) o $250 (EE.UU.). ' +
  'Siempre en empaque sellado y protegido, con cada vial etiquetado con su compuesto, concentración y número de lote.';

/* Bloque «[Producto] en Panamá» de la ficha en español. Lo hornea build-seo.js y
   lo repinta product.js al hidratar: un solo texto para los dos, o Google vería
   uno distinto en el HTML crudo y en la página renderizada. Solo datos que ya
   están en este archivo (envío, pago, lote), nada que no se pueda comprobar. */
const nameEs = (p) => p.nameEs || p.name;

/* Descriptor de la tarjeta (2026-12-31): la línea gris de encima del nombre dice
   qué es el compuesto, no su número CAS. El texto en inglés es el que lleva
   impreso la etiqueta del vial; el español es su traducción. NAD+ es la
   excepción: su línea es el nombre completo del compuesto. Sólo describe la
   molécula: nada de efectos ni de usos. Un producto sin fila aquí conserva su
   `tag` (el agua, por ejemplo). El CAS sigue en la ficha. */
const DESCRIPTOR = {
  'tirzepatide':      ['GIP / GLP-1 receptor agonist', 'Agonista de receptores GIP / GLP-1'],
  'retatrutide':      ['GIP / GLP-1 / glucagon receptor agonist', 'Agonista de receptores GIP / GLP-1 / glucagón'],
  'retatrutide-20mg': ['GIP / GLP-1 / glucagon receptor agonist', 'Agonista de receptores GIP / GLP-1 / glucagón'],
  'retatrutide-30mg': ['GIP / GLP-1 / glucagon receptor agonist', 'Agonista de receptores GIP / GLP-1 / glucagón'],
  'bpc-157':          ['15-amino acid peptide', 'Péptido de 15 aminoácidos'],
  'mots-c':           ['Mitochondrial-derived peptide', 'Péptido de origen mitocondrial'],
  'ipamorelin':       ['GHS-R1a agonist pentapeptide', 'Pentapéptido agonista de GHS-R1a'],
  'ghk-cu':           ['Copper-binding tripeptide complex', 'Complejo de tripéptido y cobre'],
  'ghk-cu-50mg':      ['Copper-binding tripeptide complex', 'Complejo de tripéptido y cobre'],
  'ahk-cu':           ['Copper-binding tripeptide complex', 'Complejo de tripéptido y cobre'],
  'pt-141':           ['Melanocortin receptor agonist', 'Agonista de receptores de melanocortina'],
  'nad-plus':         ['Nicotinamide adenine dinucleotide', 'Nicotinamida adenina dinucleótido'],
  'tesamorelin':      ['N-hexenoyl GHRH analog', 'Análogo N-hexenoilo de GHRH'],
  'tesamorelin-20mg': ['N-hexenoyl GHRH analog', 'Análogo N-hexenoilo de GHRH'],
  'cjc-1295-no-dac':  ['GHRH (1-29) analog', 'Análogo de GHRH (1-29)'],
  'igf-1-lr3':        ['Recombinant IGF-1 analog', 'Análogo recombinante de IGF-1'],
  'tb-500':           ['Synthetic thymosin β4 fragment', 'Fragmento sintético de timosina β4'],
  'ss-31':            ['Mitochondria-targeted tetrapeptide', 'Tetrapéptido dirigido a la mitocondria'],
  'epithalon':        ['Synthetic pineal tetrapeptide', 'Tetrapéptido pineal sintético'],
  'kisspeptin':       ['KISS1R agonist decapeptide', 'Decapéptido agonista de KISS1R'],
};
const descriptor = (p, es) => (DESCRIPTOR[p.slug] ? DESCRIPTOR[p.slug][es ? 1 : 0] : '');
// La otra grafía con la que también se busca el compuesto («ipamorelin» además de
// «ipamorelina»). `altEs` la fija a mano cuando hay más de una: los GLP se buscan en
// Panamá por el compuesto («tirzepatida», «retatrutide») y la tienda los vende como
// GLP2-T / GLP3-R; nombrarlos en la ficha ES lo decidió el dueño el 2026-10-18.
const altNamesEs = (p) => p.altEs || (p.nameEs && p.nameEs !== p.name && !/^bac-water/.test(p.slug) ? [p.name] : []);
/* El compuesto también en la ficha en inglés (decisión del dueño, 2026-12-22): en
   EE. UU. se busca «retatrutide 10mg» y todo lo que sale en «glp3-r 10mg» lleva las dos
   palabras. `altEn` lo fija por producto; el carrito, el catálogo y los pedidos siguen
   con `p.name`. */
const altNamesEn = (p) => p.altEn || [];
const nameEnFull = (p) => (altNamesEn(p).length ? `${p.name} (${altNamesEn(p)[0]})` : p.name);
/* Fichas que llevan la presentación junto al nombre en el H1, el título y la pregunta
   de precio. Las tres de retatrutide compartían «Retatrutide en Panamá» / «GLP3-R» y
   Search Console repartía la misma demanda entre ellas (auditoría 16-dic-2026, M2).
   Tesamorelina entró el 22-dic-2026 y SS-31 el 24. GHK-Cu y el agua tienen el mismo
   caso: para extenderlo basta con añadirlos aquí. Lo usan build-seo.js y product.js:
   un solo H1 para los dos. */
const PRES_IN_NAME = /^(retatrutide|tesamorelin|ss-31|bpc-157|tirzepatide|ghk-cu|tb-500|mots-c|nad-plus|ipamorelin|pt-141|kisspeptin|ahk-cu|cjc-1295-no-dac|igf-1-lr3|epithalon)/;
const presInName = (p) => PRES_IN_NAME.test(p.slug);
const h1Es = (p) => (presInName(p) ? `${nameEs(p)} ${p.mg} en Panamá` : `${nameEs(p)} en Panamá`);
const h1En = (p) => (presInName(p) ? `${nameEnFull(p)} ${p.mg}` : nameEnFull(p));
/* Presentación agotada con una hermana en stock: el botón dice «Agotado» y esto dice
   cuál sí hay. Tesamorelina 10 mg salía primera en «tesamorelina precio panama» y
   dejaba al visitante sin salida. Solo en el navegador (product.js): depende del país. */
function oosAltHtml(p, es) {
  if (!p.outOfStock) return '';
  const sib = PRODUCTS.filter((x) => x.name === p.name && x.slug !== p.slug && !x.outOfStock);
  if (!sib.length) return '';
  const link = (x) => (es ? `<a href="es/product/${x.slug}/">${nameEs(x)} ${x.mg}</a>`
    : `<a href="product/${x.slug}/">${x.name} ${x.mg}</a>`);
  return `${es ? 'Disponible ahora' : 'Available now'}: ${sib.map(link).join(es ? ' y ' : ' and ')}`;
}
/* Resultado de laboratorio en una variante que no lleva ficha técnica (tesamorelina
   20 mg tiene análisis y la ficha larga vive en la de 10 mg). */
function labBlock(p, es) {
  if (!presInName(p) || (es ? FICHA_ES : FICHA_EN)[p.slug]) return '';
  const note = es ? labNoteEs(p) : labNoteEn(p);
  if (!note) return '';
  const main = PRODUCTS.find((x) => x.name === p.name && (es ? FICHA_ES : FICHA_EN)[x.slug]);
  // En español la variante ya trae la ficha técnica y el enlace a la principal (fichaVarEs).
  const more = !main || (es && fichaVarEs(p)) ? '' : (es
    ? `<p>La secuencia, la masa esperada y qué revisar en el certificado están en la <a href="es/product/${main.slug}/">ficha técnica de ${nameEs(main)}</a>.</p>`
    : `<p>The sequence, the expected mass and what to check on the certificate are on the <a href="product/${main.slug}/">${nameEnFull(main)} technical data page</a>.</p>`);
  return `<div class="pd-panama pd-extra"><h2>${es ? `Análisis independiente de ${nameEs(p)} ${p.mg}` : `Independent lab test of ${nameEnFull(p)} ${p.mg}`}</h2>${note}
${more}</div>`;
}
/* Enlace a las otras presentaciones, en las fichas que no llevan tabla de precios
   (la tabla ya las enlaza): cada variante apunta a la principal con su nombre. */
function siblingsLine(p, es) {
  if (!presInName(p)) return '';
  const F = es ? FICHA_ES : FICHA_EN;
  if (F[p.slug] && F[p.slug].priceTable) return '';
  if (es && fichaVarEs(p)) return '';
  const sib = PRODUCTS.filter((x) => x.name === p.name && x.slug !== p.slug);
  if (!sib.length) return '';
  const link = (x) => (es
    ? `<a href="es/product/${x.slug}/">${nameEs(x)} ${x.mg}</a>${x.outOfStock ? ' (agotado)' : ''}`
    : `<a href="product/${x.slug}/">${nameEnFull(x)} ${x.mg}</a>${x.outOfStock ? ' (out of stock)' : ''}`);
  return `<p class="pd-siblings">${es ? 'Otras presentaciones' : 'Other presentations'}: ${sib.map(link).join(es ? ' y ' : ' and ')}.</p>`;
}
/* Enlaces a los otros compuestos de la misma área de investigación. Una ficha no
   enlazaba a ninguna otra: el buscador sólo llegaba a cada una desde el catálogo.
   De cada compuesto va una presentación, la que lleva la ficha completa en ese
   idioma. El área sólo nombra el campo de estudio (ver AREAS). */
const AREA_ES = { metabolic: 'Metabólico', tissue: 'Modelos de tejido', copper: 'Péptidos de cobre',
  'gh-axis': 'Eje GH', mitochondrial: 'Mitocondrial', neuroendocrine: 'Neuroendocrino',
  supplies: 'Insumos de laboratorio' };
function areaLine(p, es) {
  const area = AREAS.find((a) => a.slugs.includes(p.slug));
  if (!area) return '';
  const F = es ? FICHA_ES : FICHA_EN;
  const seen = {};
  area.slugs.forEach((slug) => {
    const x = PRODUCTS.find((y) => y.slug === slug);
    if (!x || x.name === p.name) return;
    if (!seen[x.name] || (F[x.slug] && !F[seen[x.name].slug])) seen[x.name] = x;
  });
  const others = Object.keys(seen).map((k) => seen[k]);
  if (!others.length) return '';
  const link = (x) => (es
    ? `<a href="es/product/${x.slug}/">${nameEs(x)} ${x.mg}</a>`
    : `<a href="product/${x.slug}/">${nameEnFull(x)} ${x.mg}</a>`);
  const list = (arr, y) => (arr.length < 2 ? arr.join('')
    : `${arr.slice(0, -1).join(', ')} ${y} ${arr[arr.length - 1]}`);
  return es
    ? `<p class="pd-area">Misma área de investigación (${AREA_ES[area.key]}): ${list(others.map(link), /^(i|hi)/i.test(nameEs(others[others.length - 1])) ? 'e' : 'y')}.</p>`
    : `<p class="pd-area">Other compounds in the ${area.label} area: ${list(others.map(link), 'and')}.</p>`;
}
/* Variante → ficha principal en /es/ (la de 3 ml del agua declara canonical a la de
   10 ml). Vivía en build-seo.js; está aquí porque el índice de abajo no debe enlazar
   una ficha que no es canónica de sí misma. */
const ES_CANONICAL = { 'bac-water': 'bac-water-10ml' };
/* Índice de compuestos por área, con enlace a cada ficha (2026-12-27). La portada no
   enlazaba ninguna ficha en su HTML (las tarjetas las pinta app.js) y cada ficha sólo
   llegaba a las de su área. Lo hornea build-seo.js en las portadas y en las 44 fichas,
   y product.js lo repone al hidratar. Un compuesto con varias presentaciones va en un
   solo elemento: el nombre con la primera y las demás por sus mg. `current` es la
   ficha que lo muestra y sale sin enlace. */
function compoundIndex(es, current, tag, tiles) {
  // `tiles` (sólo la portada, 2026-12-31): cada área es una ficha con la foto
  // de su tarjeta y una flecha al catálogo ya filtrado, y una ficha final
  // lleva al catálogo entero. Los enlaces a las fichas son los mismos. Sin
  // `tiles` (pie de las fichas de producto) sale la tabla de siempre.
  const num = (x) => parseFloat(String(x.mg).replace(',', '.')) || 0;
  const arrow = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  const cat = `${es ? 'es/' : ''}catalog/`;
  const rows = AREAS.map((a) => {
    const groups = [];
    a.slugs.forEach((slug) => {
      const x = PRODUCTS.find((y) => y.slug === slug);
      if (!x || (es && ES_CANONICAL[slug])) return;
      const g = groups.find((h) => h[0].name === x.name);
      if (g) g.push(x); else groups.push([x]);
    });
    if (!groups.length) return '';
    const one = (x, i) => {
      const label = i ? x.mg : `${es ? nameEs(x) : nameEnFull(x)} ${x.mg}`;
      return x.slug === current ? `<span aria-current="page">${label}</span>`
        : `<a href="${es ? 'es/' : ''}product/${x.slug}/">${label}</a>`;
    };
    const item = (g) => `<span class="cmp-item">${g.slice().sort((x, y) => num(x) - num(y)).map(one).join(' · ')}</span>`;
    const name = es ? AREA_ES[a.key] : a.label;
    if (!tiles) return `<div><dt>${name}</dt><dd>${groups.map(item).join('')}</dd></div>`;
    // «Insumos» no tiene tarjeta de área en la portada, así que no tiene foto.
    const photo = a.key === 'supplies'
      ? '<span class="cmp-photo cmp-photo-ico" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.800 3h10.400a2 2 0 0 0 1.800-3l-5-9V3"/></svg></span>'
      : `<img class="cmp-photo" src="assets/areas/${a.key}.webp" alt="" width="44" height="44" loading="lazy" decoding="async">`;
    const go = `<a class="cmp-go" href="${cat}?area=${a.key}" aria-label="${es ? `Ver ${name} en el catálogo` : `See ${name} in the catalog`}">${arrow}</a>`;
    return `<div><dt>${photo}<span>${name}</span>${go}</dt><dd>${groups.map(item).join('')}</dd></div>`;
  }).join('');
  const all = !tiles ? '' : `<div class="cmp-all"><dt>${es ? 'Catálogo completo' : 'Full catalog'}</dt><dd><span>${es
    ? `Los ${PRODUCTS.length} productos, con precio y disponibilidad.`
    : `All ${PRODUCTS.length} products, with price and availability.`}</span><a class="btn" href="${cat}">${es ? 'Ver el catálogo' : 'Shop the catalog'} ${arrow}</a></dd></div>`;
  const h = tag || 'h2';
  const title = es ? 'Todos los compuestos por área de investigación' : 'All compounds by research area';
  return `<nav class="cmp-index${tiles ? ' cmp-tiles' : ''}" aria-label="${title}"><${h}>${title}</${h}><dl>${rows}${all}</dl></nav>`;
}
/* Filas de la ficha técnica para el bloque «en breve» de la guía del compuesto
   (build-seo.js). La fila de la forma física no va: describe el vial, no la molécula. */
function fichaRows(p, es) {
  const f = (es ? FICHA_ES : FICHA_EN)[p.slug];
  return f ? f.rows.filter((r) => !/^(Form|Forma)$/.test(r[0])) : [];
}
/* Estado de una presentación en la guía del compuesto. Mira las dos bodegas, no el
   país del visitante: el artículo en inglés habla de la de EE. UU. y el de español de
   la de Panamá. Lo hornea build-seo.js y article.js lo repinta con el stock en vivo. */
function guideState(p, es) {
  const pa = (STOCK_BY_COUNTRY.PA || {})[p.slug];
  const inPa = !p.catalogOut && (pa == null || pa > 0);
  if (es) return inPa ? 'entrega en 1-2 h en Ciudad de Panamá' : 'agotado por ahora en Panamá';
  if (!p.catalogOut && usShipping(p) === 'us') return 'ships from U.S. stock in 48-72 h';
  return inPa ? 'in stock in Panama City' : 'out of stock for now';
}
function panamaBlockEs(p) {
  const n = nameEs(p);
  const from = Math.min(...p.sizes.map((z) => z.price)).toFixed(2);
  const water = /^bac-water/.test(p.slug);
  const batch = !water && batchFor(p.slug, p.mg);
  return `<h2>Entrega y pago en Panamá</h2>
<p>Los pedidos de ${n} ${p.mg} en Panamá salen de nuestro inventario local. En Ciudad de Panamá
la entrega tarda de 1 a 2 horas; en el interior (David, Chitré, Colón y otras ciudades), llega
el siguiente día hábil por transporte Fergunson. El envío cuesta $4 y es gratis en pedidos sobre
$100. El precio es el mismo en todo el país, desde $${from} USD, y se paga con Yappy, ACH
Express, tarjeta de crédito o cripto; en Ciudad de Panamá también en efectivo contra entrega.</p>
<p>${batch ? `Cada vial lleva impreso su número de lote (el vigente es ${batch.code}) y se puede
comprobar en la <a href="es/verify/">página de verificación</a>, con el certificado de análisis
de un laboratorio independiente disponible antes de comprar. ` : ''}Solo para uso de
investigación en laboratorio. Más detalles en <a href="es/comprar-peptidos-panama/">cómo comprar
péptidos de investigación en Panamá</a>.</p>`;
}

/* EE. UU. en las fichas en inglés (SEO EE. UU., 2026-11-04). Tres estados según la
   bodega de EE. UU.: 'us' si hay stock declarado allá, 'pa' si la tabla dice 0 (solo
   sale de Panamá) y '' si el producto no está en la tabla (no se sabe: se deja el texto
   de siempre). Los GLP-1 estuvieron fuera hasta el 2026-11-18 por la Fase 0 del análisis
   de EE. UU.; ese día el dueño decidió seguir vendiéndolos allí y darles el mismo empuje
   SEO que al resto, así que siguen la misma regla de stock. */
const GLP_US = /^(retatrutide|tirzepatide)/;
/* 2026-12-26, decisión del dueño: TODAS las fichas en inglés se orientan a EE. UU. y
   se tratan como stock de allá («U.S. stock, 48-72 h»), figure o no el producto en la
   tabla de la bodega de EE. UU. Se le avisó de que la tienda sigue vendiendo según
   Inventario: mientras la bodega de EE. UU. diga 0, el visitante de allá ve el botón
   «Out of stock» aunque la ficha anuncie stock. US_ALL = false devuelve la regla
   anterior, por bodega.
   Cuarto estado, 'us-out': producto marcado agotado a mano (catalogOut). Se orienta a
   EE. UU. igual (línea de envío de los dos países, schema, tabla de precios), pero sin
   «U.S. stock» en el título ni el bloque de EE. UU.: la tienda no lo vende ahora. */
const US_ALL = true;
function usShipping(p) {
  if (US_ALL) return p.catalogOut ? 'us-out' : 'us';
  const n = STOCK_BY_COUNTRY.US && STOCK_BY_COUNTRY.US[p.slug];
  if (n == null) return '';
  // La marca manual de agotado gana al inventario, igual que en el catálogo
  // (catalogOut): una ficha que la tienda no vende no se anuncia con stock en EE. UU.
  if (p.catalogOut) return 'pa';
  return n > 0 ? 'us' : 'pa';
}

/* Fichas sin envío a EE. UU. (auditoría SEO 2026-11-18, C1): lo que no está en la
   tabla de stock de EE. UU. Antes heredaban la línea genérica «U.S. in 48-72 h» en la
   meta, el FAQ y el JSON-LD sin bodega que la respaldara. Si un producto entra a la
   tabla de US, vuelve a ofrecerse allá solo. Los GLP-1 quedan fuera de esta regla:
   el dueño decidió el 2026-11-18 seguir vendiéndolos en EE. UU., así que una
   presentación GLP que no esté en la tabla conserva la línea de dos países. */
function noUsShipping(p) { return !GLP_US.test(p.slug) && usShipping(p) === ''; }

/* Bloque «Shipping and payment in the U.S.»: solo productos con stock en EE. UU. y sin
   el agua (la Fase 0 la saca del empuje en EE. UU.). Lo hornea build-seo.js y lo
   repinta product.js con el stock en vivo, así que desaparece si la bodega se vacía. */
function usBlockEn(p) {
  if (usShipping(p) !== 'us' || /^bac-water/.test(p.slug)) return '';
  const from = Math.min(...p.sizes.map((z) => z.price)).toFixed(2);
  const s = COUNTRIES.US.shipping;
  const batch = batchFor(p.slug, p.mg);
  return `<h2>Shipping and payment in the U.S.</h2>
<p>U.S. orders of ${p.name} ${p.mg} ship from our stock inside the United States and arrive
in 48-72 hours. Shipping is $${s.flat} and free on orders over $${s.freeThreshold}. The price is
from $${from} USD per vial. You can pay by Zelle or credit card (we email you the payment details
or a secure payment link after you order, and the order ships once the payment is confirmed;
a 3% fee is added for cards) or with USDC or USDT at checkout.</p>
<p>${batch ? `Each vial is printed with its batch number (the current one is ${batch.code}), which you
can look up on the <a href="verify/">verification page</a> to read the independent lab certificate
before you buy. ` : ''}For laboratory research use only. More in <a href="article/buy-research-peptides-usa/">how
to buy research peptides in the U.S.</a></p>`;
}

/* Ficha ES ampliada (E1 de estrategia-posicionamiento-panama-2026-10-26.md). Solo en
   las fichas principales que aparecen aquí: las variantes de otra concentración no la
   llevan para no duplicar texto entre URLs. Igual que panamaBlockEs, la hornea
   build-seo.js y la repinta product.js. Todo dato sale de PubChem o de la referencia
   citada (verificado el 2026-10-26); masas en g/mol. Nada de efectos, usos ni dosis. */
const FICHA_ES = {
  'ghk-cu': {
    massStep: 'La identidad por espectrometría de masas coincide con la masa esperada. La ' +
      '<a href="es/tools/peptide-molecular-weight/">calculadora de peso molecular</a> da la del tripéptido ' +
      'sin cobre (GHK: 340,19 monoisotópica); el complejo con cobre pesa más, como se explica arriba.',
    priceTable: true,
    rows: [
      ['Secuencia', 'Gli-His-Lis (GHK) con cobre(II)'],
      ['Longitud', 'Tripéptido, 3 aminoácidos'],
      ['Otros nombres', 'Tripéptido de cobre-1, prezatide copper'],
      ['Tripéptido sin cobre', 'C14H24N6O4, 340,38 g/mol (PubChem CID 73587)'],
      ['Forma', 'Polvo liofilizado de color azul, en vial sellado'],
    ],
    coa: 'En GHK-Cu la espectrometría de masas puede informar el tripéptido solo (340,4 g/mol; ion ' +
      '[M+H]+ cerca de 341,2) o el complejo con cobre (cerca de 402-404 según cómo se cuente la carga). ' +
      'Cualquiera de las dos es válida si el certificado dice cuál reporta. El color también se ' +
      'comprueba a simple vista: el complejo con cobre es azul, y un polvo blanco en un vial de GHK-Cu ' +
      'es motivo para pedir el certificado antes de abrirlo.',
    lit: 'El tripéptido GHK se aisló del suero humano en 1973, en el trabajo de Loren Pickart y Melvin ' +
      'Thaler, como un factor que prolongaba la supervivencia de células hepáticas normales en cultivo. ' +
      'Ese mismo año se publicó su síntesis. Desde entonces se estudia sobre todo unido al cobre(II), y las ' +
      'dos revisiones más citadas del complejo, de 2015 y 2018, reúnen el trabajo en modelos celulares y ' +
      'en datos de expresión génica.',
    refs: [
      ['Pickart L, Thaler MM. Tripeptide in human serum which prolongs survival of normal liver cells and stimulates growth in neoplastic liver. Nat New Biol. 1973;243(124):85-7.', 'https://pubmed.ncbi.nlm.nih.gov/4349963/'],
      ['Pickart L, Vasquez-Soltero JM, Margolina A. GHK Peptide as a Natural Modulator of Multiple Cellular Pathways in Skin Regeneration. Biomed Res Int. 2015.', 'https://doi.org/10.1155/2015/648108'],
      ['Pickart L, Margolina A. Regenerative and Protective Actions of the GHK-Cu Peptide in the Light of the New Gene Data. Int J Mol Sci. 2018;19(7):1987.', 'https://doi.org/10.3390/ijms19071987'],
    ],
    faq: [
      { q: '¿GHK-Cu y AHK-Cu son lo mismo?',
        a: 'No. GHK-Cu es Gli-His-Lis con cobre (tripéptido de cobre-1). AHK-Cu cambia la glicina por ' +
           'alanina (Ala-His-Lis con cobre, tripéptido de cobre-3). Son compuestos distintos y cada uno tiene ' +
           'su ficha y su lote en el catálogo.' },
      { q: '¿Qué diferencia hay entre GHK-Cu de 50 mg y de 100 mg?',
        a: 'Solo la cantidad por vial. Es el mismo compuesto, con la misma fórmula y el mismo análisis por lote.' },
      { q: '¿De qué color es el GHK-Cu?',
        a: 'Azul. El color viene del cobre unido al tripéptido. Un polvo blanco en un vial de GHK-Cu es ' +
           'motivo para pedir el certificado del lote antes de abrirlo.' },
    ],
  },
  'ipamorelin': {
    massStep: 'La identidad por espectrometría de masas coincide con la masa esperada: el ion [M+H]+ cerca ' +
      'de 712,4. Aib y la D-2-naftilalanina no son aminoácidos estándar, así que esa masa no sale de una ' +
      'calculadora de secuencias: se toma de la fórmula, C38H49N9O5.',
    priceTable: true,
    rows: [
      ['Secuencia', 'Aib-His-D-2-Nal-D-Phe-Lys-NH2'],
      ['Longitud', 'Pentapéptido, C-terminal amidado'],
      ['Aminoácidos no estándar', 'Aib (ácido α-aminoisobutírico) y D-2-naftilalanina'],
      ['Masa monoisotópica', '711,39'],
      ['Código de desarrollo', 'NNC 26-0161'],
      ['Forma', 'Polvo liofilizado blanco, en vial sellado'],
    ],
    coa: 'En ipamorelina la espectrometría de masas debe mostrar el ion [M+H]+ cerca de 712,4, que es la ' +
      'masa monoisotópica (711,39) más un protón. Como la secuencia lleva dos aminoácidos D, una pureza ' +
      'alta por HPLC importa más de lo normal: los isómeros con la quiralidad equivocada tienen la misma ' +
      'masa y solo los separa la cromatografía.',
    lit: 'La ipamorelina se desarrolló en Novo Nordisk y la describieron Raun y colaboradores en 1998 como el ' +
      'primer secretagogo de hormona de crecimiento selectivo. Salió de una serie de compuestos derivados de ' +
      'GHRP-1 a los que se quitó el dipéptido central Ala-Trp. En ese trabajo se caracterizó en células de ' +
      'hipófisis de rata y en cerdo, y su selectividad se definió porque, a diferencia de GHRP-6 y GHRP-2, ' +
      'no elevó ACTH ni cortisol en los modelos estudiados.',
    refs: [
      ['Raun K, Hansen BS, Johansen NL, et al. Ipamorelin, the first selective growth hormone secretagogue. Eur J Endocrinol. 1998;139(5):552-61.', 'https://doi.org/10.1530/eje.0.1390552'],
    ],
    faq: [
      { q: '¿Qué secuencia tiene la ipamorelina?',
        a: 'Aib-His-D-2-Nal-D-Phe-Lys-NH2: cinco aminoácidos, dos de ellos en forma D, con el extremo ' +
           'C-terminal amidado. Su fórmula es C38H49N9O5 y su peso molecular, 711,9 g/mol.' },
      { q: '¿Ipamorelina es lo mismo que GHRP-6?',
        a: 'No. Las dos actúan sobre el receptor de grelina, pero la ipamorelina es un pentapéptido que salió ' +
           'de una serie derivada de GHRP-1, y GHRP-6 es un hexapéptido. En la publicación original se ' +
           'distinguen por su selectividad en los modelos estudiados.' },
      { q: '¿Qué es el Aib de la secuencia?',
        a: 'El ácido α-aminoisobutírico: un aminoácido con dos grupos metilo en el carbono α, que por eso no ' +
           'tiene forma D ni L. No es uno de los 20 aminoácidos estándar, así que la fórmula de la ipamorelina ' +
           'no sale de una calculadora de secuencias normal.' },
    ],
  },
  'tesamorelin': {
    rows: [
      ['Secuencia', 'Hexenoil-YADAIFTNSYRKVLGQLSARKLLQDIMSRQQGESNQERGARARL-NH2'],
      ['Longitud', '44 aminoácidos (GHRH humana 1-44), C-terminal amidado'],
      ['Modificación', 'Grupo trans-3-hexenoilo unido a la tirosina 1'],
      ['Masa monoisotópica', '5132,72'],
      ['Código de desarrollo', 'TH9507'],
      ['Forma', 'Polvo liofilizado blanco, en vial sellado'],
    ],
    coa: 'Tesamorelina tiene un peso molecular de más de 5.000 g/mol, así que la espectrometría de masas no da un solo ion: da ' +
      'iones con varias cargas que se convierten en una masa reconstruida, cerca de 5.133 (monoisotópica) ' +
      'o 5.136 (promedio). El certificado debe decir cuál de las dos reporta. En un péptido de 44 ' +
      'aminoácidos las impurezas típicas son secuencias con un aminoácido de menos, que pesan poco menos ' +
      'y por eso hay que mirar la pureza por HPLC además de la masa.',
    lit: 'Tesamorelina se desarrolló en Theratechnologies con el código TH9507. Su estudio no clínico de ' +
      'referencia, publicado en 2007, la describe como la GHRH humana 1-44 con un grupo trans-3-hexenoilo ' +
      'en la tirosina 1. Esa modificación la hace resistente a la enzima dipeptidil peptidasa IV y frenó su ' +
      'degradación en plasma in vitro frente a la GHRH natural. El mismo trabajo la caracterizó en rata, ' +
      'perro y cerdo.',
    // «tesamorelina precio panama» es su consulta principal (puesto 1 el 22-dic-2026).
    priceTable: true,
    /* Panel de beneficios (2026-12-27, pedido por el dueño). Cada punto dice qué
       midió un ensayo publicado, en quién y durante cuánto: cifras copiadas de los
       resúmenes de PubMed (PMID 18057338, 18690162, 20554713, 31237318, 25038357,
       22869065), comprobadas ese día. Sin dosis ni pautas, y nada que no tenga
       ensayo: la densidad ósea y el plazo de «4 a 12 semanas» que traía el texto
       original no tienen estudio publicado con tesamorelina y quedaron fuera. No
       añadir un punto sin su referencia. */
    beneficios: {
      titulo: 'Beneficios estudiados de la tesamorelina',
      intro: 'Tesamorelina tiene ensayos clínicos publicados. Esto es lo que midieron, con la población y la duración de cada uno.',
      // Las cuatro medidas que encabezan el panel: [cifra, unidad, qué es, dónde se midió].
      // Tienen que ser las mismas que cuentan los puntos de abajo.
      cifras: [
        ['−15,2', '%', 'grasa visceral', '26 semanas · con placebo subió 5 %'],
        ['−3,4', 'cm', 'de cintura', '52 semanas'],
        ['−50', 'mg/dL', 'triglicéridos', '26 semanas'],
        ['+117', '%', 'IGF-1', '20 semanas · dentro del rango fisiológico'],
      ],
      grupos: [
        { h: 'A nivel estético', items: [
          ['Reducción selectiva de grasa visceral', 'En el ensayo principal (412 adultos con lipodistrofia y grasa abdominal acumulada, 26 semanas) la grasa visceral bajó 15,2 % y con placebo subió 5 %. A las 52 semanas la reducción se mantuvo cerca del 18 %. La grasa subcutánea del abdomen no cambió de forma significativa.'],
          ['Disminución de la circunferencia de la cintura', 'En el análisis conjunto de los dos ensayos de fase 3 (806 participantes) la cintura midió 3,4 cm menos a las 52 semanas, y mejoró el perfil del abdomen valorado por los participantes y por sus médicos.'],
          ['Tono muscular', 'Un análisis secundario de esos ensayos encontró más área y más densidad en los músculos del tronco a las 26 semanas, entre quienes habían reducido su grasa visceral. Es un análisis exploratorio.'],
          ['Efecto temporal', 'Los cambios se midieron a las 26 y a las 52 semanas. Al dejar de administrarla, la grasa visceral volvió a acumularse.'],
        ] },
        { h: 'A nivel de longevidad y salud metabólica', items: [
          ['Metabolismo e hígado', 'Los triglicéridos bajaron 50 mg/dL en el ensayo principal. En un ensayo de 6 meses con 50 participantes la grasa del hígado se redujo de forma modesta; sus autores lo describen como un estudio preliminar.'],
          ['Soporte cognitivo', 'En un ensayo de 20 semanas con 152 adultos de 55 a 87 años, sanos o con deterioro cognitivo leve, hubo un efecto favorable sobre la cognición, sobre todo en la función ejecutiva, y una tendencia en la memoria verbal.'],
          ['Estimulación fisiológica', 'Tesamorelina actúa sobre el receptor de GHRH de la hipófisis; no aporta hormona de crecimiento. En ese mismo ensayo el IGF-1 subió 117 % y se mantuvo dentro del rango fisiológico.'],
        ] },
      ],
      nota: 'Resultados de ensayos clínicos publicados, en la población y la duración que se indican. Este producto se vende solo para investigación de laboratorio.',
      refs: [
        ['Falutz J, Allas S, Blot K, et al. Metabolic effects of a growth hormone-releasing factor in patients with HIV. N Engl J Med. 2007;357(23):2359-70.', 'https://doi.org/10.1056/NEJMoa072375'],
        ['Falutz J, Allas S, Mamputu JC, et al. Long-term safety and effects of tesamorelin, a growth hormone-releasing factor analogue, in HIV patients with abdominal fat accumulation. AIDS. 2008;22(14):1719-28.', 'https://doi.org/10.1097/QAD.0b013e32830a5058'],
        ['Falutz J, Mamputu JC, Potvin D, et al. Effects of tesamorelin (TH9507) in HIV-infected patients with excess abdominal fat: a pooled analysis of two phase 3 trials. J Clin Endocrinol Metab. 2010;95(9):4291-304.', 'https://doi.org/10.1210/jc.2010-0490'],
        ['Adrian S, Scherzinger A, Sanyal A, et al. The growth hormone releasing hormone analogue, tesamorelin, decreases muscle fat and increases muscle area in adults with HIV. J Frailty Aging. 2019;8(3):154-159.', 'https://doi.org/10.14283/jfa.2018.45'],
        ['Stanley TL, Feldpausch MN, Oh J, et al. Effect of tesamorelin on visceral fat and liver fat in HIV-infected patients with abdominal fat accumulation: a randomized clinical trial. JAMA. 2014;312(4):380-9.', 'https://doi.org/10.1001/jama.2014.8334'],
        ['Baker LD, Barsness SM, Borson S, et al. Effects of growth hormone-releasing hormone on cognitive function in adults with mild cognitive impairment and healthy older adults. Arch Neurol. 2012;69(11):1420-9.', 'https://doi.org/10.1001/archneurol.2012.1970'],
      ],
    },
    massStep: 'La identidad por espectrometría de masas coincide con la masa esperada: cerca de 5.133 ' +
      '(monoisotópica) o 5.136 (promedio). La <a href="es/tools/peptide-molecular-weight/">calculadora de peso ' +
      'molecular</a> da 5.037,64 para los 44 aminoácidos con los extremos libres; el grupo hexenoilo y la amida ' +
      'del extremo C suman 95,07.',
    refs: [
      ['Ferdinandi ES, Brazeau P, High K, et al. Non-clinical pharmacology and safety evaluation of TH9507, a human growth hormone-releasing factor analogue. Basic Clin Pharmacol Toxicol. 2007;100(1):49-58.', 'https://doi.org/10.1111/j.1742-7843.2007.00008.x'],
    ],
    faq: [
      { q: '¿Qué diferencia hay entre tesamorelina y la GHRH natural?',
        a: 'La secuencia es la misma, los 44 aminoácidos de la GHRH humana. Tesamorelina añade un grupo ' +
           'trans-3-hexenoilo en la tirosina 1, que en el estudio de referencia la hizo resistente a la ' +
           'dipeptidil peptidasa IV.' },
      { q: '¿Tesamorelina y CJC-1295 sin DAC son lo mismo?',
        a: 'No. Las dos son análogos de la GHRH, pero tesamorelina conserva los 44 aminoácidos y añade un ' +
           'grupo en la tirosina 1, y CJC-1295 sin DAC usa solo los primeros 29 con cuatro sustituciones. ' +
           'Cada una tiene su ficha en el catálogo.' },
    ],
  },
  // Los 13 compuestos restantes (2026-11-01). Fórmulas y masas de PubChem o calculadas desde la
  // secuencia; referencias comprobadas en Crossref/PubMed. Fuera las de título con promesa clínica.
  'tirzepatide': {
    // La calculadora del sitio no admite Aib ni la cadena lipídica: igual que en retatrutide.
    massStep: 'La identidad por espectrometría de masas coincide con la masa esperada: cerca de 4.810,5 ' +
      '(monoisotópica) o 4.813,5 (promedio). Tirzepatida lleva dos aminoácidos no estándar y una cadena ' +
      'lipídica, así que una calculadora de los 20 aminoácidos habituales no reproduce esa masa: se compara ' +
      'con la de esta ficha.',
    priceTable: true,
    rows: [
      ['Secuencia', 'Y-Aib-EGTFTSDYSI-Aib-LDKIAQ-K*-AFVQWLIAGGPSSGAPPPS-NH2 (K* = Lys20 acilada)'],
      ['Longitud', '39 aminoácidos, C-terminal amidado'],
      ['Modificaciones', 'Aib (ácido α-aminoisobutírico) en las posiciones 2 y 13; Lys20 unida a un ácido eicosanodioico (C20) a través de γ-Glu y dos unidades AEEA (ácido 8-amino-3,6-dioxaoctanoico)'],
      ['Masa monoisotópica', '4810,52'],
      ['Código de desarrollo', 'LY3298176'],
      ['Forma', 'Polvo liofilizado blanco, en vial sellado'],
    ],
    coa: 'Tirzepatida pesa unos 4.813 g/mol, así que la espectrometría de masas da iones con varias cargas ' +
      '(por ejemplo [M+3H]3+ cerca de 1.605 y [M+4H]4+ cerca de 1.204) que se convierten en una masa ' +
      'reconstruida, cerca de 4.810,5 (monoisotópica) o 4.813,5 (promedio). El certificado debe decir cuál ' +
      'reporta. Una impureza propia de este compuesto es el péptido sin la cadena lipídica o con ella ' +
      'incompleta: pesa unos 743 menos si le falta entera, y por eso conviene que la pureza por HPLC venga ' +
      'junto a la masa.',
    lit: 'Tirzepatida se desarrolló en Eli Lilly con el código LY3298176, como un péptido modificado con ' +
      'un ácido graso que activa los receptores de GIP y de GLP-1. En 2020, Willard y colaboradores ' +
      'estudiaron su señalización in vitro, en líneas celulares que expresan esos receptores: en el receptor de ' +
      'GIP se comportó como la GIP natural, y en el de GLP-1 favoreció la producción de AMPc frente al ' +
      'reclutamiento de β-arrestina.',
    refs: [
      ['Willard FS, Douros JD, Gabe MB, et al. Tirzepatide is an imbalanced and biased dual GIP and GLP-1 receptor agonist. JCI Insight. 2020;5(17):e140532.', 'https://doi.org/10.1172/jci.insight.140532'],
    ],
    faq: [
      { q: '¿GLP2-T y tirzepatida son lo mismo?',
        a: 'Sí. GLP2-T es el nombre con que el catálogo vende la tirzepatida (código de desarrollo LY3298176). ' +
           'Su fórmula es C225H348N48O68 y su peso molecular, unos 4.813 g/mol.' },
      { q: '¿Qué diferencia hay entre tirzepatida y retatrutide?',
        a: 'Las dos son péptidos de 39 aminoácidos con un ácido graso C20, pero la tirzepatida activa dos ' +
           'receptores (GIP y GLP-1) y retatrutide tres (GIP, GLP-1 y glucagón). La secuencia cambia en varias ' +
           'posiciones, retatrutide lleva una unidad AEEA en vez de dos y su masa es menor, unos 4.731 g/mol. ' +
           'Cada uno tiene su ficha y su lote en el catálogo.' },
    ],
  },
  'retatrutide': {
    rows: [
      ['Secuencia', 'Y-Aib-QGTFTSDYSI-αMeL-LDK-K*-AQ-Aib-AFIEYLLEGGPSSGAPPPS-NH2 (K* = Lys17 acilada)'],
      ['Longitud', '39 aminoácidos, C-terminal amidado'],
      ['Modificaciones', 'Aib en las posiciones 2 y 20, α-metil-L-leucina en la 13; Lys17 unida a un ácido eicosanodioico (C20) a través de γ-Glu y una unidad AEEA'],
      ['Masa monoisotópica', '4728,47'],
      ['Código de desarrollo', 'LY3437943'],
      ['Forma', 'Polvo liofilizado blanco, en vial sellado'],
    ],
    coa: 'Retatrutide pesa unos 4.731 g/mol: la espectrometría de masas da iones con varias cargas ' +
      '(por ejemplo [M+3H]3+ cerca de 1.578 y [M+4H]4+ cerca de 1.184) y una masa reconstruida cerca de ' +
      '4.728,5 (monoisotópica) o 4.731,4 (promedio). Si un certificado reporta una masa cercana a 4.813, ' +
      'esa es la de la tirzepatida, no la de retatrutide. Las impurezas típicas son secuencias con un ' +
      'aminoácido de menos y el péptido sin la cadena lipídica, que pesa unos 598 menos, así que la pureza ' +
      'por HPLC importa tanto como la masa.',
    // Tabla de precio por presentación, pack y mg en vez de la lista de presentaciones:
    // «retatrutide precio» es su consulta con volumen en Panamá (posición 16, 18-nov-2026).
    priceTable: true,
    // La calculadora del sitio solo admite los 20 aminoácidos estándar y rechaza Aib:
    // el paso genérico («calcúlala desde la secuencia») mandaba a una herramienta que
    // no puede con este compuesto.
    massStep: 'La identidad por espectrometría de masas coincide con la masa esperada: cerca de 4.728,5 ' +
      '(monoisotópica) o 4.731,4 (promedio). Retatrutide lleva tres aminoácidos no estándar y una cadena ' +
      'lipídica, así que una calculadora de los 20 aminoácidos habituales no reproduce esa masa: se compara ' +
      'con la de esta ficha.',
    // Sin `lit` ni `refs` a propósito: la única referencia verificada (Coskun 2022) lleva
    // «weight loss» en el título, y en una ficha que vende GLP3-R eso insinúa uso humano.
    lit: '',
    refs: [],
    faq: [
      { q: '¿GLP3-R y retatrutide son lo mismo?',
        a: 'Sí. GLP3-R es el nombre con que el catálogo vende retatrutide (código de desarrollo LY3437943). ' +
           'Su fórmula es C221H342N46O68 y su peso molecular, unos 4.731 g/mol.' },
      { q: '¿Qué secuencia tiene retatrutide?',
        a: 'Y-Aib-QGTFTSDYSI-αMeL-LDKKAQ-Aib-AFIEYLLEGGPSSGAPPPS-NH2: 39 aminoácidos, tres de ellos no ' +
           'estándar (dos Aib y una α-metil-leucina), con la lisina 17 unida a un ácido graso C20 y el extremo ' +
           'C-terminal amidado.' },
      { q: '¿Qué diferencia hay entre GLP3-R de 10, 20 y 30 mg?',
        a: 'Solo la cantidad por vial. Es el mismo compuesto, con la misma fórmula y el mismo análisis por lote.' },
    ],
  },
  'cjc-1295-no-dac': {
    massStep: 'La identidad por espectrometría de masas coincide con la masa esperada, 3.365,89 (monoisotópica). ' +
      'La <a href="es/tools/peptide-molecular-weight/">calculadora de peso molecular</a> da 3.366,87 para los 29 ' +
      'aminoácidos con el extremo C en ácido libre; la amida pesa 0,98 menos.',
    priceTable: true,
    rows: [
      ['Secuencia', 'Y-D-Ala-DAIFTQSYRKVLAQLSARKLLQDILSR-NH2'],
      ['Longitud', '29 aminoácidos (GRF humano 1-29), C-terminal amidado'],
      ['Sustituciones', 'D-Ala2, Gln8, Ala15 y Leu27 respecto al GRF natural (Ala2, Asn8, Gly15, Met27)'],
      ['Masa monoisotópica', '3365,89'],
      ['Otros nombres', 'Mod GRF 1-29, GRF(1-29) tetrasustituido'],
      ['Forma', 'Polvo liofilizado blanco, en vial sellado'],
    ],
    coa: 'En CJC-1295 sin DAC la espectrometría de masas suele mostrar iones con varias cargas: [M+3H]3+ ' +
      'cerca de 1.123,0 y [M+4H]4+ cerca de 842,5, que corresponden a una masa monoisotópica de 3.365,89 ' +
      '(3.367,9 g/mol en promedio). Si la masa sale cerca de 3.647, el vial contiene la versión con DAC, ' +
      'que lleva una lisina extra con un grupo maleimida. La D-alanina de la posición 2 tiene la misma masa ' +
      'que la L-alanina, así que solo la cromatografía detecta ese error de quiralidad.',
    lit: 'El nombre CJC-1295 viene de ConjuChem, en Montreal. En 2005, Jetté y colaboradores describieron ' +
      'CJC-1295 como una forma con cuatro sustituciones del GRF humano 1-29 a la que se añade, en el extremo ' +
      'C-terminal, una lisina con un grupo maleimidopropionamida que se une a la albúmina. CJC-1295 sin DAC ' +
      'es ese mismo péptido de 29 aminoácidos sin la lisina añadida. En ese trabajo los conjugados se ' +
      'estudiaron frente a la dipeptidil peptidasa IV in vitro, en células de hipófisis anterior de rata en ' +
      'cultivo y en rata.',
    refs: [
      ['Jetté L, Léger R, Thibaudeau K, et al. Human growth hormone-releasing factor (hGRF)1-29-albumin bioconjugates activate the GRF receptor on the anterior pituitary in rats: identification of CJC-1295 as a long-lasting GRF analog. Endocrinology. 2005;146(7):3052-8.', 'https://doi.org/10.1210/en.2004-1286'],
    ],
    faq: [
      { q: '¿CJC-1295 sin DAC y con DAC son lo mismo?',
        a: 'No. Comparten los 29 aminoácidos con cuatro sustituciones, pero la versión con DAC añade una lisina ' +
           'con un grupo maleimidopropionamida en el extremo C-terminal. Por eso su fórmula (C165H269N47O46) y ' +
           'su peso, unos 3.647 g/mol, son mayores que los de la versión sin DAC (C152H252N44O42, 3.367,9 g/mol).' },
      { q: '¿CJC-1295 sin DAC y Mod GRF 1-29 son lo mismo?',
        a: 'Sí. Son dos nombres del mismo péptido: los primeros 29 aminoácidos del GRF humano con D-Ala2, ' +
           'Gln8, Ala15 y Leu27, y el extremo C-terminal amidado.' },
    ],
  },
  'igf-1-lr3': {
    massStep: 'La identidad por espectrometría de masas coincide con la masa esperada, cerca de 9.111,5 en ' +
      'promedio (9.105,35 monoisotópica). La <a href="es/tools/peptide-molecular-weight/">calculadora de peso ' +
      'molecular</a> da la cadena con las seis cisteínas libres, 6,05 más; los tres puentes disulfuro explican ' +
      'la diferencia.',
    priceTable: true,
    rows: [
      ['Secuencia', 'MFPAMPLSSLFVN-GPRTLCGAELVDALQFVCGDRGFYFNKPTGYGSSSRRAPQTGIVDECCFRSCDLRRLEMYCAPLKPAKSA'],
      ['Longitud', '83 aminoácidos: extensión N-terminal de 13 más los 70 de la IGF-1 humana'],
      ['Modificaciones', 'Arg en lugar de Glu en la posición 3 de la IGF-1; tres puentes disulfuro (Cys6-Cys48, Cys18-Cys61 y Cys47-Cys52 en la numeración de la IGF-1)'],
      ['Masa monoisotópica', '9105,35'],
      ['Otros nombres', 'Long R3 IGF-I, Long [Arg3]-IGF-I'],
      ['Forma', 'Polvo liofilizado blanco, en vial sellado'],
    ],
    coa: 'IGF-1 LR3 es una proteína de unos 9.111 g/mol (C400H619N111O115S9 con los tres puentes disulfuro ' +
      'cerrados), así que la espectrometría de masas da iones con muchas cargas y una masa reconstruida cerca ' +
      'de 9.111,5 en promedio. Una masa 6 unidades mayor indica que los puentes disulfuro no están cerrados. ' +
      'Tiene tres metioninas, y la oxidación de una de ellas suma 16. Las proteínas de este tamaño se suelen producir ' +
      'en bacterias y plegar después, así que el certificado debería mostrar también la pureza por HPLC, que separa las formas mal plegadas ' +
      'de la misma masa.',
    lit: 'IGF-1 LR3 salió del trabajo de Francis y colaboradores en el CSIRO de Adelaida (Australia), publicado ' +
      'en 1992. Expresaron en Escherichia coli análogos de la IGF-1 unidos a los primeros 11 aminoácidos de la ' +
      'hormona de crecimiento porcina con metionina inicial, seguidos de Val-Asn. Uno de ellos, Long [Arg3]-IGF-I, ' +
      'cambia el Glu3 de la IGF-1 humana por arginina. En mioblastos L6 de rata, estos análogos fueron más ' +
      'potentes que la IGF-1 natural para estimular la síntesis de proteínas y de ADN.',
    refs: [
      ['Francis GL, Ross M, Ballard FJ, et al. Novel recombinant fusion protein analogues of insulin-like growth factor (IGF)-I indicate the relative importance of IGF-binding protein and receptor binding for enhanced biological potency. J Mol Endocrinol. 1992;8(3):213-23.', 'https://doi.org/10.1677/jme.0.0080213'],
    ],
    faq: [
      { q: '¿IGF-1 LR3 e IGF-1 son lo mismo?',
        a: 'No. IGF-1 LR3 conserva los 70 aminoácidos de la IGF-1 humana con un cambio, arginina en lugar de ' +
           'ácido glutámico en la posición 3, y añade una extensión de 13 aminoácidos en el extremo N-terminal. ' +
           'Pesa unos 9.111 g/mol frente a unos 7.649 de la IGF-1.' },
      { q: '¿Qué significa «LR3» en IGF-1 LR3?',
        a: 'La L viene de «Long», por la extensión N-terminal de 13 aminoácidos, y R3 indica la arginina en la ' +
           'posición 3 de la secuencia de la IGF-1.' },
    ],
  },
  'bpc-157': {
    rows: [
      ['Secuencia', 'Gli-Glu-Pro-Pro-Pro-Gli-Lis-Pro-Ala-Asp-Asp-Ala-Gli-Leu-Val (GEPPPGKPADDAGLV), extremos libres'],
      ['Longitud', 'Pentadecapéptido, 15 aminoácidos'],
      ['Fórmula', 'C62H98N16O22, 1419,5 g/mol (PubChem CID 9941957)'],
      ['Masa monoisotópica', '1418,70'],
      ['Código de desarrollo / otros nombres', 'PL 14736, PLD-116, bepecina'],
      ['Forma', 'Polvo liofilizado blanco, en vial sellado'],
    ],
    coa: 'En BPC-157 la espectrometría de masas debe mostrar el ion [M+H]+ cerca de 1419,7, o el ion con ' +
      'dos cargas [M+2H]2+ cerca de 710,4. La secuencia lleva tres prolinas seguidas, y en la síntesis la ' +
      'impureza típica de ese tramo es la secuencia con una prolina de menos, unos 97 de masa por debajo. ' +
      'Si el vial se vende como sal (acetato o arginato), el certificado debe decirlo, porque el contraión ' +
      'cambia el peso del polvo pero no la masa del péptido que mide el espectrómetro.',
    priceTable: true,
    lit: 'BPC-157 lo describió en 1993 el grupo de Predrag Sikirić, del Departamento de Farmacología de la ' +
      'Facultad de Medicina de la Universidad de Zagreb. Partieron de una proteína del jugo gástrico de unos ' +
      '40.000 de masa a la que llamaron BPC, y caracterizaron un fragmento de 15 aminoácidos de esa ' +
      'proteína, BPC 157. Ese trabajo y los que siguieron del mismo grupo se hicieron en modelos animales de ' +
      'lesión de tejidos, en varias especies, con la rata como modelo más usado.',
    refs: [
      ['Sikirić P, Petek M, Rucman R, Seiwerth S, Grabarević Z, Rotkvić I, et al. A new gastric juice peptide, BPC. An overview of the stomach-stress-organoprotection hypothesis and beneficial effects of BPC. J Physiol Paris. 1993;87(5):313-27.', 'https://doi.org/10.1016/0928-4257(93)90038-u'],
      ['Sikiric P, Rucman R, Turkovic B, Sever M, Klicek R, Radic B, et al. Novel Cytoprotective Mediator, Stable Gastric Pentadecapeptide BPC 157. Vascular Recruitment and Gastrointestinal Tract Healing. Curr Pharm Des. 2018;24(18):1990-2001.', 'https://doi.org/10.2174/1381612824666180608101119'],
    ],
    faq: [
      { q: '¿Qué secuencia tiene BPC-157?',
        a: 'GEPPPGKPADDAGLV: quince aminoácidos estándar, todos en forma L, con los extremos libres. Su fórmula ' +
           'es C62H98N16O22 y su peso molecular, 1419,5 g/mol.' },
      { q: '¿BPC-157 y BPC son lo mismo?',
        a: 'No. BPC es la proteína del jugo gástrico, de unos 40.000 de masa, que describió el grupo de Zagreb. ' +
           'BPC-157 es un fragmento sintético de 15 aminoácidos de esa proteína, y es el que se vende y se analiza.' },
    ],
  },
  'tb-500': {
    massStep: 'La identidad por espectrometría de masas coincide con la masa esperada, 888,49 (monoisotópica). ' +
      'La <a href="es/tools/peptide-molecular-weight/">calculadora de peso molecular</a> da 846,48 para LKKTETQ ' +
      'con los extremos libres; el grupo acetilo suma 42,01.',
    priceTable: true,
    rows: [
      ['Secuencia', 'Ac-Leu-Lis-Lis-Thr-Glu-Thr-Gln-OH (Ac-LKKTETQ), N-terminal acetilado'],
      ['Longitud', 'Heptapéptido, residuos 17-23 de la timosina β4'],
      ['Modificación', 'Grupo acetilo en el extremo N'],
      ['Masa monoisotópica', '888,49'],
      ['Otros nombres', 'TB500, fragmento 17-23 de la timosina β4 acetilado (PubChem CID 62707662)'],
      ['Forma', 'Polvo liofilizado blanco, en vial sellado'],
    ],
    coa: 'En TB-500 la espectrometría de masas debe mostrar el ion [M+H]+ cerca de 889,5, o [M+2H]2+ cerca ' +
      'de 445,3. Un pico cerca de 847,5 indica el heptapéptido sin acetilar, 42 de masa por debajo: la ' +
      'acetilación no se ve en la secuencia y solo la confirma la masa. Si el certificado da una masa cerca ' +
      'de 4.963, el vial contiene la timosina β4 completa y no el fragmento, que es otro compuesto.',
    lit: 'La timosina β4 se secuenció en 1981 en el laboratorio de Allan Goldstein, a partir de timo bovino. En ' +
      '1991 Safer, Elzinga y Nachmias mostraron que es la misma molécula que el péptido Fx de las plaquetas, ' +
      'que forma un complejo 1:1 con la actina monomérica e impide su polimerización. En 2003 Philp, Kleinman ' +
      'y colaboradores, de los NIH, vieron que un motivo de siete aminoácidos de unión a actina bastaba para ' +
      'la migración de células endoteliales en cultivo y la formación de brotes en aorta de pollo. TB-500 es ' +
      'ese motivo, LKKTETQ, con el extremo N acetilado.',
    refs: [
      ['Low TL, Hu SK, Goldstein AL. Complete amino acid sequence of bovine thymosin beta 4: a thymic hormone that induces terminal deoxynucleotidyl transferase activity in thymocyte populations. Proc Natl Acad Sci U S A. 1981;78(2):1162-6.', 'https://doi.org/10.1073/pnas.78.2.1162'],
      ['Safer D, Elzinga M, Nachmias VT. Thymosin beta 4 and Fx, an actin-sequestering peptide, are indistinguishable. J Biol Chem. 1991;266(7):4029-32.', 'https://pubmed.ncbi.nlm.nih.gov/1999398/'],
      ['Philp D, Huff T, Gho YS, Hannappel E, Kleinman HK. The actin binding site on thymosin beta4 promotes angiogenesis. FASEB J. 2003;17(14):2103-5.', 'https://doi.org/10.1096/fj.03-0121fje'],
    ],
    faq: [
      { q: '¿TB-500 y timosina beta-4 son lo mismo?',
        a: 'No. La timosina β4 es una proteína de 43 aminoácidos, acetilada en el extremo N, de fórmula ' +
           'C212H350N56O78S y unos 4.963 g/mol. TB-500 es el fragmento de siete aminoácidos Ac-LKKTETQ, de ' +
           'fórmula C38H68N10O14 y unos 889 g/mol. La masa del certificado dice cuál de los dos contiene el vial.' },
      { q: '¿Qué secuencia tiene TB-500?',
        a: 'Ac-Leu-Lis-Lis-Thr-Glu-Thr-Gln-OH: siete aminoácidos, los residuos 17 a 23 de la timosina β4, con un ' +
           'grupo acetilo en el extremo N. Sin ese acetilo la masa baja 42.' },
    ],
  },
  'pt-141': {
    massStep: 'La identidad por espectrometría de masas coincide con la masa esperada: el ion [M+H]+ cerca ' +
      'de 1025,5. La norleucina y el anillo lactama quedan fuera de lo que maneja una calculadora de ' +
      'secuencias, así que esa masa se toma de la fórmula, C50H68N14O10.',
    priceTable: true,
    rows: [
      ['Secuencia', 'Ac-Nle-ciclo[Asp-His-D-Phe-Arg-Trp-Lis]-OH'],
      ['Longitud', 'Heptapéptido cíclico, C-terminal en ácido libre'],
      ['Aminoácidos no estándar', 'Norleucina (Nle) y D-fenilalanina'],
      ['Ciclación', 'Puente lactama entre la cadena lateral del Asp 2 y la de la Lis 7 (anillo de 23 átomos)'],
      ['Masa monoisotópica', '1024,52'],
      ['Otros nombres', 'Bremelanotida (PubChem CID 9941379)'],
    ],
    coa: 'En PT-141 la espectrometría de masas debe mostrar el ion [M+H]+ cerca de 1025,5, o [M+2H]2+ cerca ' +
      'de 513,3. Un pico unos 18 por encima, cerca de 1043,5, es el heptapéptido lineal que no llegó a ' +
      'ciclarse. Melanotan II tiene el mismo anillo pero termina en amida y pesa casi 1 menos (C50H69N15O9, ' +
      'ion [M+H]+ cerca de 1024,5), así que la masa solo los separa si el certificado la da con decimales; ' +
      'la pureza por HPLC tiene que cubrir esa posibilidad.',
    lit: 'El anillo de PT-141 viene del trabajo de Fahad Al-Obeidi, Mac Hadley y Victor Hruby en la Universidad ' +
      'de Arizona, publicado en 1989. Diseñaron con dinámica molecular una serie de fragmentos cíclicos de la ' +
      'α-melanotropina cerrados por un puente lactama entre Asp y Lis, y los ensayaron en piel de rana y de ' +
      'lagarto. El de 23 átomos fue el más potente de la serie. Uno de esos compuestos, con el extremo C ' +
      'amidado, es melanotan II; PT-141 es la misma estructura con el extremo C en ácido libre.',
    refs: [
      ['Al-Obeidi F, Castrucci AM, Hadley ME, Hruby VJ. Potent and prolonged acting cyclic lactam analogues of alpha-melanotropin: design based on molecular dynamics. J Med Chem. 1989;32(12):2555-61.', 'https://doi.org/10.1021/jm00132a010'],
    ],
    faq: [
      { q: '¿PT-141 y melanotan II son lo mismo?',
        a: 'No. Comparten el anillo Ac-Nle-ciclo[Asp-His-D-Phe-Arg-Trp-Lis], pero melanotan II termina en ' +
           'amida (C50H69N15O9, 1024,2 g/mol) y PT-141 en ácido libre (C50H68N14O10, 1025,2 g/mol). Son ' +
           'compuestos distintos.' },
      { q: '¿Qué secuencia tiene PT-141?',
        a: 'Ac-Nle-ciclo[Asp-His-D-Phe-Arg-Trp-Lis]-OH: siete aminoácidos, uno de ellos norleucina y otro en ' +
           'forma D, con un puente lactama entre el Asp y la Lis que cierra el anillo.' },
    ],
  },
  'kisspeptin': {
    massStep: 'La identidad por espectrometría de masas coincide con la masa esperada, 1301,63 (monoisotópica). ' +
      'La <a href="es/tools/peptide-molecular-weight/">calculadora de peso molecular</a> da 1302,61 para ' +
      'YNWNSFGLRF con el extremo C en ácido libre; la amida pesa 0,98 menos.',
    priceTable: true,
    rows: [
      ['Secuencia', 'Tyr-Asn-Trp-Asn-Ser-Phe-Gli-Leu-Arg-Phe-NH2 (YNWNSFGLRF-NH2)'],
      ['Longitud', 'Decapéptido, C-terminal amidado'],
      ['Origen de la secuencia', 'Residuos 45-54 de la kisspeptina-54 humana (metastina)'],
      ['Masa monoisotópica', '1301,63'],
      ['Otros nombres', 'KP-10, metastina 45-54 (PubChem CID 25240297)'],
      ['Forma', 'Polvo liofilizado blanco, en vial sellado'],
    ],
    coa: 'En kisspeptina-10 la espectrometría de masas debe mostrar el ion [M+H]+ cerca de 1302,6, o ' +
      '[M+2H]2+ cerca de 651,8. El extremo C amidado (el motivo RF-amida) es parte de la identidad: la ' +
      'versión en ácido libre pesa casi 1 más y la masa solo la distingue si se da con decimales, así que el ' +
      'certificado debe acompañarla de la pureza por HPLC.',
    lit: 'El gen KiSS-1 lo describieron en 1996 Lee, Welch y colaboradores como un gen supresor de metástasis ' +
      'en células de melanoma. En 2001 dos grupos identificaron sus productos como ligandos del receptor ' +
      'huérfano GPR54: el de Ohtaki, en Takeda, aisló de placenta humana un péptido de 54 aminoácidos con el ' +
      'extremo C amidado al que llamó metastina, y el de Kotani y Parmentier, en Bruselas, aisló formas de 54, ' +
      '14 y 13 aminoácidos con el mismo extremo RF-amida y las llamó kisspeptinas. Las caracterizaron en ' +
      'células CHO que expresaban el receptor y en rata. La kisspeptina-10 es el tramo C-terminal de 10 ' +
      'aminoácidos que comparten todas esas formas.',
    refs: [
      ['Lee JH, Miele ME, Hicks DJ, Phillips KK, Trent JM, Weissman BE, et al. KiSS-1, a novel human malignant melanoma metastasis-suppressor gene. J Natl Cancer Inst. 1996;88(23):1731-7.', 'https://doi.org/10.1093/jnci/88.23.1731'],
      ['Ohtaki T, Shintani Y, Honda S, Matsumoto H, Hori A, Kanehashi K, et al. Metastasis suppressor gene KiSS-1 encodes peptide ligand of a G-protein-coupled receptor. Nature. 2001;411(6837):613-7.', 'https://doi.org/10.1038/35079135'],
      ['Kotani M, Detheux M, Vandenbogaerde A, Communi D, Vanderwinden JM, Le Poul E, et al. The metastasis suppressor gene KiSS-1 encodes kisspeptins, the natural ligands of the orphan G protein-coupled receptor GPR54. J Biol Chem. 2001;276(37):34631-6.', 'https://doi.org/10.1074/jbc.M104847200'],
    ],
    faq: [
      { q: '¿Kisspeptina-10 y kisspeptina-54 son lo mismo?',
        a: 'No. La kisspeptina-54, también llamada metastina, es el péptido de 54 aminoácidos que se aisló de ' +
           'placenta humana. La kisspeptina-10 son sus últimos 10 aminoácidos (45-54), YNWNSFGLRF-NH2, de ' +
           'fórmula C63H83N17O14 y 1302,4 g/mol.' },
      { q: '¿Qué secuencia tiene la kisspeptina-10?',
        a: 'YNWNSFGLRF-NH2: diez aminoácidos estándar con el extremo C amidado, que es el motivo RF-amida común ' +
           'a todas las kisspeptinas. Es la secuencia humana, la del CAS 374675-21-5.' },
    ],
  },
  'epithalon': {
    priceTable: true,
    rows: [
      ['Secuencia', 'Ala-Glu-Asp-Gli (AEDG), extremos libres'],
      ['Longitud', 'Tetrapéptido, 4 aminoácidos'],
      ['Fórmula', 'C14H22N4O9, 390,35 g/mol (PubChem CID 219042)'],
      ['Masa monoisotópica', '390,14'],
      ['Otros nombres', 'Epitalón, epithalone, AEDG'],
      ['Forma', 'Polvo liofilizado blanco, en vial sellado'],
    ],
    coa: 'En epitalón la espectrometría de masas debe mostrar el ion [M+H]+ cerca de 391,1. La secuencia ' +
      'termina en Asp-Gli, el tramo más propenso a formar aspartimida durante la síntesis: esa impureza pesa ' +
      '18 menos (cerca de 373,1) y, al abrirse, puede dar isoaspartato, que tiene la misma masa que el ' +
      'péptido correcto. Por eso en un tetrapéptido tan corto la pureza por HPLC dice tanto como la masa.',
    lit: 'El epitalón salió del Instituto de Biorregulación y Gerontología de San Petersburgo, en el grupo de ' +
      'Vladimir Khavinson, como tetrapéptido sintético basado en la epitalamina, un extracto de glándula ' +
      'pineal. En un trabajo de 2003, Khavinson, Bondarev y Butyugov lo añadieron a un cultivo de ' +
      'fibroblastos fetales humanos sin actividad de telomerasa y describieron expresión de la subunidad ' +
      'catalítica, actividad de la enzima y alargamiento de los telómeros en esas células.',
    refs: [
      ['Khavinson VKh, Bondarev IE, Butyugov AA. Epithalon peptide induces telomerase activity and telomere elongation in human somatic cells. Bull Exp Biol Med. 2003;135(6):590-2.', 'https://doi.org/10.1023/a:1025493705728'],
    ],
    faq: [
      { q: '¿Epitalón y epitalamina son lo mismo?',
        a: 'No. La epitalamina es un extracto de glándula pineal, una mezcla. El epitalón es un tetrapéptido ' +
           'sintético de secuencia definida, Ala-Glu-Asp-Gli, con fórmula C14H22N4O9 y 390,35 g/mol.' },
      { q: '¿Qué secuencia tiene el epitalón?',
        a: 'Ala-Glu-Asp-Gli (AEDG): cuatro aminoácidos estándar con los extremos libres. Es el mismo compuesto ' +
           'que se encuentra escrito como Epithalon, Epitalon o Epithalone.' },
    ],
  },
  'mots-c': {
    priceTable: true,
    rows: [
      ['Secuencia', 'MRWQEMGYIFYPRKLR (Met-Arg-Trp-Gln-Glu-Met-Gly-Tyr-Ile-Phe-Tyr-Pro-Arg-Lys-Leu-Arg)'],
      ['Longitud', '16 aminoácidos, extremos libres (H-…-OH)'],
      ['Origen de la secuencia', 'Marco de lectura corto dentro del gen del ARNr 12S del ADN mitocondrial'],
      ['Masa monoisotópica', '2173,11'],
      ['Otros nombres', 'Mitochondrial open reading frame of the 12S rRNA-c (PubChem CID 146675088)'],
      ['Forma', 'Polvo liofilizado blanco, en vial sellado'],
    ],
    coa: 'MOTS-c pesa unos 2.175 g/mol, así que la espectrometría de masas suele mostrarlo con varias ' +
      'cargas: [M+2H]2+ cerca de 1087,6 y [M+3H]3+ cerca de 725,4, que corresponden a una masa ' +
      'monoisotópica de 2173,1 (2174,6 promedio). La secuencia lleva dos metioninas, y la metionina se ' +
      'oxida con facilidad: un pico 16 unidades más pesado es la impureza típica y la pureza por HPLC debe ' +
      'separarlo. Como casi todos los péptidos de síntesis, suele entregarse como sal de trifluoroacetato, ' +
      'y el certificado debe decir si el porcentaje es de pureza o de contenido de péptido.',
    lit: 'MOTS-c lo describieron en 2015 Changhan Lee, Pinchas Cohen y colaboradores, en la Universidad del ' +
      'Sur de California, como un péptido de 16 aminoácidos codificado por un marco de lectura corto dentro ' +
      'del gen del ARNr 12S del ADN mitocondrial. De ahí sale su nombre: mitochondrial open reading frame of ' +
      'the 12S rRNA-c. En 2018 el laboratorio de Lee describió que, en células sometidas a estrés ' +
      'metabólico, el péptido pasa al núcleo y regula la expresión de genes nucleares.',
    refs: [
      ['Kim KH, Son JM, Benayoun BA, Lee C. The Mitochondrial-Encoded Peptide MOTS-c Translocates to the Nucleus to Regulate Nuclear Gene Expression in Response to Metabolic Stress. Cell Metab. 2018;28(3):516-524.', 'https://doi.org/10.1016/j.cmet.2018.06.008'],
    ],
    faq: [
      { q: '¿MOTS-c se codifica en el ADN nuclear?',
        a: 'No. Su secuencia está en el ADN mitocondrial, dentro del gen del ARN ribosómico 12S. Por eso se ' +
           'le llama péptido de origen mitocondrial.' },
      { q: '¿MOTS-c y humanina son lo mismo?',
        a: 'No. Los dos son péptidos codificados en el ADN mitocondrial, pero la humanina sale de la región ' +
           'del ARNr 16S y MOTS-c de la del 12S. Tienen secuencias distintas y MOTS-c tiene 16 aminoácidos.' },
    ],
  },
  'ss-31': {
    rows: [
      ['Secuencia', 'D-Arg-Dmt-Lys-Phe-NH2'],
      ['Longitud', 'Tetrapéptido, C-terminal amidado'],
      ['Aminoácidos no estándar', 'D-arginina en la posición 1 y Dmt (2′,6′-dimetil-L-tirosina) en la 2'],
      ['Masa monoisotópica', '639,39'],
      ['Otros nombres', 'Elamipretida, MTP-131, Bendavia (PubChem CID 11764719)'],
      ['Forma', 'Polvo liofilizado blanco, en vial sellado'],
    ],
    coa: 'En SS-31 la espectrometría de masas debe mostrar el ion [M+H]+ cerca de 640,4 y, por las tres ' +
      'cargas positivas de la molécula, muchas veces también el [M+2H]2+ cerca de 320,7. La D-arginina de ' +
      'la posición 1 hace que la pureza por HPLC pese más de lo normal: la versión con L-arginina tiene ' +
      'exactamente la misma masa y solo la separa la cromatografía. El certificado también debe indicar ' +
      'la sal (acetato o trifluoroacetato), porque cambia el peso por vial.',
    massStep: 'La identidad por espectrometría de masas coincide con la masa esperada: el ion [M+H]+ cerca ' +
      'de 640,4. La Dmt y la D-arginina no son aminoácidos estándar, así que esa masa no sale de una ' +
      'calculadora de secuencias: se toma de la fórmula, C32H49N9O5.',
    priceTable: true,
    lit: 'La serie SS, de Szeto-Schiller, salió del trabajo conjunto de Hazel Szeto, en el Weill Medical ' +
      'College de Cornell, y Peter Schiller, en Montreal: tetrapéptidos que alternan residuos aromáticos y ' +
      'básicos. En 2004 Zhao y colaboradores los describieron como antioxidantes que atraviesan la membrana ' +
      'celular y se concentran unas 1.000 veces en la membrana mitocondrial interna. La dimetiltirosina era ' +
      'la pieza que captaba las especies reactivas de oxígeno, y los análogos sin ella no lo hacían. Ese ' +
      'trabajo usó células neuronales N2A, mitocondrias aisladas y corazón aislado. En 2013 Birk y ' +
      'colaboradores, del mismo grupo, mostraron con un análogo fluorescente que SS-31 se une con alta ' +
      'afinidad a la cardiolipina, y lo estudiaron en un modelo de isquemia renal en rata.',
    refs: [
      ['Zhao K, Zhao GM, Wu D, Soong Y, Birk AV, Schiller PW, Szeto HH. Cell-permeable Peptide Antioxidants Targeted to Inner Mitochondrial Membrane inhibit Mitochondrial Swelling, Oxidative Cell Death, and Reperfusion Injury. J Biol Chem. 2004;279(33):34682-90.', 'https://doi.org/10.1074/jbc.M402999200'],
      ['Birk AV, Liu S, Soong Y, et al. The Mitochondrial-Targeted Compound SS-31 Re-Energizes Ischemic Mitochondria by Interacting with Cardiolipin. J Am Soc Nephrol. 2013;24(8):1250-61.', 'https://doi.org/10.1681/ASN.2012121216'],
    ],
    faq: [
      { q: '¿SS-31 y elamipretida son lo mismo?',
        a: 'Sí. Es la misma molécula, D-Arg-Dmt-Lys-Phe-NH2, con la fórmula C32H49N9O5. SS-31 es el nombre ' +
           'de la serie de laboratorio; elamipretida es su denominación común, y MTP-131 y Bendavia son ' +
           'códigos y nombres que tuvo durante su desarrollo.' },
      { q: '¿Qué significa «SS» en SS-31?',
        a: 'Szeto-Schiller, por Hazel Szeto y Peter Schiller, que diseñaron la serie de tetrapéptidos de la ' +
           'que sale. El número distingue cada compuesto de la serie.' },
      { q: '¿Qué es la Dmt de la secuencia?',
        a: 'La 2′,6′-dimetil-L-tirosina: una tirosina con dos grupos metilo en el anillo. No es uno de los ' +
           '20 aminoácidos estándar, así que la fórmula de SS-31 no sale de una calculadora de secuencias ' +
           'normal.' },
    ],
  },
  'nad-plus': {
    priceTable: true,
    rows: [
      ['Tipo de molécula', 'Dinucleótido, no es un péptido'],
      ['Estructura', 'Nicotinamida mononucleótido y adenosina monofosfato unidos por un puente pirofosfato'],
      ['Fórmula', 'C21H27N7O14P2, 663,4 g/mol (PubChem CID 5892)'],
      ['Masa monoisotópica', '663,11'],
      ['Otros nombres', 'Nadida, β-NAD, coenzima I, difosfopiridina nucleótido (DPN), cozimasa'],
      ['Forma', 'Polvo blanco o blanquecino, en vial sellado'],
    ],
    massStep: 'La identidad coincide con la masa esperada (663,11 monoisotópica) o con el tiempo de ' +
      'retención de un patrón de referencia por HPLC.',
    coa: 'NAD+ es una molécula pequeña, así que la identidad se comprueba por HPLC frente a un patrón de ' +
      'referencia (mismo tiempo de retención) y por espectrometría de masas: [M+H]+ cerca de 664,1 en modo ' +
      'positivo o [M-H]- cerca de 662,1 en negativo. Las impurezas típicas son sus productos de hidrólisis, ' +
      'nicotinamida y ADP-ribosa, y la forma reducida, NADH, que absorbe a 340 nm y NAD+ no. El certificado ' +
      'debe decir si el producto es el ácido libre (CAS 53-84-9) o una sal.',
    lit: 'En 1906 Arthur Harden y William John Young vieron que el jugo de levadura dejaba de fermentar ' +
      'después de dializarlo y que recuperaba esa capacidad al añadirle el dializado hervido. Había un ' +
      'factor pequeño y estable al calor, que llamaron co-ferment y que después se conoció como cozimasa. ' +
      'Hans von Euler-Chelpin estableció su naturaleza de nucleótido, y Harden y él compartieron el Nobel de ' +
      'Química de 1929. Hoy se estudia en modelos celulares y animales como coenzima de reacciones redox y ' +
      'como sustrato de enzimas que lo consumen, como las sirtuinas; la revisión de Cantó, Menzies y Auwerx ' +
      '(2015) reúne ese trabajo.',
    refs: [
      ['Harden A, Young WJ. The alcoholic ferment of yeast-juice. Proc R Soc Lond B. 1906;77(519):405-20.', 'https://doi.org/10.1098/rspb.1906.0029'],
      ['Cantó C, Menzies KJ, Auwerx J. NAD+ Metabolism and the Control of Energy Homeostasis: A Balancing Act between Mitochondria and the Nucleus. Cell Metab. 2015;22(1):31-53.', 'https://doi.org/10.1016/j.cmet.2015.05.023'],
    ],
    faq: [
      { q: '¿NAD+ es un péptido?',
        a: 'No. Es un dinucleótido: dos nucleótidos, uno con nicotinamida y otro con adenina, unidos por sus ' +
           'grupos fosfato. No tiene aminoácidos ni enlaces peptídicos. Está en el catálogo junto a los ' +
           'péptidos porque se estudia en los mismos modelos de función mitocondrial.' },
      { q: '¿NAD+ y NADH son lo mismo?',
        a: 'No. Son las dos formas del mismo par redox: NAD+ es la oxidada y NADH la reducida, que lleva un ' +
           'ion hidruro más. Se distinguen en el laboratorio porque NADH absorbe luz a 340 nm y NAD+ no.' },
    ],
  },
  'ahk-cu': {
    massStep: 'La identidad por espectrometría de masas coincide con la masa esperada. La ' +
      '<a href="es/tools/peptide-molecular-weight/">calculadora de peso molecular</a> da la del tripéptido ' +
      'sin cobre (AHK: 354,20 monoisotópica); el complejo con cobre pesa más, como se explica arriba.',
    priceTable: true,
    rows: [
      ['Secuencia', 'Ala-His-Lis (AHK) con cobre(II)'],
      ['Longitud', 'Tripéptido, 3 aminoácidos'],
      ['Diferencia con GHK-Cu', 'Alanina en lugar de glicina en la posición 1: un grupo metilo más (+14,02)'],
      ['Tripéptido sin cobre', 'C15H26N6O4, 354,41 g/mol (PubChem CID 7408502)'],
      ['Otros nombres', 'L-alanil-L-histidil-L-lisina-cobre(II)'],
      ['Forma', 'Polvo liofilizado de color azul, en vial sellado'],
    ],
    coa: 'En AHK-Cu la espectrometría de masas puede informar el tripéptido solo (monoisotópica 354,20; ion ' +
      '[M+H]+ cerca de 355,2) o el complejo con cobre (cerca de 416,1 con cobre-63 y 418,1 con cobre-65). ' +
      'Esos valores quedan 14 unidades por encima de los de GHK-Cu, y esa diferencia es la forma de ' +
      'confirmar que el vial no es el otro tripéptido. El CAS 682809-81-0 corresponde en PubChem a la sal ' +
      'monoclorhidrato del complejo, así que el certificado debe decir qué forma pesó.',
    lit: 'AHK-Cu tiene mucha menos literatura que GHK-Cu, y casi todo lo publicado sobre complejos de ' +
      'cobre de tripéptidos trata del segundo. La secuencia AHK es la de las posiciones 2 a 4 del extremo ' +
      'N-terminal de la albúmina humana (Asp-Ala-His-Lys), un sitio de unión de cobre que se ha estudiado por ' +
      'separado: en 2001 Bar-Or y colaboradores describieron in vitro que un análogo de ese tramo, DAHK, ' +
      'impedía la formación de especies reactivas de oxígeno inducida por cobre.',
    refs: [
      ['Bar-Or D, Rael LT, Lau EP, et al. An Analog of the Human Albumin N-Terminus (Asp-Ala-His-Lys) Prevents Formation of Copper-Induced Reactive Oxygen Species. Biochem Biophys Res Commun. 2001;284(3):856-62.', 'https://doi.org/10.1006/bbrc.2001.5042'],
    ],
    faq: [
      { q: '¿Qué diferencia hay entre AHK-Cu y GHK-Cu?',
        a: 'Un aminoácido. GHK-Cu empieza por glicina y AHK-Cu por alanina, que tiene un grupo metilo más. ' +
           'Por eso el tripéptido sin cobre pesa 354,4 g/mol en AHK frente a 340,4 en GHK, y en el análisis ' +
           'de masas todos los iones salen 14 unidades más arriba. En los dos la histidina está en la ' +
           'posición 2.' },
      { q: '¿Qué relación tiene AHK con la albúmina?',
        a: 'La albúmina humana empieza por Asp-Ala-His-Lys (DAHK), y AHK son sus posiciones 2 a 4. En DAHK la ' +
           'histidina queda en la posición 3, que es el motivo clásico de unión de cobre de la albúmina; en ' +
           'AHK, como en GHK, queda en la 2. No son el mismo sitio de unión.' },
      { q: '¿De qué color es el AHK-Cu?',
        a: 'Azul, igual que GHK-Cu. El color viene del cobre unido al tripéptido, así que no sirve para ' +
           'distinguir un compuesto del otro: los separa la masa, 14 unidades mayor en AHK-Cu.' },
    ],
  },
  // El agua no es un péptido: no lleva COA de pureza, así que en vez de «qué revisar
  // en el certificado» va «qué revisar en el vial». Los datos son los del etiquetado
  // USP publicado en DailyMed (verificado el 2026-10-27), no los de nuestra etiqueta.
  // Sin «inyección», reconstitución ni plazos de uso tras abrir: la etiqueta de
  // referencia no da días y la regla de compliance lo prohíbe.
  'bac-water-10ml': {
    rows: [
      ['Composición', 'Agua estéril con alcohol bencílico al 0,9 % (9 mg/mL)'],
      ['Conservante', 'Alcohol bencílico. Es bacteriostático: frena el crecimiento bacteriano, no esteriliza'],
      ['pH de referencia', '5,7 (rango 4,5 a 7,0), según el etiquetado USP'],
      ['Calidad', 'Estéril y apirógena, grado USP'],
      ['Envase', 'De uso múltiple, vial sellado de 3 ml o 10 ml'],
      ['Otros aditivos', 'Ninguno'],
    ],
    checkHead: 'Qué revisar en el vial',
    checkIntro: 'El agua bacteriostática no lleva certificado de pureza como un péptido. Lo que se comprueba ' +
      'es que el vial sea lo que dice la etiqueta y que llegue intacto:',
    check: [
      'La etiqueta dice agua bacteriostática, no agua estéril ni destilada, y su volumen: 3 o 10 ml.',
      'La tapa y el precinto llegan intactos.',
      'El líquido es transparente e incoloro, sin partículas ni turbidez.',
    ],
    checkMore: 'Qué significa cada dato de la etiqueta, y por qué el pH y el conservante importan, está en ' +
      '<a href="es/article/bacteriostatic-water-usp-specification/">agua bacteriostática: alcohol bencílico, ' +
      'pH y la norma USP</a>.',
    lit: 'El alcohol bencílico es el conservante antimicrobiano más usado en formulaciones de proteínas ' +
      'de uso múltiple, y su interacción con las moléculas disueltas está estudiada: favorece el desplegamiento parcial ' +
      'y, con él, la agregación. En una comparación publicada quedó en la mitad del rango, por detrás del ' +
      'm-cresol y el fenol y por delante del fenoxietanol y el clorobutanol. Por eso el agua presente forma ' +
      'parte de la condición experimental y no es un fondo neutro.',
    refs: [
      ['Bacteriostatic Water for Injection, USP: etiquetado del producto. DailyMed, Biblioteca Nacional de Medicina de EE. UU.',
        'https://dailymed.nlm.nih.gov/dailymed/fda/fdaDrugXsl.cfm?setid=69485218-9343-952d-e053-2a91aa0ad4e8'],
      ['Hutchings RL, Singh SM, Cabello-Villegas J, Mallela KMG. Effect of antimicrobial preservatives on partial ' +
        'protein unfolding and aggregation. Journal of Pharmaceutical Sciences, 2013;102(2):365-376.',
        'https://pmc.ncbi.nlm.nih.gov/articles/PMC3990441/'],
      ['Shi M, McHugh KJ. Strategies for overcoming protein and peptide instability in biodegradable drug ' +
        'delivery systems. Advanced Drug Delivery Reviews, 2023;199:114904.',
        'https://pmc.ncbi.nlm.nih.gov/articles/PMC10526705/'],
    ],
    // Las preguntas que Google muestra en «agua bacteriostatica panama» (gl=pa, 2026-10-27).
    faq: [
      { q: '¿Es lo mismo el agua bacteriostática que el agua estéril?',
        a: 'No. Las dos son estériles, pero el agua estéril no lleva nada añadido y se presenta para un solo ' +
           'uso. El agua bacteriostática lleva alcohol bencílico al 0,9 %, que frena el crecimiento bacteriano, ' +
           'y por eso se presenta en envase de uso múltiple.' },
      { q: '¿Se consigue agua bacteriostática en farmacias?',
        a: 'No toda el agua de laboratorio es bacteriostática: el agua estéril, la destilada y la bidestilada ' +
           'no llevan conservante y son otros productos. Compres donde compres, revisa que la etiqueta diga agua ' +
           'bacteriostática y alcohol bencílico al 0,9 %. En Codex se pide en línea y en Ciudad de Panamá llega ' +
           'en 1 a 2 horas.' },
      { q: '¿Cuánto dura el agua bacteriostática?',
        a: 'La fecha de caducidad impresa vale para el envase cerrado y en las condiciones de su etiqueta. Una ' +
           'vez abierto, el alcohol bencílico es volátil y el envase pierde conservante con el tiempo, así que se ' +
           'mantiene cerrado mientras no se usa y se anota la fecha en que se abrió por primera vez.' },
      { q: '¿Qué diferencia hay entre la de 3 ml y la de 10 ml?',
        a: 'Solo el volumen. Las dos tienen la misma composición, alcohol bencílico al 0,9 % y grado USP. La de ' +
           '10 ml sale más barata por mililitro.' },
    ],
  },
};

/* Precio por miligramo de cada presentación y pack (viales del nombre del pack, como
   lo leen la bodega y el servidor). Lo usan la tabla de precios y el FAQ. */
const vialsOf = (z) => { const m = /(\d+)\s*vials/.exec(z.label); return m ? +m[1] : 1; };
const perMg = (x, z) => z.price / (parseFloat(x.mg) * vialsOf(z));
const usd = (n) => `$${n.toFixed(2)}`;

/* Frase de promo para la tabla de precios y la pregunta de precio: qué presentación
   está en oferta, hasta qué día y cuál es su precio regular. Sale de PROMOS; sin
   promo en esos productos devuelve ''. Los meses van escritos aquí para que el
   generador (Node) y el navegador den exactamente el mismo texto. */
const MESES_ES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const MONTHS_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const promoDay = (iso, es) => {
  const [y, m, d] = iso.split('-').map(Number);
  return es ? `${d} de ${MESES_ES[m - 1]} de ${y}` : `${MONTHS_EN[m - 1]} ${d}, ${y}`;
};
const hasPromo = (xs) => xs.some((x) => x.sizes.some((z) => z.promoEnd));
const promoNote = (xs, es) => xs.flatMap((x) => x.sizes.filter((z) => z.promoEnd).map((z) => (es
  ? ` Hasta el ${promoDay(z.promoEnd, true)} el ${vialsOf(z) === 1 ? 'vial individual' : `pack de ${vialsOf(z)} viales`} de ${x.mg} ` +
    `está en oferta: ${usd(z.price)} en lugar de ${usd(z.list)}.${vialsOf(z) === 1 && x.sizes.length > 1 ? ' Los packs mantienen su precio.' : ''}`
  : ` Through ${promoDay(z.promoEnd, false)} the ${vialsOf(z) === 1 ? 'single' : `${vialsOf(z)}-vial pack of`} ${x.mg} ${vialsOf(z) === 1 ? 'vial ' : ''}` +
    `is on offer at ${usd(z.price)} instead of ${usd(z.list)}.${vialsOf(z) === 1 && x.sizes.length > 1 ? ' Pack prices are unchanged.' : ''}`))).join('');

function priceTableEs(p, n) {
  const pres = PRODUCTS.filter((x) => x.name === p.name);
  const labels = pres[0].sizes.map((z) => z.label);
  const cells = pres.flatMap((x) => x.sizes.map((z) => ({ x, z, mg: perMg(x, z) })));
  const lo = cells.reduce((a, b) => (b.mg < a.mg ? b : a));
  const single = cells.find((c) => c.x.slug === p.slug && vialsOf(c.z) === 1);
  const packEs = (z) => `pack de ${vialsOf(z)} viales`;
  const saves = pres[0].sizes.filter((z) => z.save)
    .map((z) => `${z.save} en el ${packEs(z)}`);
  const agotadas = pres.filter((x) => x.outOfStock).map((x) => `${n} ${x.mg}`);
  return `<h2>Precio de ${n} en Panamá</h2>
<p>${pres.length > 1
    ? `El precio de ${n} depende de la concentración del vial y de cuántos viales se piden juntos. El vial
individual de ${p.mg} cuesta ${usd(single.z.price)}, ${usd(single.mg)} por miligramo. Lo más barato por
miligramo es el ${packEs(lo.z)} de ${lo.x.mg}, a ${usd(lo.mg)} por mg.`
    : labels.length === 1
    ? `${n} se vende en vial de ${p.mg}, solo por unidad: ${usd(single.z.price)} por vial, ${usd(single.mg)} por
miligramo.`
    : `${n} se vende en vial de ${p.mg} y el precio depende de cuántos viales se piden juntos. El vial
individual cuesta ${usd(single.z.price)}, ${usd(single.mg)} por miligramo, y en el ${packEs(lo.z)} baja a
${usd(lo.mg)} por mg.`}</p>
<div class="pd-pricetable"><table>
<thead><tr><th>Presentación</th>${labels.map((l) => `<th>${SIZE_ES[l] || l}</th>`).join('')}</tr></thead>
<tbody>${pres.map((x) => `<tr><td><a href="es/product/${x.slug}/">${n} ${x.mg}</a>${x.outOfStock ? ' (agotado)' : ''}</td>${x.sizes.map((z) => `<td>${usd(z.price)}<br><small>${usd(perMg(x, z))}/mg</small></td>`).join('')}</tr>`).join('')}</tbody>
</table></div>
<p>${saves.length ? `Los packs llevan descuento sobre el precio ${hasPromo(pres) ? 'regular ' : ''}del vial: ${saves.join(', ')}. ` : ''}Los precios están en
dólares y son los mismos en todo Panamá; el envío cuesta $4 y es gratis en pedidos sobre $100.${agotadas.length ? ` ${agotadas.join(' y ')} está agotado por ahora.` : ''}${promoNote(pres, true)}</p>`;
}

/* Presentación sin ficha propia (otra concentración del mismo compuesto), GEO Panamá
   2026-12-26: la ficha técnica es la de la molécula, igual en todos los viales, y la
   tabla de precios compara las presentaciones. El agua no entra: su variante declara
   canonical a la principal. */
/* Panel de beneficios de un compuesto (`beneficios` en FICHA_ES): dos grupos de
   puntos, cada uno con lo que midió un ensayo, y sus referencias debajo. Es del
   compuesto, así que sale igual en todas sus presentaciones. */
function beneficiosEs(f, p) {
  const b = f && f.beneficios;
  if (!b) return '';
  // El enlace lleva la dirección entera de la ficha: con <base href="/"> un «#pdSizes»
  // suelto mandaría a la portada.
  return `<section class="pd-benef">
<h2>${b.titulo}</h2>
<p class="pd-benef-intro">${b.intro}</p>
<dl class="pd-benef-cifras">${b.cifras.map(([n, u, q, d]) => `<div><dt><b>${n}</b> <span>${u}</span></dt><dd><strong>${q}</strong> ${d}</dd></div>`).join('')}</dl>
<div class="pd-benef-grid">${b.grupos.map((g) => `
<div class="pd-benef-col"><h3>${g.h}</h3>
<ul>${g.items.map(([t, x]) => `<li><b>${t}.</b> ${x}</li>`).join('')}</ul></div>`).join('')}
</div>
<a class="pd-benef-cta" href="es/product/${p.slug}/#pdSizes">Ver presentaciones y precio</a>
<p class="pd-benef-nota">${b.nota}</p>
<details class="pd-benef-fuentes"><summary>Fuentes: ${b.refs.length} publicaciones</summary>
<ol class="pd-refs">${b.refs.map(([t, u]) => `<li>${t} <a href="${u}" rel="nofollow noopener" target="_blank">Ver publicación</a></li>`).join('')}</ol></details>
</section>
`;
}

function fichaVarEs(p) {
  if (FICHA_ES[p.slug]) return '';
  const main = PRODUCTS.find((x) => x.name === p.name && FICHA_ES[x.slug]);
  if (!main || FICHA_ES[main.slug].check || !FICHA_ES[main.slug].priceTable) return '';
  const n = nameEs(p);
  return `${beneficiosEs(FICHA_ES[main.slug], p)}<h2>Ficha técnica de ${n}</h2>
<dl class="pd-specs pd-tech">${fichaRows(main, true).map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
<p>La secuencia y la masa son las de la molécula, las mismas en todas las presentaciones. Lo que conviene revisar en el certificado está en la ficha de <a href="es/product/${main.slug}/">${n} ${main.mg}</a>.</p>
${priceTableEs(p, n)}`;
}

function fichaExtraEs(p) {
  const f = FICHA_ES[p.slug];
  if (!f) return fichaVarEs(p);
  const n = nameEs(p);
  // El agua: especificación + revisión del vial, sin certificado ni lote.
  if (f.check) {
    const pres = PRODUCTS.filter((x) => x.name === p.name);
    return `<h2>Especificación de ${n.toLowerCase()}</h2>
<dl class="pd-specs pd-tech">${f.rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
<h2>${f.checkHead}</h2>
<p>${f.checkIntro}</p>
<ol>${f.check.map((c) => `<li>${c}</li>`).join('')}</ol>
<p>${f.checkMore}</p>
<h2>Presentaciones de ${n.toLowerCase()} en Panamá</h2>
<ul>${pres.map((x) => `<li><a href="es/product/${x.slug}/">${n} ${x.mg}</a>: ${x.sizes.map((z) => `${SIZE_ES[z.label] || z.label} $${z.price.toFixed(2)}`).join(', ')}${x.outOfStock ? '. Agotado por ahora' : ''}.</li>`).join('')}</ul>
<h2>El conservante en la literatura científica</h2>
<p>${f.lit}</p>
<ol class="pd-refs">${f.refs.map(([t, u]) => `<li>${t} <a href="${u}" rel="nofollow noopener" target="_blank">Ver publicación</a></li>`).join('')}</ol>`;
  }
  const row = ([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`;
  const rows = [
    ...(altNamesEs(p).length && !f.rows.some(([k, v]) => k === 'Otros nombres' && v.includes(altNamesEs(p)[0])) ? [['También como', altNamesEs(p).join(', ')]] : []),
    ...f.rows,
  ];
  // Todas las concentraciones del compuesto, con su estado: la ficha principal es
  // la que compite en «[producto] panamá» y tiene que mostrar lo que hay.
  const pres = PRODUCTS.filter((x) => x.name === p.name);
  const batch = batchFor(p.slug, p.mg);
  return `${beneficiosEs(f, p)}<h2>Ficha técnica de ${n}</h2>
<dl class="pd-specs pd-tech">${rows.map(row).join('')}</dl>
<h2>Qué revisar en el certificado de ${n}</h2>
<p>${f.coa}</p>${labNoteEs(p)}
<ol>
<li>El número de lote del certificado es el mismo que trae impreso el vial${batch ? ` (el vigente es ${batch.code})` : ''}. Se comprueba en la <a href="es/verify/">página de verificación</a>.</li>
<li>${f.massStep || 'La identidad por espectrometría de masas coincide con la masa esperada. Puedes calcularla desde la secuencia con la <a href="es/tools/peptide-molecular-weight/">calculadora de peso molecular</a>.'}</li>
<li>La pureza por HPLC aparece como porcentaje del pico principal. Nuestra especificación de compra es de 99 % o más.</li>
</ol>
<p>La lista completa de lo que debe traer un certificado está en el <a href="es/tools/coa-checklist/">checklist del COA</a>.</p>
${f.priceTable ? priceTableEs(p, n) : `<h2>Presentaciones de ${n} en Panamá</h2>
<ul>${pres.map((x) => `<li><a href="es/product/${x.slug}/">${n} ${x.mg}</a>: ${x.sizes.map((z) => `${SIZE_ES[z.label] || z.label} $${z.price.toFixed(2)}`).join(', ')}${x.outOfStock ? '. Agotado por ahora' : ''}.</li>`).join('')}</ul>`}
${f.lit ? `<h2>${n} en la literatura científica</h2>
<p>${f.lit}</p>
<ol class="pd-refs">${f.refs.map(([t, u]) => `<li>${t} <a href="${u}" rel="nofollow noopener" target="_blank">Ver publicación</a></li>`).join('')}</ol>` : ''}`;
}

/* Resultado del laboratorio independiente del lote vigente, contado en la sección del
   certificado. Solo cifras copiadas del certificado (BATCHES); sin él no pinta nada. */
const LAB_VERIFY = 'https://janoshik.com/verify/';
const MES_ES = { Jan: 'enero', Feb: 'febrero', Mar: 'marzo', Apr: 'abril', May: 'mayo', Jun: 'junio',
  Jul: 'julio', Aug: 'agosto', Sep: 'septiembre', Oct: 'octubre', Nov: 'noviembre', Dec: 'diciembre' };
const fechaEs = (d) => { const m = /^(\w{3}) (\d+), (\d{4})$/.exec(d); return m && MES_ES[m[1]] ? `${+m[2]} de ${MES_ES[m[1]]} de ${m[3]}` : d; };
function labNoteEs(p) {
  const b = presInName(p) && batchFor(p.slug, p.mg);
  if (!b || !b.lab || !b.purity) return '';
  return `
<p>El lote vigente de ${nameEs(p)} ${p.mg}, ${b.code}, lo analizó ${b.lab}, un laboratorio independiente, el ${fechaEs(b.date)}: ${b.purity} de pureza${b.content ? ` y ${b.content} de contenido medido en el vial` : ''}. El resultado se confirma en <a href="${LAB_VERIFY}" rel="noopener" target="_blank">el sitio del laboratorio</a> con la clave ${b.labKey}, y el <a href="${b.coa}">certificado completo</a> está publicado.</p>`;
}
/* Respuesta del FAQ «¿tiene análisis?» cuando el lote vigente tiene resultado publicado:
   la cifra del certificado, no la especificación genérica del 99 % (tesamorelina 20 mg
   midió 97.851 % y el FAQ seguía diciendo 99 %). Solo en las fichas de presInName. */
function labFaq(p, es) {
  const b = presInName(p) && batchFor(p.slug, p.mg);
  if (!b || !b.lab || !b.purity) return '';
  return es
    ? `Sí. El lote vigente, ${b.code}, lo analizó ${b.lab}, un laboratorio independiente, el ${fechaEs(b.date)}: ` +
      `${b.purity} de pureza${b.content ? ` y ${b.content} de contenido medido en el vial` : ''}. ` +
      (b.labKey ? `El resultado se puede confirmar en el sitio del propio laboratorio (${LAB_VERIFY}) con la clave ${b.labKey}. ` : '') +
      'El certificado está ' +
      'publicado en esta ficha y el número de lote de cualquier vial se puede comprobar en https://codexresearchlab.com/verify/.'
    : `Yes. The current batch, ${b.code}, was tested by ${b.lab}, an independent laboratory, on ${b.date}: ` +
      `${b.purity} purity${b.content ? ` and ${b.content} measured content per vial` : ''}. ` +
      (b.labKey ? `The result can be confirmed on the laboratory's own site (${LAB_VERIFY}) with the key ${b.labKey}. ` : '') +
      'The certificate is ' +
      'published on this page and any vial\'s batch number can be checked at https://codexresearchlab.com/verify/.';
}
function labNoteEn(p) {
  const b = batchFor(p.slug, p.mg);
  if (!b || !b.lab || !b.purity) return '';
  return `
<p>The current batch of ${p.name} ${p.mg}, ${b.code}, was tested by ${b.lab}, an independent laboratory, on ${b.date}: ${b.purity} purity${b.content ? ` and ${b.content} measured content per vial` : ''}. The result can be confirmed on <a href="${LAB_VERIFY}" rel="noopener" target="_blank">the laboratory's site</a> with the key ${b.labKey}, and the <a href="${b.coa}">full certificate</a> is published.</p>`;
}

/* Ficha EN ampliada (SEO EE. UU., 2026-12-22). Mismo criterio que FICHA_ES y los mismos
   datos, ya verificados allí: nada de efectos, usos ni dosis. Solo la ficha principal. */
const FICHA_EN = {
  'retatrutide': {
    rows: [
      ['Sequence', 'Y-Aib-QGTFTSDYSI-αMeL-LDK-K*-AQ-Aib-AFIEYLLEGGPSSGAPPPS-NH2 (K* = acylated Lys17)'],
      ['Length', '39 amino acids, amidated C-terminus'],
      ['Modifications', 'Aib at positions 2 and 20, α-methyl-L-leucine at 13; Lys17 linked to eicosanedioic acid (C20) through γ-Glu and one AEEA unit'],
      ['Monoisotopic mass', '4728.47'],
      ['Development code', 'LY3437943'],
      ['Form', 'White lyophilized powder in a sealed vial'],
    ],
    coa: 'Retatrutide weighs about 4,731 g/mol. Mass spectrometry shows multiply charged ions ' +
      '(for example [M+3H]3+ near 1,578 and [M+4H]4+ near 1,184) and a deconvoluted mass near 4,728.5 ' +
      '(monoisotopic) or 4,731.4 (average). A certificate that reports a mass near 4,813 is describing ' +
      'tirzepatide, not retatrutide. The usual impurities are sequences one amino acid short and the peptide ' +
      'without its lipid chain, which weighs about 598 less, so HPLC purity matters as much as the mass.',
    massStep: 'Identity by mass spectrometry matches the expected mass: near 4,728.5 (monoisotopic) or 4,731.4 ' +
      '(average). Retatrutide carries three non-standard amino acids and a lipid chain, so a calculator built on ' +
      'the 20 standard amino acids does not reproduce that mass. Compare it with the figure on this page.',
    priceTable: true,
    faq: [
      { q: 'Are GLP3-R and retatrutide the same?',
        a: 'Yes. GLP3-R is the name this catalog uses for retatrutide (development code LY3437943). ' +
           'Its formula is C221H342N46O68 and its molecular weight is about 4,731 g/mol.' },
      { q: 'What is the sequence of retatrutide?',
        a: 'Y-Aib-QGTFTSDYSI-αMeL-LDKKAQ-Aib-AFIEYLLEGGPSSGAPPPS-NH2: 39 amino acids, three of them ' +
           'non-standard (two Aib and one α-methyl-leucine), with lysine 17 linked to a C20 fatty acid and an ' +
           'amidated C-terminus.' },
      { q: 'What is the difference between GLP3-R 10 mg, 20 mg and 30 mg?',
        a: 'Only the amount per vial. It is the same compound, with the same formula and the same analysis per batch.' },
    ],
  },
  'tesamorelin': {
    rows: [
      ['Sequence', 'Hexenoyl-YADAIFTNSYRKVLGQLSARKLLQDIMSRQQGESNQERGARARL-NH2'],
      ['Length', '44 amino acids (human GHRH 1-44), amidated C-terminus'],
      ['Modification', 'trans-3-Hexenoyl group attached to tyrosine 1'],
      ['Monoisotopic mass', '5132.72'],
      ['Development code', 'TH9507'],
      ['Form', 'White lyophilized powder in a sealed vial'],
    ],
    coa: 'Tesamorelin has a molecular weight above 5,000 g/mol, so mass spectrometry does not give a single ' +
      'ion: it gives multiply charged ions that are converted into a deconvoluted mass, near 5,133 ' +
      '(monoisotopic) or 5,136 (average). The certificate should say which of the two it reports. In a peptide ' +
      'of 44 amino acids the usual impurities are sequences one amino acid short, which weigh only slightly ' +
      'less, so HPLC purity has to be read alongside the mass.',
    lit: 'Tesamorelin was developed at Theratechnologies under the code TH9507. Its reference non-clinical ' +
      'study, published in 2007, describes it as human GHRH 1-44 with a trans-3-hexenoyl group on tyrosine 1. ' +
      'That modification makes it resistant to the enzyme dipeptidyl peptidase IV and slowed its degradation ' +
      'in plasma in vitro compared with natural GHRH. The same work characterized it in rat, dog and pig.',
    massStep: 'Identity by mass spectrometry matches the expected mass: near 5,133 (monoisotopic) or 5,136 ' +
      '(average). The <a href="tools/peptide-molecular-weight/">molecular weight calculator</a> returns ' +
      '5,037.64 for the 44 amino acids with free termini; the hexenoyl group and the C-terminal amide add 95.07.',
    refs: [
      ['Ferdinandi ES, Brazeau P, High K, et al. Non-clinical pharmacology and safety evaluation of TH9507, a human growth hormone-releasing factor analogue. Basic Clin Pharmacol Toxicol. 2007;100(1):49-58.', 'https://doi.org/10.1111/j.1742-7843.2007.00008.x'],
    ],
    priceTable: true,
    faq: [
      { q: 'How does tesamorelin differ from natural GHRH?',
        a: 'The sequence is the same, the 44 amino acids of human GHRH. Tesamorelin adds a trans-3-hexenoyl ' +
           'group on tyrosine 1, which in the reference study made it resistant to dipeptidyl peptidase IV.' },
      { q: 'Are tesamorelin and CJC-1295 without DAC the same?',
        a: 'No. Both are GHRH analogs, but tesamorelin keeps all 44 amino acids and adds a group on tyrosine 1, ' +
           'while CJC-1295 without DAC uses only the first 29 with four substitutions. Each has its own page ' +
           'in the catalog.' },
    ],
  },
  'ss-31': {
    compound: 'SS-31',
    rows: [
      ['Sequence', 'D-Arg-Dmt-Lys-Phe-NH2'],
      ['Length', 'Tetrapeptide, amidated C-terminus'],
      ['Non-standard amino acids', 'D-arginine at position 1 and Dmt (2′,6′-dimethyl-L-tyrosine) at position 2'],
      ['Monoisotopic mass', '639.39'],
      ['Other names', 'Elamipretide, MTP-131, Bendavia (PubChem CID 11764719)'],
      ['Form', 'White lyophilized powder in a sealed vial'],
    ],
    coa: 'For SS-31, mass spectrometry should show the [M+H]+ ion near 640.4 and, because the molecule carries ' +
      'three positive charges, often the [M+2H]2+ ion near 320.7 as well. The D-arginine at position 1 makes ' +
      'HPLC purity matter more than usual: the version with L-arginine has exactly the same mass and only ' +
      'chromatography separates the two. The certificate should also state the salt (acetate or ' +
      'trifluoroacetate), because it changes the weight per vial.',
    massStep: 'Identity by mass spectrometry matches the expected mass: the [M+H]+ ion near 640.4. Dmt and ' +
      'D-arginine are not standard amino acids, so that mass does not come out of a sequence calculator: it ' +
      'is taken from the formula, C32H49N9O5.',
    priceTable: true,
    lit: 'The SS series, for Szeto-Schiller, came out of joint work by Hazel Szeto, at Weill Medical College of ' +
      'Cornell, and Peter Schiller, in Montreal: tetrapeptides that alternate aromatic and basic residues. In ' +
      '2004 Zhao and colleagues described them as antioxidants that cross the cell membrane and concentrate ' +
      'about 1,000-fold in the inner mitochondrial membrane. The dimethyltyrosine was the part that scavenged ' +
      'reactive oxygen species, and analogs without it did not. That work used N2A neuronal cells, isolated ' +
      'mitochondria and isolated heart. In 2013 Birk and colleagues, from the same group, showed with a ' +
      'fluorescent analog that SS-31 binds cardiolipin with high affinity, and studied it in a rat model of ' +
      'renal ischemia.',
    refs: [
      ['Zhao K, Zhao GM, Wu D, Soong Y, Birk AV, Schiller PW, Szeto HH. Cell-permeable Peptide Antioxidants Targeted to Inner Mitochondrial Membrane inhibit Mitochondrial Swelling, Oxidative Cell Death, and Reperfusion Injury. J Biol Chem. 2004;279(33):34682-90.', 'https://doi.org/10.1074/jbc.M402999200'],
      ['Birk AV, Liu S, Soong Y, et al. The Mitochondrial-Targeted Compound SS-31 Re-Energizes Ischemic Mitochondria by Interacting with Cardiolipin. J Am Soc Nephrol. 2013;24(8):1250-61.', 'https://doi.org/10.1681/ASN.2012121216'],
    ],
    faq: [
      { q: 'Are SS-31 and elamipretide the same thing?',
        a: 'Yes. It is the same molecule, D-Arg-Dmt-Lys-Phe-NH2, with the formula C32H49N9O5. SS-31 is the ' +
           'name from the laboratory series; elamipretide is its nonproprietary name, and MTP-131 and ' +
           'Bendavia are codes and names it carried during development.' },
      { q: 'What does "SS" stand for in SS-31?',
        a: 'Szeto-Schiller, for Hazel Szeto and Peter Schiller, who designed the series of tetrapeptides it ' +
           'comes from. The number tells the compounds in the series apart.' },
      { q: 'What is the Dmt in the sequence?',
        a: '2′,6′-Dimethyl-L-tyrosine: a tyrosine with two methyl groups on the ring. It is not one of the 20 ' +
           'standard amino acids, so the formula of SS-31 does not come out of an ordinary sequence ' +
           'calculator.' },
    ],
  },
  // Las catorce fichas restantes (2026-12-24): traducción de FICHA_ES, sin datos nuevos.
  'bpc-157': {
    rows: [
      ['Sequence', 'Gly-Glu-Pro-Pro-Pro-Gly-Lys-Pro-Ala-Asp-Asp-Ala-Gly-Leu-Val (GEPPPGKPADDAGLV), free termini'],
      ['Length', 'Pentadecapeptide, 15 amino acids'],
      ['Formula', 'C62H98N16O22, 1419.5 g/mol (PubChem CID 9941957)'],
      ['Monoisotopic mass', '1418.70'],
      ['Development code / other names', 'PL 14736, PLD-116, bepecin'],
      ['Form', 'White lyophilized powder in a sealed vial'],
    ],
    coa: 'For BPC-157, mass spectrometry should show the [M+H]+ ion near 1419.7, or the doubly charged ' +
      '[M+2H]2+ ion near 710.4. The sequence has three prolines in a row, and the usual synthesis impurity ' +
      'from that stretch is the sequence one proline short, about 97 lower in mass. If the vial is sold as a ' +
      'salt (acetate or arginate), the certificate should say so, because the counterion changes the weight ' +
      'of the powder but not the mass of the peptide the spectrometer measures.',
    priceTable: true,
    lit: 'BPC-157 was described in 1993 by the group of Predrag Sikirić, at the Department of Pharmacology of ' +
      'the University of Zagreb School of Medicine. They started from a gastric juice protein of about 40,000 ' +
      'in mass that they named BPC, and characterized a 15-amino-acid fragment of that protein, BPC 157. That ' +
      'work and the studies that followed from the same group were done in animal models of tissue injury, in ' +
      'several species, with the rat as the most used model.',
    refs: [
      ['Sikirić P, Petek M, Rucman R, Seiwerth S, Grabarević Z, Rotkvić I, et al. A new gastric juice peptide, BPC. An overview of the stomach-stress-organoprotection hypothesis and beneficial effects of BPC. J Physiol Paris. 1993;87(5):313-27.', 'https://doi.org/10.1016/0928-4257(93)90038-u'],
      ['Sikiric P, Rucman R, Turkovic B, Sever M, Klicek R, Radic B, et al. Novel Cytoprotective Mediator, Stable Gastric Pentadecapeptide BPC 157. Vascular Recruitment and Gastrointestinal Tract Healing. Curr Pharm Des. 2018;24(18):1990-2001.', 'https://doi.org/10.2174/1381612824666180608101119'],
    ],
    faq: [
      { q: 'What is the sequence of BPC-157?',
        a: 'GEPPPGKPADDAGLV: fifteen standard amino acids, all in the L form, with free termini. Its formula ' +
           'is C62H98N16O22 and its molecular weight is 1419.5 g/mol.' },
      { q: 'Are BPC-157 and BPC the same?',
        a: 'No. BPC is the gastric juice protein, of about 40,000 in mass, described by the Zagreb group. ' +
           'BPC-157 is a synthetic 15-amino-acid fragment of that protein, and it is the one that is sold and analyzed.' },
    ],
  },
  'tirzepatide': {
    rows: [
      ['Sequence', 'Y-Aib-EGTFTSDYSI-Aib-LDKIAQ-K*-AFVQWLIAGGPSSGAPPPS-NH2 (K* = acylated Lys20)'],
      ['Length', '39 amino acids, amidated C-terminus'],
      ['Modifications', 'Aib (α-aminoisobutyric acid) at positions 2 and 13; Lys20 linked to eicosanedioic acid (C20) through γ-Glu and two AEEA units (8-amino-3,6-dioxaoctanoic acid)'],
      ['Monoisotopic mass', '4810.52'],
      ['Development code', 'LY3298176'],
      ['Form', 'White lyophilized powder in a sealed vial'],
    ],
    coa: 'Tirzepatide weighs about 4,813 g/mol, so mass spectrometry gives multiply charged ions (for example ' +
      '[M+3H]3+ near 1,605 and [M+4H]4+ near 1,204) that are converted into a deconvoluted mass, near 4,810.5 ' +
      '(monoisotopic) or 4,813.5 (average). The certificate should say which one it reports. An impurity ' +
      'specific to this compound is the peptide without its lipid chain or with an incomplete one: it weighs ' +
      'about 743 less when the whole chain is missing, which is why HPLC purity should come alongside the mass.',
    // La calculadora del sitio no admite Aib ni la cadena lipídica: igual que en retatrutide.
    massStep: 'Identity by mass spectrometry matches the expected mass: near 4,810.5 (monoisotopic) or 4,813.5 ' +
      '(average). Tirzepatide carries two non-standard amino acids and a lipid chain, so a calculator built on ' +
      'the 20 standard amino acids does not reproduce that mass. Compare it with the figure on this page.',
    priceTable: true,
    lit: 'Tirzepatide was developed at Eli Lilly under the code LY3298176, as a peptide modified with a fatty ' +
      'acid that activates the GIP and GLP-1 receptors. In 2020, Willard and colleagues studied its signaling ' +
      'in vitro, in cell lines expressing those receptors: at the GIP receptor it behaved like native GIP, and ' +
      'at the GLP-1 receptor it favored cAMP production over β-arrestin recruitment.',
    refs: [
      ['Willard FS, Douros JD, Gabe MB, et al. Tirzepatide is an imbalanced and biased dual GIP and GLP-1 receptor agonist. JCI Insight. 2020;5(17):e140532.', 'https://doi.org/10.1172/jci.insight.140532'],
    ],
    faq: [
      { q: 'Are GLP2-T and tirzepatide the same?',
        a: 'Yes. GLP2-T is the name this catalog uses for tirzepatide (development code LY3298176). ' +
           'Its formula is C225H348N48O68 and its molecular weight is about 4,813 g/mol.' },
      { q: 'What is the difference between tirzepatide and retatrutide?',
        a: 'Both are 39-amino-acid peptides carrying a C20 fatty acid, but tirzepatide activates two receptors ' +
           '(GIP and GLP-1) and retatrutide three (GIP, GLP-1 and glucagon). The sequence differs at several ' +
           'positions, retatrutide carries one AEEA unit instead of two, and its mass is lower, about 4,731 g/mol. ' +
           'Each has its own page and batch in the catalog.' },
    ],
  },
  'ghk-cu': {
    rows: [
      ['Sequence', 'Gly-His-Lys (GHK) with copper(II)'],
      ['Length', 'Tripeptide, 3 amino acids'],
      ['Other names', 'Copper tripeptide-1, prezatide copper'],
      ['Tripeptide without copper', 'C14H24N6O4, 340.38 g/mol (PubChem CID 73587)'],
      ['Form', 'Blue lyophilized powder in a sealed vial'],
    ],
    coa: 'For GHK-Cu, mass spectrometry may report the tripeptide alone (340.4 g/mol; [M+H]+ ion near 341.2) ' +
      'or the copper complex (near 402-404 depending on how the charge is counted). Either is valid if the ' +
      'certificate says which one it reports. The color can also be checked by eye: the copper complex is ' +
      'blue, and a white powder in a GHK-Cu vial is a reason to ask for the certificate before opening it.',
    massStep: 'Identity by mass spectrometry matches the expected mass. The ' +
      '<a href="tools/peptide-molecular-weight/">molecular weight calculator</a> returns the tripeptide ' +
      'without copper (GHK: 340.19 monoisotopic); the copper complex weighs more, as described above.',
    priceTable: true,
    lit: 'The tripeptide GHK was isolated from human serum in 1973, in the work of Loren Pickart and Melvin ' +
      'Thaler, as a factor that prolonged the survival of normal liver cells in culture. Its synthesis was ' +
      'published the same year. Since then it has been studied mostly bound to copper(II), and the two most ' +
      'cited reviews of the complex, from 2015 and 2018, bring together the work in cell models and in gene ' +
      'expression data.',
    refs: [
      ['Pickart L, Thaler MM. Tripeptide in human serum which prolongs survival of normal liver cells and stimulates growth in neoplastic liver. Nat New Biol. 1973;243(124):85-7.', 'https://pubmed.ncbi.nlm.nih.gov/4349963/'],
      ['Pickart L, Vasquez-Soltero JM, Margolina A. GHK Peptide as a Natural Modulator of Multiple Cellular Pathways in Skin Regeneration. Biomed Res Int. 2015.', 'https://doi.org/10.1155/2015/648108'],
      ['Pickart L, Margolina A. Regenerative and Protective Actions of the GHK-Cu Peptide in the Light of the New Gene Data. Int J Mol Sci. 2018;19(7):1987.', 'https://doi.org/10.3390/ijms19071987'],
    ],
    faq: [
      { q: 'Are GHK-Cu and AHK-Cu the same?',
        a: 'No. GHK-Cu is Gly-His-Lys with copper (copper tripeptide-1). AHK-Cu replaces the glycine with ' +
           'alanine (Ala-His-Lys with copper, copper tripeptide-3). They are different compounds and each has ' +
           'its own page and batch in the catalog.' },
      { q: 'What is the difference between GHK-Cu 50 mg and 100 mg?',
        a: 'Only the amount per vial. It is the same compound, with the same formula and the same analysis per batch.' },
      { q: 'What color is GHK-Cu?',
        a: 'Blue. The color comes from the copper bound to the tripeptide. A white powder in a GHK-Cu vial is ' +
           'a reason to ask for the batch certificate before opening it.' },
    ],
  },
  'tb-500': {
    rows: [
      ['Sequence', 'Ac-Leu-Lys-Lys-Thr-Glu-Thr-Gln-OH (Ac-LKKTETQ), acetylated N-terminus'],
      ['Length', 'Heptapeptide, residues 17-23 of thymosin β4'],
      ['Modification', 'Acetyl group on the N-terminus'],
      ['Monoisotopic mass', '888.49'],
      ['Other names', 'TB500, acetylated thymosin β4 fragment 17-23 (PubChem CID 62707662)'],
      ['Form', 'White lyophilized powder in a sealed vial'],
    ],
    coa: 'For TB-500, mass spectrometry should show the [M+H]+ ion near 889.5, or [M+2H]2+ near 445.3. A ' +
      'peak near 847.5 points to the heptapeptide without the acetyl group, 42 lower in mass: acetylation ' +
      'does not show in the sequence and only the mass confirms it. If the certificate gives a mass near ' +
      '4,963, the vial contains full-length thymosin β4 and not the fragment, which is a different compound.',
    massStep: 'Identity by mass spectrometry matches the expected mass, 888.49 (monoisotopic). The ' +
      '<a href="tools/peptide-molecular-weight/">molecular weight calculator</a> returns 846.48 for LKKTETQ ' +
      'with free termini; the acetyl group adds 42.01.',
    priceTable: true,
    lit: 'Thymosin β4 was sequenced in 1981 in the laboratory of Allan Goldstein, from bovine thymus. In 1991 ' +
      'Safer, Elzinga and Nachmias showed that it is the same molecule as the platelet peptide Fx, which forms ' +
      'a 1:1 complex with monomeric actin and prevents its polymerization. In 2003 Philp, Kleinman and ' +
      'colleagues, at the NIH, found that a seven-amino-acid actin-binding motif was enough for endothelial ' +
      'cell migration in culture and for sprouting in chick aorta. TB-500 is that motif, LKKTETQ, with an ' +
      'acetylated N-terminus.',
    refs: [
      ['Low TL, Hu SK, Goldstein AL. Complete amino acid sequence of bovine thymosin beta 4: a thymic hormone that induces terminal deoxynucleotidyl transferase activity in thymocyte populations. Proc Natl Acad Sci U S A. 1981;78(2):1162-6.', 'https://doi.org/10.1073/pnas.78.2.1162'],
      ['Safer D, Elzinga M, Nachmias VT. Thymosin beta 4 and Fx, an actin-sequestering peptide, are indistinguishable. J Biol Chem. 1991;266(7):4029-32.', 'https://pubmed.ncbi.nlm.nih.gov/1999398/'],
      ['Philp D, Huff T, Gho YS, Hannappel E, Kleinman HK. The actin binding site on thymosin beta4 promotes angiogenesis. FASEB J. 2003;17(14):2103-5.', 'https://doi.org/10.1096/fj.03-0121fje'],
    ],
    faq: [
      { q: 'Are TB-500 and thymosin beta-4 the same?',
        a: 'No. Thymosin β4 is a 43-amino-acid protein, acetylated at the N-terminus, with the formula ' +
           'C212H350N56O78S and about 4,963 g/mol. TB-500 is the seven-amino-acid fragment Ac-LKKTETQ, with ' +
           'the formula C38H68N10O14 and about 889 g/mol. The mass on the certificate tells which of the two the vial contains.' },
      { q: 'What is the sequence of TB-500?',
        a: 'Ac-Leu-Lys-Lys-Thr-Glu-Thr-Gln-OH: seven amino acids, residues 17 to 23 of thymosin β4, with an ' +
           'acetyl group on the N-terminus. Without that acetyl the mass drops by 42.' },
    ],
  },
  'mots-c': {
    rows: [
      ['Sequence', 'MRWQEMGYIFYPRKLR (Met-Arg-Trp-Gln-Glu-Met-Gly-Tyr-Ile-Phe-Tyr-Pro-Arg-Lys-Leu-Arg)'],
      ['Length', '16 amino acids, free termini (H-…-OH)'],
      ['Origin of the sequence', 'Short open reading frame within the 12S rRNA gene of mitochondrial DNA'],
      ['Monoisotopic mass', '2173.11'],
      ['Other names', 'Mitochondrial open reading frame of the 12S rRNA-c (PubChem CID 146675088)'],
      ['Form', 'White lyophilized powder in a sealed vial'],
    ],
    coa: 'MOTS-c weighs about 2,175 g/mol, so mass spectrometry usually shows it with several charges: ' +
      '[M+2H]2+ near 1087.6 and [M+3H]3+ near 725.4, which correspond to a monoisotopic mass of 2173.1 ' +
      '(2174.6 average). The sequence has two methionines, and methionine oxidizes easily: a peak 16 units ' +
      'heavier is the usual impurity and HPLC purity should resolve it. Like most synthetic peptides, it is ' +
      'usually supplied as a trifluoroacetate salt, and the certificate should say whether the percentage is ' +
      'purity or peptide content.',
    priceTable: true,
    lit: 'MOTS-c was described in 2015 by Changhan Lee, Pinchas Cohen and colleagues, at the University of ' +
      'Southern California, as a 16-amino-acid peptide encoded by a short open reading frame within the 12S ' +
      'rRNA gene of mitochondrial DNA. That is where its name comes from: mitochondrial open reading frame of ' +
      'the 12S rRNA-c. In 2018 the Lee laboratory reported that, in cells under metabolic stress, the peptide ' +
      'moves to the nucleus and regulates the expression of nuclear genes.',
    refs: [
      ['Kim KH, Son JM, Benayoun BA, Lee C. The Mitochondrial-Encoded Peptide MOTS-c Translocates to the Nucleus to Regulate Nuclear Gene Expression in Response to Metabolic Stress. Cell Metab. 2018;28(3):516-524.', 'https://doi.org/10.1016/j.cmet.2018.06.008'],
    ],
    faq: [
      { q: 'Is MOTS-c encoded in nuclear DNA?',
        a: 'No. Its sequence is in mitochondrial DNA, within the 12S ribosomal RNA gene. That is why it is ' +
           'called a mitochondrial-derived peptide.' },
      { q: 'Are MOTS-c and humanin the same?',
        a: 'No. Both are peptides encoded in mitochondrial DNA, but humanin comes from the 16S rRNA region ' +
           'and MOTS-c from the 12S region. Their sequences differ and MOTS-c has 16 amino acids.' },
    ],
  },
  'nad-plus': {
    art: 'an',
    rows: [
      ['Type of molecule', 'Dinucleotide, not a peptide'],
      ['Structure', 'Nicotinamide mononucleotide and adenosine monophosphate joined by a pyrophosphate bridge'],
      ['Formula', 'C21H27N7O14P2, 663.4 g/mol (PubChem CID 5892)'],
      ['Monoisotopic mass', '663.11'],
      ['Other names', 'Nadide, β-NAD, coenzyme I, diphosphopyridine nucleotide (DPN), cozymase'],
      ['Form', 'White or off-white powder in a sealed vial'],
    ],
    massStep: 'Identity matches the expected mass (663.11 monoisotopic) or the retention time of a reference ' +
      'standard by HPLC.',
    coa: 'NAD+ is a small molecule, so identity is checked by HPLC against a reference standard (same ' +
      'retention time) and by mass spectrometry: [M+H]+ near 664.1 in positive mode or [M-H]- near 662.1 in ' +
      'negative mode. The usual impurities are its hydrolysis products, nicotinamide and ADP-ribose, and the ' +
      'reduced form, NADH, which absorbs at 340 nm while NAD+ does not. The certificate should say whether ' +
      'the product is the free acid (CAS 53-84-9) or a salt.',
    priceTable: true,
    lit: 'In 1906 Arthur Harden and William John Young found that yeast juice stopped fermenting after ' +
      'dialysis and recovered that ability when the boiled dialysate was added back. There was a small, ' +
      'heat-stable factor, which they called co-ferment and which later became known as cozymase. Hans von ' +
      'Euler-Chelpin established that it was a nucleotide, and he and Harden shared the 1929 Nobel Prize in ' +
      'Chemistry. Today it is studied in cell and animal models as a coenzyme of redox reactions and as a ' +
      'substrate of enzymes that consume it, such as the sirtuins; the review by Cantó, Menzies and Auwerx ' +
      '(2015) brings that work together.',
    refs: [
      ['Harden A, Young WJ. The alcoholic ferment of yeast-juice. Proc R Soc Lond B. 1906;77(519):405-20.', 'https://doi.org/10.1098/rspb.1906.0029'],
      ['Cantó C, Menzies KJ, Auwerx J. NAD+ Metabolism and the Control of Energy Homeostasis: A Balancing Act between Mitochondria and the Nucleus. Cell Metab. 2015;22(1):31-53.', 'https://doi.org/10.1016/j.cmet.2015.05.023'],
    ],
    faq: [
      { q: 'Is NAD+ a peptide?',
        a: 'No. It is a dinucleotide: two nucleotides, one carrying nicotinamide and the other adenine, joined ' +
           'through their phosphate groups. It has no amino acids and no peptide bonds. It sits in the catalog ' +
           'next to the peptides because it is studied in the same models of mitochondrial function.' },
      { q: 'Are NAD+ and NADH the same?',
        a: 'No. They are the two forms of the same redox pair: NAD+ is the oxidized form and NADH the reduced ' +
           'one, which carries one more hydride ion. They are told apart in the laboratory because NADH ' +
           'absorbs light at 340 nm and NAD+ does not.' },
    ],
  },
  'ipamorelin': {
    rows: [
      ['Sequence', 'Aib-His-D-2-Nal-D-Phe-Lys-NH2'],
      ['Length', 'Pentapeptide, amidated C-terminus'],
      ['Non-standard amino acids', 'Aib (α-aminoisobutyric acid) and D-2-naphthylalanine'],
      ['Monoisotopic mass', '711.39'],
      ['Development code', 'NNC 26-0161'],
      ['Form', 'White lyophilized powder in a sealed vial'],
    ],
    coa: 'For ipamorelin, mass spectrometry should show the [M+H]+ ion near 712.4, which is the monoisotopic ' +
      'mass (711.39) plus a proton. Because the sequence carries two D-amino acids, high HPLC purity matters ' +
      'more than usual: isomers with the wrong chirality have the same mass and only chromatography separates them.',
    massStep: 'Identity by mass spectrometry matches the expected mass: the [M+H]+ ion near 712.4. Aib and ' +
      'D-2-naphthylalanine are not standard amino acids, so that mass does not come out of a sequence ' +
      'calculator: it is taken from the formula, C38H49N9O5.',
    priceTable: true,
    lit: 'Ipamorelin was developed at Novo Nordisk and described by Raun and colleagues in 1998 as the first ' +
      'selective growth hormone secretagogue. It came out of a series of compounds derived from GHRP-1 from ' +
      'which the central Ala-Trp dipeptide was removed. That work characterized it in rat pituitary cells and ' +
      'in swine, and its selectivity was defined by the fact that, unlike GHRP-6 and GHRP-2, it did not raise ' +
      'ACTH or cortisol in the models studied.',
    refs: [
      ['Raun K, Hansen BS, Johansen NL, et al. Ipamorelin, the first selective growth hormone secretagogue. Eur J Endocrinol. 1998;139(5):552-61.', 'https://doi.org/10.1530/eje.0.1390552'],
    ],
    faq: [
      { q: 'What is the sequence of ipamorelin?',
        a: 'Aib-His-D-2-Nal-D-Phe-Lys-NH2: five amino acids, two of them in the D form, with an amidated ' +
           'C-terminus. Its formula is C38H49N9O5 and its molecular weight is 711.9 g/mol.' },
      { q: 'Is ipamorelin the same as GHRP-6?',
        a: 'No. Both act on the ghrelin receptor, but ipamorelin is a pentapeptide that came out of a series ' +
           'derived from GHRP-1, and GHRP-6 is a hexapeptide. The original publication tells them apart by ' +
           'their selectivity in the models studied.' },
      { q: 'What is the Aib in the sequence?',
        a: 'α-Aminoisobutyric acid: an amino acid with two methyl groups on the α-carbon, which is why it has ' +
           'no D or L form. It is not one of the 20 standard amino acids, so the formula of ipamorelin does ' +
           'not come out of an ordinary sequence calculator.' },
    ],
  },
  'pt-141': {
    compound: 'PT-141',
    rows: [
      ['Sequence', 'Ac-Nle-cyclo[Asp-His-D-Phe-Arg-Trp-Lys]-OH'],
      ['Length', 'Cyclic heptapeptide, free-acid C-terminus'],
      ['Non-standard amino acids', 'Norleucine (Nle) and D-phenylalanine'],
      ['Cyclization', 'Lactam bridge between the side chain of Asp 2 and that of Lys 7 (23-atom ring)'],
      ['Monoisotopic mass', '1024.52'],
      ['Other names', 'Bremelanotide (PubChem CID 9941379)'],
    ],
    coa: 'For PT-141, mass spectrometry should show the [M+H]+ ion near 1025.5, or [M+2H]2+ near 513.3. A ' +
      'peak about 18 higher, near 1043.5, is the linear heptapeptide that did not cyclize. Melanotan II has ' +
      'the same ring but ends in an amide and weighs almost 1 less (C50H69N15O9, [M+H]+ ion near 1024.5), so ' +
      'the mass only separates them if the certificate reports it with decimals; HPLC purity has to cover ' +
      'that possibility.',
    massStep: 'Identity by mass spectrometry matches the expected mass: the [M+H]+ ion near 1025.5. ' +
      'Norleucine and the lactam ring are outside what a sequence calculator handles, so that mass is taken ' +
      'from the formula, C50H68N14O10.',
    priceTable: true,
    lit: 'The ring of PT-141 comes from the work of Fahad Al-Obeidi, Mac Hadley and Victor Hruby at the ' +
      'University of Arizona, published in 1989. Using molecular dynamics they designed a series of cyclic ' +
      'fragments of α-melanotropin closed by a lactam bridge between Asp and Lys, and tested them on frog and ' +
      'lizard skin. The 23-atom ring was the most potent of the series. One of those compounds, with an ' +
      'amidated C-terminus, is melanotan II; PT-141 is the same structure with a free-acid C-terminus.',
    refs: [
      ['Al-Obeidi F, Castrucci AM, Hadley ME, Hruby VJ. Potent and prolonged acting cyclic lactam analogues of alpha-melanotropin: design based on molecular dynamics. J Med Chem. 1989;32(12):2555-61.', 'https://doi.org/10.1021/jm00132a010'],
    ],
    faq: [
      { q: 'Are PT-141 and melanotan II the same?',
        a: 'No. They share the ring Ac-Nle-cyclo[Asp-His-D-Phe-Arg-Trp-Lys], but melanotan II ends in an ' +
           'amide (C50H69N15O9, 1024.2 g/mol) and PT-141 in a free acid (C50H68N14O10, 1025.2 g/mol). They are ' +
           'different compounds.' },
      { q: 'What is the sequence of PT-141?',
        a: 'Ac-Nle-cyclo[Asp-His-D-Phe-Arg-Trp-Lys]-OH: seven amino acids, one of them norleucine and another ' +
           'in the D form, with a lactam bridge between Asp and Lys that closes the ring.' },
    ],
  },
  'kisspeptin': {
    rows: [
      ['Sequence', 'Tyr-Asn-Trp-Asn-Ser-Phe-Gly-Leu-Arg-Phe-NH2 (YNWNSFGLRF-NH2)'],
      ['Length', 'Decapeptide, amidated C-terminus'],
      ['Origin of the sequence', 'Residues 45-54 of human kisspeptin-54 (metastin)'],
      ['Monoisotopic mass', '1301.63'],
      ['Other names', 'KP-10, metastin 45-54 (PubChem CID 25240297)'],
      ['Form', 'White lyophilized powder in a sealed vial'],
    ],
    coa: 'For kisspeptin-10, mass spectrometry should show the [M+H]+ ion near 1302.6, or [M+2H]2+ near ' +
      '651.8. The amidated C-terminus (the RF-amide motif) is part of the identity: the free-acid version ' +
      'weighs almost 1 more and the mass only tells them apart if it is given with decimals, so the ' +
      'certificate should pair it with HPLC purity.',
    massStep: 'Identity by mass spectrometry matches the expected mass, 1301.63 (monoisotopic). The ' +
      '<a href="tools/peptide-molecular-weight/">molecular weight calculator</a> returns 1302.61 for ' +
      'YNWNSFGLRF with a free-acid C-terminus; the amide weighs 0.98 less.',
    priceTable: true,
    lit: 'The KiSS-1 gene was described in 1996 by Lee, Welch and colleagues as a metastasis suppressor gene ' +
      'in melanoma cells. In 2001 two groups identified its products as ligands of the orphan receptor GPR54: ' +
      'the Ohtaki group, at Takeda, isolated from human placenta a 54-amino-acid peptide with an amidated ' +
      'C-terminus that it named metastin, and the group of Kotani and Parmentier, in Brussels, isolated forms ' +
      'of 54, 14 and 13 amino acids with the same RF-amide end and named them kisspeptins. They characterized ' +
      'them in CHO cells expressing the receptor and in the rat. Kisspeptin-10 is the 10-amino-acid ' +
      'C-terminal stretch shared by all those forms.',
    refs: [
      ['Lee JH, Miele ME, Hicks DJ, Phillips KK, Trent JM, Weissman BE, et al. KiSS-1, a novel human malignant melanoma metastasis-suppressor gene. J Natl Cancer Inst. 1996;88(23):1731-7.', 'https://doi.org/10.1093/jnci/88.23.1731'],
      ['Ohtaki T, Shintani Y, Honda S, Matsumoto H, Hori A, Kanehashi K, et al. Metastasis suppressor gene KiSS-1 encodes peptide ligand of a G-protein-coupled receptor. Nature. 2001;411(6837):613-7.', 'https://doi.org/10.1038/35079135'],
      ['Kotani M, Detheux M, Vandenbogaerde A, Communi D, Vanderwinden JM, Le Poul E, et al. The metastasis suppressor gene KiSS-1 encodes kisspeptins, the natural ligands of the orphan G protein-coupled receptor GPR54. J Biol Chem. 2001;276(37):34631-6.', 'https://doi.org/10.1074/jbc.M104847200'],
    ],
    faq: [
      { q: 'Are kisspeptin-10 and kisspeptin-54 the same?',
        a: 'No. Kisspeptin-54, also called metastin, is the 54-amino-acid peptide isolated from human ' +
           'placenta. Kisspeptin-10 is its last 10 amino acids (45-54), YNWNSFGLRF-NH2, with the formula ' +
           'C63H83N17O14 and 1302.4 g/mol.' },
      { q: 'What is the sequence of kisspeptin-10?',
        a: 'YNWNSFGLRF-NH2: ten standard amino acids with an amidated C-terminus, which is the RF-amide motif ' +
           'common to all kisspeptins. It is the human sequence, the one under CAS 374675-21-5.' },
    ],
  },
  'ahk-cu': {
    rows: [
      ['Sequence', 'Ala-His-Lys (AHK) with copper(II)'],
      ['Length', 'Tripeptide, 3 amino acids'],
      ['Difference from GHK-Cu', 'Alanine instead of glycine at position 1: one more methyl group (+14.02)'],
      ['Tripeptide without copper', 'C15H26N6O4, 354.41 g/mol (PubChem CID 7408502)'],
      ['Other names', 'L-alanyl-L-histidyl-L-lysine-copper(II)'],
      ['Form', 'Blue lyophilized powder in a sealed vial'],
    ],
    coa: 'For AHK-Cu, mass spectrometry may report the tripeptide alone (monoisotopic 354.20; [M+H]+ ion ' +
      'near 355.2) or the copper complex (near 416.1 with copper-63 and 418.1 with copper-65). Those values ' +
      'sit 14 units above those of GHK-Cu, and that difference is how to confirm the vial is not the other ' +
      'tripeptide. CAS 682809-81-0 corresponds in PubChem to the monohydrochloride salt of the complex, so ' +
      'the certificate should say which form was weighed.',
    massStep: 'Identity by mass spectrometry matches the expected mass. The ' +
      '<a href="tools/peptide-molecular-weight/">molecular weight calculator</a> returns the tripeptide ' +
      'without copper (AHK: 354.20 monoisotopic); the copper complex weighs more, as described above.',
    priceTable: true,
    lit: 'AHK-Cu has far less literature than GHK-Cu, and almost everything published on copper complexes of ' +
      'tripeptides deals with the latter. The sequence AHK is that of positions 2 to 4 of the N-terminus of ' +
      'human albumin (Asp-Ala-His-Lys), a copper-binding site that has been studied separately: in 2001 ' +
      'Bar-Or and colleagues reported in vitro that an analog of that stretch, DAHK, prevented the ' +
      'copper-induced formation of reactive oxygen species.',
    refs: [
      ['Bar-Or D, Rael LT, Lau EP, et al. An Analog of the Human Albumin N-Terminus (Asp-Ala-His-Lys) Prevents Formation of Copper-Induced Reactive Oxygen Species. Biochem Biophys Res Commun. 2001;284(3):856-62.', 'https://doi.org/10.1006/bbrc.2001.5042'],
    ],
    faq: [
      { q: 'What is the difference between AHK-Cu and GHK-Cu?',
        a: 'One amino acid. GHK-Cu starts with glycine and AHK-Cu with alanine, which has one more methyl ' +
           'group. That is why the tripeptide without copper weighs 354.4 g/mol for AHK against 340.4 for ' +
           'GHK, and in mass analysis every ion comes out 14 units higher. In both, the histidine is at ' +
           'position 2.' },
      { q: 'How is AHK related to albumin?',
        a: 'Human albumin begins with Asp-Ala-His-Lys (DAHK), and AHK is its positions 2 to 4. In DAHK the ' +
           'histidine sits at position 3, which is the classic copper-binding motif of albumin; in AHK, as in ' +
           'GHK, it sits at position 2. They are not the same binding site.' },
      { q: 'What color is AHK-Cu?',
        a: 'Blue, the same as GHK-Cu. The color comes from the copper bound to the tripeptide, so it does not ' +
           'tell one compound from the other: the mass does, 14 units higher for AHK-Cu.' },
    ],
  },
  'cjc-1295-no-dac': {
    compound: 'CJC-1295 no DAC',
    rows: [
      ['Sequence', 'Y-D-Ala-DAIFTQSYRKVLAQLSARKLLQDILSR-NH2'],
      ['Length', '29 amino acids (human GRF 1-29), amidated C-terminus'],
      ['Substitutions', 'D-Ala2, Gln8, Ala15 and Leu27 relative to native GRF (Ala2, Asn8, Gly15, Met27)'],
      ['Monoisotopic mass', '3365.89'],
      ['Other names', 'Mod GRF 1-29, tetrasubstituted GRF(1-29)'],
      ['Form', 'White lyophilized powder in a sealed vial'],
    ],
    coa: 'For CJC-1295 without DAC, mass spectrometry usually shows multiply charged ions: [M+3H]3+ near ' +
      '1,123.0 and [M+4H]4+ near 842.5, which correspond to a monoisotopic mass of 3,365.89 (3,367.9 g/mol ' +
      'average). If the mass comes out near 3,647, the vial contains the version with DAC, which carries an ' +
      'extra lysine with a maleimide group. The D-alanine at position 2 has the same mass as L-alanine, so ' +
      'only chromatography detects that chirality error.',
    massStep: 'Identity by mass spectrometry matches the expected mass, 3,365.89 (monoisotopic). The ' +
      '<a href="tools/peptide-molecular-weight/">molecular weight calculator</a> returns 3,366.87 for the 29 ' +
      'amino acids with a free-acid C-terminus; the amide weighs 0.98 less.',
    priceTable: true,
    lit: 'The name CJC-1295 comes from ConjuChem, in Montreal. In 2005, Jetté and colleagues described ' +
      'CJC-1295 as a form of human GRF 1-29 with four substitutions to which a lysine carrying a ' +
      'maleimidopropionamide group, which binds albumin, is added at the C-terminus. CJC-1295 without DAC is ' +
      'that same 29-amino-acid peptide without the added lysine. In that work the conjugates were studied ' +
      'against dipeptidyl peptidase IV in vitro, in cultured rat anterior pituitary cells and in the rat.',
    refs: [
      ['Jetté L, Léger R, Thibaudeau K, et al. Human growth hormone-releasing factor (hGRF)1-29-albumin bioconjugates activate the GRF receptor on the anterior pituitary in rats: identification of CJC-1295 as a long-lasting GRF analog. Endocrinology. 2005;146(7):3052-8.', 'https://doi.org/10.1210/en.2004-1286'],
    ],
    faq: [
      { q: 'Are CJC-1295 without DAC and with DAC the same?',
        a: 'No. They share the 29 amino acids with four substitutions, but the version with DAC adds a lysine ' +
           'carrying a maleimidopropionamide group at the C-terminus. That is why its formula (C165H269N47O46) ' +
           'and its weight, about 3,647 g/mol, are higher than those of the version without DAC ' +
           '(C152H252N44O42, 3,367.9 g/mol).' },
      { q: 'Are CJC-1295 without DAC and Mod GRF 1-29 the same?',
        a: 'Yes. They are two names for the same peptide: the first 29 amino acids of human GRF with D-Ala2, ' +
           'Gln8, Ala15 and Leu27, and an amidated C-terminus.' },
    ],
  },
  'igf-1-lr3': {
    rows: [
      ['Sequence', 'MFPAMPLSSLFVN-GPRTLCGAELVDALQFVCGDRGFYFNKPTGYGSSSRRAPQTGIVDECCFRSCDLRRLEMYCAPLKPAKSA'],
      ['Length', '83 amino acids: a 13-residue N-terminal extension plus the 70 of human IGF-1'],
      ['Modifications', 'Arg in place of Glu at position 3 of IGF-1; three disulfide bridges (Cys6-Cys48, Cys18-Cys61 and Cys47-Cys52 in IGF-1 numbering)'],
      ['Monoisotopic mass', '9105.35'],
      ['Other names', 'Long R3 IGF-I, Long [Arg3]-IGF-I'],
      ['Form', 'White lyophilized powder in a sealed vial'],
    ],
    coa: 'IGF-1 LR3 is a protein of about 9,111 g/mol (C400H619N111O115S9 with the three disulfide bridges ' +
      'closed), so mass spectrometry gives ions with many charges and a deconvoluted mass near 9,111.5 on ' +
      'average. A mass 6 units higher means the disulfide bridges are not closed. It has three methionines, ' +
      'and oxidation of one of them adds 16. Proteins of this size are usually produced in bacteria and ' +
      'folded afterwards, so the certificate should also show HPLC purity, which separates misfolded forms ' +
      'of the same mass.',
    massStep: 'Identity by mass spectrometry matches the expected mass, near 9,111.5 on average (9,105.35 ' +
      'monoisotopic). The <a href="tools/peptide-molecular-weight/">molecular weight calculator</a> returns ' +
      'the chain with its six cysteines free, 6.05 higher; the three disulfide bridges account for the difference.',
    priceTable: true,
    lit: 'IGF-1 LR3 came out of the work of Francis and colleagues at CSIRO in Adelaide (Australia), ' +
      'published in 1992. They expressed in Escherichia coli analogs of IGF-1 fused to the first 11 amino ' +
      'acids of porcine growth hormone with an initial methionine, followed by Val-Asn. One of them, Long ' +
      '[Arg3]-IGF-I, replaces the Glu3 of human IGF-1 with arginine. In rat L6 myoblasts, these analogs were ' +
      'more potent than native IGF-1 at stimulating protein and DNA synthesis.',
    refs: [
      ['Francis GL, Ross M, Ballard FJ, et al. Novel recombinant fusion protein analogues of insulin-like growth factor (IGF)-I indicate the relative importance of IGF-binding protein and receptor binding for enhanced biological potency. J Mol Endocrinol. 1992;8(3):213-23.', 'https://doi.org/10.1677/jme.0.0080213'],
    ],
    faq: [
      { q: 'Are IGF-1 LR3 and IGF-1 the same?',
        a: 'No. IGF-1 LR3 keeps the 70 amino acids of human IGF-1 with one change, arginine in place of ' +
           'glutamic acid at position 3, and adds a 13-amino-acid extension at the N-terminus. It weighs ' +
           'about 9,111 g/mol against about 7,649 for IGF-1.' },
      { q: 'What does "LR3" mean in IGF-1 LR3?',
        a: 'The L comes from "Long", for the 13-amino-acid N-terminal extension, and R3 marks the arginine at ' +
           'position 3 of the IGF-1 sequence.' },
    ],
  },
  'epithalon': {
    compound: 'epithalon',
    rows: [
      ['Sequence', 'Ala-Glu-Asp-Gly (AEDG), free termini'],
      ['Length', 'Tetrapeptide, 4 amino acids'],
      ['Formula', 'C14H22N4O9, 390.35 g/mol (PubChem CID 219042)'],
      ['Monoisotopic mass', '390.14'],
      ['Other names', 'Epitalon, epithalone, AEDG'],
      ['Form', 'White lyophilized powder in a sealed vial'],
    ],
    coa: 'For epithalon, mass spectrometry should show the [M+H]+ ion near 391.1. The sequence ends in ' +
      'Asp-Gly, the stretch most prone to forming aspartimide during synthesis: that impurity weighs 18 less ' +
      '(near 373.1) and, when it opens, can give isoaspartate, which has the same mass as the correct ' +
      'peptide. That is why in such a short tetrapeptide HPLC purity says as much as the mass.',
    priceTable: true,
    lit: 'Epithalon came from the St. Petersburg Institute of Bioregulation and Gerontology, in the group of ' +
      'Vladimir Khavinson, as a synthetic tetrapeptide modeled on epithalamin, a pineal gland extract. In a ' +
      '2003 paper, Khavinson, Bondarev and Butyugov added it to a culture of human fetal fibroblasts lacking ' +
      'telomerase activity and reported expression of the catalytic subunit, enzyme activity and telomere ' +
      'elongation in those cells.',
    refs: [
      ['Khavinson VKh, Bondarev IE, Butyugov AA. Epithalon peptide induces telomerase activity and telomere elongation in human somatic cells. Bull Exp Biol Med. 2003;135(6):590-2.', 'https://doi.org/10.1023/a:1025493705728'],
    ],
    faq: [
      { q: 'Are epithalon and epithalamin the same?',
        a: 'No. Epithalamin is a pineal gland extract, a mixture. Epithalon is a synthetic tetrapeptide of ' +
           'defined sequence, Ala-Glu-Asp-Gly, with the formula C14H22N4O9 and 390.35 g/mol.' },
      { q: 'What is the sequence of epithalon?',
        a: 'Ala-Glu-Asp-Gly (AEDG): four standard amino acids with free termini. It is the same compound ' +
           'found written as Epithalon, Epitalon or Epithalone.' },
    ],
  },
  // El agua en inglés: la misma especificación que FICHA_ES['bac-water-10ml'], en la ficha
  // de 3 ml, que es la que tiene stock en EE. UU. Sin bloque de envío a EE. UU. ni tabla
  // de precio por mg; nada de reconstitución ni plazos tras abrir.
  'bac-water': {
    rows: [
      ['Composition', 'Sterile water with 0.9% benzyl alcohol (9 mg/mL)'],
      ['Preservative', 'Benzyl alcohol. It is bacteriostatic: it slows bacterial growth, it does not sterilize'],
      ['Reference pH', '5.7 (range 4.5 to 7.0), per the USP labeling'],
      ['Quality', 'Sterile and nonpyrogenic, USP grade'],
      ['Container', 'Multiple-use, sealed 3 ml or 10 ml vial'],
      ['Other additives', 'None'],
    ],
    checkHead: 'What to check on the vial',
    checkIntro: 'Bacteriostatic water does not come with a purity certificate the way a peptide does. What ' +
      'gets checked is that the vial is what the label says and that it arrives intact:',
    check: [
      'The label says bacteriostatic water, not sterile or distilled water, and states its volume: 3 or 10 ml.',
      'The cap and seal arrive intact.',
      'The liquid is clear and colorless, with no particles or cloudiness.',
    ],
    checkMore: 'What each item on the label means, and why the pH and the preservative matter, is covered in ' +
      '<a href="article/bacteriostatic-water-usp-specification/">Bacteriostatic Water: What the Label Specifies</a>.',
    lit: 'Benzyl alcohol is the most widely used antimicrobial preservative in multiple-use protein ' +
      'formulations, and its interaction with dissolved molecules has been studied: it promotes partial ' +
      'unfolding and, with it, aggregation. In one published comparison it ranked in the middle of the range, ' +
      'behind m-cresol and phenol and ahead of phenoxyethanol and chlorobutanol. That is why the water ' +
      'present is part of the experimental condition and not a neutral background.',
    refs: [
      ['Bacteriostatic Water for Injection, USP: product labeling. DailyMed, U.S. National Library of Medicine.',
        'https://dailymed.nlm.nih.gov/dailymed/fda/fdaDrugXsl.cfm?setid=69485218-9343-952d-e053-2a91aa0ad4e8'],
      ['Hutchings RL, Singh SM, Cabello-Villegas J, Mallela KMG. Effect of antimicrobial preservatives on partial ' +
        'protein unfolding and aggregation. Journal of Pharmaceutical Sciences, 2013;102(2):365-376.',
        'https://pmc.ncbi.nlm.nih.gov/articles/PMC3990441/'],
      ['Shi M, McHugh KJ. Strategies for overcoming protein and peptide instability in biodegradable drug ' +
        'delivery systems. Advanced Drug Delivery Reviews, 2023;199:114904.',
        'https://pmc.ncbi.nlm.nih.gov/articles/PMC10526705/'],
    ],
    faq: [
      { q: 'Is bacteriostatic water the same as sterile water?',
        a: 'No. Both are sterile, but sterile water has nothing added and is presented for single use. ' +
           'Bacteriostatic water carries 0.9% benzyl alcohol, which slows bacterial growth, and that is why ' +
           'it comes in a multiple-use container.' },
      { q: 'Is every laboratory water bacteriostatic?',
        a: 'No. Sterile, distilled and double-distilled water carry no preservative and are different ' +
           'products. Wherever you buy, check that the label says bacteriostatic water and 0.9% benzyl alcohol.' },
      { q: 'How long does bacteriostatic water last?',
        a: 'The printed expiration date applies to the closed container under the conditions on its label. ' +
           'Once opened, benzyl alcohol is volatile and the container loses preservative over time, so it is ' +
           'kept closed when not in use and the date it was first opened is noted.' },
      { q: 'What is the difference between the 3 ml and the 10 ml vial?',
        a: 'Only the volume. Both have the same composition, 0.9% benzyl alcohol and USP grade. The 10 ml ' +
           'vial costs less per milliliter.' },
    ],
  },
};

function priceTableEn(p) {
  const n = nameEnFull(p);
  const pres = PRODUCTS.filter((x) => x.name === p.name);
  const labels = pres[0].sizes.map((z) => z.label);
  const cells = pres.flatMap((x) => x.sizes.map((z) => ({ x, z, mg: perMg(x, z) })));
  const lo = cells.reduce((a, b) => (b.mg < a.mg ? b : a));
  const single = cells.find((c) => c.x.slug === p.slug && vialsOf(c.z) === 1);
  const packEn = (z) => `${vialsOf(z)}-vial pack`;
  const saves = pres[0].sizes.filter((z) => z.save).map((z) => `${z.save} on the ${packEn(z)}`);
  const out = pres.filter((x) => x.outOfStock).map((x) => `${p.name} ${x.mg}`);
  const us = COUNTRIES.US.shipping; const pa = COUNTRIES.PA.shipping;
  return `<h2>${n} price per vial and per milligram</h2>
<p>${pres.length > 1
    ? `The price of ${p.name} depends on the amount per vial and on how many vials are ordered together. A single
${p.mg} vial is ${usd(single.z.price)}, or ${usd(single.mg)} per milligram. The lowest price per milligram is
the ${packEn(lo.z)} of ${lo.x.mg}, at ${usd(lo.mg)} per mg.`
    : labels.length === 1
    ? `${p.name} is sold in a ${p.mg} vial, by the unit only: ${usd(single.z.price)} per vial, or ${usd(single.mg)}
per milligram.`
    : `${p.name} is sold in a ${p.mg} vial and the price depends on how many vials are ordered together. A
single vial is ${usd(single.z.price)}, or ${usd(single.mg)} per milligram, and the ${packEn(lo.z)} brings it
down to ${usd(lo.mg)} per mg.`}</p>
<div class="pd-pricetable"><table>
<thead><tr><th>Presentation</th>${labels.map((l) => `<th>${l}</th>`).join('')}</tr></thead>
<tbody>${pres.map((x) => `<tr><td><a href="product/${x.slug}/">${n} ${x.mg}</a>${x.outOfStock ? ' (out of stock)' : ''}</td>${x.sizes.map((z) => `<td>${usd(z.price)}<br><small>${usd(perMg(x, z))}/mg</small></td>`).join('')}</tr>`).join('')}</tbody>
</table></div>
<p>${saves.length ? `Packs are discounted from the ${hasPromo(pres) ? 'regular ' : ''}single-vial price: ${saves.join(', ')}. ` : ''}Prices are in U.S. dollars. ${noUsShipping(p) || usShipping(p) === 'pa'
    ? `Shipping is $${pa.flat} in Panama and free on orders over $${pa.freeThreshold}.`
    : `Shipping
is $${us.flat} in the United States (free on orders over $${us.freeThreshold}) and $${pa.flat} in Panama (free
over $${pa.freeThreshold}).`}${out.length ? ` ${out.join(' and ')} is out of stock for now.` : ''}${promoNote(pres, false)}</p>`;
}

function fichaExtraEn(p) {
  const f = FICHA_EN[p.slug];
  if (!f) return '';
  const n = nameEnFull(p);
  // El agua: especificación + revisión del vial, sin certificado ni lote (como en ES).
  if (f.check) {
    const pres = PRODUCTS.filter((x) => x.name === p.name);
    return `<h2>${n} specification</h2>
<dl class="pd-specs pd-tech">${f.rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
<h2>${f.checkHead}</h2>
<p>${f.checkIntro}</p>
<ol>${f.check.map((c) => `<li>${c}</li>`).join('')}</ol>
<p>${f.checkMore}</p>
<h2>${n} presentations</h2>
<ul>${pres.map((x) => `<li><a href="product/${x.slug}/">${n} ${x.mg}</a>: ${x.sizes.map((z) => `${z.label} $${z.price.toFixed(2)}`).join(', ')}${x.outOfStock ? '. Out of stock for now' : ''}.</li>`).join('')}</ul>
<h2>The preservative in the scientific literature</h2>
<p>${f.lit}</p>
<ol class="pd-refs">${f.refs.map(([t, u]) => `<li>${t} <a href="${u}" rel="nofollow noopener" target="_blank">View publication</a></li>`).join('')}</ol>`;
  }
  const compound = f.compound || (altNamesEn(p)[0] ? altNamesEn(p)[0].toLowerCase() : (/^[A-Z][a-z]+$/.test(p.name) ? p.name.toLowerCase() : p.name));
  const art = f.art || (/^(SS-|[aeio])/i.test(compound) ? 'an' : 'a');
  // El H2 de la literatura empieza con el nombre: si `compound` va en minúscula
  // («epithalon»), aquí lleva mayúscula inicial.
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const row = ([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`;
  const rows = [...(altNamesEn(p).length && !f.rows.some(([k, v]) => k === 'Other names' && v.includes(altNamesEn(p)[0])) ? [['Also known as', altNamesEn(p).join(', ')]] : []), ...f.rows];
  const batch = batchFor(p.slug, p.mg);
  return `<h2>${n} technical data</h2>
<dl class="pd-specs pd-tech">${rows.map(row).join('')}</dl>
<h2>What to check on ${art} ${compound} certificate of analysis</h2>
<p>${f.coa}</p>${labNoteEn(p)}
<ol>
<li>The batch number on the certificate is the one printed on the vial${batch ? ` (the current one is ${batch.code})` : ''}. You can look it up on the <a href="verify/">verification page</a>.</li>
<li>${f.massStep || 'Identity by mass spectrometry matches the expected mass. You can calculate it from the sequence with the <a href="tools/peptide-molecular-weight/">molecular weight calculator</a>.'}</li>
<li>HPLC purity is reported as the percentage of the main peak. Our purchase specification is 99% or higher.</li>
</ol>
<p>The full list of what a certificate should carry is in the <a href="tools/coa-checklist/">COA checklist</a>.</p>
${f.priceTable ? priceTableEn(p) : ''}
${f.lit ? `<h2>${f.compound ? cap(f.compound) : (p.name === nameEnFull(p) ? p.name : altNamesEn(p)[0])} in the scientific literature</h2>
<p>${f.lit}</p>
<ol class="pd-refs">${f.refs.map(([t, u]) => `<li>${t} <a href="${u}" rel="nofollow noopener" target="_blank">View publication</a></li>`).join('')}</ol>` : ''}`;
}

/* Envío y pagos: un solo origen para el FAQ de producto, pricing.md y llms-full.txt. */
// EE. UU. va primero desde el 2026-12-26: la versión en inglés es la de ese mercado.
const SHIPPING_LINE = 'United States: $20 flat from U.S. stock, delivered in 48-72 hours; free shipping ' +
  'over $250. Panama City: same-day delivery in 1-2 hours, $4 flat; interior cities (David, Chitre, ' +
  'Colon and more) next business day via Fergunson transport; free shipping over $100. ' +
  'Always in sealed, protective packaging, with each vial labeled with its compound, strength and batch number.';
const SHIPPING_LINE_PA = 'Panama City: same-day delivery in 1-2 hours, $4 flat. Interior cities ' +
  '(David, Chitre, Colon and more): next business day via Fergunson transport. Free shipping over $100. ' +
  'Always in sealed, protective packaging, with each vial labeled with its compound, strength and batch number.';
const shippingLineFor = (p) => (noUsShipping(p) ? SHIPPING_LINE_PA : SHIPPING_LINE);
const PAYMENT_LINE = 'United States: Zelle, credit card or crypto (USDC or USDT on Ethereum). Panama: Yappy, ' +
  'ACH Express, cash on delivery (Panama City only), credit card or crypto. Crypto is paid on our own checkout ' +
  'from your wallet. With a credit card the order is placed on the site and a secure payment link ' +
  'is sent by email; a 3% card fee is added to the total. With Yappy, ACH Express or Zelle the order is placed on the site and the ' +
  'payment details are sent afterwards (Yappy and ACH Express on WhatsApp, Zelle by email); the ' +
  'order ships once the payment is confirmed. With cash on delivery the courier is paid when the ' +
  'order arrives.';

/* FAQ por producto, derivado del propio producto: build-seo.js lo hornea en el HTML
   y en el JSON-LD, y product.js lo pinta al hidratar. Vive aquí para que las dos
   versiones digan lo mismo — un FAQPage que declara preguntas que la página no
   muestra es justo lo que Google penaliza (ya pasó con el FAQ de la portada).
   Solo datos de tienda y de ficha: nada clínico ni de dosis. */
/* El agua bacteriostática no es un péptido: no es liofilizada ni se analiza por
   HPLC. Antes heredaba las respuestas de los péptidos y la ficha afirmaba las dos
   cosas (2026-10-02). */
const isDiluent = (p) => /^bac-water/.test(p.slug);

function productFaq(p) {
  if (esLang()) return productFaqEs(p);
  const list = p.sizes.map((z) => `${z.label}: $${z.price.toFixed(2)} USD`).join('. ');
  const who = { q: `Who can buy ${p.name}?`,
    a: 'Adults 21 or older buying for laboratory research. At checkout the buyer confirms the order is ' +
       'for research use only and not for human or animal consumption. We do not sell for personal use.' };
  if (isDiluent(p)) {
    return [
      { q: `What is ${p.name}?`,
        a: `${p.overview} It is sold in a sealed ${p.mg} container for laboratory use only.` },
      { q: `How much does ${p.name} cost?`,
        a: `${list}. Prices are in USD${p.outOfStock ? '. This presentation is currently out of stock' : ''}.` },
      { q: `How is ${p.name} shipped and how long does delivery take?`, a: shippingLineFor(p) },
      { q: `How should ${p.name} be stored?`, a: 'As stated on its label. Keep the container closed when not in use.' },
      { q: `Is ${p.name} intended for human use?`,
        a: `No. ${p.name} is sold as a laboratory diluent for research and development. It is not for human ` +
           'or animal use.' },
      ...((FICHA_EN[p.slug] && FICHA_EN[p.slug].faq) || []),
      who,
    ];
  }
  return [
    { q: `What is ${p.name}?`,
      a: `${p.overview} It is supplied as a lyophilized ${p.mg} vial for laboratory research use only.` +
         (altNamesEn(p).length && !p.overview.toLowerCase().includes(altNamesEn(p)[0].toLowerCase()) ? ` Also known as ${altNamesEn(p).join(' or ')}.` : '') },
    { q: `How much does ${p.name}${presInName(p) ? ` ${p.mg}` : ''} cost?`,
      a: `${list}. Prices are in USD${p.outOfStock ? '. This presentation is currently out of stock' : ''}.` + promoNote([p], false) +
         (FICHA_EN[p.slug] && FICHA_EN[p.slug].priceTable
           ? (p.sizes.length === 1 ? ` That is ${usd(perMg(p, p.sizes[0]))} per milligram.`
             : ` Per milligram, the single vial comes to ${usd(perMg(p, p.sizes[0]))} and the ` +
             `${vialsOf(p.sizes[p.sizes.length - 1])}-vial pack to ${usd(perMg(p, p.sizes[p.sizes.length - 1]))}.`)
           : '') },
    { q: `Is ${p.name} tested, and do you provide a certificate of analysis?`,
      a: labFaq(p, false) || 'Yes. Every batch is tested at 99% purity by HPLC and mass spectrometry. The certificate of ' +
         'analysis is available on request, before you order if you want to see it first, and any ' +
         'vial\'s batch number can be checked at https://codexresearchlab.com/verify/.' },
    { q: `How is ${p.name} shipped and how long does delivery take?`, a: shippingLineFor(p) },
    { q: `How should ${p.name} be stored?`,
      a: 'Lyophilized vials are kept cool and protected from light. Once in solution they are kept ' +
         'refrigerated at 2-8 degrees Celsius. Every vial label shows its storage conditions.' },
    { q: `Is ${p.name} intended for human use?`,
      a: `No. ${p.name} is sold strictly for laboratory research and development. It is not for human ` +
         'or animal consumption and is not intended to diagnose, treat, cure or prevent any disease.' },
    // Preguntas propias del compuesto (FICHA_EN): van en el HTML, al hidratar y en el FAQPage.
    ...((FICHA_EN[p.slug] && FICHA_EN[p.slug].faq) || []),
    who,
  ];
}

// El idioma se lee en el momento de usarlo: data.js carga antes que i18n.js.
function esLang() {
  // build-seo.js evalúa este archivo en Node con un document simulado: ahí no
  // hay idioma de página y el generador llama a las versiones ES a propósito.
  const el = typeof document !== 'undefined' && document.documentElement;
  return !!el && (el.getAttribute('lang') || 'en').slice(0, 2) === 'es';
}

const SIZE_ES = { 'Single vial': 'Vial individual', 'Pack · 3 vials': 'Pack · 3 viales', 'Pack · 5 vials': 'Pack · 5 viales', 'Pack · 10 vials': 'Pack · 10 viales' };

function productFaqEs(p) {
  const name = nameEs(p);
  // El agua lleva artículo («¿Qué es el agua bacteriostática?»); un péptido no.
  const the = isDiluent(p) ? `el ${name.toLowerCase()}` : name;
  const The = isDiluent(p) ? `El ${name.toLowerCase()}` : name;
  const alt = altNamesEs(p);
  // Responde a «comprar [producto] panamá» con lo que de verdad pasa al comprar.
  const where = { q: `¿Dónde comprar ${the} en Panamá?`,
    a: `En Codex Research (codexresearchlab.com). ${The} se agrega al carrito en el sitio y se paga con ` +
       'Yappy, ACH Express, tarjeta de crédito o cripto, y en Ciudad de Panamá también en efectivo contra entrega. El pedido sale del inventario local: en Ciudad de Panamá llega en 1 a 2 horas y ' +
       'al interior (David, Chitré, Colón) al día hábil siguiente.' +
       (isDiluent(p) ? '' : ' Cada vial lleva su número de lote, que se puede comprobar antes de abrirlo.') };
  const list = p.sizes.map((z) => `${SIZE_ES[z.label] || z.label}: $${z.price.toFixed(2)} USD`).join('. ');
  const who = { q: `¿Quién puede comprar ${the}?`,
    a: 'Mayores de 21 años que compran para investigación de laboratorio. Al finalizar la compra se confirma ' +
       'que el pedido es solo para uso en investigación y no para consumo humano ni animal. No vendemos para ' +
       'uso personal.' };
  if (isDiluent(p)) {
    return [
      { q: `¿Qué es ${the}?`,
        a: `${p.overviewEs || p.overview} Se vende en un envase sellado de ${p.mg}, solo para uso de laboratorio.` },
      { q: `¿Cuánto cuesta ${the} en Panamá?`,
        a: `${list}. Precios en dólares${p.outOfStock ? '. Esta presentación está agotada por ahora' : ''}.` },
      where,
      { q: `¿Cómo se envía ${the} y cuánto tarda la entrega?`, a: SHIPPING_LINE_ES },
      { q: `¿Cómo se debe almacenar ${the}?`, a: 'Como indica su etiqueta. Mantén el envase cerrado mientras no se usa.' },
      { q: `¿${The} es para uso humano?`,
        a: `No. ${The} se vende como diluyente de laboratorio para investigación y desarrollo. No es para ` +
           'uso humano ni animal.' },
      ...((FICHA_ES[p.slug] && FICHA_ES[p.slug].faq) || []),
      who,
    ];
  }
  return [
    { q: `¿Qué es ${name}?`,
      a: `${p.overviewEs || p.overview} Se suministra como vial liofilizado de ${p.mg}, solo para uso en investigación de laboratorio.` +
         (alt.length && !(p.altEs && (p.overviewEs || '').toLowerCase().includes(alt[0].toLowerCase())) ? ` También se escribe ${alt.join(' o ')}.` : '') },
    { q: `¿Cuánto cuesta ${name}${presInName(p) ? ` ${p.mg}` : ''} en Panamá?`,
      a: `${list}. Precios en dólares${p.outOfStock ? '. Esta presentación está agotada por ahora' : ''}.` + promoNote([p], true) +
         ((FICHA_ES[p.slug] && FICHA_ES[p.slug].priceTable) || fichaVarEs(p)
           ? (p.sizes.length === 1 ? ` Por miligramo sale a ${usd(perMg(p, p.sizes[0]))}.`
             : ` Por miligramo, el vial individual sale a ${usd(perMg(p, p.sizes[0]))} y el ` +
             `pack de ${vialsOf(p.sizes[p.sizes.length - 1])} viales a ` +
             `${usd(perMg(p, p.sizes[p.sizes.length - 1]))}.`)
           : '') },
    where,
    { q: `¿${name} tiene análisis de laboratorio? ¿Entregan certificado?`,
      a: labFaq(p, true) || 'Sí. Cada lote se analiza al 99% de pureza por HPLC y espectrometría de masas. El certificado de ' +
         'análisis está disponible si lo pides, también antes de comprar, y el número de lote de cualquier ' +
         'vial se puede comprobar en https://codexresearchlab.com/verify/.' },
    { q: `¿Cómo se envía ${name} y cuánto tarda la entrega?`, a: SHIPPING_LINE_ES },
    { q: `¿Cómo se debe almacenar ${name}?`,
      a: 'Los viales liofilizados se mantienen frescos y protegidos de la luz. Una vez en disolución se ' +
         'guardan refrigerados entre 2 y 8 grados Celsius. La etiqueta de cada vial indica sus condiciones ' +
         'de almacenamiento.' },
    { q: `¿${name} es para uso humano?`,
      a: `No. ${name} se vende estrictamente para investigación y desarrollo de laboratorio. No es para ` +
         'consumo humano ni animal, y no pretende diagnosticar, tratar, curar ni prevenir ninguna enfermedad.' },
    // Preguntas propias del compuesto (FICHA_ES): van en el HTML, al hidratar y en el FAQPage.
    ...((FICHA_ES[p.slug] && FICHA_ES[p.slug].faq) || []),
    who,
  ];
}

// Contenido según el idioma de la página. Las vistas llaman a estos, no a las
// listas sueltas, para que /es/ y / no se desincronicen.
const faqs = () => (esLang() ? FAQS_ES : FAQS);
const overview = (p) => (esLang() && p.overviewEs ? p.overviewEs : p.overview);

/* Identidad legal del negocio. Va en el footer de todas las páginas: los
   procesadores de pago (Stripe) la buscan y su ausencia se lee como opacidad.
   RELLENAR legalName y address con los datos reales de la LLC; mientras estén
   vacíos, el footer simplemente no pinta esa línea. */
const BUSINESS = {
  legalName: 'Codex Research LLC',
  address: '30 N Gould St, Sheridan, WY 82801, United States',
  email: 'sales@codexresearchlab.com',
  phone: '+507 6774-9282',
};

/* Productos retirados del catálogo: no se venden, no salen en catálogo, sitemap
   ni prices.json, y sus URLs redirigen al catálogo (build-seo.js). Tirzepatide y
   retatrutide estuvieron aquí del 2026-10-02 (revisión de Stripe) al 2026-10-18,
   cuando volvieron a PRODUCTS. */
const RETIRED_PRODUCTS = [];

/* Áreas de investigación: las tarjetas de la portada y las categorías del
   catálogo (catalog/?area=<key>). Un producto va en una sola área, para que
   los contadores sumen el catálogo. Sólo nombran el campo de estudio; nada de
   efectos ni usos (ver la regla de compliance). Producto nuevo = añadir su slug
   aquí, o sólo saldrá en «All». */
const AREAS = [
  { key: 'metabolic', label: 'Metabolic', slugs: ['tirzepatide', 'retatrutide', 'retatrutide-20mg', 'retatrutide-30mg', 'mots-c'] },
  { key: 'tissue', label: 'Tissue models', slugs: ['bpc-157', 'tb-500'] },
  { key: 'copper', label: 'Copper peptides', slugs: ['ghk-cu', 'ghk-cu-50mg', 'ahk-cu'] },
  { key: 'gh-axis', label: 'GH axis', slugs: ['ipamorelin', 'cjc-1295-no-dac', 'tesamorelin', 'tesamorelin-20mg', 'igf-1-lr3'] },
  { key: 'mitochondrial', label: 'Mitochondrial', slugs: ['nad-plus', 'ss-31'] },
  { key: 'neuroendocrine', label: 'Neuroendocrine', slugs: ['kisspeptin', 'pt-141', 'epithalon'] },
  { key: 'supplies', label: 'Laboratory supplies', slugs: ['bac-water', 'bac-water-10ml'] },
];

window.REA = { PRODUCTS, RETIRED_PRODUCTS, AREAS, FAQS, FAQS_ES, BUSINESS, COUNTRIES, MANUAL_PAY, COUPONS, BATCHES, batchFor, SALE, PROMOS, promoEndsAt,
  STOCK_BY_COUNTRY, applyStock, setStock,
  WHATSAPP: '50767749282', productFaq, productFaqEs, nameEs, altNamesEs, altNamesEn, nameEnFull, presInName, h1Es, h1En, siblingsLine, areaLine, compoundIndex, ES_CANONICAL, fichaRows, guideState, stockIsLive, oosAltHtml, labBlock, panamaBlockEs, fichaExtraEs, fechaEs, fichaExtraEn, usShipping, noUsShipping, usBlockEn, SHIPPING_LINE, SHIPPING_LINE_ES, PAYMENT_LINE,
  faqs, overview, descriptor };
