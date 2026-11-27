import React, { useState, useEffect } from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import {
  Appbar,
  Card,
  Text,
  ActivityIndicator,
  IconButton,
  Chip,
} from 'react-native-paper';
import AsyncStorage from '@react-native-async-storage/async-storage';

const CHAVE_FAVORITOS = '@pokedex_favoritos';

export default function HomeScreen({ navigation }) {
  const [pokemons, setPokemons] = useState([]);
  const [favoritos, setFavoritos] = useState([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    carregarDados();
  }, []);

  const carregarDados = async () => {
    try {
      const salvos = await AsyncStorage.getItem(CHAVE_FAVORITOS);
      if (salvos) {
        setFavoritos(JSON.parse(salvos));
      }

      const resposta = await fetch('https://pokeapi.co/api/v2/pokemon?limit=20');
      const json = await resposta.json();

      const listaFormatada = json.results.map((item) => {
        const partes = item.url.split('/').filter(Boolean);
        const id = partes[partes.length - 1];
        return {
          id,
          nome: item.name,
          url: item.url,
          imagem: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`,
        };
      });

      setPokemons(listaFormatada);
    } catch (erro) {
      console.error('Erro ao carregar dados:', erro);
    } finally {
      setCarregando(false);
    }
  };

  const alternarFavorito = async (id) => {
    try {
      const novaLista = favoritos.includes(id)
        ? favoritos.filter((favId) => favId !== id)
        : [...favoritos, id];

      setFavoritos(novaLista);
      await AsyncStorage.setItem(CHAVE_FAVORITOS, JSON.stringify(novaLista));
    } catch (erro) {
      console.error('Erro ao guardar favorito:', erro);
    }
  };

  const renderizarItem = ({ item }) => {
    const ehFavorito = favoritos.includes(item.id);

    return (
      <Card
        style={styles.card}
        mode="elevated"
        onPress={() => navigation.navigate('Detalhes', { pokemon: item })}
      >
        <Card.Title
          title={item.nome.toUpperCase()}
          subtitle={`#${item.id.padStart(3, '0')}`}
          titleStyle={styles.tituloCard}
          subtitleStyle={styles.subtituloCard}
          left={() => (
            <Card.Cover source={{ uri: item.imagem }} style={styles.avatar} />
          )}
          right={() => (
            <IconButton
              icon={ehFavorito ? 'heart' : 'heart-outline'}
              iconColor={ehFavorito ? '#dc2626' : '#6b7280'}
              size={26}
              onPress={() => alternarFavorito(item.id)}
            />
          )}
        />
      </Card>
    );
  };

  return (
    <View style={styles.container}>
      <Appbar.Header style={styles.header}>
        <Appbar.Content title="Pokédex" titleStyle={styles.tituloHeader} />
        <Chip
          icon="heart"
          style={styles.chipFavoritos}
          textStyle={styles.textoChip}
        >
          {favoritos.length} favoritos
        </Chip>
      </Appbar.Header>

      {carregando ? (
        <View style={styles.centralizado}>
          <ActivityIndicator animating={true} size="large" color="#dc2626" />
          <Text style={styles.textoCarregando}>A carregar Pokémon...</Text>
        </View>
      ) : (
        <FlatList
          data={pokemons}
          keyExtractor={(item) => item.id}
          renderItem={renderizarItem}
          contentContainerStyle={styles.lista}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f3f4f6' },
  header: { backgroundColor: '#dc2626', paddingRight: 12 },
  tituloHeader: { color: '#ffffff', fontWeight: 'bold' },
  chipFavoritos: { backgroundColor: '#ffffff' },
  textoChip: { color: '#111827', fontWeight: 'bold' },
  centralizado: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  textoCarregando: { marginTop: 12, color: '#111827' },
  lista: { padding: 12 },
  card: { marginBottom: 10, backgroundColor: '#ffffff' },
  tituloCard: { color: '#111827', fontWeight: 'bold', fontSize: 16 },
  subtituloCard: { color: '#4b5563', fontSize: 13 },
  avatar: { width: 48, height: 48, backgroundColor: 'transparent' },
});