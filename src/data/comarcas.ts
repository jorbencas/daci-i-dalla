import type { Comarca } from './types';

export const comarcas: Comarca[] = [
  // Castelló
  { slug: 'plana-alta', name: 'Plana Alta', province: 'castello', scene: 'plain', description: { ca: 'Terra de taronges i hortes entre la Serra d\'Espadà i la mar.', es: 'Tierra de naranjos y huertas entre la Serra d\'Espadà y el mar.' } },
  { slug: 'plana-baixa', name: 'Plana Baixa', province: 'castello', scene: 'orchard', description: { ca: 'L\'horta de la Plana, amb Vila-real i Onda al centre.', es: 'La huerta de la Plana, con Vila-real y Onda en el centro.' } },
  { slug: 'baix-maestrat', name: 'Baix Maestrat', province: 'castello', scene: 'coast', description: { ca: 'Costa mediterrània, pesca i muralla a Peníscola.', es: 'Costa mediterránea, pesca y muralla en Peñíscola.' } },
  { slug: 'alt-maestrat', name: 'Alt Maestrat', province: 'castello', scene: 'mountain', description: { ca: 'Pobles de pedra i serres a l\'interior de la província.', es: 'Pueblos de piedra y sierras en el interior de la provincia.' } },
  { slug: 'els-ports', name: 'Els Ports', province: 'castello', scene: 'mountain', description: { ca: 'La Morella, capital de muntanya i de tradició.', es: 'Morella, capital de montaña y de tradición.' } },
  { slug: 'alt-mijares', name: 'Alt Mijares', province: 'castello', scene: 'mountain', description: { ca: 'Valls verdes on el Mijares fa camí cap a la mar.', es: 'Valles verdes donde el Mijares hace camino hacia el mar.' } },
  { slug: 'alt-palancia', name: 'Alt Palància', province: 'castello', scene: 'mountain', description: { ca: 'Segorbe i les valls del Palància, portell de la Plana.', es: 'Segorbe y los valles del Palància, portal de la Plana.' } },
  // València
  { slug: 'valencia-ciutat', name: 'València', province: 'valencia', scene: 'town', description: { ca: 'La capital, amb el seu parlament viu i mercats plens.', es: 'La capital, con su parlamento vivo y mercados llenos.' } },
  { slug: 'horta-nord', name: 'Horta Nord', province: 'valencia', scene: 'orchard', description: { ca: 'Pobles de l\'horta que envolten la capital.', es: 'Pueblos de la huerta que rodean la capital.' } },
  { slug: 'horta-oest', name: 'Horta Oest', province: 'valencia', scene: 'orchard', description: { ca: 'Torrent, Burjassot i Manises, veïns de pedra i foc.', es: 'Torrent, Burjassot y Manises, vecinos de piedra y fuego.' } },
  { slug: 'horta-sud', name: 'Horta Sud', province: 'valencia', scene: 'orchard', description: { ca: 'Albufera, arròs i camins de terra entre els pobles.', es: 'Albufera, arroz y caminos de tierra entre los pueblos.' } },
  { slug: 'camp-de-turia', name: 'Camp de Túria', province: 'valencia', scene: 'plain', description: { ca: 'Llíria i el curs alt del Túria, terra de cants i horta.', es: 'Llíria y el curso alto del Túria, tierra de cantos y huerta.' } },
  { slug: 'camp-de-morvedre', name: 'Camp de Morvedre', province: 'valencia', scene: 'town', description: { ca: 'Sagunt, memòria romana i muralles al peu del mar.', es: 'Sagunto, memoria romana y murallas al pie del mar.' } },
  { slug: 'ribera-alta', name: 'Ribera Alta', province: 'valencia', scene: 'orchard', description: { ca: 'Alzira i l\'Albufera de Cúllera, taronja i arrossos.', es: 'Alzira y la Albufera de Cullera, naranja y arroces.' } },
  { slug: 'ribera-baixa', name: 'Ribera Baixa', province: 'valencia', scene: 'orchard', description: { ca: 'Sueca, Cullera i els arrossars de la ribera.', es: 'Sueca, Cullera y los arrozales de la ribera.' } },
  { slug: 'la-safor', name: 'La Safor', province: 'valencia', scene: 'coast', description: { ca: 'Gandia i Oliva, mar, mont i Hortes Baixes.', es: 'Gandía y Oliva, mar, monte y Hortas Bajas.' } },
  { slug: 'marina-alta', name: 'Marina Alta', province: 'valencia', scene: 'coast', description: { ca: 'Dénia, Xàbia i valls de taronger a la costa.', es: 'Dénia, Xàbia y valles de naranjo en la costa.' } },
  { slug: 'la-costera', name: 'La Costera', province: 'valencia', scene: 'town', description: { ca: 'Xàtiva, capital de la costera i de la tinta.', es: 'Xàtiva, capital de la Costera y de la tinta.' } },
  { slug: 'canal-de-navarres', name: 'La Canal de Navarrés', province: 'valencia', scene: 'mountain', description: { ca: 'Enguera i Anna, canals d\'aigua entre serres.', es: 'Enguera y Anna, canales de agua entre sierras.' } },
  { slug: 'los-serranos', name: 'Els Serrans', province: 'valencia', scene: 'mountain', description: { ca: 'Chelva i els barrancs de l\'interior valencià.', es: 'Chelva y los barrancos del interior valenciano.' } },
  { slug: 'vall-dalbaida', name: 'La Vall d\'Albaida', province: 'valencia', scene: 'town', description: { ca: 'Ontinyent i Bocairent, indústria i muntanya.', es: 'Ontinyent y Bocairent, industria y montaña.' } },
  { slug: 'plana-de-utienrequena', name: 'Plana de Utiel-Requena', province: 'valencia', scene: 'plain', description: { ca: 'Vinya, cereals i pedra blanca a l\'interior.', es: 'Viña, cereales y piedra blanca en el interior.' } },
  { slug: 'valle-de-cofrentes', name: 'La Vall de Cofrentes', province: 'valencia', scene: 'mountain', description: { ca: 'Cofrents i Ayora, aigua termal i serres.', es: 'Cofrentes y Ayora, agua termal y sierras.' } },
  // Alacant
  { slug: 'alacant-ciutat', name: 'Alacant', province: 'alacant', scene: 'coast', description: { ca: 'La capital alacantina, marina i de mercats.', es: 'La capital alicantina, marítima y de mercados.' } },
  { slug: 'alcoi', name: 'Alcoi', province: 'alacant', scene: 'mountain', description: { ca: 'Alcoi i les valls del Serpis, festes i indústria.', es: 'Alcoy y los valles del Serpis, fiestas y industria.' } },
  { slug: 'vinalopo-mitja', name: 'El Vinalopó Mitjà', province: 'alacant', scene: 'plain', description: { ca: 'Elda, Petrer i Villena, calçat i cereal.', es: 'Elda, Petrer y Villena, calzado y cereal.' } },
  { slug: 'elx', name: 'Elx', province: 'alacant', scene: 'orchard', description: { ca: 'El palmerar i les festes dels misteris.', es: 'El palmerar y las fiestas de los misterios.' } },
  { slug: 'la-vega-baixa', name: 'La Vega Baixa del Segura', province: 'alacant', scene: 'plain', description: { ca: 'Orihuela i Torrevieja, sal, hort i vega.', es: 'Orihuela y Torrevieja, sal, huerta y vega.' } },
  { slug: 'marina-baixa', name: 'Marina Baixa', province: 'alacant', scene: 'coast', description: { ca: 'Benidorm, Altea i valls que baixen al mar.', es: 'Benidorm, Altea y valles que bajan al mar.' } },
  { slug: 'el-comtat', name: 'El Comtat', province: 'alacant', scene: 'mountain', description: { ca: 'Agres i la vall del Serpis, pedra i neules.', es: 'Agres y el valle del Serpis, piedra y neules.' } },
];

export const getComarca = (slug: string) => comarcas.find((c) => c.slug === slug);
