/* ═══════════════════════════════════════
   CAFÉ-NET UCH · data.js
   Base de datos compartida
═══════════════════════════════════════ */
const USERS = {
  estudiantes:[
    {codigo:'2025010006',nombre:'Ana Lucía',apellido:'Torres Ríos',pass:'1234',puntos:240},
    {codigo:'2024020011',nombre:'Luis Miguel',apellido:'Mamani Quispe',pass:'1234',puntos:180},
    {codigo:'2023030045',nombre:'Carla Beatriz',apellido:'Vega Huamán',pass:'1234',puntos:320},
    {codigo:'25201006',nombre:'Axel',apellido:'UCH',pass:'71363279',puntos:45},
    {codigo:'demo',nombre:'Estudiante',apellido:'Demo UCH',pass:'1234',puntos:100},
  ],
  trabajadores:[
    {codigo:'T001',nombre:'María',apellido:'Ríos Sánchez',pass:'1234',cargo:'Cajera'},
    {codigo:'T002',nombre:'Carlos',apellido:'López Paredes',pass:'1234',cargo:'Cocinero'},
    {codigo:'25201006',nombre:'Axel',apellido:'UCH',pass:'71363279',cargo:'Trabajador',puntos:45},
    {codigo:'admin',nombre:'Admin',apellido:'Sistema UCH',pass:'admin',cargo:'Administrador'},
  ]
};

