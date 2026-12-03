import { useState } from 'react';
import { FlatList, Keyboard, StyleSheet, Text, View } from 'react-native';
import { Body, Button, colors, EmptyState, GameCover, Input, Loading, Screen } from '../components/ui';
import { formatMoney } from '../lib/basket';
import { useBasket } from '../lib/BasketProvider';
import { searchGames } from '../lib/gameApi';

export default function SearchScreen() {
  const { games, ready, addGame } = useBasket();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  function updateQuery(text) {
    setQuery(text);
    setError('');
    setResults(null);
  }

  async function search() {
    const title = query.trim();
    if (!title || loading) return;
    Keyboard.dismiss();
    setLoading(true);
    setError('');
    setResults(null);
    try {
      setResults(await searchGames(title));
    } catch (error) {
      setError(error.message || 'Game search is unavailable. Try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <Screen title="Add Game">
      <View style={styles.searchBar}>
        <Input
          accessibilityLabel="Game title"
          placeholder="Search for a game"
          value={query}
          onChangeText={updateQuery}
          editable={!loading}
          returnKeyType="search"
          onSubmitEditing={search}
          maxLength={100}
          style={styles.searchInput}
        />
        <Button title="Search" onPress={search} disabled={!query.trim() || loading} />
      </View>
      <FlatList
        data={results ?? []}
        keyExtractor={game => game.id}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          error ? (
            <EmptyState title="Game search is unavailable" description={error}>
              <Button title="Retry" variant="secondary" onPress={search} />
            </EmptyState>
          ) : loading ? <Loading label="Searching for games" /> :
            results ? <EmptyState title="No matching games" description="Try a different title." /> : null
        }
        renderItem={({ item }) => {
          const saved = games.some(game => game.id === item.id);
          return (
            <View style={styles.row}>
              <GameCover source={item.cover} />
              <View style={styles.details}>
                <Text style={styles.title}>{item.title}</Text>
                <Body>{formatMoney(item.priceCents, 'USD')}</Body>
              </View>
              <Button title={saved ? 'Added' : 'Add'} label={`${saved ? 'Added' : 'Add'} ${item.title}`} variant="secondary" onPress={() => addGame(item)} disabled={!ready || saved} />
            </View>
          );
        }}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  searchBar: { flexDirection: 'row', alignItems: 'center', gap: 8, padding: 16 },
  searchInput: { flex: 1 },
  list: { paddingHorizontal: 16, paddingBottom: 24, gap: 8 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8, padding: 12, borderRadius: 8, backgroundColor: colors.panel },
  details: { flex: 1 },
  title: { color: colors.text, fontSize: 16, fontWeight: '600' },
});
