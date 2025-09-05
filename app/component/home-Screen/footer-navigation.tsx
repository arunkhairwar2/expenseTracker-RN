import React, { useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from "react-native";


// YouTube-like Bottom Navigation for React Native
// TypeScript + React Native (single-file component)
// Notes:
// - For nicer icons install: `react-native-vector-icons` or `@expo/vector-icons` and replace the placeholder <Text> icons below.
// - This implementation is dependency-free so it works out-of-the-box and focuses on layout & animation.
// - Central FAB (Create) is elevated and overlaps content like YouTube.

const { width: SCREEN_WIDTH } = Dimensions.get("window");

const TAB_COUNT = 5;
const TAB_WIDTH = SCREEN_WIDTH / TAB_COUNT;

export default function YouTubeBottomNav({
  initialIndex = 0,
  onTabPress,
}: {
  initialIndex?: number;
  onTabPress?: (index: number) => void;
}) {
  const [index, setIndex] = useState<number>(initialIndex);
  const translateX = useRef(
    new Animated.Value(initialIndex * TAB_WIDTH)
  ).current;

  function handlePress(i: number) {
    setIndex(i);
    Animated.spring(translateX, {
      toValue: i * TAB_WIDTH,
      stiffness: 200,
      damping: 20,
      mass: 0.7,
      useNativeDriver: true,
    }).start();
    onTabPress && onTabPress(i);
  }

  // simple scale animation for icon press
  const scaleAnims = useRef(
    Array.from({ length: TAB_COUNT }).map(() => new Animated.Value(1))
  ).current;

  function animateIcon(i: number) {
    const anim = scaleAnims[i];
    Animated.sequence([
      Animated.timing(anim, {
        toValue: 0.85,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.spring(anim, { toValue: 1, friction: 5, useNativeDriver: true }),
    ]).start();
  }

  const tabs = [
    { key: "home", label: "Home", icon: "🏠" },
    { key: "shorts", label: "Shorts", icon: "🎬" },
    { key: "create", label: "Create", icon: "＋" },
    { key: "subs", label: "Subscriptions", icon: "🔔" },
    { key: "library", label: "Library", icon: "📚" },
  ];

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.wrapper}>
        {/* animated sliding indicator under active tab (except center FAB which floats) */}
        <Animated.View
          pointerEvents="none"
          style={[styles.indicator, { transform: [{ translateX }] }]}
        />

        {/* tab items */}
        {tabs.map((t, i) => {
          // center tab (index 2) is the floating create button
          const isCenter = i === 2;
          return (
            <Pressable
              key={t.key}
              onPress={() => {
                animateIcon(i);
                handlePress(i);
              }}
              style={({ pressed }) => [
                styles.tab,
                isCenter ? styles.centerTabContainer : null,
                pressed && !isCenter ? { opacity: 0.7 } : null,
              ]}
            >
              {isCenter ? (
                <Animated.View
                  style={[
                    styles.fab,
                    { transform: [{ scale: scaleAnims[i] }] },
                  ]}
                >
                  <Text style={styles.fabIcon}>{t.icon}</Text>
                </Animated.View>
              ) : (
                <Animated.View
                  style={{
                    alignItems: "center",
                    transform: [{ scale: scaleAnims[i] }],
                  }}
                >
                  <Text
                    style={[
                      styles.icon,
                      index === i ? styles.iconActive : null,
                    ]}
                  >
                    {t.icon}
                  </Text>
                  <Text
                    style={[
                      styles.label,
                      index === i ? styles.labelActive : null,
                    ]}
                    numberOfLines={1}
                  >
                    {t.label}
                  </Text>
                </Animated.View>
              )}
            </Pressable>
          );
        })}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    backgroundColor: "transparent",
  },
  wrapper: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    height: 70,
    paddingHorizontal: 6,
    backgroundColor: "white",
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: "#e3e3e3",
  },
  tab: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    height: "100%",
  },
  centerTabContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "flex-start",
    marginTop: -28, // pull up the FAB to overlap content
  },
  icon: {
    fontSize: 20,
  },
  iconActive: {
    fontWeight: "700",
  },
  label: {
    fontSize: 11,
    marginTop: 2,
    color: "#444",
  },
  labelActive: {
    color: "#000",
    fontWeight: "600",
  },
  fab: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#ff2b2b",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
  },
  fabIcon: {
    color: "white",
    fontSize: 28,
    lineHeight: 30,
    fontWeight: "700",
  },
  indicator: {
    position: "absolute",
    bottom: 8,
    left: 0,
    width: TAB_WIDTH,
    height: 4,
    borderRadius: 2,
    backgroundColor: "#ff2b2b",
  },
});
