/* =====================================================
   CAFÉ-NET UCH · ajax.js
   Carga dinámica de datos desde productos.json
   Usa $.ajax() y fetch() según disponibilidad
   ===================================================== */

/* --------------------------------------------------
   Calcula la ruta al JSON y a las imágenes
   según desde qué página se llama
   -------------------------------------------------- */
function getDataPath() {
  const path = window.location.pathname.replace(/\\/g, '/');
  if (path.includes('/pages/estudiante/') || path.includes('/pages/trabajador/')) {
    return '../../data/productos.json';
  } else if (path.includes('/pages/')) {
    return '../data/productos.json';
  }
  return 'data/productos.json';
}

function getImgBase() {
  const path = window.location.pathname.replace(/\\/g, '/');
  if (path.includes('/pages/estudiante/') || path.includes('/pages/trabajador/')) {
    return '../../';
  } else if (path.includes('/pages/')) {
    return '../';
  }
  return '';
}

const PRODUCT_AVAILABILITY_KEY = 'cafenet_menu_availability';

function getPersistedProductAvailability() {
  try {
    const raw = localStorage.getItem(PRODUCT_AVAILABILITY_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (e) {
    return {};
  }
}

function savePersistedProductAvailability(overrides) {
  if (!overrides || typeof overrides !== 'object') return;
  const current = getPersistedProductAvailability();
  const merged = Object.assign({}, current, overrides);
  localStorage.setItem(PRODUCT_AVAILABILITY_KEY, JSON.stringify(merged));
}

function setProductAvailability(id, available) {
  if (typeof id === 'undefined') return;
  const overrides = getPersistedProductAvailability();
  overrides[id] = Boolean(available);
  localStorage.setItem(PRODUCT_AVAILABILITY_KEY, JSON.stringify(overrides));
}

function getProductAvailabilityOverride(id) {
  const overrides = getPersistedProductAvailability();
  return Object.prototype.hasOwnProperty.call(overrides, id) ? overrides[id] : undefined;
}

/* --------------------------------------------------
   1. Cargar productos con $.ajax() (jQuery)
   -------------------------------------------------- */
function cargarProductos(callback) {
  if (window.$ && typeof window.$.ajax === 'function') {
    $.ajax({
      url: getDataPath(),
      type: 'GET',
      dataType: 'json',
      success: function(data) {
        console.log('✅ [AJAX] Productos cargados:', data.productos.length);
        if (typeof callback === 'function') callback(data.productos);
      },
      error: function(xhr, status, err) {
        console.warn('⚠️ [AJAX] Error, usando fetch():', err);
        cargarProductosFetch(callback);
      }
    });
  } else {
    cargarProductosFetch(callback);
  }
}

/* --------------------------------------------------
   2. Cargar con fetch() como alternativa
   -------------------------------------------------- */
function cargarProductosFetch(callback) {
  fetch(getDataPath())
    .then(function(response) {
      if (!response.ok) throw new Error('HTTP ' + response.status);
      return response.json();
    })
    .then(function(data) {
      console.log('✅ [fetch] Productos cargados:', data.productos.length);
      if (typeof callback === 'function') callback(data.productos);
    })
    .catch(function(error) {
      console.warn('⚠️ [fetch] Error, usando MENU_DATA local:', error.message);
      // Fallback a data.js local
      if (typeof MENU_DATA !== 'undefined' && typeof callback === 'function') {
        callback(MENU_DATA);
      }
    });
}

/* --------------------------------------------------
   3. Cargar promociones
   -------------------------------------------------- */
function cargarPromociones(callback) {
  if (window.$ && typeof window.$.ajax === 'function') {
    $.ajax({
      url: getDataPath(),
      type: 'GET',
      dataType: 'json',
      success: function(data) {
        console.log('✅ [AJAX] Promociones cargadas:', data.promociones.length);
        if (typeof callback === 'function') callback(data.promociones);
      },
      error: function() {
        fetch(getDataPath())
          .then(function(r) { return r.json(); })
          .then(function(data) {
            if (typeof callback === 'function') callback(data.promociones);
          })
          .catch(function() {
            if (typeof PROMOS !== 'undefined' && typeof callback === 'function') callback(PROMOS);
          });
      }
    });
  } else {
    fetch(getDataPath())
      .then(function(r) { return r.json(); })
      .then(function(data) {
        if (typeof callback === 'function') callback(data.promociones);
      })
      .catch(function() {
        if (typeof PROMOS !== 'undefined' && typeof callback === 'function') callback(PROMOS);
      });
  }
}

/* --------------------------------------------------
   4. Cargar estadísticas con fetch()
   -------------------------------------------------- */
function cargarEstadisticas(callback) {
  fetch(getDataPath())
    .then(function(r) { return r.json(); })
    .then(function(data) {
      console.log('✅ [fetch] Estadísticas cargadas');
      if (typeof callback === 'function') callback(data.estadisticas);
    })
    .catch(function(err) {
      console.error('❌ Error estadísticas:', err);
      // Fallback valores por defecto
      if (typeof callback === 'function') {
        callback({ estudiantesActivos:500, pedidosDiarios:84, productosEnCarta:12, valoracionPromedio:4.8 });
      }
    });
}

/* --------------------------------------------------
   5. Cargar info cafetería
   -------------------------------------------------- */
function cargarInfoCafeteria(callback) {
  fetch(getDataPath())
    .then(function(r) { return r.json(); })
    .then(function(data) {
      if (typeof callback === 'function') callback(data.cafeteria);
    })
    .catch(function(err) { console.error('❌ Error info cafetería:', err); });
}

/* --------------------------------------------------
   6. Normalizar producto (JSON o MENU_DATA local)
   -------------------------------------------------- */
function normalizarProducto(p) {
  var base = getImgBase();
  var img  = p.imagen
    ? (p.imagen.startsWith('http') ? p.imagen : base + p.imagen)
    : null;
  var available = p.disponible  !== undefined ? p.disponible : (p.available !== undefined ? p.available : true);
  var override = getProductAvailabilityOverride(p.id);
  if (override !== undefined) {
    available = override;
  }
  return {
    id:        p.id,
    name:      p.nombre      || p.name,
    cat:       p.categoria   || p.cat,
    price:     p.precio      || p.price  || 0,
    emoji:     p.emoji       || '☕',
    desc:      p.descripcion || p.desc   || '',
    available: available,
    imagen:    img,
    popular:   p.popular     || false
  };
}

/* --------------------------------------------------
   7. Renderizar tarjetas con imagen local SVG
      Uso: renderProductos(productos, '#selector', 'all')
   -------------------------------------------------- */
function renderProductos(productos, selector, filtro) {
  filtro = filtro || 'all';
  var $container = $(selector);
  if (!$container.length) return;

  var data = productos
    .map(normalizarProducto)
    .filter(function(p) {
      return filtro === 'all' || p.cat === filtro;
    });

  if (!data.length) {
    $container.html(
      '<div class="empty-state" style="grid-column:1/-1">' +
      '<div class="empty-icon">🔍</div><p>Sin productos en esta categoría</p></div>'
    );
    return;
  }

  var html = data.map(function(p) {
    var imgHTML = p.imagen
      ? '<img src="' + p.imagen + '" alt="' + p.name + '" ' +
        'style="width:100%;height:100%;object-fit:cover;transition:transform .4s ease" ' +
        'onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'flex\'">' +
        '<div style="display:none;width:100%;height:100%;align-items:center;justify-content:center;' +
        'font-size:54px;background:linear-gradient(135deg,#f5e0c0,#e8b87a)">' + p.emoji + '</div>'
      : '<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;' +
        'font-size:54px;background:linear-gradient(135deg,#f5e0c0,#e8b87a)">' + p.emoji + '</div>';

    return '<div class="menu-card ajax-card" data-id="' + p.id + '">' +
      '<div style="position:relative;height:140px;overflow:hidden;border-radius:16px 16px 0 0">' +
        imgHTML +
        '<div style="position:absolute;top:10px;right:10px;background:' +
          (p.available ? 'rgba(42,157,143,0.92)' : 'rgba(212,83,26,0.92)') +
          ';color:#fff;font-size:10px;font-weight:700;padding:3px 10px;border-radius:20px">' +
          (p.available ? 'Disponible' : 'Agotado') + '</div>' +
        (p.popular ? '<div style="position:absolute;top:10px;left:10px;background:rgba(196,122,43,0.95);' +
          'color:#fff;font-size:10px;font-weight:700;padding:3px 10px;border-radius:20px">🔥 Popular</div>' : '') +
        (!p.available ? '<div style="position:absolute;inset:0;background:rgba(0,0,0,0.4);display:flex;' +
          'align-items:center;justify-content:center;color:#fff;font-weight:700;font-size:13px;letter-spacing:1px">AGOTADO</div>' : '') +
      '</div>' +
      '<div class="menu-card-body">' +
        '<div class="menu-card-category">' + p.cat + '</div>' +
        '<div class="menu-card-name">' + p.name + '</div>' +
        '<div class="menu-card-desc">' + p.desc + '</div>' +
        '<div class="menu-card-footer">' +
          '<div class="menu-card-price">S/ ' + p.price.toFixed(2) + ' <span>/ und</span></div>' +
          (p.available
            ? '<button class="add-btn" onclick="showToast(\'🛒 ' + p.name + ' agregado\')" title="Agregar">+</button>'
            : '<span style="font-size:10px;color:var(--accent);font-weight:600">No disponible</span>') +
        '</div>' +
      '</div>' +
    '</div>';
  }).join('');

  $container.html(html);

  // Animación entrada escalonada con jQuery
  $container.find('.ajax-card').hide().each(function(i) {
    $(this).delay(i * 80).fadeIn(350);
  });

  // Zoom imagen al hover
  $container.find('.ajax-card img').on('mouseenter', function() {
    $(this).css('transform', 'scale(1.08)');
  }).on('mouseleave', function() {
    $(this).css('transform', 'scale(1)');
  });
}
