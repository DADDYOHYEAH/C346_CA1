import { useState } from 'react';
import { Alert, Linking, Platform, StyleSheet, Text, View } from 'react-native';
import { Body, Button, colors, EmptyState, GameCover, Heading, Input, Loading, Screen, Segmented } from '../components/ui';
import { formatMoney } from '../lib/basket';
import { useBasket } from '../lib/BasketProvider';
import { dealUrl } from '../lib/gameApi';

/** @param {{ game: import('../lib/basket').SavedGame, onBack: () => void }} props */
function GameForm({ game, onBack }) {
  const { editGame, removeGame } = useBasket();
  const [priority, setPriority] = useState(game.priority);
  const [note, setNote] = useState(game.note);
  const [confirmRemove, setConfirmRemove] = useState(false);
  const [linkError, setLinkError] = useState('');

  function handleSave() {
    editGame(game.id, priority, note);
    onBack();
  }

  function removeGameFromBasket() {
    removeGame(game.id);
    onBack();
  }

  function handleRemove() {
    if (Platform.OS === 'web') {
      setConfirmRemove(true);
      return;
    }

    Alert.alert('Remove game?', 'Remove this game from your basket?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Remove Game', style: 'destructive', onPress: removeGameFromBasket },
    ]);
  }

  async function handleViewDeal() {
    setLinkError('');
    try {
      await Linking.openURL(dealUrl(game.dealId));
    } catch {
      setLinkError('Could not open this deal in your browser.');
    }
  }

  return (
    <Screen title="Edit Game" onBack={onBack} scroll>
      <View style={styles.intro}>
        <GameCover source={game.cover} />
        <View style={styles.details}>
          <Heading>{game.title}</Heading>
          <Body>Saved price {formatMoney(game.priceCents, 'USD')}</Body>
        </View>
      </View>
      <Text style={styles.label}>Priority</Text>
      <Segmented options={['Must Buy', 'Maybe']} value={priority} onChange={setPriority} />
      <Text style={styles.label}>Note</Text>
      <Input accessibilityLabel="Note" placeholder="Add a note" value={note} onChangeText={setNote} multiline maxLength={500} style={styles.note} />
      <Button title="Save Changes" onPress={handleSave} />
      {game.dealId ? <Button title="View Deal" variant="secondary" onPress={handleViewDeal} /> : null}
      {linkError ? <Body style={styles.error}>{linkError}</Body> : null}
      {confirmRemove ? (
        <View style={styles.confirm}>
          <Body>Remove this game from your basket?</Body>
          <Button title="Remove Game" variant="danger" onPress={removeGameFromBasket} />
          <Button title="Cancel" variant="secondary" onPress={() => setConfirmRemove(false)} />
        </View>
      ) : <Button title="Remove from Basket" variant="danger" onPress={handleRemove} />}
    </Screen>
  );
}

export default function EditGameScreen({ navigation, route }) {
  const { id } = route.params;
  const { games, ready, error } = useBasket();
  const game = games.find(game => game.id === id);
  function handleBack() {
    navigation.goBack();
  }

  if (game) return <GameForm key={game.id} game={game} onBack={handleBack} />;
  return (
    <Screen title="Edit Game" onBack={handleBack} scroll>
      {!ready && !error ? <Loading label="Loading game" /> : (
        <EmptyState title="Game unavailable" description={error || 'This game is no longer in your basket.'}>
          <Button title="Back to My Basket" variant="secondary" onPress={handleBack} />
        </EmptyState>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  intro: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  details: { flex: 1, gap: 4 },
  label: { color: colors.text, fontSize: 16, fontWeight: '600' },
  note: { minHeight: 92, textAlignVertical: 'top' },
  confirm: { gap: 8 },
  error: { color: colors.danger },
});
