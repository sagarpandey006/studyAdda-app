import { useMemo, useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { WebView } from 'react-native-webview';

export default function HomeScreen() {
  const [hasError, setHasError] = useState(false);
  const [errorMessage, setErrorMessage] = useState('Page load failed.');
  const [reloadCount, setReloadCount] = useState(0);

  const webViewKey = useMemo(() => `studyadda-webview-${reloadCount}`, [reloadCount]);

  if (hasError) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorTitle}>Unable to load StudyAdda</Text>
        <Text style={styles.errorDescription}>{errorMessage}</Text>
        <Pressable
          onPress={() => {
            setHasError(false);
            setErrorMessage('Page load failed.');
            setReloadCount((value) => value + 1);
          }}
          style={styles.retryButton}>
          <Text style={styles.retryButtonText}>Retry</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <WebView
        key={webViewKey}
        source={{ uri: 'https://studyadda.me' }}
        style={styles.webview}
        startInLoadingState
        renderLoading={() => (
          <View style={styles.loaderContainer}>
            <ActivityIndicator size="large" color="#1767c2" />
            <Text style={styles.loaderText}>Loading StudyAdda...</Text>
          </View>
        )}
        onError={(event) => {
          setHasError(true);
          setErrorMessage(event.nativeEvent.description || 'Network error while loading StudyAdda.');
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  webview: {
    flex: 1,
  },
  loaderContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    backgroundColor: '#ffffff',
  },
  loaderText: {
    fontSize: 15,
    color: '#1b3552',
  },
  errorContainer: {
    flex: 1,
    paddingHorizontal: 24,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f8fafc',
  },
  errorTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#102a43',
    textAlign: 'center',
    marginBottom: 8,
  },
  errorDescription: {
    fontSize: 14,
    color: '#334e68',
    textAlign: 'center',
    marginBottom: 20,
  },
  retryButton: {
    backgroundColor: '#1767c2',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 10,
  },
  retryButtonText: {
    color: '#ffffff',
    fontWeight: '600',
    fontSize: 15,
  },
});
