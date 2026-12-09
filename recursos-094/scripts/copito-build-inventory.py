import os,pathlib,json,csv,re,hashlib,wave,zipfile,subprocess,collections,unicodedata,shutil
t=pathlib.Path(os.environ['TEMP']);w=t/'copito-visual-v2-proposal';e=t/'copito-visual-v2-pilot-en';out=w/'recursos-094';out.mkdir(exist_ok=False)
base={'es':'8a3ebf8f51daa2369ebd5a52e6723a1cc0dd471d','en':'37fee23ecc496837bbf9becb267a0eb6706eeda9'}
rescue='0782275e4abfaadb1a51087648a3cf696c5391c1'
apkdir=t/'copito-visual-v2-rework02-apks';repo='https://github.com/cmiloarevalo-hash/juego-para-ninos-botones'
D={l:json.loads((t/f'copito-094-inventory-{l}.json').read_text(encoding='utf8')) for l in base}
def write(p,s):
 p=out/p;p.parent.mkdir(parents=True,exist_ok=True);p.write_text(s,encoding='utf8',newline='\n')
def dump(p,d):write(p,json.dumps(d,ensure_ascii=False,indent=2)+'\n')
def table(p,rows,fields=None):
 f=out/p;f.parent.mkdir(parents=True,exist_ok=True)
 with f.open('w',encoding='utf8',newline='') as fp:
  x=csv.DictWriter(fp,fieldnames=fields or list(rows[0]),lineterminator='\n');x.writeheader();x.writerows(rows)
def sha(b):return hashlib.sha256(b).hexdigest()
def gid(s):return 'G'+str(int(s[1:])).zfill(3)
def source(l,rel):return repo+'/blob/'+base[l]+'/'+('v080/' if l=='es' else 'idiomas/en/overlay/')+rel
def root(l):return apkdir/l/'assets'
def sym(s):return isinstance(s,str) and 0<len(s)<=12 and any(unicodedata.category(c) in ('So','Sk') for c in s) and not any(c.isalnum() for c in s)
def codeid(s):return '-'.join(f'{ord(c):x}' for c in s)
def walk(x,p=''):
 if isinstance(x,dict):
  for k,v in x.items():yield from walk(v,p+'.'+k if p else k)
 elif isinstance(x,list):
  for i,v in enumerate(x):yield from walk(v,p+f'[{i}]')
 elif isinstance(x,str):yield p,x
