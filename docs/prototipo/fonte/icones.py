# Ícones flat do Rumo: 64x64, formas simples, sem contorno, paleta única.
AZ, AM, VD, CO, RS, RX, MR, CZ, BR, ES = '#5B7FE0', '#FFC24B', '#5DBB8A', '#FF8A6B', '#F7A8C4', '#9B7BE0', '#C08A5B', '#DCE2EC', '#FFFFFF', '#3A4266'

ICONES = {
 'licao': f'''<rect x="12" y="40" width="40" height="10" rx="3" fill="{AZ}"/><rect x="16" y="29" width="36" height="10" rx="3" fill="{CO}"/><rect x="10" y="18" width="38" height="10" rx="3" fill="{VD}"/>
  <rect x="12" y="43" width="34" height="2.5" rx="1.2" fill="{BR}" opacity=".7"/><rect x="18" y="32" width="30" height="2.5" rx="1.2" fill="{BR}" opacity=".7"/><rect x="12" y="21" width="32" height="2.5" rx="1.2" fill="{BR}" opacity=".7"/>''',
 'escova': f'''<rect x="27" y="22" width="10" height="34" rx="5" fill="{AZ}"/><rect x="24" y="10" width="16" height="16" rx="4" fill="{CZ}"/>
  <rect x="26" y="8" width="3" height="8" rx="1.5" fill="{BR}"/><rect x="30.5" y="8" width="3" height="8" rx="1.5" fill="{BR}"/><rect x="35" y="8" width="3" height="8" rx="1.5" fill="{BR}"/>
  <path d="M25 7c3-4 11-4 14 0" stroke="{RS}" stroke-width="4" stroke-linecap="round" fill="none"/>''',
 'cama': f'''<rect x="8" y="20" width="8" height="34" rx="3" fill="{MR}"/><rect x="12" y="34" width="44" height="14" rx="4" fill="{AZ}"/><rect x="16" y="27" width="14" height="9" rx="4" fill="{BR}"/>
  <rect x="28" y="30" width="28" height="12" rx="4" fill="{AM}"/><rect x="50" y="44" width="6" height="10" rx="2" fill="{MR}"/>''',
 'louca': f'''<circle cx="32" cy="34" r="17" fill="{CZ}"/><circle cx="32" cy="34" r="11" fill="{BR}"/><circle cx="32" cy="34" r="5.5" fill="{AM}" opacity=".8"/>
  <g fill="{AZ}"><rect x="6" y="12" width="2.5" height="12" rx="1.2"/><rect x="10" y="12" width="2.5" height="12" rx="1.2"/><rect x="14" y="12" width="2.5" height="12" rx="1.2"/><rect x="6" y="21" width="10.5" height="6" rx="3"/><rect x="9.5" y="24" width="4" height="32" rx="2"/></g>
  <path d="M52 12c5 4 6 14 2 20h-4V12z" fill="{AZ}"/><rect x="50" y="30" width="4" height="26" rx="2" fill="{AZ}"/>''',
 'roupa': f'''<path d="M12 28h40l-5 26H17z" fill="{MR}"/><path d="M15 34h34M16.5 41h31M18 48h28" stroke="#A8744A" stroke-width="2.5"/>
  <path d="M20 28c0-10 6-14 12-14s12 4 12 14" fill="{RS}"/><rect x="26" y="18" width="16" height="10" rx="4" fill="{AZ}"/>''',
 'planta': f'''<path d="M20 38h24l-3 18H23z" fill="{CO}"/><rect x="18" y="35" width="28" height="6" rx="3" fill="#F06F4E"/>
  <path d="M32 35C32 22 22 16 14 16c0 10 8 17 18 19z" fill="{VD}"/><path d="M32 35c0-14 9-21 18-21 0 11-8 19-18 21z" fill="#46A574"/><rect x="31" y="22" width="2.5" height="14" rx="1.2" fill="#46A574"/>''',
 'banho': f'''<rect x="30" y="6" width="5" height="16" rx="2.5" fill="{CZ}"/><path d="M18 30a14 10 0 0 1 28 0z" fill="{AZ}"/><rect x="16" y="29" width="32" height="4" rx="2" fill="#4A6BCB"/>
  <g fill="#7FD3F0"><rect x="20" y="38" width="3" height="8" rx="1.5"/><rect x="27" y="40" width="3" height="10" rx="1.5"/><rect x="34" y="38" width="3" height="8" rx="1.5"/><rect x="41" y="41" width="3" height="9" rx="1.5"/><rect x="23" y="51" width="3" height="6" rx="1.5"/><rect x="37" y="53" width="3" height="6" rx="1.5"/></g>''',
 'vassoura': f'''<rect x="30" y="6" width="5" height="30" rx="2.5" fill="{MR}" transform="rotate(20 32 32)"/><path d="M20 38h22l6 18H14z" fill="{AM}" transform="rotate(20 32 46)"/>
  <rect x="19" y="36" width="24" height="5" rx="2.5" fill="{CO}" transform="rotate(20 32 46)"/>''',
 'leitura': f'''<path d="M8 18c9-3 17-2 24 3v34c-7-5-15-6-24-3z" fill="{AZ}"/><path d="M56 18c-9-3-17-2-24 3v34c7-5 15-6 24-3z" fill="#4A6BCB"/>
  <path d="M12 21c7-2 13-1 18 3v28c-5-3-11-4-18-3z" fill="{BR}"/><path d="M52 21c-7-2-13-1-18 3v28c5-3 11-4 18-3z" fill="#F1F4F9"/>
  <path d="M16 29h10M16 35h10M38 29h10M38 35h10" stroke="{CZ}" stroke-width="2.5" stroke-linecap="round"/>''',
 'mochila': f'''<path d="M24 14a8 8 0 0 1 16 0v4h-4v-4a4 4 0 0 0-8 0v4h-4z" fill="#4A6BCB"/><rect x="14" y="16" width="36" height="40" rx="10" fill="{AZ}"/>
  <rect x="20" y="36" width="24" height="14" rx="4" fill="{AM}"/><rect x="20" y="36" width="24" height="4" rx="2" fill="#F2A93B"/>''',
 'pet': f'''<path d="M14 18c-4 0-6 10-2 16l8-4z" fill="{MR}"/><path d="M50 18c4 0 6 10 2 16l-8-4z" fill="{MR}"/><ellipse cx="32" cy="34" rx="17" ry="16" fill="#E0B07E"/>
  <ellipse cx="32" cy="42" rx="9" ry="7" fill="#F3D3AE"/><circle cx="25" cy="32" r="2.6" fill="{ES}"/><circle cx="39" cy="32" r="2.6" fill="{ES}"/><ellipse cx="32" cy="38" rx="3.5" ry="2.5" fill="{ES}"/>
  <path d="M30 46q2 3 4 0" stroke="{CO}" stroke-width="2.5" fill="none" stroke-linecap="round"/>''',
 'prova': f'''<rect x="12" y="8" width="32" height="44" rx="5" fill="{BR}"/><rect x="12" y="8" width="32" height="44" rx="5" fill="none" stroke="{CZ}" stroke-width="3"/>
  <path d="M19 19h18M19 26h18M19 33h12" stroke="{CZ}" stroke-width="3" stroke-linecap="round"/><path d="M19 42l4 4 7-8" stroke="{VD}" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="44" y="18" width="7" height="32" rx="2" fill="{AM}" transform="rotate(25 47 34)"/><path d="M48 49l2 7 4-5z" fill="{MR}" transform="rotate(25 47 34)"/>''',
 'cenoura': f'''<path d="M42 20c-8-4-24 14-28 32 16-4 34-20 28-32z" fill="{CO}"/><path d="M22 36l6 3M26 30l5 3M30 25l4 2" stroke="#E86E4F" stroke-width="2.5" stroke-linecap="round"/>
  <path d="M42 20c2-6 8-10 14-8-2 4-6 8-14 8z" fill="{VD}"/><path d="M42 20c0-6 2-12 6-14 1 5-1 10-6 14z" fill="#46A574"/>''',
 'compras': f'''<path d="M14 22h36l-3 34H17z" fill="{AM}"/><rect x="12" y="20" width="40" height="7" rx="3.5" fill="#F2A93B"/>
  <path d="M24 24v-6a8 8 0 0 1 16 0v6" stroke="{MR}" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="32" cy="40" r="6" fill="{VD}"/>''',
 'sabonete': f'''<rect x="12" y="30" width="36" height="22" rx="9" fill="{RS}"/><rect x="17" y="34" width="14" height="5" rx="2.5" fill="{BR}" opacity=".7"/>
  <circle cx="44" cy="20" r="8" fill="#BFE6F7"/><circle cx="30" cy="16" r="5" fill="#BFE6F7"/><circle cx="52" cy="34" r="4" fill="#BFE6F7"/><circle cx="46" cy="18" r="2.5" fill="{BR}"/>''',
 'musica': f'''<rect x="22" y="12" width="5" height="34" rx="2.5" fill="{RX}"/><rect x="42" y="8" width="5" height="34" rx="2.5" fill="{RX}"/><path d="M22 12l25-4v8l-25 4z" fill="{RX}"/>
  <ellipse cx="18" cy="46" rx="9" ry="7" fill="{RX}"/><ellipse cx="38" cy="42" rx="9" ry="7" fill="{RX}"/>''',
}

# emoji usado no cadastro -> ícone flat
DO_EMOJI = {'📚':'licao','🪥':'escova','🛏️':'cama','🍽️':'louca','🧺':'roupa','🪴':'planta','🚿':'banho','🧹':'vassoura','📖':'leitura','🎒':'mochila','🐕':'pet','📝':'prova','🥕':'cenoura','🛒':'compras','🧼':'sabonete','🎹':'musica'}

def svg(nome, tamanho=64):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="{tamanho}" height="{tamanho}">{ICONES[nome]}</svg>'
