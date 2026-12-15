import { useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import { useRouter, type Href } from 'expo-router';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { PlaceCard } from '@/components/places/PlaceCard';
import {
  categories,
  mockPlaces,
  type Category,
  type Place,
} from '@/features/places/mockPlaces';
import { useTheme } from '@/hooks/use-theme';

export default function ExploreScreen() {
  const theme = useTheme();
  const router = useRouter();

  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] =
    useState<Category>('All');

  // Reserved for future API integration.
  const [isLoading] = useState(false);
  const [error] = useState<string | null>(null);

  // Search and category filtering are handled in one place.
  const filteredPlaces = useMemo(() => {
    return mockPlaces.filter((place) => {
      const matchesCategory =
        selectedCategory === 'All' ||
        place.category === selectedCategory;

      const matchesSearch = place.name
        .toLowerCase()
        .includes(search.trim().toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [search, selectedCategory]);

  const handlePlacePress = (place: Place) => {
    const destination = {
      pathname: '/place/[id]',
      params: { id: place.id },
    } as unknown as Href;

    router.push(destination);
  };

  return (
    <ThemedView style={styles.screen}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <ThemedText style={styles.eyebrow}>
              FIND YOUR NEXT ADVENTURE
            </ThemedText>

            <ThemedText style={styles.heading}>
              Explore Places
            </ThemedText>

            <ThemedText
              themeColor="textSecondary"
              style={styles.subtitle}
            >
              Discover amazing places for your next journey.
            </ThemedText>
          </View>

          <View style={styles.headerIcon}>
            <ThemedText style={styles.globeIcon}>🌍</ThemedText>
          </View>
        </View>

        {/* Search */}
        <View
          style={[
            styles.searchContainer,
            { backgroundColor: theme.backgroundElement },
          ]}
        >
          <ThemedText style={styles.searchIcon}>⌕</ThemedText>

          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder="Search places..."
            placeholderTextColor={theme.textSecondary}
            style={[styles.searchInput, { color: theme.text }]}
            returnKeyType="search"
            accessibilityLabel="Search places"
          />

          {search.length > 0 && (
            <Pressable
              onPress={() => setSearch('')}
              hitSlop={10}
              accessibilityRole="button"
              accessibilityLabel="Clear search"
            >
              <ThemedText
                style={[
                  styles.clearButton,
                  { color: theme.textSecondary },
                ]}
              >
                ✕
              </ThemedText>
            </Pressable>
          )}
        </View>

        {/* Categories */}
        <View style={styles.categorySection}>
          <ThemedText style={styles.sectionHeading}>
            Categories
          </ThemedText>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoryList}
          >
            {categories.map((category) => {
              const isSelected = selectedCategory === category;

              return (
                <Pressable
                  key={category}
                  onPress={() => setSelectedCategory(category)}
                  style={[
                    styles.categoryChip,
                    {
                      backgroundColor: isSelected
                        ? '#2878E5'
                        : theme.backgroundElement,
                    },
                  ]}
                >
                  <ThemedText
                    style={{
                      color: isSelected ? '#FFFFFF' : theme.text,
                      fontWeight: isSelected ? '700' : '500',
                      fontSize: 13,
                    }}
                  >
                    {category}
                  </ThemedText>
                </Pressable>
              );
            })}
          </ScrollView>
        </View>

        {/* Places heading */}
        <View style={styles.placesHeader}>
          <View>
            <ThemedText style={styles.sectionHeading}>
              Discover Places
            </ThemedText>

            <ThemedText
              themeColor="textSecondary"
              style={styles.resultsText}
            >
              {filteredPlaces.length} places found
            </ThemedText>
          </View>
        </View>

        {/* Loading State */}
        {isLoading && (
          <View style={styles.stateContainer}>
            <ActivityIndicator size="large" color="#2878E5" />
            <ThemedText themeColor="textSecondary">
              Finding amazing places...
            </ThemedText>
          </View>
        )}

        {/* Error State */}
        {!isLoading && error !== null && (
          <View style={styles.stateContainer}>
            <ThemedText style={styles.stateIcon}>⚠️</ThemedText>
            <ThemedText style={styles.stateTitle}>
              Something went wrong
            </ThemedText>
            <ThemedText themeColor="textSecondary">
              {error}
            </ThemedText>
          </View>
        )}

        {/* Empty State */}
        {!isLoading && error === null && filteredPlaces.length === 0 && (
          <View
            style={[
              styles.emptyContainer,
              { backgroundColor: theme.backgroundElement },
            ]}
          >
            <ThemedText style={styles.stateIcon}>🔎</ThemedText>

            <ThemedText style={styles.stateTitle}>
              No places found
            </ThemedText>

            <ThemedText
              themeColor="textSecondary"
              style={styles.emptyDescription}
            >
              Try another search or select a different category.
            </ThemedText>

            <Pressable
              onPress={() => {
                setSearch('');
                setSelectedCategory('All');
              }}
              style={styles.resetButton}
            >
              <ThemedText style={styles.resetButtonText}>
                Clear Filters
              </ThemedText>
            </Pressable>
          </View>
        )}

        {/* Places List */}
        {!isLoading && error === null && filteredPlaces.length > 0 && (
          <View style={styles.placesList}>
            {filteredPlaces.map((place) => (
              <PlaceCard
                key={place.id}
                place={place}
                onPress={handlePlacePress}
              />
            ))}
          </View>
        )}
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
 scrollContent: {
  width: '100%',
  maxWidth: 840,
  alignSelf: 'center',
  paddingHorizontal: 20,
  paddingTop: 24,
  paddingBottom: 110,
},
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 25,
  },
  eyebrow: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 2,
    color: '#2878E5',
    marginBottom: 7,
  },
  heading: {
    fontSize: 30,
    fontWeight: '800',
    letterSpacing: -0.8,
  },
  subtitle: {
    fontSize: 13,
    marginTop: 7,
  },
  headerIcon: {
    width: 52,
    height: 52,
    borderRadius: 18,
    backgroundColor: '#E4EEFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  globeIcon: {
    fontSize: 27,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 15,
    paddingHorizontal: 15,
    height: 54,
    marginBottom: 28,
  },
  searchIcon: {
    fontSize: 25,
    marginRight: 10,
    color: '#2878E5',
  },
  searchInput: {
    flex: 1,
    height: '100%',
    fontSize: 14,
  },
  clearButton: {
    fontSize: 18,
    padding: 5,
  },
  categorySection: {
    marginBottom: 28,
  },
  sectionHeading: {
    fontSize: 19,
    fontWeight: '700',
    marginBottom: 14,
  },
  categoryList: {
    gap: 9,
    paddingRight: 10,
  },
  categoryChip: {
    paddingHorizontal: 17,
    paddingVertical: 10,
    borderRadius: 25,
  },
  placesHeader: {
    marginBottom: 17,
  },
  resultsText: {
    fontSize: 12,
    marginTop: -8,
  },
  placesList: {
    gap: 0,
  },
  stateContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 45,
    gap: 12,
  },
  emptyContainer: {
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 35,
    borderRadius: 18,
  },
  stateIcon: {
    fontSize: 38,
    marginBottom: 5,
  },
  stateTitle: {
    fontSize: 18,
    fontWeight: '700',
  },
  emptyDescription: {
    textAlign: 'center',
    fontSize: 13,
    marginTop: 5,
    lineHeight: 20,
  },
  resetButton: {
    backgroundColor: '#2878E5',
    paddingHorizontal: 22,
    paddingVertical: 11,
    borderRadius: 22,
    marginTop: 15,
  },
  resetButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 13,
  },
});