def generic_path(p):return re.sub(r'\[\d+\]','[]',p)
# Baseline packages, runtime inventory verified against ZIP payloads, not the rejected branch.
inventory=[];apkmeta={};asset_rows=[];voice_rows=[];file_by_lang={}
for l,d in D.items():
 assert len(d['base'])==10 and len(d['baseLevels'])==300 and len(d['exp'])==90 and sum(len(g['levels']) for g in d['exp'])==2700
 assert len(d['samples'])==300 and not d['errors']
 apk=apkdir/f'Copito_Visual_V2_QA_{l.upper()}_v0.9.4.apk';apkmeta[l]={'file':apk.name,'sha256':sha(apk.read_bytes()),'bytes':apk.stat().st_size,'drive':{'es':'https://drive.google.com/file/d/1oWnYBe63zclAHUe8oNcozM0aq8ECM1tZ/view','en':'https://drive.google.com/file/d/18Hu_7lxGllv7RcCDk3JQagxJR4kH-xMZ/view'}[l]}
 files={};audio_text={};manifest=(w/'comercial/derechos/voice-manifest.json') if l=='es' else (e/'idiomas/en/voice-manifest.json')
 for x in json.loads(manifest.read_text(encoding='utf-8-sig')):audio_text['audio/'+x['file']]=(x.get('text',''),str(manifest.relative_to(w if l=='es' else e)).replace('\\','/'),'texto de manifiesto; no transcripción')
 for x in json.loads((root(l)/'expansion/voice-index.json').read_text(encoding='utf-8-sig')):
  audio_text.setdefault('audio/extra/'+x['file'],(x.get('text',''),'expansion/voice-index.json','texto de índice; puede ser anterior'))
 for k,v in d['qaPrompts'].items():audio_text['audio/qa/'+k+'.wav']=(v,'QA_PROMPTS en expansion/scenes080.js','texto esperado del motor')
 for id,stories in d['stories'].items():
  for i,story in enumerate(stories):
   for j,frame in enumerate(story):audio_text[f'audio/guide/r80-story-{id}-{i}-{j}.wav']=(frame[2],'STORY80 en expansion/scenes080.js','texto esperado de escena')
 # Explicit reviewed override, no claim of listening.
 if l=='es':
  audio_text['audio/guide/r80-rhyme-1-2.wav']=('Diez','qa/evidence/preescolar/supervisor-av-es-revoice.json','texto de corrección documentada')
  audio_text['audio/extra/G069-1-s2.wav']=('Diez. Pez','qa/evidence/preescolar/supervisor-av-es-revoice.json','texto de corrección documentada')
 with zipfile.ZipFile(apk) as z:
  assert z.testzip() is None
  for n in z.namelist():
   if not n.startswith('assets/') or n.endswith('/'):continue
   rel=n[7:];b=z.read(n);f=root(l)/rel;assert f.is_file() and f.read_bytes()==b,(l,rel)
   h=sha(b);files[rel]=h
   inventory.append(dict(idioma=l,ruta=rel,bytes=len(b),sha256=h,tipo=f.suffix))
   if f.suffix.lower()=='.png':
    from PIL import Image
    with Image.open(f) as im:dim=f'{im.width}x{im.height}'
    asset_rows.append(dict(idioma=l,ruta=rel,sha256=h,dimensiones=dim,estado='EXISTENTE_NO_APROBADO',ubicacion=source(l,rel) if l=='es' or rel.startswith('art/visual-v2/') else 'APK baseline; ver inventario'))
   if f.suffix.lower()=='.wav':
    with wave.open(str(f),'rb') as v:duration=round(v.getnframes()/v.getframerate(),4);rate=v.getframerate();channels=v.getnchannels()
    text,ref,kind=audio_text.get(rel,('','','sin texto de referencia localizado'))
    if rel.startswith('audio/effects/'):kind='efecto; no texto';ref='v080/audio/effects/CREDITS.md'
    voice_rows.append(dict(idioma=l,ruta=rel,sha256=h,duracion_s=duration,frecuencia_hz=rate,canales=channels,texto_esperado=text,fuente_texto=ref,tipo_referencia=kind,juegos='',asociacion='',escucha_real='',estado='PENDIENTE_ESCUCHA',observacion=''))
 file_by_lang[l]=files
dump('BASELINES.json',{'commits':base,'apk':apkmeta,'rescate':rescue,'method':'APK QA 0.9.4 local; assets cotejados byte a byte contra ZIP; extracción del catálogo en navegador móvil, 3 pantallas por juego e idioma; no se escucharon WAV.'})
table('biblioteca/inventario_archivos.csv',inventory);table('biblioteca/visual/archivos_existentes.csv',asset_rows)
# Store only the approved-to-rescue animals, outside runtime.
m=json.loads(subprocess.check_output(['git','-C',str(w),'show',rescue+':qa/visual-v2/SPR03.json']).decode('utf8'))
for a in m['assets']:
 b=subprocess.check_output(['git','-C',str(w),'show',rescue+':v080/art/visual-v2/'+a['file']]);assert sha(b)==a['sha256'];p=out/'biblioteca/visual/candidatos/animales'/a['file'];p.parent.mkdir(parents=True,exist_ok=True);p.write_bytes(b)
