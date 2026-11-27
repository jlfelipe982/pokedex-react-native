import React, { useState, useEffect } from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import {
  Appbar,
  Card,
  Text,
  Chip,
  ActivityIndicator,
  Divider,
  Button,
} from 'react-native-paper';

export default function DetalhesScreen({ route, navigation }) {
  const { pokemon } = route.params;
  const [detalhes, setDetalhes] = useState(null);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    buscarDetalhes();
  }, []);

  const buscarDetalhes = async () => {
    try {
      const resposta = await fetch(pokemon.url);
      const json = await resposta.json();
      setDetalhes(json);
    } catch (erro) {
      console.error('Erro ao buscar detalhes:', erro);
    } finally {
      setCarregando(false);
    }
  };

  return (
    <View style={styles.container}>
      <Appbar.Header style={styles.header}>
        <Appbar.BackAction color="#ffffff" onPress={() => navigation.goBack()} />
        <Appbar.Content
          title={pokemon.nome.toUpperCase()}
          titleStyle={styles.tituloHeader}
        />
      </Appbar.Header>

      {carregando ? (
        <View style={styles.centralizado}>
          <ActivityIndicator animating={true} size="large" color="#dc2626" />
        </View>
      ) : (
        <ScrollView contentContainerStyle={styles.conteudo}>
          <Card style={styles.card}>
            <Card.Cover source={{ uri: pokemon.imagem }} style={styles.imagem} />
            <Card.Content>
              <Text variant="headlineMedium" style={styles.nome}>
                #{pokemon.id.padStart(3, '0')} - {pokemon.nome}
              </Text>

              <View style={styles.tiposContainer}>
                {detalhes?.types.map((t) => (
                  <Chip key={t.type.name} style={styles.chipTipo}>
                    {t.type.name.toUpperCase()}
                  </Chip>
                ))}
              </View>

              <Divider style={styles.divisor} />

              <Text variant="titleMedium">Características</Text>
              <Text style={styles.info}>Altura: {detalhes?.height / 10} m</Text>
              <Text style={styles.info}>Peso: {detalhes?.weight / 10} kg</Text>

              <Divider style={styles.divisor} />

              <Text variant="titleMedium" style={styles.subtitulo}>
                Estatísticas Base
              </Text>
              {detalhes?.stats.map((s) => (
                <Text key={s.stat.name} style={styles.info}>
                  {s.stat.name.toUpperCase()}: {s.base_stat}
                </Text>
              ))}
            </Card.Content>
          </Card>

          <Button
            mode="contained"
            icon="arrow-left"
            buttonColor="#dc2626"
            style={styles.botaoVoltar}
            onPress={() => navigation.goBack()}
          >
            Voltar para a Lista
          </Button>
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f3f4f6' },
  header: { backgroundColor: '#dc2626' },
  tituloHeader: { color: '#ffffff', fontWeight: 'bold' },
  centralizado: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  conteudo: { padding: 16 },
  card: { backgroundColor: '#ffffff', paddingBottom: 16 },
  imagem: { height: 240, resizeMode: 'contain', backgroundColor: '#f9fafb' },
  nome: {
    textAlign: 'center',
    fontWeight: 'bold',
    textTransform: 'capitalize',
    marginTop: 12,
  },
  tiposContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
    marginTop: 10,
  },
  chipTipo: { backgroundColor: '#fee2e2' },
  divisor: { marginVertical: 14 },
  subtitulo: { marginBottom: 6 },
  info: { fontSize: 15, marginVertical: 2, color: '#374151' },
  botaoVoltar: { marginTop: 16 },
});