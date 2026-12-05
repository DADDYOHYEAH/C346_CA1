import { useState } from 'react';
import { FlatList, Keyboard, Pressable, StyleSheet, Text, View } from 'react-native';
import { Body, Button, colors, EmptyState, GameCover, Heading, Input, Loading, Screen } from '../components/ui';
import { formatMoney, parseCents } from '../lib/basket';
import { useBasket } from '../lib/BasketProvider';

export default function BasketScreen({ navigation }) {
  const { games, budgetCents, ready, error, setBudget, retrySave } = useBasket();
  const [budgetInput, setBudgetInput] = useState(null);
  const budget = budgetInput ?? (budgetCents == null ? '' : (budgetCents / 100).toFixed(2));
  const invalidBudget = budget.trim() !== '' && parseCents(budget) == null;

  function handleBudgetChange(text) {
    setBudgetInput(text);
    const amount = parseCents(text);
    if (text.trim() === '' || amount != null) setBudget(amount);
  }

  function handleCalculate() {
    Keyboard.dismiss();
    navigation.navigate('Summary');
  }

  function renderGame({ item }) {
    return (
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Edit ${item.title}`}
        onPress={() => navigation.navigate('EditGame', { id: item.id })}
        style={({ pressed }) => [styles.row, pressed && styles.pressed]}
      >
        <GameCover source={item.cover} />
        <View style={styles.details}>
          <Text style={styles.label}>{item.title}</Text>
          <Body>{formatMoney(item.priceCents, 'USD')} · {item.priority}</Body>
        </View>
      </Pressable>
    );
  }

  function renderEmptyBasket() {
    if (ready) return <EmptyState title="Your basket is empty" description="Search for a PC game to add it." />;
    if (error) return null;
    return <Loading label="Loading basket" />;
  }

  return (
    <Screen title="Game Basket">
      <View style={styles.top}>
        <Heading>My Basket</Heading>
        <Button title="Add Game" variant="secondary" onPress={() => navigation.navigate('AddGame')} disabled={!ready} />
      </View>
      <FlatList
        style={styles.games}
        data={games}
        keyExtractor={game => game.id}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.list}
        ListHeaderComponent={error ? (
          <View style={styles.errorBox}>
            <Body style={styles.error}>{error}</Body>
            {ready ? <Button title="Retry Save" variant="secondary" onPress={retrySave} /> : null}
          </View>
        ) : null}
        ListEmptyComponent={renderEmptyBasket()}
        renderItem={renderGame}
      />
      <View style={styles.footer}>
        <View style={styles.budgetRow}>
          <Text style={styles.label}>Budget (S$)</Text>
          <Input
            accessibilityLabel="Budget (S$)"
            value={budget}
            onChangeText={handleBudgetChange}
            placeholder="Optional"
            inputMode="decimal"
            returnKeyType="done"
            editable={ready}
            style={styles.budgetInput}
          />
        </View>
        {invalidBudget ? <Body style={styles.error}>Enter zero or more, with up to two decimal places.</Body> : null}
        <Button title="Calculate Total" onPress={handleCalculate} disabled={!ready || invalidBudget} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  top: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12, padding: 16 },
  games: { flex: 1 },
  list: { paddingHorizontal: 16, paddingBottom: 12, gap: 8 },
  errorBox: { gap: 8, paddingVertical: 8 },
  footer: { padding: 16, gap: 8, borderTopWidth: 1, borderColor: colors.border, backgroundColor: colors.panel },
  budgetRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  budgetInput: { flex: 1, backgroundColor: colors.background },
  label: { color: colors.text, fontSize: 16, fontWeight: '600' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, borderRadius: 8, backgroundColor: colors.panel },
  details: { flex: 1 },
  pressed: { backgroundColor: colors.raised },
  error: { color: colors.danger },
});
