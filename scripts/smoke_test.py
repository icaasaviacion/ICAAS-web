"""Prueba rápida del sitio compilado (dist/) con un navegador real.
Uso en CI: python scripts/smoke_test.py http://localhost:4173
"""
import sys
from datetime import datetime, timezone
from playwright.sync_api import sync_playwright

BASE = sys.argv[1].rstrip('/')
fallos = []
# Aviso temporal de cierre (src/data/aviso-temporal.ts): vigente hasta el 7 ene 2027 00:00 Cancún
AVISO_VIGENTE = datetime.now(timezone.utc) < datetime(2027, 1, 7, 5, 0, tzinfo=timezone.utc)
HORARIO = 'Cerrado del 19 de diciembre al 6 de enero' if AVISO_VIGENTE else 'Lunes a viernes, 8:00 a 15:00'

def revisar(page, ruta, debe_contener, errores):
    page.goto(BASE + ruta, wait_until='networkidle')
    page.wait_for_timeout(1500)
    texto = page.inner_text('body')
    for t in debe_contener:
        if t.lower() not in texto.lower():
            fallos.append(f'{ruta}: no aparece "{t}"')
    print(f'OK {ruta} — título: {page.title()}')

with sync_playwright() as p:
    b = p.chromium.launch()
    for nombre, vp in [('móvil', {'width': 390, 'height': 844}), ('escritorio', {'width': 1366, 'height': 900})]:
        page = b.new_page(viewport=vp)
        errores = []
        page.on('pageerror', lambda e: errores.append(str(e)))
        print(f'--- {nombre}')
        revisar(page, '/', ['Cancún'], errores)
        revisar(page, '/sobrecargo', ['Sobrecargo'], errores)
        revisar(page, '/oficial', ['Oficial de Operaciones', 'Permiso F-213', 'Lunes a viernes, 9:00 a 13:00'], errores)
        revisar(page, '/cursos', ['Entrenador sintético de vuelo'], errores)
        revisar(page, '/contacto', [HORARIO, 'aviso de privacidad'], errores)
        revisar(page, '/nosotros', ['Laboratorio de cómputo', 'Mockup de cabina', 'Interjet'], errores)
        revisar(page, '/cursos/simulador-de-vuelo-cancun', ['$1,200 MXN'], errores)
        revisar(page, '/cursos/simulador-realidad-virtual-cancun', ['$1,400 MXN'], errores)
        revisar(page, '/aviso-de-privacidad', ['ICAAS AVIACIÓN S.A.S. de C.V.', 'derechos ARCO'], errores)
        revisar(page, '/blog/guia-definitiva-para-ser-sobrecargo-en-mexico', ['Paso 1: reúne los requisitos para inscribirte'], errores)
        revisar(page, '/blog', ['Leer artículo'], errores)
        # Inicio: un solo H1 y el bloque del blog carga al bajar
        page.goto(BASE + '/', wait_until='networkidle')
        h1 = page.locator('h1').count()
        if h1 != 1:
            fallos.append(f'/: hay {h1} H1 (debe haber 1)')
        page.mouse.wheel(0, 20000)
        page.wait_for_timeout(800)
        page.locator('#blog').scroll_into_view_if_needed()
        page.wait_for_timeout(1500)
        if 'ver todos los artículos' not in page.inner_text('body').lower():
            fallos.append('/: no cargó el bloque de últimos artículos')
        else:
            print('OK inicio: 1 H1 y bloque del blog')
        # Franja de aviso: visible, sin tapar el menú, y se puede cerrar
        if AVISO_VIGENTE:
            page.goto(BASE + '/', wait_until='networkidle')
            page.wait_for_timeout(800)
            franja = page.get_by_role('region', name='Aviso')
            if franja.count() != 1 or 'Instalaciones cerradas' not in franja.inner_text():
                fallos.append('/: no aparece la franja de aviso')
            else:
                fb = franja.bounding_box(); nb = page.locator('#nav-main').bounding_box()
                if nb['y'] < fb['y'] + fb['height'] - 1:
                    fallos.append(f'La franja tapa el menú (franja {fb}, menú {nb})')
                page.screenshot(path=f'aviso-{nombre}.png', full_page=False)
                page.get_by_role('button', name='Cerrar aviso').click()
                page.reload(wait_until='networkidle')
                if page.get_by_role('region', name='Aviso').count() != 0:
                    fallos.append('La franja vuelve a salir en la misma visita después de cerrarla')
                else:
                    print(f'OK franja de aviso (alto {fb["height"]:.0f} px) y se cierra')
                # En una visita nueva (otra sesión del navegador) debe volver a aparecer
                ctx = b.new_context(viewport=vp)
                nueva = ctx.new_page()
                nueva.goto(BASE + '/', wait_until='networkidle')
                nueva.wait_for_timeout(800)
                if nueva.get_by_role('region', name='Aviso').count() != 1:
                    fallos.append('La franja no vuelve a aparecer en una visita nueva')
                else:
                    print('OK la franja reaparece en una visita nueva')
                ctx.close()
        # «Ver requisitos» en las carreras baja a los requisitos y no lleva a Inicio
        for carrera in ('/sobrecargo', '/oficial'):
            page.goto(BASE + carrera, wait_until='networkidle')
            page.wait_for_timeout(800)
            page.get_by_role('link', name='Ver requisitos').first.click()
            page.wait_for_timeout(1500)
            caja = page.locator('#requisitos').bounding_box()
            if not page.url.split('#')[0].endswith(carrera):
                fallos.append(f'{carrera}: «Ver requisitos» lleva a {page.url}')
            elif not caja or caja['y'] < 0 or caja['y'] > vp['height']:
                fallos.append(f'{carrera}: «Ver requisitos» no muestra los requisitos (y={caja and caja["y"]})')
            else:
                print(f'OK {carrera}: «Ver requisitos» baja a los requisitos (y={caja["y"]:.0f})')
        # Logo de Año Nuevo: se ve con ?temporada=anio-nuevo y no tapa el menú
        page.goto(BASE + '/?temporada=anio-nuevo', wait_until='networkidle')
        page.wait_for_timeout(600)
        logo = page.get_by_alt_text('ICAAS 2027 · Feliz año nuevo')
        if logo.count() != 1 or not logo.is_visible():
            fallos.append('No aparece el logo de Año Nuevo con ?temporada=anio-nuevo')
        else:
            lb = logo.bounding_box()
            page.screenshot(path=f'anio-nuevo-{nombre}.png', full_page=False)
            print(f'OK logo de Año Nuevo ({lb["width"]:.0f}×{lb["height"]:.0f} px)')
        # Abrir una ficha desde la lista cambia la URL
        page.goto(BASE + '/cursos', wait_until='networkidle')
        page.get_by_text('Ver ficha').last.click()
        page.wait_for_timeout(1200)
        if '/cursos/' not in page.url:
            fallos.append(f'Al abrir una ficha la URL no cambió ({page.url})')
        else:
            print(f'OK ficha abre con URL {page.url}')
        page.screenshot(path=f'smoke-{nombre}.png', full_page=False)
        for e in errores:
            fallos.append(f'[{nombre}] error JS: {e}')
        page.close()
    b.close()

if fallos:
    print('\n'.join(['FALLOS:'] + fallos))
    sys.exit(1)
print('Todo bien.')
