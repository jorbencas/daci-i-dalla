import type { Municipio } from './types';

export const municipios: Municipio[] = [
  // — Castelló —
  { slug: 'castello-de-la-plana', name: 'Castelló de la Plana', province: 'castello', comarca: 'plana-alta', lat: 39.986, lng: -0.037, description: { ca: 'Capital de la província, entre la Serra d\'Espadà i la platja.', es: 'Capital de la provincia, entre la Serra d\'Espadà y la playa.' } },
  { slug: 'vila-real', name: 'Vila-real', province: 'castello', comarca: 'plana-baixa', lat: 39.938, lng: -0.2, description: { ca: 'Ciutat de la ceràmica i de l\'horta de la Plana.', es: 'Ciudad de la cerámica y de la huerta de la Plana.' } },
  { slug: 'burriana', name: 'Burriana', traditional: 'Borriana', province: 'castello', comarca: 'plana-baixa', lat: 39.87, lng: -0.083, description: { ca: 'Poble de mar, de festes i de taronges.', es: 'Pueblo de mar, de fiestas y de naranjas.' } },
  { slug: 'benicassim', name: 'Benicàssim', province: 'castello', comarca: 'plana-alta', lat: 40.05, lng: -0.065, description: { ca: 'Costa, músiques i jardins al cap del dia.', es: 'Costa, músicas y jardines al cap del día.' } },
  { slug: 'onda', name: 'Onda', province: 'castello', comarca: 'plana-baixa', lat: 39.966, lng: -0.266, description: { ca: 'Capital de la ceràmica i del castell a la muntanya.', es: 'Capital de la cerámica y del castillo en la montaña.' } },
  { slug: 'morella', name: 'Morella', province: 'castello', comarca: 'els-ports', lat: 40.619, lng: -0.1, description: { ca: 'Vila emmurallada dels Ports, neu i llegendes.', es: 'Villa amurallada de Els Ports, nieve y leyendas.' } },
  { slug: 'vinaros', name: 'Vinaròs', province: 'castello', comarca: 'baix-maestrat', lat: 40.47, lng: 0.474, description: { ca: 'Ciutat de la cuina marinera i del Maestrat.', es: 'Ciudad de la cocina marinera y del Maestrazgo.' } },
  { slug: 'benicarlo', name: 'Benicarló', province: 'castello', comarca: 'baix-maestrat', lat: 40.416, lng: 0.383, description: { ca: 'Port de mar, art i festes de Santa Maria.', es: 'Puerto de mar, arte y fiestas de Santa María.' } },
  { slug: 'peniscola', name: 'Peníscola', province: 'castello', comarca: 'baix-maestrat', lat: 40.359, lng: 0.406, description: { ca: 'La ciutat al mar amb el castell del Papa Luna.', es: 'La ciudad en el mar con el castillo del Papa Luna.' } },
  { slug: 'segorbe', name: 'Segorbe', province: 'castello', comarca: 'alt-palancia', lat: 39.85, lng: -0.49, description: { ca: 'Portell de la Plana, aigües i palmeres.', es: 'Portal de la Plana, aguas y palmeras.' } },
  { slug: 'llucena', name: 'Llucena', traditional: 'Lucena del Cid', province: 'castello', comarca: 'alt-mijares', lat: 40.135, lng: -0.28, description: { ca: 'Vila de l\'Alt Mijares, pedra i pins.', es: 'Villa del Alt Mijares, piedra y pinos.' } },
  // — València —
  { slug: 'valencia', name: 'València', traditional: 'Valencia', province: 'valencia', comarca: 'valencia-ciutat', lat: 39.4699, lng: -0.3763, description: { ca: 'Capital del País Valencià, llum, mercats i paraules.', es: 'Capital del País Valenciano, luz, mercados y palabras.' } },
  { slug: 'xativa', name: 'Xàtiva', traditional: 'Játiva', province: 'valencia', comarca: 'la-costera', lat: 38.994, lng: -0.521, description: { ca: 'Ciutat dels papes i de la tinta negra.', es: 'Ciudad de los papas y de la tinta negra.' } },
  { slug: 'ontinyent', name: 'Ontinyent', province: 'valencia', comarca: 'vall-dalbaida', lat: 38.822, lng: -0.606, description: { ca: 'Capital de la Vall d\'Albaida, indústria i muntanya.', es: 'Capital de la Vall d\'Albaida, industria y montaña.' } },
  { slug: 'gandia', name: 'Gandia', province: 'valencia', comarca: 'la-safor', lat: 38.967, lng: -0.182, description: { ca: 'Ciutat de mar, ducat i platja de l\'or.', es: 'Ciudad de mar, ducado y playa de oro.' } },
  { slug: 'denia', name: 'Dénia', province: 'valencia', comarca: 'marina-alta', lat: 38.84, lng: 0.105, description: { ca: 'Port, castell i cuina de la Marina.', es: 'Puerto, castillo y cocina de la Marina.' } },
  { slug: 'xabia', name: 'Xàbia', traditional: 'Jávea', province: 'valencia', comarca: 'marina-alta', lat: 38.789, lng: 0.193, description: { ca: 'Cala, cap i festes de l\'aigüeta.', es: 'Cala, cabo y fiestas de la Acequia.' } },
  { slug: 'oliva', name: 'Oliva', province: 'valencia', comarca: 'la-safor', lat: 38.919, lng: -0.122, description: { ca: 'Vila de la Safor, mar i monts de l\'interior.', es: 'Villa de la Safor, mar y montes del interior.' } },
  { slug: 'alzira', name: 'Alzira', province: 'valencia', comarca: 'ribera-alta', lat: 39.146, lng: -0.448, description: { ca: 'Ciutat de la Ribera, flors i sucre.', es: 'Ciudad de la Ribera, flores y azúcar.' } },
  { slug: 'carcaixent', name: 'Carcaixent', province: 'valencia', comarca: 'ribera-alta', lat: 39.072, lng: -0.451, description: { ca: 'Cor de la Ribera, taronges i festes.', es: 'Corazón de la Ribera, naranjas y fiestas.' } },
  { slug: 'sueca', name: 'Sueca', province: 'valencia', comarca: 'ribera-baixa', lat: 39.202, lng: -0.308, description: { ca: 'Terra d\'arròs, musicals i pantans.', es: 'Tierra de arroz, musicales y embalses.' } },
  { slug: 'cullera', name: 'Cullera', province: 'valencia', comarca: 'ribera-baixa', lat: 39.165, lng: -0.252, description: { ca: 'Turó, castell i platges de la ribera.', es: 'Cerro, castillo y playas de la ribera.' } },
  { slug: 'sagunt', name: 'Sagunt', traditional: 'Sagunto', province: 'valencia', comarca: 'camp-de-morvedre', lat: 39.679, lng: -0.278, description: { ca: 'Teatre romà i castell sobre la mar.', es: 'Teatro romano y castillo sobre el mar.' } },
  { slug: 'lliria', name: 'Llíria', province: 'valencia', comarca: 'camp-de-turia', lat: 39.625, lng: -0.596, description: { ca: 'Ciutat de la música i de les termes romanes.', es: 'Ciudad de la música y de las termas romanas.' } },
  { slug: 'paterna', name: 'Paterna', province: 'valencia', comarca: 'horta-oest', lat: 39.5, lng: -0.439, description: { ca: 'Horta vella, ceràmica i torre dels pares.', es: 'Huerta vieja, cerámica y torre de los padres.' } },
  { slug: 'burjassot', name: 'Burjassot', province: 'valencia', comarca: 'horta-oest', lat: 39.505, lng: -0.421, description: { ca: 'Veï de València, universitat i festes.', es: 'Vecino de Valencia, universidad y fiestas.' } },
  { slug: 'manises', name: 'Manises', province: 'valencia', comarca: 'horta-oest', lat: 39.486, lng: -0.452, description: { ca: 'Ciutat de la ceràmica i de les almorrites.', es: 'Ciudad de la cerámica y de las almorrizas.' } },
  { slug: 'torrent', name: 'Torrent', province: 'valencia', comarca: 'horta-sud', lat: 39.433, lng: -0.469, description: { ca: 'Ciutat de l\'Horta Sud, setmana santa i mercat.', es: 'Ciudad del Horta Sud, semana santa y mercado.' } },
  { slug: 'silla', name: 'Silla', province: 'valencia', comarca: 'horta-sud', lat: 39.366, lng: -0.412, description: { ca: 'Poble de trens, hort i camins de terra.', es: 'Pueblo de trenes, huerta y caminos de tierra.' } },
  { slug: 'requena', name: 'Requena', province: 'valencia', comarca: 'plana-de-utienrequena', lat: 39.488, lng: -1.1, description: { ca: 'Ciutat de la vinya, caves i pedra blanca.', es: 'Ciudad de la vid, bodegas y piedra blanca.' } },
  { slug: 'utiel', name: 'Utiel', province: 'valencia', comarca: 'plana-de-utienrequena', lat: 39.567, lng: -1.205, description: { ca: 'Terra de vi i cereal a l\'interior.', es: 'Tierra de vino y cereal en el interior.' } },
  { slug: 'cofrents', name: 'Cofrents', traditional: 'Cofrentes', province: 'valencia', comarca: 'valle-de-cofrentes', lat: 39.233, lng: -1.066, description: { ca: 'Aigües termals i el combat de moros i cristians.', es: 'Aguas termales y el combat de moros y cristianos.' } },
  { slug: 'ayora', name: 'Ayora', province: 'valencia', comarca: 'valle-de-cofrentes', lat: 39.05, lng: -1.066, description: { ca: 'Castell, valls i festes de moros i cristians.', es: 'Castillo, valles y fiestas de moros y cristianos.' } },
  { slug: 'albaida', name: 'Albaida', province: 'valencia', comarca: 'vall-dalbaida', lat: 38.839, lng: -0.521, description: { ca: 'Palau i vall, on els gegants ballen.', es: 'Palacio y valle, donde los gigantes bailan.' } },
  { slug: 'bocairent', name: 'Bocairent', province: 'valencia', comarca: 'vall-dalbaida', lat: 38.883, lng: -0.617, description: { ca: 'Vila de coves, pedra i neules.', es: 'Villa de cuevas, piedra y neules.' } },
  { slug: 'canals', name: 'Canals', province: 'valencia', comarca: 'la-costera', lat: 38.955, lng: -0.572, description: { ca: 'Poble de la Costera, trens i torres.', es: 'Pueblo de la Costera, trenes y torres.' } },
  { slug: 'alberic', name: 'Alberic', province: 'valencia', comarca: 'ribera-alta', lat: 39.117, lng: -0.479, description: { ca: 'Trinquet de la Ribera i festes de moros.', es: 'Trinquet de la Ribera y fiestas de moros.' } },
  // — Alacant —
  { slug: 'alacant', name: 'Alacant', traditional: 'Alicante', province: 'alacant', comarca: 'alacant-ciutat', lat: 38.345, lng: -0.481, description: { ca: 'Ciutat de la llum, del castell i de la foguera.', es: 'Ciudad de la luz, del castillo y de la hoguera.' } },
  { slug: 'elx', name: 'Elx', traditional: 'Elche', province: 'alacant', comarca: 'elx', lat: 38.267, lng: -0.699, description: { ca: 'Palmerar, misteris i la major palmera del món.', es: 'Palmeral, misterios y la mayor palmera del mundo.' } },
  { slug: 'orihuela', name: 'Orihuela', province: 'alacant', comarca: 'la-vega-baixa', lat: 38.085, lng: -0.95, description: { ca: 'Ciutat de la vega, catedral i sínia.', es: 'Ciudad de la vega, catedral y sínia.' } },
  { slug: 'torrevieja', name: 'Torrevieja', province: 'alacant', comarca: 'la-vega-baixa', lat: 37.977, lng: -0.683, description: { ca: 'Ciutat de la sal i dels llacs rosats.', es: 'Ciudad de la sal y de las lagunas rosadas.' } },
  { slug: 'benidorm', name: 'Benidorm', province: 'alacant', comarca: 'marina-baixa', lat: 38.538, lng: -0.131, description: { ca: 'Ciutat de platges, torres i festes.', es: 'Ciudad de playas, torres y fiestas.' } },
  { slug: 'altea', name: 'Altea', province: 'alacant', comarca: 'marina-baixa', lat: 38.603, lng: -0.051, description: { ca: 'Vila blanca, cúpula i pinars al mar.', es: 'Villa blanca, cúpula y pinares al mar.' } },
  { slug: 'calp', name: 'Calp', traditional: 'Calpe', province: 'alacant', comarca: 'marina-baixa', lat: 38.648, lng: 0.045, description: { ca: 'El Penyal i les salines davant del mar.', es: 'El Peñal y las salinas frente al mar.' } },
  { slug: 'villena', name: 'Villena', province: 'alacant', comarca: 'vinalopo-mitja', lat: 38.633, lng: -0.867, description: { ca: 'Castell de la Atalaya i tesoro del argar.', es: 'Castillo de la Atalaya y tesoro del argar.' } },
  { slug: 'elda', name: 'Elda', province: 'alacant', comarca: 'vinalopo-mitja', lat: 38.478, lng: -0.796, description: { ca: 'Ciutat del calçat i dels reis d\'Orient.', es: 'Ciudad del calzado y de los Reyes de Oriente.' } },
  { slug: 'petrer', name: 'Petrer', province: 'alacant', comarca: 'vinalopo-mitja', lat: 38.483, lng: -0.767, description: { ca: 'Veï d\'Elda, festes i fira del calçat.', es: 'Vecino de Elda, fiestas y feria del calzado.' } },
  { slug: 'santa-pola', name: 'Santa Pola', province: 'alacant', comarca: 'vinalopo-mitja', lat: 38.191, lng: -0.611, description: { ca: 'Port, salines i torre del castell.', es: 'Puerto, salinas y torre del castillo.' } },
  { slug: 'guardamar', name: 'Guardamar del Segura', province: 'alacant', comarca: 'la-vega-baixa', lat: 38.093, lng: -0.658, description: { ca: 'Dunes, pinar i el riu Segura al mar.', es: 'Dunas, pinar y el río Segura al mar.' } },
  { slug: 'almoradi', name: 'Almoradí', province: 'alacant', comarca: 'la-vega-baixa', lat: 38.053, lng: -0.792, description: { ca: 'Cor de la vega, tomàquets i mercat.', es: 'Corazón de la vega, tomates y mercado.' } },
  { slug: 'alcoi', name: 'Alcoi', traditional: 'Alcoy', province: 'alacant', comarca: 'alcoi', lat: 38.694, lng: -0.476, description: { ca: 'Ciutat de moros i cristians, papes i serres.', es: 'Ciudad de moros y cristianos, papas y sierras.' } },
  { slug: 'cocentaina', name: 'Cocentaina', province: 'alacant', comarca: 'alcoi', lat: 38.744, lng: -0.439, description: { ca: 'Palau comtal i fira centenària.', es: 'Palacio condal y feria centenaria.' } },
  { slug: 'ibi', name: 'Ibi', province: 'alacant', comarca: 'vinalopo-mitja', lat: 38.625, lng: -0.572, description: { ca: 'Ciutat dels dolços i dels ninots.', es: 'Ciudad de los dulces y de los muñecos.' } },
  { slug: 'castalla', name: 'Castalla', province: 'alacant', comarca: 'vinalopo-mitja', lat: 38.594, lng: -0.672, description: { ca: 'Castell alt i vall de garrofers.', es: 'Castillo alto y valle de garroferos.' } },
  { slug: 'villajoyosa', name: 'La Vila Joiosa', traditional: 'Villajoyosa', province: 'alacant', comarca: 'marina-baixa', lat: 38.505, lng: -0.233, description: { ca: 'Vila de casals de colors i xocolata.', es: 'Villa de casas de colores y chocolate.' } },
  { slug: 'agres', name: 'Agres', province: 'alacant', comarca: 'el-comtat', lat: 38.776, lng: -0.516, description: { ca: 'Ermita i muntanya al Serpis amunt.', es: 'Ermita y montaña arriba por el Serpis.' } },
];

export const getMunicipio = (slug: string) => municipios.find((m) => m.slug === slug);

export const municipiosByComarca = (comarca: string) => municipios.filter((m) => m.comarca === comarca);

export const municipiosByProvince = (province: string) => municipios.filter((m) => m.province === province);
