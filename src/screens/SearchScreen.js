import { useState } from 'react';
import { FlatList, Keyboard, StyleSheet, Text, View } from 'react-native';
import { Body, Button, colors, EmptyState, GameCover, Input, Loading, Screen } from '../components/ui';
import { formatMoney } from '../lib/basket';
import { useBasket } from '../lib/BasketProvider';
import { searchGames } from '../lib/gameApi';

export default function SearchScreen({ navigation }) {
  const { games, ready, addGame } = useBasket();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  function handleQueryChange(text) {
    setQuery(text);
    setError('');
    setResults(null);
  }

  async function handleSearch() {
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

  function renderSearchMessage() {
    if (error) {
      return (
        <EmptyState title="Game search is unavailable" description={error}>
          <Button title="Retry" variant="secondary" onPress={handleSearch} />
        </EmptyState>
      );
    }
    if (loading) return <Loading label="Searching for games" />;
    if (results) return <EmptyState title="No matching games" description="Try a different title." />;
    return null;
  }

  function renderGame({ item }) {
    const saved = games.some(game => game.id === item.id);
    const buttonTitle = saved ? 'Added' : 'Add';

    return (
      <View style={styles.row}>
        <GameCover source={item.cover} />
        <View style={styles.details}>
          <Text style={styles.title}>{item.title}</Text>
          <Body>{formatMoney(item.priceCents, 'USD')}</Body>
        </View>
        <Button title={buttonTitle} label={`${buttonTitle} ${item.title}`} variant="secondary" onPress={() => addGame(item)} disabled={!ready || saved} />
      </View>
    );
  }

  return (
    <Screen title="Add Game" onBack={() => navigation.goBack()}>
      <View style={styles.searchBar}>
        <Input
          accessibilityLabel="Game title"
          placeholder="Search for a game"
          value={query}
          onChangeText={handleQueryChange}
          editable={!loading}
          returnKeyType="search"
          onSubmitEditing={handleSearch}
          maxLength={100}
          style={styles.searchInput}
        />
        <Button title="Search" onPress={handleSearch} disabled={!query.trim() || loading} />
      </View>
      <FlatList
        data={results ?? []}
        keyExtractor={game => game.id}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.list}
        ListEmptyComponent={renderSearchMessage()}
        renderItem={renderGame}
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