dump('biblioteca/visual/candidatos/animales/SPR03.json',m)
# Semantic requirements grouped by exact symbol + contextual field, not blindly by similar appearance.
components={};links=collections.defaultdict(set);observed=collections.defaultdict(set);textrows=[];catalog=[];audio_links=collections.defaultdict(set);missing=[]
animal={'🐦':'bird','🐄':'cow','🐮':'cow','🐱':'cat','🐈':'cat','🐶':'dog','🐕':'dog','🐑':'lamb','🐔':'hen','🐸':'frog','🐇':'rabbit','🐰':'rabbit','🦆':'duck','🐢':'turtle','🦋':'butterfly','🐝':'bee','🐟':'goldfish','🐿️':'squirrel','🐴':'horse','🐷':'pig'}
def reg(game,l,role,value,typ='simbolo'):
 key=(typ,role,value);c=components.setdefault(key,{'id':'VIS-'+str(len(components)+1).zfill(4),'tipo':typ,'rol':role,'referencia_literal':value,'nombre_unicode':'; '.join(unicodedata.name(c,'') for c in value if ord(c)>127) if typ=='simbolo' else '', 'candidato':'','estado':'REQUERIDO_POR_REVISAR','juegos':set(),'idiomas':set()})
 if typ=='simbolo' and value in animal:c['candidato']='biblioteca/visual/candidatos/animales/animal-'+animal[value]+'.png (validar especie, pose y contexto)'
 c['juegos'].add(game);c['idiomas'].add(l);return c['id']
def associate(l,g,p,kind):
 if p not in file_by_lang[l]:missing.append({'idioma':l,'juego':g,'ruta':p,'tipo':kind})
 else:audio_links[(l,p)].add((g,kind))
def getgame(d,i):
 if i<=10:
  g=next(x for x in d['base'] if int(x['id'][1:])==i);lev=[x for x in d['baseLevels'] if x['gameId']==g['id']];return g,lev
 g=next(x for x in d['exp'] if int(x['id'][1:])==i);return {k:v for k,v in g.items() if k!='levels'},g['levels']
