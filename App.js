import { parsePrice, filterListings } from './logic';
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  Pressable,
  StyleSheet,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  Share,
  BackHandler,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Feather } from '@expo/vector-icons';
import seed from './seed.json';
import Svg, { G, Rect, Path, Ellipse, Circle } from 'react-native-svg';
import { FontAwesome } from '@expo/vector-icons';

const money = (n) => 'Q' + n.toLocaleString('en-US', { maximumFractionDigits: 2 });
function Icon({ name, size = 20, color = ink }) {
  return <Feather name={name} size={size} color={color} />;
}
function Button({ label, onPress, children, style, disabled = false, id }) {
  return (
    <Pressable
      testID={id}
      accessibilityRole="button"
      accessibilityLabel={label}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [s.button, style, { opacity: disabled ? 0.42 : pressed ? 0.65 : 1 }]}
    >
      {children}
    </Pressable>
  );
}
function Field({ label, value, set, placeholder, number, maxLength = 55 }) {
  return (
    <View style={{ gap: 8 }}>
      <Text style={s.title}>{label}</Text>
      <TextInput
        value={value}
        onChangeText={set}
        accessibilityLabel={label}
        maxLength={maxLength}
        placeholder={placeholder}
        placeholderTextColor="#73777d"
        keyboardType={number ? 'decimal-pad' : 'default'}
        style={s.input}
      />
    </View>
  );
}
export default function App() {
  const [data, set] = useState(null);
  const [warning, warn] = useState('');
  const [loaded, markLoaded] = useState(false);
  useEffect(() => {
    let live = true;
    AsyncStorage.getItem(key)
      .then((raw) => {
        if (!live) return;
        set(raw ? JSON.parse(raw) : initial);
        markLoaded(true);
      })
      .catch(() => {
        if (live) {
          set(initial);
          warn('No pudimos leer tus datos. Los cambios serán temporales.');
        }
      });
    return () => {
      live = false;
    };
  }, []);
  useEffect(() => {
    if (loaded && data)
      AsyncStorage.setItem(key, JSON.stringify(data)).catch(() =>
        warn('No se guardaron los cambios en este dispositivo.'),
      );
  }, [data, loaded]);
  return (
    <SafeAreaProvider>
      <SafeAreaView style={s.safe}>
        <StatusBar barStyle="dark-content" />
        <KeyboardAvoidingView style={s.frame} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          {!!warning && <Text style={s.note}>{warning}</Text>}
          {data && <Home data={data} set={set} />}
        </KeyboardAvoidingView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

function usePage() {
  const [page, go] = useState('home');
  useEffect(() => {
    if (page === 'home' || Platform.OS !== 'android') return;
    const listener = BackHandler.addEventListener('hardwareBackPress', () => {
      go('home');
      return true;
    });
    return () => listener.remove();
  }, [page]);
  return [page, go];
}

const paper = '#fffefa',
  ink = '#0b3932',
  muted = '#506e67',
  green = '#075344',
  blush = '#d83645';
const key = '@relevo-gt/resale-v1';
const initial = { listings: seed.map((x, i) => ({ ...x, id: 'sample' + i, art: i })), saved: [] };
const palettes = [
  ['#ffe5bd', '#d56c43'],
  ['#c9e6dc', '#288587'],
  ['#d9deff', '#6d75bd'],
  ['#ffdbd3', '#c64949'],
  ['#f5eab6', '#c98c37'],
  ['#d3e4f4', '#4882a9'],
];
const draft = { name: '', price: '', detail: 'Buen estado', zone: 'Zona 1' };
const zones = [...new Set([...seed.map((x) => x.zone), 'Zona 1', 'Zona 4', 'Zona 10'])];

function Art({ item }) {
  const [bg, color] = palettes[item.art % palettes.length];
  return (
    <View style={{ backgroundColor: bg, width: '100%', aspectRatio: 1.12 }}>
      <Svg width="100%" height="100%" viewBox="0 0 180 160">
        <Ellipse cx={90} cy={136} rx={48} ry={7} fill={ink} opacity={0.11} />
        <G stroke="#254047" strokeWidth={3} strokeLinejoin="round" strokeLinecap="round">
          {item.mine && (
            <G transform="rotate(-12 90 88)">
              <Path d="M42 74L86 35L135 35V85L90 130Z" fill={color} />
              <Circle cx={119} cy={51} r={6} fill="white" />
              <Path d="M69 75L95 101M80 64L106 90" stroke="white" />
            </G>
          )}
          {!item.mine && item.art === 0 && (
            <>
              <Path
                d="M50 38L61 90L55 131M99 32L103 84L110 123"
                stroke="#713419"
                strokeWidth={8}
                fill="none"
              />
              <Path d="M67 52L71 80M84 47L87 76" stroke="#b45531" strokeWidth={6} />
              <Path d="M47 38Q66 28 101 29L102 52Q68 53 50 61Z" fill={color} />
              <Path d="M62 43L90 38M58 50L76 47" stroke="#ffb479" strokeWidth={2} />
              <Path d="M66 90L76 138M114 86L124 128" stroke="#763919" strokeWidth={9} />
              <Path d="M53 85L102 76L124 87V95L77 105L53 96Z" fill="#a4502b" />
              <Path d="M53 85Q50 68 97 70Q119 69 124 87L78 97Z" fill="#f9f1df" />
              <Path d="M77 97L77 105" />
            </>
          )}
          {!item.mine && item.art === 1 && (
            <>
              <Ellipse cx={90} cy={132} rx={34} ry={6} fill={color} />
              <Path d="M86 72L85 131H95L94 72Z" fill="#ecffff" />
              <Path d="M111 72V93" />
              <Circle cx={111} cy={94} r={3} fill="#f6bb54" />
              <Path d="M68 37Q90 31 112 37L127 76H53Z" fill="#fffef2" />
              <Path d="M80 48L73 70M90 46V68M100 48L107 70" stroke="#d8ebe4" />
              <Ellipse cx={90} cy={76} rx={37} ry={6} fill="#f9d08a" />
            </>
          )}
          {!item.mine && item.art === 2 && (
            <>
              {[111, 101, 91].map((y) => (
                <G key={y} transform={'translate(0 ' + y + ')'}>
                  <Path d="M40 0Q47 17 90 17T140 0Z" fill={color} />
                  <Ellipse cx={90} cy={0} rx={50} ry={13} fill="#f9f8ff" />
                  <Ellipse cx={90} cy={0} rx={35} ry={7} fill="#e0e4ff" stroke={color} />
                </G>
              ))}
              <Circle cx={73} cy={70} r={40} fill="#fffcf1" />
              <Circle cx={73} cy={70} r={33} fill={color} stroke="none" />
              <Circle cx={73} cy={70} r={27} fill="#eef0ff" stroke="none" />
              <Path d="M58 67Q61 56 73 56" stroke="white" strokeWidth={6} fill="none" />
            </>
          )}
          {!item.mine && item.art === 3 && (
            <G transform="rotate(26 90 86)">
              <Rect x={57} y={37} width={68} height={99} rx={33} fill="#923d44" />
              <Rect x={54} y={34} width={68} height={96} rx={33} fill={color} />
              <Path d="M88 34V72M55 72H122" />
              <Rect x={84} y={45} width={8} height={20} rx={4} fill="#fae6da" />
              <Path d="M66 62Q68 49 77 47" stroke="#ffae94" strokeWidth={4} fill="none" />
            </G>
          )}
          {!item.mine && item.art === 4 && (
            <>
              <Rect x={49} y={35} width={27} height={98} rx={8} fill={color} />
              <Rect x={49} y={35} width={74} height={33} rx={7} fill={color} />
              <Rect x={49} y={123} width={78} height={12} rx={5} fill={color} />
              <Path d="M78 68H116L110 79H84Z" fill="#fff9e0" />
              <Path d="M119 90Q144 84 135 108L123 112" fill="none" strokeWidth={6} />
              <Path d="M80 89H115Q134 118 114 122H80Q61 115 80 89Z" fill="#fffaf0" />
              <Path d="M74 101H120Q128 118 114 121H80Q67 115 74 101Z" fill="#64473b" />
              <Rect x={74} y={84} width={47} height={7} rx={3} fill={ink} />
              <Circle cx={63} cy={51} r={5} fill="#fff" />
              <Path d="M75 51H110" />
            </>
          )}
          {!item.mine && item.art === 5 && (
            <G transform="rotate(-19 90 82)">
              <Path d="M54 78L56 135H77L82 80" fill={color} />
              <Path d="M95 58L144 66V85L95 92Z" fill="#fffaf0" />
              <Path d="M64 40L123 57V91L64 104A32 32 0 0 1 64 40Z" fill={color} />
              <Circle cx={63} cy={72} r={22} fill="#edf4ff" />
              <Path d="M56 61V83M64 58V86M72 61V83M71 113V119" />
            </G>
          )}
        </G>
      </Svg>
    </View>
  );
}

function Home({ data, set }) {
  const [page, go] = usePage();
  const [zone, filter] = useState('Todas');
  const [savedOnly, toggle] = useState(false);
  const [item, focus] = useState(null);
  const [form, edit] = useState(draft);
  const { listings, saved } = data;
  const [message, notice] = useState('');
  const list = filterListings(listings, savedOnly, saved, zone);
  function save(id) {
    set((prev) => ({
      ...prev,
      saved: prev.saved.includes(id) ? prev.saved.filter((v) => v !== id) : [...prev.saved, id],
    }));
  }
  function create() {
    const listing = {
      ...form,
      name: form.name.trim(),
      detail: form.detail.trim(),
      price: parsePrice(form.price),
      id: String(Date.now()),
      art: 0,
      mine: true,
    };
    if (!listing.name || !listing.detail || !listing.price) return;
    set({ ...data, listings: [listing, ...listings] });
    edit(draft);
    filter('Todas');
    toggle(false);
    go('home');
  }
  async function share() {
    const message =
      item.name +
      ' · ' +
      money(item.price) +
      '\n' +
      item.detail +
      '\n' +
      item.zone +
      ', Ciudad de Guatemala';
    try {
      if (Platform.OS === 'web' && !navigator.share) {
        await navigator.clipboard.writeText(message);
        notice('Copiaste el anuncio.');
      } else await Share.share({ message });
    } catch {
      notice('Seleccioná los datos del anuncio para copiarlos.');
    }
  }
  function chips(selected, press, all) {
    return (
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 7 }}>
        {(all ? ['Todas', ...zones] : zones).map((z, i) => (
          <Button
            key={z}
            label={z}
            id={'zone-' + i}
            onPress={() => press(z)}
            style={[s.chip, selected === z && { backgroundColor: green }]}
          >
            <Text style={[s.title, { fontSize: 14, color: selected === z ? '#fff' : ink }]}>{z}</Text>
          </Button>
        ))}
      </ScrollView>
    );
  }
  function heart(x, i) {
    const on = saved.includes(x.id);
    return (
      <Button
        label={(on ? 'Quitar de guardados ' : 'Guardar ') + x.name}
        id={'heart-' + i}
        onPress={() => save(x.id)}
        style={s.heart}
      >
        <FontAwesome name={on ? 'heart' : 'heart-o'} size={19} color={on ? blush : ink} />
      </Button>
    );
  }
  const back = (
    <Button label="Volver" id="back" onPress={() => go('home')} style={{ alignSelf: 'flex-start' }}>
      <Icon name="arrow-left" />
      <Text style={s.title}>Volver</Text>
    </Button>
  );
  if (page === 'create')
    return (
      <ScrollView contentContainerStyle={s.form} keyboardShouldPersistTaps="handled">
        {back}
        <Text style={s.heading}>Nuevo anuncio</Text>
        <Field
          label="¿Qué vendés?"
          value={form.name}
          set={(name) => edit({ ...form, name })}
          placeholder="Mesa de madera"
        />
        <Field
          label="Precio en quetzales"
          number
          value={form.price}
          set={(price) => edit({ ...form, price })}
          placeholder="150"
        />
        <Field
          label="Estado del artículo"
          value={form.detail}
          set={(detail) => edit({ ...form, detail })}
          placeholder="Poco uso"
        />
        <Text style={s.title}>Zona de entrega</Text>
        {chips(form.zone, (zone) => edit({ ...form, zone }), false)}
        <Text style={s.note}>El anuncio queda en tu dispositivo. Podés compartirlo desde la ficha.</Text>
        <Button
          label="Crear anuncio"
          onPress={create}
          style={s.action}
          disabled={!form.name.trim() || !form.detail.trim() || !parsePrice(form.price)}
        >
          <Text style={s.white}>Crear anuncio</Text>
        </Button>
      </ScrollView>
    );
  if (page === 'detail')
    return (
      <ScrollView contentContainerStyle={s.form}>
        {back}
        <View style={{ borderRadius: 24, overflow: 'hidden' }}>
          <Art item={item} />
          {heart(item, 'detail')}
        </View>
        <View style={{ gap: 8 }}>
          <Text selectable style={s.heading}>
            {item.name}
          </Text>
          <Text selectable style={s.price}>
            {money(item.price)}
          </Text>
        </View>
        <View style={s.row}>
          <Icon name="map-pin" />
          <Text selectable style={s.title}>
            {item.zone}, Ciudad de Guatemala
          </Text>
        </View>
        <View style={s.row}>
          <Icon name="tag" />
          <Text selectable style={[s.title, { flex: 1 }]}>
            {item.detail}
          </Text>
        </View>
        <Text style={s.note}>
          {item.mine
            ? 'Tu anuncio solo está guardado en este dispositivo.'
            : 'Artículo de muestra. No hay una venta activa.'}
        </Text>
        <Button label="Compartir anuncio" style={s.action} onPress={share}>
          <Icon name="share" color="white" />
          <Text style={s.white}>Compartir anuncio</Text>
        </Button>
        {!!message && <Text style={s.note}>{message}</Text>}
      </ScrollView>
    );
  return (
    <>
      <View style={{ paddingHorizontal: 18, paddingTop: 12, gap: 16, paddingBottom: 12 }}>
        <View style={s.row}>
          <View style={s.mark}>
            <Icon name="repeat" color="#fff" size={20} />
          </View>
          <Text style={[s.heading, { flex: 1, letterSpacing: -1.6 }]}>Relevo</Text>
          <Button label="Vender" onPress={() => go('create')} style={s.sell}>
            <Icon name="plus" size={19} />
            <Text style={s.title}>Vender</Text>
          </Button>
        </View>
        <View style={s.row}>
          <Icon name="map-pin" color={green} size={16} />
          <Text style={{ fontSize: 15, fontWeight: '600', color: green }}>Ciudad de Guatemala</Text>
        </View>
        <View>{chips(zone, filter, true)}</View>
      </View>
      <ScrollView key={zone + savedOnly} contentContainerStyle={s.grid}>
        {!list.length && (
          <View style={{ paddingVertical: 20, gap: 9 }}>
            <Text style={s.title}>No hay artículos guardados aquí.</Text>
            <Text style={s.note}>Tocá el corazón de un artículo para encontrarlo después.</Text>
            <Button
              label="Ver todos"
              style={s.action}
              onPress={() => {
                filter('Todas');
                toggle(false);
              }}
            >
              <Text style={s.white}>Ver todos</Text>
            </Button>
          </View>
        )}
        {list.map((x, i) => (
          <View key={x.id} style={{ width: '48%' }}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={x.name}
              testID={'listing-' + i}
              onPress={() => {
                focus(x);
                notice('');
                go('detail');
              }}
              style={{ gap: 5 }}
            >
              <View style={{ borderRadius: 18, overflow: 'hidden' }}>
                <Art item={x} />
              </View>
              <Text style={[s.price, { marginTop: 4 }]}>{money(x.price)}</Text>
              <Text style={s.title} numberOfLines={2}>
                {x.name}
              </Text>
              <Text style={s.note} numberOfLines={1}>
                {x.zone} · {x.mine ? 'Mi anuncio' : x.detail}
              </Text>
            </Pressable>
            {heart(x, i)}
          </View>
        ))}
        {!!list.length && (
          <Text style={s.note}>
            Catálogo de muestra. Tus anuncios y favoritos se guardan en este dispositivo.
          </Text>
        )}
      </ScrollView>
      <View
        style={[
          s.row,
          { paddingHorizontal: 18, paddingVertical: 10, borderTopWidth: 1, borderColor: '#e3e8e4' },
        ]}
      >
        {[false, true].map((only) => (
          <Button
            key={String(only)}
            label={only ? 'Guardados' : 'Explorar'}
            id={only ? 'saved' : 'all'}
            style={{
              flex: 1,
              backgroundColor: savedOnly === only ? '#d6f0de' : paper,
              borderRadius: 25,
            }}
            onPress={() => {
              toggle(only);
              filter('Todas');
            }}
          >
            <Icon name={only ? 'heart' : 'compass'} size={19} color={only === savedOnly ? ink : muted} />
            <Text style={[s.title, { fontSize: 14, color: only === savedOnly ? ink : muted }]}>
              {only ? 'Guardados ' + saved.length : 'Explorar'}
            </Text>
          </Button>
        ))}
      </View>
    </>
  );
}
const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: paper },
  frame: { flex: 1, width: '100%', maxWidth: 580, alignSelf: 'center' },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    minWidth: 44,
    minHeight: 44,
  },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  title: { color: ink, fontSize: 16, fontWeight: '700', letterSpacing: -0.3 },
  note: { fontSize: 14, color: muted, lineHeight: 20 },
  form: { padding: 22, gap: 20, paddingBottom: 70 },
  input: {
    fontSize: 17,
    color: ink,
    backgroundColor: '#fff',
    padding: 15,
    borderColor: muted,
    borderWidth: 1,
    borderRadius: 13,
  },

  heading: { fontSize: 31, fontWeight: '900', letterSpacing: -1.1, color: ink },
  price: { fontSize: 21, color: ink, fontWeight: '800', letterSpacing: -0.6 },
  mark: {
    backgroundColor: green,
    width: 36,
    height: 36,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    transform: [{ rotate: '-10deg' }],
  },
  sell: { backgroundColor: '#c5ee9a', paddingHorizontal: 16, borderRadius: 30, gap: 4 },
  grid: {
    padding: 18,
    paddingTop: 4,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 24,
  },
  action: { backgroundColor: green, borderRadius: 28, minHeight: 56 },
  white: { fontWeight: '700', fontSize: 16, color: '#fff' },
  heart: { position: 'absolute', right: 6, top: 6, backgroundColor: '#fffffff0', borderRadius: 24 },
  chip: { backgroundColor: '#edf1ec', borderRadius: 30, paddingHorizontal: 15 },
});
