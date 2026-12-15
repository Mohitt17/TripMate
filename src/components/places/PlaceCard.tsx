import { Pressable, StyleSheet, View } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { useTheme } from '@/hooks/use-theme';
import type { Place } from '@/features/places/mockPlaces';

type PlaceCardProps = {
  place: Place;
  onPress: (place: Place) => void;
};

export function PlaceCard({ place, onPress }: PlaceCardProps) {
  const theme = useTheme();

  return (
    <Pressable
      onPress={() => onPress(place)}
      style={({ pressed }) => [
        styles.card,
        {
          backgroundColor: theme.backgroundElement,
          opacity: pressed ? 0.8 : 1,
        },
      ]}
    >
      <View style={[styles.image, { backgroundColor: place.imageColor }]}>
        <ThemedText style={styles.icon}>{place.icon}</ThemedText>
      </View>

      <View style={styles.details}>
        <ThemedText type="default" style={styles.name} numberOfLines={1}>
          {place.name}
        </ThemedText>

        <View style={styles.categoryContainer}>
          <ThemedText style={styles.category}>
            {place.category}
          </ThemedText>
        </View>

        <View style={styles.locationRow}>
          <ThemedText themeColor="textSecondary" style={styles.locationIcon}>
            ●
          </ThemedText>
          <ThemedText
            type="small"
            themeColor="textSecondary"
            numberOfLines={1}
            style={styles.location}
          >
            {place.location}
          </ThemedText>
        </View>
      </View>

      <ThemedText themeColor="textSecondary" style={styles.arrow}>
        ›
      </ThemedText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 18,
    marginBottom: 14,
    gap: 14,
  },
  image: {
    width: 92,
    height: 92,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    fontSize: 38,
  },
  details: {
    flex: 1,
    gap: 7,
  },
  name: {
    fontSize: 17,
    fontWeight: '700',
  },
  categoryContainer: {
    alignSelf: 'flex-start',
    backgroundColor: '#3C87F7',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 20,
  },
  category: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '600',
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  locationIcon: {
    fontSize: 10,
  },
  location: {
    flex: 1,
    fontSize: 12,
  },
  arrow: {
    fontSize: 26,
    paddingHorizontal: 4,
  },
});