priority={13:'Piano reconocible y curvo, teclas reales; nivel 1 corto; modelo por color/figura; nota afinada y escucha perceptiva.',14:'Instrumentos ilustrados con volumen, no tarjetas cuadradas; tambor/lluvia/sonajero reconocibles; comprobar cada sonido, ayuda no lectora.',18:'Ojos como par, nariz y boca en posiciones anatómicas; accesorios compatibles y capas; sin scroll.',31:'Animal grande, comida/agua correctas por especie; acciones acumuladas visibles; no confundir afecto con alimento.',69:'P0: «cuyo» percibido como «culo». Sustituir texto y voz; revisar rimas ES/EN, imágenes grandes.',73:'Tarjeta ilustrada con fondo y stickers encima; composición atractiva, sin iconos sueltos.',88:'Río, orillas, corriente y piedras como camino; Copito cruza físicamente, escala y señal clara.',89:'Muñeco volumétrico, accesorios anatómicos y compatibles; controles completos en pantalla.',51:'Comparaciones con el mismo objeto, escala relativa inequívoca; no cambiar forma al variar tamaño.',32:'Manos proporcionadas, jabón, manchas planas, espuma y resultado visible.',82:'Dinosaurios grandes, rocas y pistas contextualizadas.',86:'Cueva, haz de luz, tesoros y pistas localizadas.',41:'Vagones de geometría común y rieles alineados.',40:'Caja y estante reconocibles, objetos de clasificación congruentes.',26:'Peces y hábitat coherentes.',36:'Ingredientes comestibles y utensilios reales.',10:'Fachadas, techos, ventanas y puertas en posiciones naturales.'}
for i in range(1,101):
 id=f'G{i:03}';man={'id':id,'baseline':'0.9.4','estado':'LEVANTADO_NO_APROBADO','observacion_titular':priority.get(i,''),'requisitos_transversales':['Arte de alto detalle según ART-01/02/03','Modelo visual comprensible sin lectura','Controles esenciales sin scroll en juegos simples','Resultado final visible antes de celebración','Audio y texto congruentes; escucha humana pendiente'],'idiomas':{}}
 for l,d in D.items():
  g,lev=getgame(d,i);assert len(lev)==30
  samples=[x for x in d['samples'] if gid(x['id'])==id];assert len(samples)==3
  cr=set();roles=collections.defaultdict(set)
  if i<=10:
   for a in g.get('assets',[]):cr.add(reg(id,l,'catalogo_base',a,'asset_declarado'))
  for n,x in enumerate(lev,1):
   for field,value in walk(x):
    if sym(value):
     role=generic_path(field);roles[(role,value)].add(n);cr.add(reg(id,l,role,value))
    elif field in ('title','prompt','message','unit') or field.startswith(('audio[','text[','words[','labels[')):
     textrows.append(dict(juego=id,idioma=l,nivel=n,campo=field,texto=value,estado='PENDIENTE_REVISION_PEDAGOGICA'))
   if i>10 and x.get('voiceBase') and g.get('mode')=='listen':
    # candidate word/sound file per configured choice; specialized routes separately.
    for j,v in enumerate(x.get('items',[])):
     if i in (19,61):
      name=d['soundMap'].get(v)
      if name:associate(l,id,'audio/effects/'+name+'.wav','regla sound80')
     elif i==69:
      associate(l,id,f"audio/guide/r80-rhyme-{x['voiceBase']}-{j}.wav",'regla sound80')
      associate(l,id,f"audio/guide/r80-rhyme-options-{x['voiceBase']}.wav",'regla escuchar opciones')
     elif i==64:associate(l,id,f"audio/extra/{id}-{x['voiceBase']}-s{j}.wav",'regla exPlayAudio')
   if i==14:
    for v in x.get('items',[]):
     if v in {'🥁','🌧️','🪇'}:associate(l,id,'audio/effects/'+{'🥁':'drum','🌧️':'rain','🪇':'shaker'}[v]+'.wav','regla qaAudio')
  for j,story in enumerate(d['stories'].get(id,[])):
   for k,frame in enumerate(story):
    for a in frame[:2]:cr.add(reg(id,l,'story.personaje_objeto',a))
    textrows.append(dict(juego=id,idioma=l,nivel='relato '+str(j),campo=f'escena[{k}]',texto=frame[2],estado='PENDIENTE_REVISION_PEDAGOGICA'))
    associate(l,id,f'audio/guide/r80-story-{id}-{j}-{k}.wav','regla story80')
  for s in samples:
   for p in s.get('entry',[])+s.get('listen',[]):associate(l,id,p,'solicitud observada')
   for p in s.get('images',[]):
    if p and p.startswith('art/'):observed[(l,p)].add(id)
   for v in s.get('icons',[]):
    if sym(v):cr.add(reg(id,l,'icono_renderizado_muestra',v))
  # Filename-based candidates are separated from observed playback.
  for p in file_by_lang[l]:
   if p.startswith('audio/') and (re.search(r'(?<![A-Z0-9])'+id+r'(?!\d)',p) or (i<=10 and p in [f"audio/es/{g['key']}.wav",f"audio/es/{g['key']}_win.wav"])):
    associate(l,id,p,'nombre de archivo; confirmar uso')
  if i<=10:
   txt=d['baseInstructions'].get(g['key'],'')
   textrows.append(dict(juego=id,idioma=l,nivel='comun',campo='instructions',texto=txt,estado='PENDIENTE_REVISION_PEDAGOGICA'))
  # Structural requirements explicitly marked proposed; not present as finished image.
  theme=g.get('theme',g.get('visual',''));cr.add(reg(id,l,'ambiente',str(theme),'escenario_requerido'))
  cr.add(reg(id,l,'modelo_y_controles',g.get('mode',g.get('key')),'componente_funcional'))
  man['idiomas'][l]={'catalogo':g,'niveles':lev,'muestras_renderizadas':samples,'recursos_visuales_ids':sorted(cr),'simbolos_por_campo':[{'campo':k[0],'valor':k[1],'niveles':sorted(v)} for k,v in sorted(roles.items())],'relatos':d['stories'].get(id,[]),'sonido_motor':{'categoria':g.get('sound'),'parametros':d['sounds'].get(g.get('sound')),'nota':'Sintesis/efectos del motor; no inferir que todo evento usa esta categoria.'},'audio_asociado':[{'ruta':p,'tipo':sorted(k for j,k in js if j==id)} for (lang,p),js in sorted(audio_links.items()) if lang==l and any(j==id for j,k in js)],'fuentes':[source(l,'data/catalog.js' if i<=10 else 'expansion/catalog90.js'),source(l,'games/levels300.js' if i<=10 else 'expansion/scenes080.js')]}
 dump(f'juegos/{id}/manifest.json',man)
 es=man['idiomas']['es'];en=man['idiomas']['en'];g=es['catalogo'];prompt=es['niveles'][0].get('prompt',D['es']['baseInstructions'].get(g.get('key'),''))
 catalog.append(dict(id=id,nombre_es=g['name'],nombre_en=en['catalogo']['name'],mecanica=g.get('mode',g.get('key')),ambiente=g.get('theme',g.get('visual','')),consigna_l1=prompt,meta_l1=es['muestras_renderizadas'][0].get('goal'),meta_l30=es['muestras_renderizadas'][-1].get('goal'),recursos_visuales_es=len(es['recursos_visuales_ids']),recursos_visuales_en=len(en['recursos_visuales_ids']),audio_es=len(es['audio_asociado']),audio_en=len(en['audio_asociado']),observacion=priority.get(i,''),estado='LEVANTADO_NO_APROBADO',ficha=f'juegos/{id}/manifest.json'))