const MENU_DATA = [
  {id:1,name:'Café del Día',cat:'bebida',price:1.50,emoji:'☕',desc:'Espresso doble con agua caliente. Clásico e intenso.',available:true,imagen:'../../img/productos/cafeamericano.jpg'},
  {id:2,name:'Pan con huevo revuelto',cat:'panes',price:1.50,emoji:'🍳',desc:'Pan tostado con huevo revuelto, cebolla y tomate fresco.',available:true,imagen:'../../img/productos/panhuevorevuelto.jpg'},
  {id:3,name:'Pan con pollo',cat:'panes',price:3.00,emoji:'🥪',desc:'Pan relleno con pollo desmenuzado y salsa especial.',available:true,imagen:'../../img/productos/panconpollo.jpg'},
  {id:4,name:'Pan con salchicha huachana',cat:'panes',price:2.00,emoji:'🌭',desc:'Pan con salchicha estilo huachana, salsa criolla y papita frita.',available:true,imagen:'../../img/productos/panconsalchichahuachana.jpg'},
  {id:5,name:'Emoliente',cat:'bebida',price:1.50,emoji:'🍵',desc:'Bebida tradicional nutritiva.',available:true,imagen:'../../img/productos/emoliente.jpg'},
  {id:6,name:'Quinua',cat:'bebida',price:1.50,emoji:'🥣',desc:'Bebida de quinua caliente o fría.',available:true,imagen:'../../img/productos/quinua.jpg'},
  {id:7,name:'Jamónada',cat:'panes',price:1.50,emoji:'🥪',desc:'Pan con jamón estilo tradicional.',available:true,imagen:'../../img/productos/panconjamonada.jpg'},
  {id:8,name:'Aceituna',cat:'panes',price:1.50,emoji:'🥖',desc:'Pan relleno con aceitunas y aderezo casero.',available:true,imagen:'../../img/productos/panconaceituna.png'},
  {id:9,name:'Queso Fresco',cat:'panes',price:1.50,emoji:'🧀',desc:'Pan con queso fresco y hierbas.',available:true,imagen:'../../img/productos/panconquesofresco.jpg'},
  {id:10,name:'Palta',cat:'panes',price:1.50,emoji:'🥑',desc:'Pan con palta fresca y limón.',available:true,imagen:'../../img/productos/panconpalta.jpg'},
  {id:11,name:'Lomo Saltado',cat:'comida',price:12.00,emoji:'🍛',desc:'Trozos de carne salteados con cebolla, tomate y papas fritas.',available:true,imagen:'../../img/productos/lomosaltado.png'},
  {id:12,name:'Ají de Gallina',cat:'comida',price:12.00,emoji:'🍲',desc:'Suave ají de gallina con pollo deshilachado y papas.',available:true,imagen:'../../img/productos/ajidegallina.jpg'},
  {id:13,name:'Ceviche de Pescado',cat:'comida',price:12.00,emoji:'🐟',desc:'Ceviche peruano de pescado fresco con limón y ají.',available:true,imagen:'../../img/productos/cevichedepescado.jpg'},
  {id:14,name:'Seco de Res con Frijoles',cat:'comida',price:12.00,emoji:'🥘',desc:'Seco de res tierno servido con frijoles y arroz.',available:true,imagen:'../../img/productos/secoderesconfrejoles.png'},
  {id:15,name:'Pescado a la Chorrillana',cat:'comida',price:12.00,emoji:'🐟',desc:'Pescado con salsa chorrillana de cebolla y tomate.',available:true,imagen:'../../img/productos/pescadoalachorrillana.jpg'},
  {id:16,name:'Arroz Chaufa de Pollo',cat:'comida',price:12.00,emoji:'🍚',desc:'Arroz chaufa con pollo, cebolla y salsa de soja.',available:true,imagen:'../../img/productos/arrozchaufadecerdo.jpg'},
  {id:17,name:'Tallarines Verdes con Milanesa',cat:'comida',price:12.00,emoji:'🍝',desc:'Tallarines verdes acompañados de una milanesa dorada.',available:true,imagen:'../../img/productos/tallarinverdeconmilanesa.jpg'},
  {id:18,name:'Champiñones Saltados',cat:'comida',price:12.00,emoji:'🍄',desc:'Champiñones frescos salteados con cebolla y ajo.',available:true,imagen:'../../img/productos/champinionessaltados.jpg'},
  {id:19,name:'Ají de Champiñones',cat:'comida',price:12.00,emoji:'🍲',desc:'Ají rojo con champiñones frescos y papas.',available:true,imagen:'../../img/productos/ajidechampiniones.jpg'},
  {id:20,name:'Ceviche de Champiñones',cat:'comida',price:12.00,emoji:'🍤',desc:'Ceviche vegetariano de champiñones con limón y ají.',available:true,imagen:'../../img/productos/cevichedechampiniones.jpg'},
  {id:21,name:'Seco de Res con Yuca',cat:'comida',price:12.00,emoji:'🥔',desc:'Seco de res servido con yuca frita y frijoles.',available:true,imagen:'../../img/productos/secoderesonyuca.jpg'},
  {id:22,name:'Chaufa Champiñones',cat:'comida',price:12.00,emoji:'🍚',desc:'Arroz chaufa preparado con champiñones frescos.',available:true,imagen:'../../img/productos/chaufachampiniones.jpg'},
  {id:23,name:'Tallarines Verdes Integrales con Milanesa',cat:'comida',price:12.00,emoji:'🍝',desc:'Tallarines integrales verdes acompañados de milanesa.',available:true,imagen:'../../img/productos/tallarinverdesintegralesconmilanesa.jpg'},  {id:24,name:'Solterito',cat:'ensalada',price:10.00,emoji:'🥗',desc:'Ensalada solterito (250 gr) con papas, queso fresco y ají.',available:true,imagen:'../../img/productos/solterito.jpg'},
  {id:25,name:'Capresse',cat:'ensalada',price:9.00,emoji:'🍅',desc:'Ensalada Capresse (250 gr) con tomate, mozzarella y albahaca.',available:true,imagen:'../../img/productos/capresse.jpg'},
  {id:26,name:'Salpicón',cat:'ensalada',price:7.00,emoji:'🥬',desc:'Ensalada salpicón (250 gr) con verduras mixtas y vinagreta.',available:true,imagen:'../../img/productos/salpicon.jpg'},
  {id:27,name:'Fresca',cat:'ensalada',price:7.00,emoji:'🥒',desc:'Ensalada fresca (250 gr) con lechuga, tomate, cebolla y limón.',available:true,imagen:'../../img/productos/fresca.jpg'},
  {id:28,name:'Pollo',cat:'proteinas',price:12.00,emoji:'🍗',desc:'Pollo a la brasa o grillado. Opción: Porción regular (S/ 12) o media (S/ 7).',available:true,imagen:'../../img/productos/pollo.jpg'},
  {id:29,name:'Bisteck',cat:'proteinas',price:12.00,emoji:'🥩',desc:'Bisteck a la parrilla tierno y jugoso. Opción: Porción regular (S/ 12) o media (S/ 7).',available:true,imagen:'../../img/productos/bisteck.jpg'},
  {id:30,name:'Pescado',cat:'proteinas',price:14.00,emoji:'🐟',desc:'Pescado frito o a la parrilla. Opción: Porción regular (S/ 14) o media (S/ 9).',available:true,imagen:'../../img/productos/pescado.jpg'},
];

