// Catálogo del Car Lab ("arma tu servicio").
// Para cambiar precios o servicios solo hay que editar este archivo.
//
// price: un número (precio fijo) o un objeto por tamaño { sedan, suv, pickup, xl }.
// multiple: false → solo se puede elegir una opción del grupo; true → varias.

export const SIZES = [
  { id: 'sedan',  label: 'Sedán / Coupé' },
  { id: 'suv',    label: 'SUV' },
  { id: 'pickup', label: 'Pickup' },
  { id: 'xl',     label: 'XL' },
]

// Atajo para precios con tres escalas: Sedán · SUV/Pickup · XL
const bySize = (sedan, suvPickup, xl) => ({ sedan, suv: suvPickup, pickup: suvPickup, xl })

export const ZONES = [
  {
    id: 'carroceria',
    label: 'Carrocería',
    groups: [
      {
        id: 'lavado',
        label: 'Lavado',
        multiple: false,
        options: [
          { id: 'basic-wash',   label: 'Basic Wash',   price: bySize(200, 260, 300) },
          { id: 'premium-wash', label: 'Premium Wash', price: bySize(300, 350, 400) },
        ],
      },
      {
        id: 'pulido',
        label: 'Pulido',
        multiple: false,
        options: [
          { id: 'pulido-1-paso',     label: 'Pulido de 1 paso',  price: bySize(550, 650, 750) },
          { id: 'pulido-correctivo', label: 'Pulido correctivo', price: bySize(1500, 1800, 2100) },
        ],
      },
      {
        id: 'proteccion',
        label: 'Protección de pintura',
        multiple: false,
        options: [
          { id: 'cera',           label: 'Cera',                                   detail: '4 - 6 meses', price: bySize(150, 200, 250) },
          { id: 'can-coat',       label: 'Cerámico Can Coat',                      detail: '12 meses',  price: { sedan: 400, suv: 500, pickup: 550, xl: 650 } },
          { id: 'carpro-lite',    label: 'Cerámico CarPro Lite 2.0',               detail: '24 meses',  price: 300 },
          { id: 'carpro-cquartz', label: 'Cerámico CarPro CQuartz UL 3.0 + reload',                    price: 600 },
        ],
      },
      {
        id: 'carroceria-extras',
        label: 'Extras',
        multiple: true,
        options: [
          { id: 'silvines', label: 'Pulido de silvines', price: 500 },
        ],
      },
    ],
  },
  {
    id: 'vidrios',
    label: 'Vidrios',
    groups: [
      {
        id: 'vidrios-servicios',
        label: 'Vidrios',
        multiple: true,
        options: [
          { id: 'pulido-vidrios',   label: 'Pulido de vidrios',   price: bySize(250, 300, 350) },
          { id: 'ceramico-vidrios', label: 'Cerámico de vidrios', detail: '18 meses', price: 300 },
        ],
      },
    ],
  },
  {
    id: 'aros',
    label: 'Aros',
    groups: [
      {
        id: 'aros-pulido',
        label: 'Pulido de aros',
        multiple: false,
        options: [
          { id: 'aros-brillo',  label: 'Brillo',          name: 'Pulido de aros (brillo)',         price: 350 },
          { id: 'aros-2-pasos', label: 'Pulido 2 pasos',  name: 'Pulido de aros (2 pasos)',        price: 600 },
        ],
      },
      {
        id: 'aros-ceramico',
        label: 'Cerámico de aros',
        multiple: false,
        options: [
          { id: 'aros-cer-frontal',  label: 'Cara frontal',  name: 'Cerámico de aros (cara frontal)',  price: 300 },
          { id: 'aros-cer-completo', label: 'Aro completo',  name: 'Cerámico de aros (aro completo)',  price: 850 },
        ],
      },
    ],
  },
  {
    id: 'interior',
    label: 'Interior',
    groups: [
      {
        id: 'sillones-limpieza',
        label: 'Limpieza de sillones',
        multiple: false,
        options: [
          { id: 'limp-cuero-12', label: 'Cuero, 1 - 2 filas', name: 'Limpieza de sillones (cuero, 1 - 2 filas)', price: 450 },
          { id: 'limp-cuero-3',  label: 'Cuero, 3 filas',   name: 'Limpieza de sillones (cuero, 3 filas)',   price: 550 },
          { id: 'limp-tela-12',  label: 'Tela, 1 - 2 filas',  name: 'Limpieza de sillones (tela, 1 - 2 filas)',  price: 450 },
          { id: 'limp-tela-3',   label: 'Tela, 3 filas',    name: 'Limpieza de sillones (tela, 3 filas)',    price: 550 },
        ],
      },
      {
        id: 'sillones-ceramico',
        label: 'Cerámico en sillones',
        multiple: false,
        options: [
          { id: 'cer-cuero-12', label: 'Cuero, 1 - 2 filas', name: 'Cerámico en cuero (1 - 2 filas)', price: 500 },
          { id: 'cer-cuero-3',  label: 'Cuero, 3 filas',   name: 'Cerámico en cuero (3 filas)',   price: 650 },
          { id: 'cer-tela-12',  label: 'Tela, 1 - 2 filas',  name: 'Cerámico en tela (1 - 2 filas)',  detail: '12 meses', price: 500 },
          { id: 'cer-tela-3',   label: 'Tela, 3 filas',    name: 'Cerámico en tela (3 filas)',    detail: '12 meses', price: 650 },
        ],
      },
      {
        id: 'interior-extras',
        label: 'Extras',
        multiple: true,
        options: [
          { id: 'cer-plasticos', label: 'Cerámico en plásticos',  detail: '18 meses', price: 350 },
          { id: 'cer-alfombras', label: 'Cerámico en alfombras',                      price: 150 },
          { id: 'limp-techo',    label: 'Limpieza de techo',                          price: 100 },
          { id: 'cer-capota',    label: 'Cerámico en capota',                         price: 450 },
        ],
      },
    ],
  },
]