for a in asset_rows:a['juegos_observados']=';'.join(sorted(observed[(a['idioma'],a['ruta'])]))
table('biblioteca/visual/archivos_existentes.csv',asset_rows)
for c in components.values():
 c['juegos']=';'.join(sorted(c['juegos']));c['idiomas']=';'.join(sorted(c['idiomas']))
table('biblioteca/visual/componentes_requeridos.csv',list(components.values()))
for row in voice_rows:
 a=audio_links[(row['idioma'],row['ruta'])];row['juegos']=';'.join(sorted(set(j for j,k in a)));row['asociacion']=';'.join(sorted(set(k for j,k in a)))
 if row['idioma']=='es' and row['ruta']=='audio/guide/r80-G069.wav':
  row['estado']='BLOQUEANTE_REPORTE_TITULAR';row['observacion']='Titular oyó «culo» en «cuyo»; ruta observada en G069, confirmar si voz local o WAV. Reformular y volver a escuchar.'
 if row['ruta'] in ['audio/effects/drum.wav','audio/effects/rain.wav','audio/effects/shaker.wav']:
  row['observacion']='Prioridad G014: sonido no reconocible/inaudible según titular en 0.9.5; validar 0.9.4 separadamente; no asumir defecto idéntico.'
table('biblioteca/audio/audio_qa_es_en.csv',voice_rows);table('biblioteca/texto/textos_es_en.csv',textrows);table('CATALOGO_100_JUEGOS.csv',catalog)
dump('biblioteca/audio/rutas_no_localizadas.json',missing)
dump('evidencia/extraccion_es.json',D['es']);dump('evidencia/extraccion_en.json',D['en'])
def md(s):return str(s).replace('|','/').replace('\n',' ')
lines=['# Catálogo funcional — Copito 0.9.4','', '100 juegos × 30 niveles × 2 idiomas. Descripción de la consigna vigente, no certificación pedagógica. Cada ficha contiene todos los parámetros reales, textos, muestras y asociaciones.','', '| ID | ES / EN | Mecánica | Consigna inicial | Ficha |','|---|---|---|---|---|']
for x in catalog:lines.append(f"| {x['id']} | {md(x['nombre_es'])} / {md(x['nombre_en'])} | {x['mecanica']} | {md(x['consigna_l1'])} | [Manifest]({x['ficha']}) |")
write('CATALOGO_100_JUEGOS.md','\n'.join(lines)+'\n')
summary={'games':len(catalog),'levels':sum(len(D[l]['baseLevels'])+sum(len(g['levels']) for g in D[l]['exp']) for l in D),'samples':sum(len(d['samples']) for d in D.values()),'png_rows':len(asset_rows),'wav_rows':len(voice_rows),'component_rows':len(components),'text_rows':len(textrows),'wav_with_text':sum(bool(x['texto_esperado']) for x in voice_rows),'wav_with_game':sum(bool(x['juegos']) for x in voice_rows),'missing_candidates':len(missing),'rescue_animals':len(m['assets']),'runtime_files':len(inventory)}
dump('RESUMEN.json',summary);print(json.dumps(summary))