const ORDERS_DATA = [
  {id:'#0084',client:'Ana Torres',products:'Café del Día x2, Pan con huevo revuelto',total:8.50,status:'paid',time:'13:42'},
  {id:'#0083',client:'Luis Mamani',products:'Pan con pollo, Café del Día',total:6.50,status:'paid',time:'13:38'},
  {id:'#0082',client:'Carla Vega',products:'Pan con salchicha huachana',total:2.00,status:'pending',time:'13:30'},
  {id:'#0081',client:'Jorge Pinto',products:'Café del Día x3',total:10.50,status:'paid',time:'13:15'},
  {id:'#0080',client:'Sofía León',products:'Pan con pollo, Café del Día',total:6.50,status:'cancelled',time:'12:58'},
  {id:'#0079',client:'Marco Ruiz',products:'Pan con huevo revuelto x2',total:3.00,status:'paid',time:'12:44'},
  {id:'#0078',client:'Diana Cruz',products:'Pan con salchicha huachana, Café del Día',total:5.50,status:'paid',time:'12:30'},
];

const STUDENT_ORDERS = [
  {id:'#0082',products:'Pan con pollo, Café del Día',total:6.50,status:'pending',time:'13:30',puntos:6},
  {id:'#0074',products:'Pan con huevo revuelto, Café del Día',total:5.00,status:'paid',time:'Ayer',puntos:5},
  {id:'#0069',products:'Café del Día x2',total:7.00,status:'paid',time:'Lunes',puntos:7},
];

let PROMOS = [
  {name:'Combo Matutino',desc:'Café del Día + pan con huevo revuelto. Ideal para comenzar el día.',discount:15,type:'combo',cost:100,from:'01/06/2025',to:'30/06/2025',emoji:'🌅'},
  {name:'Happy Coffee Hour',desc:'Café del Día a mitad de precio de 3pm a 5pm.',discount:50,type:'coffee',cost:80,from:'Lun–Vie',to:'3pm – 5pm',emoji:'☕'},
  {name:'Dúo de Panes',desc:'Llévate dos panes con pollo y paga uno solo.',discount:33,type:'special',cost:120,from:'Diario',to:'2pm – cierre',emoji:'🥪'},
  {name:'Semana del Estudiante',desc:'Descuento especial en pedidos UCH con cualquier pan y café.',discount:20,type:'special',cost:90,from:'01/06/2025',to:'07/06/2025',emoji:'🎓'},
];

const PROMOS_STORAGE_KEY = 'cafenet_promos';

function getPersistedPromos() {
  try {
    const raw = localStorage.getItem(PROMOS_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

function savePersistedPromos(promos) {
  if (!Array.isArray(promos)) return;
  try {
    localStorage.setItem(PROMOS_STORAGE_KEY, JSON.stringify(promos));
  } catch (e) {
    console.warn('⚠️ No se pudo guardar promociones en localStorage:', e);
  }
}

(function () {
  const persisted = getPersistedPromos();
  if (Array.isArray(persisted) && persisted.length) {
    PROMOS = persisted;
  }
})();

const INVENTORY = [
  {name:'Café en grano',cat:'Insumo',stock:8.5,min:5,unit:'kg',status:'ok'},
  {name:'Leche entera',cat:'Lácteo',stock:12,min:10,unit:'L',status:'ok'},
  {name:'Azúcar blanca',cat:'Insumo',stock:3.2,min:5,unit:'kg',status:'low'},
  {name:'Harina de trigo',cat:'Insumo',stock:2.5,min:5,unit:'kg',status:'low'},
  {name:'Crema de leche',cat:'Lácteo',stock:6,min:4,unit:'L',status:'ok'},
  {name:'Manjar blanco',cat:'Relleno',stock:1.2,min:3,unit:'kg',status:'low'},
  {name:'Pan de molde',cat:'Panadería',stock:24,min:20,unit:'und',status:'ok'},
  {name:'Vasos (8oz)',cat:'Descartable',stock:150,min:100,unit:'und',status:'ok'},
];

const REWARDS = [
  {id:'r1',icon:'☕',name:'Café Gratis',desc:'Canjea un café del Día',cost:50},
  {id:'r2',icon:'🍪',name:'Snack Gratis',desc:'Cualquier producto snack',cost:80},
  {id:'r3',icon:'🎓',name:'Combo Universitario',desc:'El combo completo gratis',cost:150},
  {id:'r4',icon:'💳',name:'Descuento 20%',desc:'En tu próxima compra',cost:100},
  {id:'r5',icon:'🌟',name:'Puntos Dobles',desc:'Doble puntos por 1 día',cost:200},
  {id:'r6',icon:'🎁',name:'Sorpresa del Chef',desc:'Producto especial del día',cost:120},
];
