import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Body, Button, colors, Loading, Screen } from '../components/ui';
import { formatMoney, summarizeBasket, USD_TO_SGD_RATE } from '../lib/basket';
import { useBasket } from '../lib/BasketProvider';

export default function SummaryScreen({ navigation }) {
  const { games, budgetCents, ready, error } = useBasket();
  const [mustBuyOnly, setMustBuyOnly] = useState(false);
  const { count, usdCents, sgdCents, budgetDifference } = summarizeBasket(games, mustBuyOnly, budgetCents);

  let budgetResult = 'Exactly on budget';
  if (budgetDifference > 0) budgetResult = `${formatMoney(budgetDifference, 'SGD')} left`;
  if (budgetDifference < 0) budgetResult = `${formatMoney(-budgetDifference, 'SGD')} over budget`;

  function handleBack() {
    navigation.goBack();
  }

  if (!ready) {
    return (
      <Screen title="Summary" onBack={handleBack} scroll>
        {error ? <Body>{error}</Body> : <Loading label="Loading basket" />}
      </Screen>
    );
  }

  return (
    <Screen title="Summary" onBack={handleBack} scroll>
      <View style={styles.card}>
        <Text accessibilityRole="header" style={styles.label}>Estimated SGD total</Text>
        <Text accessibilityLiveRegion="polite" style={styles.estimate}>{formatMoney(sgdCents, 'SGD')}</Text>
        <Body>{budgetCents == null ? 'Add a budget in My Basket to compare.' : `Budget: ${formatMoney(budgetCents, 'SGD')}`}</Body>
        {budgetDifference != null && (
          <Text accessibilityLiveRegion="polite" style={[styles.label, budgetDifference < 0 && styles.overBudget]}>{budgetResult}</Text>
        )}
        <Body>Saved USD total: {formatMoney(usdCents, 'USD')}</Body>
        <Body>Fixed rate: US$1 = S${USD_TO_SGD_RATE.toFixed(2)}</Body>
      </View>
      <Body>{count} {count === 1 ? 'game' : 'games'} included</Body>
      <Button title={mustBuyOnly ? 'Show All Games' : 'Show Must Buy Only'} onPress={() => setMustBuyOnly(!mustBuyOnly)} />
      <Button title="Back to My Basket" variant="secondary" onPress={handleBack} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  card: { padding: 16, gap: 8, backgroundColor: colors.panel, borderRadius: 8 },
  label: { color: colors.text, fontSize: 16, fontWeight: '600' },
  overBudget: { color: colors.danger },
  estimate: { color: colors.accent, fontSize: 36, fontWeight: '700' },
});
