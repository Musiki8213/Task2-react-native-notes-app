import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Platform } from 'react-native';
import { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useAuth } from '../../src/context/AuthContext';
import { GlassCard } from '../../components/glass/GlassCard';
import { GlassInput } from '../../components/glass/GlassInput';
import { GlassButton } from '../../components/glass/GlassButton';
import { CategoryIcon } from '../../components/glass/CategoryIcon';
import { BackgroundShapes } from '../../components/glass/BackgroundShapes';
import { Cloud9Theme } from '../../constants/cloud9-theme';
import { Ionicons } from '@expo/vector-icons';

type Note = {
  id: string;
  title?: string;
  content: string;
  category: string;
  dateAdded: string;
  userEmail: string;
};

type Category = 'work' | 'study' | 'personal';

export default function EditNoteScreen() {
  const { user } = useAuth();
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState<Category>('personal');

  useEffect(() => {
    const loadNote = async () => {
      const storedNotes = await AsyncStorage.getItem('notes');
      if (!storedNotes) return;

      const notes: Note[] = JSON.parse(storedNotes);
      const note = notes.find(n => n.id === id && n.userEmail === user?.email);
      if (!note) return;

      setTitle(note.title || '');
      setContent(note.content);
      setCategory(note.category as Category);
    };

    loadNote();
  }, [id]);

  const handleSave = async () => {
    if (!content.trim()) return;

    const storedNotes = await AsyncStorage.getItem('notes');
    if (!storedNotes) return;

    const notes: Note[] = JSON.parse(storedNotes);
    const index = notes.findIndex(n => n.id === id && n.userEmail === user?.email);
    if (index === -1) return;

    notes[index] = {
      ...notes[index],
      title: title.trim() || undefined,
      content: content.trim(),
      category,
    };

    await AsyncStorage.setItem('notes', JSON.stringify(notes));
    router.push('/');
  };

  const containerStyle = Platform.OS === 'web' ? {
    background: Cloud9Theme.colors.background.primary,
    minHeight: '100vh',
  } : {
    backgroundColor: Cloud9Theme.colors.primary[50],
  };

  const categories: { value: Category; label: string }[] = [
    { value: 'personal', label: 'Personal' },
    { value: 'work', label: 'Work' },
    { value: 'study', label: 'Study' },
  ];

  return (
    <View style={[styles.container, containerStyle]}>
      <BackgroundShapes />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Ionicons name="arrow-back" size={24} color={Cloud9Theme.colors.charcoal[700]} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Edit Note</Text>
          <View style={styles.backButton} />
        </View>

        <GlassCard variant="medium" style={styles.formCard}>
          <GlassInput
            label="Title (optional)"
            value={title}
            onChangeText={setTitle}
            placeholder="Enter note title..."
            containerStyle={styles.inputContainer}
          />

          <View style={styles.container}>
            <Text style={styles.label}>Content</Text>
            <GlassInput
              value={content}
              onChangeText={setContent}
              multiline
              numberOfLines={8}
              placeholder="Write your note here..."
              style={styles.textArea}
              containerStyle={styles.inputContainer}
            />
          </View>

          <View style={[styles.container, styles.categorySection]}>
            <Text style={styles.label}>Category</Text>
            <View style={styles.categoryContainer}>
              {categories.map((cat) => (
                <TouchableOpacity
                  key={cat.value}
                  style={[
                    styles.categoryButton,
                    category === cat.value && styles.categoryButtonActive,
                  ]}
                  onPress={() => setCategory(cat.value)}
                >
                  <CategoryIcon category={cat.value} size={24} />
                  <Text
                    style={[
                      styles.categoryText,
                      category === cat.value && styles.categoryTextActive,
                    ]}
                  >
                    {cat.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={styles.buttonContainer}>
            <GlassButton
              title="Save Changes"
              onPress={handleSave}
              variant="primary"
              disabled={!content.trim()}
              style={styles.saveButton}
            />
            <GlassButton
              title="Cancel"
              onPress={() => router.back()}
              variant="outline"
            />
          </View>
        </GlassCard>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
  },
  scrollContent: {
    padding: Cloud9Theme.spacing.md,
    paddingTop: Cloud9Theme.spacing.lg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Cloud9Theme.spacing.lg,
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: Cloud9Theme.typography.fontSize.xxl,
    fontWeight: Cloud9Theme.typography.fontWeight.bold,
    color: Cloud9Theme.colors.charcoal[700],
    fontFamily: Cloud9Theme.typography.fontFamily.primary,
  },
  formCard: {
    width: '100%',
    maxWidth: 700,
    alignSelf: 'center',
  },
  inputContainer: {
    marginBottom: Cloud9Theme.spacing.lg,
  },
  label: {
    fontSize: Cloud9Theme.typography.fontSize.sm,
    fontWeight: Cloud9Theme.typography.fontWeight.medium,
    color: Cloud9Theme.colors.charcoal[700],
    marginBottom: Cloud9Theme.spacing.xs,
    fontFamily: Cloud9Theme.typography.fontFamily.primary,
  },
  textArea: {
    minHeight: 150,
    textAlignVertical: 'top',
    paddingTop: 14,
  },
  categorySection: {
    marginTop: Cloud9Theme.spacing.xxl + Cloud9Theme.spacing.lg,
  },
  categoryContainer: {
    flexDirection: 'row',
    gap: Cloud9Theme.spacing.md,
    marginTop: Cloud9Theme.spacing.lg,
  },
  categoryButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Cloud9Theme.spacing.xs,
    paddingVertical: Cloud9Theme.spacing.md,
    paddingHorizontal: Cloud9Theme.spacing.md,
    borderRadius: Cloud9Theme.borderRadius.medium,
    backgroundColor: Platform.OS === 'web' ? 'transparent' : Cloud9Theme.colors.glass.light,
    borderWidth: 2,
    borderColor: Cloud9Theme.colors.glass.border,
    ...(Platform.OS === 'web' && {
      backgroundColor: Cloud9Theme.colors.glass.light,
      backdropFilter: `blur(${Cloud9Theme.blur.light}px)`,
      WebkitBackdropFilter: `blur(${Cloud9Theme.blur.light}px)`,
    }),
  },
  categoryButtonActive: {
    borderColor: Cloud9Theme.colors.primary[500],
    backgroundColor: Platform.OS === 'web' ? 'transparent' : Cloud9Theme.colors.primary[100],
    ...(Platform.OS === 'web' && {
      background: `linear-gradient(135deg, ${Cloud9Theme.colors.primary[100]}80, ${Cloud9Theme.colors.primary[200]}80)`,
    }),
  },
  categoryText: {
    fontSize: Cloud9Theme.typography.fontSize.sm,
    fontWeight: Cloud9Theme.typography.fontWeight.medium,
    color: Cloud9Theme.colors.charcoal[700],
    fontFamily: Cloud9Theme.typography.fontFamily.primary,
  },
  categoryTextActive: {
    color: Cloud9Theme.colors.primary[700],
    fontWeight: Cloud9Theme.typography.fontWeight.semibold,
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: Cloud9Theme.spacing.md,
    marginTop: Cloud9Theme.spacing.lg,
  },
  saveButton: {
    flex: 1,
  },
});
