import { useMemo, useState } from 'react';
import { Alert, Pressable, ScrollView, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import TopNavBar from '../components/TopNavBar';
import { useAppTheme } from '../hooks/useAppTheme';
import { fitnessReportsStyles } from '../styles/fitnessReportsStyles';

const METRICS = [
  { title: 'Calories Burned', value: '12,480', change: '+8.2%', period: 'vs last week', positive: true },
  { title: 'Workouts Completed', value: '18', change: '+2%', period: 'vs last week', positive: true },
  { title: 'Steps Today', value: '9,240', change: '-420%', period: 'vs yesterday', positive: false },
  { title: 'Active Minutes', value: '142', change: '+12%', period: 'vs last week', positive: true },
];

const WEEKLY_ACTIVITY = [
  { day: 'Mon', value: 0.55 },
  { day: 'Tue', value: 0.38 },
  { day: 'Wed', value: 0.48 },
  { day: 'Thu', value: 0.68 },
  { day: 'Fri', value: 0.56 },
  { day: 'Sat', value: 0.73 },
  { day: 'Sun', value: 0.61 },
];

const EXERCISES = [
  { name: 'Running', height: 104 },
  { name: 'Cycling', height: 72 },
  { name: 'Strength', height: 128 },
  { name: 'Yoga', height: 56 },
  { name: 'HIIT', height: 88 },
];

const DATE_RANGES = ['Jan 1-30', 'Last 7 days', 'Last 90 days'];
const DONUT_SEGMENTS = Array.from({ length: 144 }, (_, index) => index);

function MetricCard({ metric, colors, styles }) {
  const trendColor = metric.positive ? '#159947' : '#f02f36';

  return (
    <View style={styles.metricCard}>
      <View style={styles.metricHeading}>
        <Text style={styles.metricLabel}>{metric.title}</Text>
        <Ionicons name="stats-chart-outline" size={17} color={colors.subtitle} />
      </View>
      <Text style={styles.metricValue}>{metric.value}</Text>
      <View style={styles.metricChange}>
        <Ionicons
          name={metric.positive ? 'trending-up' : 'trending-down'}
          size={14}
          color={trendColor}
        />
        <Text style={[styles.metricChangeValue, { color: trendColor }]}>{metric.change}</Text>
        <Text style={styles.metricPeriod}>{metric.period}</Text>
      </View>
    </View>
  );
}

function WeeklyChart({ styles, colors }) {
  const [chartWidth, setChartWidth] = useState(0);
  const chartHeight = 160;
  const horizontalInset = 9;
  const verticalInset = 15;
  const points = WEEKLY_ACTIVITY.map((item, index) => ({
    x: horizontalInset + ((chartWidth - horizontalInset * 2) * index) / (WEEKLY_ACTIVITY.length - 1),
    y: verticalInset + (chartHeight - verticalInset * 2) * (1 - item.value),
  }));

  return (
    <>
      <View
        style={styles.lineChart}
        onLayout={(event) => setChartWidth(event.nativeEvent.layout.width)}
        accessibilityLabel="Mock weekly workout activity chart"
      >
        {[0.25, 0.5, 0.75].map((position) => (
          <View
            key={position}
            style={[styles.chartGridLine, { top: chartHeight * position }]}
          />
        ))}
        {chartWidth > 0 &&
          points.slice(0, -1).map((point, index) => {
            const nextPoint = points[index + 1];
            const dx = nextPoint.x - point.x;
            const dy = nextPoint.y - point.y;
            const length = Math.sqrt(dx * dx + dy * dy);
            const angle = Math.atan2(dy, dx);

            return (
              <View
                key={`segment-${index}`}
                style={[
                  styles.lineSegment,
                  {
                    left: (point.x + nextPoint.x - length) / 2,
                    top: (point.y + nextPoint.y) / 2 - 1.5,
                    width: length,
                    backgroundColor: colors.favorite,
                    transform: [{ rotate: `${angle}rad` }],
                  },
                ]}
              />
            );
          })}
        {points.map((point, index) => (
          <View
            key={`point-${index}`}
            style={[
              styles.linePoint,
              {
                left: point.x - 4,
                top: point.y - 4,
                borderColor: colors.favorite,
              },
            ]}
          />
        ))}
      </View>
      <View style={styles.weekDays}>
        {WEEKLY_ACTIVITY.map(({ day }) => (
          <Text key={day} style={styles.weekDay}>{day}</Text>
        ))}
      </View>
    </>
  );
}

function GoalDonut({ colors, styles }) {
  const size = 160;
  const center = size / 2;
  const radius = 69;
  const segmentWidth = 4;
  const ringThickness = 22;

  return (
    <View
      style={[styles.donut, { width: size, height: size }]}
      accessibilityLabel="Workout goal completion: 72 percent"
    >
      {DONUT_SEGMENTS.map((segment) => {
        const angle = (segment / DONUT_SEGMENTS.length) * 360;
        const isCompleted = segment < Math.round(DONUT_SEGMENTS.length * 0.72);
        const radians = ((angle - 90) * Math.PI) / 180;

        return (
          <View
            key={segment}
            style={[
              styles.donutSegment,
              {
                left: center + Math.cos(radians) * radius - segmentWidth / 2,
                top: center + Math.sin(radians) * radius - ringThickness / 2,
                width: segmentWidth,
                height: ringThickness,
                borderRadius: segmentWidth / 2,
                backgroundColor: isCompleted ? colors.favorite : '#f1f1f3',
                transform: [{ rotate: `${angle}deg` }],
              },
            ]}
          />
        );
      })}
      <View style={styles.donutCenter}>
        <Text style={styles.goalPercentage}>72%</Text>
        <Text style={styles.goalLabel}>GOAL</Text>
      </View>
    </View>
  );
}

function ExerciseBarChart({ styles }) {
  return (
    <View style={styles.barChart} accessibilityLabel="Mock exercise category breakdown">
      {[0.25, 0.5, 0.75, 1].map((position) => (
        <View
          key={position}
          style={[styles.chartGridLine, { top: 154 * (1 - position) }]}
        />
      ))}
      <View style={styles.barList}>
        {EXERCISES.map(({ name, height }) => (
          <View key={name} style={styles.barColumn}>
            <View style={[styles.bar, { height }]} />
            <Text style={styles.barLabel}>{name}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

export default function FitnessReportsScreen() {
  const { colors } = useAppTheme();
  const styles = useMemo(() => fitnessReportsStyles(colors), [colors]);
  const [dateRange, setDateRange] = useState(0);

  const selectDateRange = () => {
    Alert.alert('Report date range', 'Choose a period for your mock report.', [
      ...DATE_RANGES.map((range, index) => ({
        text: range,
        onPress: () => setDateRange(index),
      })),
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  const exportReport = () => {
    Alert.alert('Report ready', 'This sample report uses mock data and is not an exported file.');
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <TopNavBar title="Fitness Reports" />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.subtitle}>Workout trends, progress, and weekly activity.</Text>
 
        <View style={styles.metrics}>
          {METRICS.map((metric) => (
            <MetricCard key={metric.title} metric={metric} colors={colors} styles={styles} />
          ))}
        </View>

        <View style={styles.reportCard}>
          <View style={styles.sectionHeading}>
            <Text style={styles.sectionTitle}>Weekly Activity</Text>
            <View style={styles.legend}>
              <View style={styles.legendDot} />
              <Text style={styles.legendText}>Workouts</Text>
            </View>
          </View>
          <WeeklyChart styles={styles} colors={colors} />
        </View>

        <View style={styles.reportCard}>
          <Text style={styles.sectionTitle}>Workout Goal Completion</Text>
          <GoalDonut colors={colors} styles={styles} />
          <View style={styles.goalLegend}>
            <View style={styles.legendItem}>
              <View style={[styles.legendSwatch, { backgroundColor: colors.favorite }]} />
              <Text style={styles.legendText}>Completed (72%)</Text>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.legendSwatch, styles.remainingSwatch]} />
              <Text style={styles.legendText}>Remaining (28%)</Text>
            </View>
          </View>
        </View>

        <View style={[styles.reportCard, styles.breakdownCard]}>
          <Text style={styles.sectionTitle}>Exercise Category Breakdown</Text>
          <ExerciseBarChart styles={styles} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
