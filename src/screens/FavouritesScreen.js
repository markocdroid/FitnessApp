import { useMemo } from 'react';
import { Image, Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSelector } from 'react-redux';
import TopNavBar from '../components/TopNavBar';
import { useAuth } from '../context/AuthContext';
import { useAppTheme } from '../hooks/useAppTheme';
import { homeStyles } from '../styles/homeStyles';
import { favouritesStyles } from '../styles/favouritesStyles';

const PREVIEW_FAVORITES = [
  {
    id: 'barbell-deadlift',
    title: 'Barbell Deadlift',
    tag: 'strength',
    duration: '12 minutes',
    description: 'Build pulling power with proper deadlift form.',
    image: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&w=1200&q=80',
    instructions: [
      'Stand with feet hip-width apart, barbell over mid-foot.',
      'Hinge at the hips and grip the bar just outside your knees.',
      'Brace your core and drive through your heels to stand.',
    ],
  },
  {
    id: 'dumbbell-circuit',
    title: 'Dumbbell Circuit',
    tag: 'endurance',
    duration: '20 minutes',
    description: 'Cycle through compound moves with minimal rest.',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1200&q=80',
    instructions: [],
  },
];

function WorkoutCard({ item, navigation, styles }) {
  return (
    <View style={styles.dailyCard}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`View ${item.title}`}
        onPress={() => navigation.navigate('Detail', { item })}
      >
        <Image
          source={{ uri: item.image }}
          style={styles.dailyImage}
          resizeMode="cover"
          accessibilityLabel={`${item.title} workout`}
        />
      </Pressable>
      <View style={styles.dailyInfo}>
        <Pressable
          accessibilityRole="button"
          onPress={() => navigation.navigate('Detail', { item })}
        >
          <Text style={styles.dailyTitle}>{item.title}</Text>
          <Text style={styles.dailyTag}>{item.tag}</Text>
          <Text style={styles.dailyDuration}>{item.duration}</Text>
        </Pressable>
      </View>
    </View>
  );
}

export default function FavouritesScreen({ navigation }) {
  const { colors } = useAppTheme();
  const homeStyle = useMemo(() => homeStyles(colors), [colors]);
  const styles = useMemo(() => favouritesStyles(colors), [colors]);
  const { user } = useAuth();
  const savedFavorites = useSelector((state) => state.favorites.items);
  const favorites = savedFavorites.length > 0 ? savedFavorites : PREVIEW_FAVORITES;
  const displayName = user?.username || user?.email?.split('@')[0] || 'user';

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <TopNavBar title="" />
      <ScrollView
        contentContainerStyle={homeStyle.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={homeStyle.greeting}>Hello {displayName}!</Text>
        <Text style={styles.pageTitle}>My Favourite Workouts</Text>
        <Text style={homeStyle.sectionTitle}>Daily Workout</Text>
        {favorites.map((item) => (
          <WorkoutCard
            key={item.id}
            item={item}
            navigation={navigation}
            styles={homeStyle}
          />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
