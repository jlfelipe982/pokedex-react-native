import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  Image,
  ActivityIndicator,
  SafeAreaView,
  StatusBar,
} from 'react-native';

export default function App() {
  const [pokemons, setPokemons] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    buscarPokemons();
  }, []);

  const buscarPokemons = async () => {
    try {
      const resposta = await fetch('https://pokeapi.co/api/v2/pokemon?limit=20');

      if (!resposta.ok) {
        throw new Error('Falha ao conectar com a PokéAPI.');
      }

      const json = await resposta.json();

      // Extrai o ID da URL de cada Pokémon para montar o link da imagem oficial
      const listaFormatada = json.results.map((item) => {
        const partesUrl = item.url.split('/').filter(Boolean);
        const id = partesUrl[partesUrl.length - 1];

        return {
          id,
          nome: item.name,
          imagem: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`,
        };
      });

      setPokemons(listaFormatada);
    } catch (error) {
      setErro(error.message);
    } finally {
      setCarregando(false);
    }
  };

  const renderizarPokemon = ({ item }) => (
    <View style={styles.card}>
      <Image source={{ uri: item.imagem }} style={styles.imagem} />
      <View style={styles.infoContainer}>
        <Text style={styles.numero}>#{item.id.padStart(3, '0')}</Text>
        <Text style={styles.nome}>{item.nome}</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <View style={styles.header}>
        <Text style={styles.titulo}>Pokédex (PokéAPI)</Text>
      </View>

      {carregando ? (
        <View style={styles.centralizado}>
          <ActivityIndicator size="large" color="#ff0505" />
          <Text style={styles.textoCarregando}>Carregando Pokémon...</Text>
        </View>
      ) : erro ? (
        <View style={styles.centralizado}>
          <Text style={styles.textoErro}>Erro: {erro}</Text>
        </View>
      ) : (
        <FlatList
          data={pokemons}
          keyExtractor={(item) => item.id}
          renderItem={renderizarPokemon}
          contentContainerStyle={styles.lista}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#064a77',
  },
  header: {
    padding: 20,
    backgroundColor: '#00a5a5',
    alignItems: 'center',
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  centralizado: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  textoCarregando: {
    marginTop: 10,
    fontSize: 16,
    color: '#4b5563',
  },
  textoErro: {
    fontSize: 16,
    color: '#dc2626',
    textAlign: 'center',
  },
  lista: {
    padding: 16,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#e4e4e4',
    padding: 12,
    borderRadius: 10,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    elevation: 2,
  },
  imagem: {
    width: 72,
    height: 72,
    marginRight: 16,
  },
  infoContainer: {
    flex: 1,
  },
  numero: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#6b7280',
  },
  nome: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
    textTransform: 'capitalize',
    marginTop: 2,
  },
});