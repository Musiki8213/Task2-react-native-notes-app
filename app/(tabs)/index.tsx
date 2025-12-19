import { View, Text, FlatList, StyleSheet, TouchableOpacity, Platform, ScrollView, Modal } from 'react-native';
import { useState, useEffect } from 'react';
import { useAuth } from '../../src/context/AuthContext';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { GlassCard } from '../../components/glass/GlassCard';
import { GlassInput } from '../../components/glass/GlassInput';
import { GlassButton } from '../../components/glass/GlassButton';
import { FloatingActionButton } from '../../components/glass/FloatingActionButton';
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

export default function NotesScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const [notes, setNotes] = useState<Note[]>([]);
  const [search, setSearch] = useState('');
  const [sortAsc, setSortAsc] = useState(true);
  const [selectedNote, setSelectedNote] = useState<Note | null>(null);
  const [modalVisible, setModalVisible] = useState(false);

  // Load notes from AsyncStorage
  const loadNotes = async () => {
    const storedNotes = await AsyncStorage.getItem('notes');
    const allNotes: Note[] = storedNotes ? JSON.parse(storedNotes) : [];
    const userNotes = allNotes.filter(n => n.userEmail === user?.email);
    setNotes(userNotes);
  };

  useEffect(() => {
    loadNotes();
  }, [user]);

  // Delete note
  const deleteNote = async (id: string) => {
    const storedNotes = await AsyncStorage.getItem('notes');
    let allNotes: Note[] = storedNotes ? JSON.parse(storedNotes) : [];
    allNotes = allNotes.filter(n => n.id !== id);
    await AsyncStorage.setItem('notes', JSON.stringify(allNotes));
    loadNotes();
  };

  // Filter & sort notes
  const filteredNotes = notes
    .filter(note =>
      note.content.toLowerCase().includes(search.toLowerCase()) ||
      (note.title && note.title.toLowerCase().includes(search.toLowerCase()))
    )
    .sort((a, b) => {
      const dateA = new Date(a.dateAdded).getTime();
      const dateB = new Date(b.dateAdded).getTime();
      return sortAsc ? dateA - dateB : dateB - dateA;
    });

  const containerStyle = Platform.OS === 'web' ? {
    background: Cloud9Theme.colors.background.primary,
    minHeight: '100vh',
  } : {
    backgroundColor: Cloud9Theme.colors.primary[50],
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <View style={[styles.container, containerStyle]}>
      <BackgroundShapes />
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerContent}>
            <View style={styles.userInfo}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>
                  {user?.username?.charAt(0).toUpperCase() || 'U'}
                </Text>
              </View>
              <View>
                <Text style={styles.greeting}>Welcome back,</Text>
                <Text style={styles.username}>{user?.username || 'User'}</Text>
              </View>
            </View>
            <TouchableOpacity
              style={styles.profileButton}
              onPress={() => router.push('/profile')}
            >
              <Ionicons name="person-circle-outline" size={28} color={Cloud9Theme.colors.charcoal[700]} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Search and Controls */}
        <View style={styles.controls}>
          <GlassInput
            placeholder="Search notes..."
            value={search}
            onChangeText={setSearch}
            containerStyle={styles.searchContainer}
          />
          <TouchableOpacity
            style={styles.sortButton}
            onPress={() => setSortAsc(!sortAsc)}
          >
            <Ionicons
              name={sortAsc ? 'arrow-down' : 'arrow-up'}
              size={20}
              color={Cloud9Theme.colors.charcoal[700]}
            />
            <Text style={styles.sortText}>{sortAsc ? 'Newest' : 'Oldest'}</Text>
          </TouchableOpacity>
        </View>

        {/* Notes Grid */}
        {filteredNotes.length === 0 ? (
          <GlassCard variant="light" style={styles.emptyCard}>
            <Ionicons name="document-text-outline" size={64} color={Cloud9Theme.colors.charcoal[400]} />
            <Text style={styles.emptyText}>No notes yet</Text>
            <Text style={styles.emptySubtext}>Tap the + button to create your first note</Text>
          </GlassCard>
        ) : (
          <View style={styles.notesGrid}>
            {filteredNotes.map((item) => (
              <TouchableOpacity
                key={item.id}
                onPress={() => {
                  setSelectedNote(item);
                  setModalVisible(true);
                }}
                activeOpacity={0.8}
              >
                <GlassCard variant="medium" style={styles.noteCard}>
                  <View style={styles.noteHeader}>
                    <CategoryIcon category={item.category as 'work' | 'study' | 'personal'} size={24} />
                    <View style={styles.noteActions}>
                      <TouchableOpacity
                        onPress={(e) => {
                          e.stopPropagation();
                          router.push({
                            pathname: '/edit-note',
                            params: { id: item.id },
                          });
                        }}
                        style={styles.iconButton}
                      >
                        <Ionicons name="create-outline" size={18} color={Cloud9Theme.colors.charcoal[600]} />
                      </TouchableOpacity>
                      <TouchableOpacity
                        onPress={(e) => {
                          e.stopPropagation();
                          deleteNote(item.id);
                        }}
                        style={styles.iconButton}
                      >
                        <Ionicons name="trash-outline" size={18} color={Cloud9Theme.colors.primary[600]} />
                      </TouchableOpacity>
                    </View>
                  </View>
                  {item.title && (
                    <Text style={styles.noteTitle} numberOfLines={2}>
                      {item.title}
                    </Text>
                  )}
                  <Text style={styles.noteContent} numberOfLines={4}>
                    {item.content}
                  </Text>
                  <View style={styles.noteFooter}>
                    <Text style={styles.noteCategory}>{item.category}</Text>
                    <Text style={styles.noteDate}>{formatDate(item.dateAdded)}</Text>
                  </View>
                  <TouchableOpacity
                    onPress={(e) => {
                      e.stopPropagation();
                      setSelectedNote(item);
                      setModalVisible(true);
                    }}
                    style={styles.viewFullButton}
                  >
                    <Text style={styles.viewFullText}>View Full Note</Text>
                    <Ionicons name="chevron-forward" size={16} color={Cloud9Theme.colors.primary[600]} />
                  </TouchableOpacity>
                </GlassCard>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </ScrollView>

      {/* Floating Action Button */}
      <FloatingActionButton onPress={() => router.push('/add-note')} />

      {/* Full Note Modal */}
      <Modal
        visible={modalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <GlassCard variant="medium" style={styles.modalCard}>
              <View style={styles.modalHeader}>
                <View style={styles.modalHeaderLeft}>
                  {selectedNote && (
                    <CategoryIcon category={selectedNote.category as 'work' | 'study' | 'personal'} size={28} />
                  )}
                  <View style={styles.modalTitleContainer}>
                    {selectedNote?.title && (
                      <Text style={styles.modalTitle}>{selectedNote.title}</Text>
                    )}
                    {selectedNote && (
                      <Text style={styles.modalCategory}>{selectedNote.category}</Text>
                    )}
                  </View>
                </View>
                <TouchableOpacity
                  onPress={() => setModalVisible(false)}
                  style={styles.closeButton}
                >
                  <Ionicons name="close" size={24} color={Cloud9Theme.colors.charcoal[700]} />
                </TouchableOpacity>
              </View>
              
              <ScrollView style={styles.modalScrollView} showsVerticalScrollIndicator={false}>
                <Text style={styles.modalContentText}>{selectedNote?.content}</Text>
                {selectedNote && (
                  <Text style={styles.modalDate}>
                    Created: {formatDate(selectedNote.dateAdded)}
                  </Text>
                )}
              </ScrollView>

              <View style={styles.modalActions}>
                <GlassButton
                  title="Edit"
                  onPress={() => {
                    setModalVisible(false);
                    if (selectedNote) {
                      router.push({
                        pathname: '/edit-note',
                        params: { id: selectedNote.id },
                      });
                    }
                  }}
                  variant="primary"
                  style={styles.modalButton}
                />
                <GlassButton
                  title="Close"
                  onPress={() => setModalVisible(false)}
                  variant="outline"
                  style={styles.modalButton}
                />
              </View>
            </GlassCard>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: Cloud9Theme.spacing.md,
    paddingBottom: 100, // Space for FAB
  },
  header: {
    marginBottom: Cloud9Theme.spacing.lg,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Cloud9Theme.spacing.md,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: Cloud9Theme.borderRadius.round,
    backgroundColor: Cloud9Theme.colors.primary[500],
    alignItems: 'center',
    justifyContent: 'center',
    ...(Platform.OS === 'web' && {
      background: Cloud9Theme.colors.background.accent,
    }),
  },
  avatarText: {
    fontSize: Cloud9Theme.typography.fontSize.xl,
    fontWeight: Cloud9Theme.typography.fontWeight.bold,
    color: '#FFFFFF',
    fontFamily: Cloud9Theme.typography.fontFamily.primary,
  },
  greeting: {
    fontSize: Cloud9Theme.typography.fontSize.sm,
    color: Cloud9Theme.colors.charcoal[700],
    fontFamily: Cloud9Theme.typography.fontFamily.primary,
  },
  username: {
    fontSize: Cloud9Theme.typography.fontSize.lg,
    fontWeight: Cloud9Theme.typography.fontWeight.semibold,
    color: Cloud9Theme.colors.charcoal[700],
    fontFamily: Cloud9Theme.typography.fontFamily.primary,
  },
  profileButton: {
    padding: Cloud9Theme.spacing.xs,
  },
  controls: {
    flexDirection: 'row',
    gap: Cloud9Theme.spacing.md,
    marginBottom: Cloud9Theme.spacing.lg,
  },
  searchContainer: {
    flex: 1,
    marginBottom: 0,
  },
  sortButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Cloud9Theme.spacing.xs,
    paddingHorizontal: Cloud9Theme.spacing.md,
    paddingVertical: 14,
    borderRadius: Cloud9Theme.borderRadius.medium,
    backgroundColor: Platform.OS === 'web' ? 'transparent' : Cloud9Theme.colors.glass.light,
    ...(Platform.OS === 'web' && {
      backgroundColor: Cloud9Theme.colors.glass.light,
      backdropFilter: `blur(${Cloud9Theme.blur.light}px)`,
      WebkitBackdropFilter: `blur(${Cloud9Theme.blur.light}px)`,
      border: `1px solid ${Cloud9Theme.colors.glass.border}`,
    }),
  },
  sortText: {
    fontSize: Cloud9Theme.typography.fontSize.sm,
    fontWeight: Cloud9Theme.typography.fontWeight.medium,
    color: Cloud9Theme.colors.charcoal[700],
    fontFamily: Cloud9Theme.typography.fontFamily.primary,
  },
  notesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Cloud9Theme.spacing.md,
    ...(Platform.OS === 'web' && {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    }),
  },
  noteCard: {
    flex: Platform.OS === 'web' ? 'none' : 1,
    minWidth: Platform.OS === 'web' ? 300 : '100%',
    maxWidth: Platform.OS === 'web' ? '100%' : '100%',
    marginBottom: 0,
  },
  noteHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Cloud9Theme.spacing.sm,
  },
  noteActions: {
    flexDirection: 'row',
    gap: Cloud9Theme.spacing.sm,
  },
  iconButton: {
    padding: Cloud9Theme.spacing.xs,
  },
  noteTitle: {
    fontSize: Cloud9Theme.typography.fontSize.lg,
    fontWeight: Cloud9Theme.typography.fontWeight.semibold,
    color: Cloud9Theme.colors.charcoal[700],
    marginBottom: Cloud9Theme.spacing.xs,
    fontFamily: Cloud9Theme.typography.fontFamily.primary,
  },
  noteContent: {
    fontSize: Cloud9Theme.typography.fontSize.md,
    color: Cloud9Theme.colors.charcoal[600],
    lineHeight: 22,
    marginBottom: Cloud9Theme.spacing.md,
    fontFamily: Cloud9Theme.typography.fontFamily.primary,
  },
  noteFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: Cloud9Theme.spacing.sm,
    borderTopWidth: 1,
    borderTopColor: Cloud9Theme.colors.glass.border,
  },
  noteCategory: {
    fontSize: Cloud9Theme.typography.fontSize.xs,
    fontWeight: Cloud9Theme.typography.fontWeight.medium,
    color: Cloud9Theme.colors.primary[600],
    textTransform: 'capitalize',
    fontFamily: Cloud9Theme.typography.fontFamily.primary,
  },
  noteDate: {
    fontSize: Cloud9Theme.typography.fontSize.xs,
    color: Cloud9Theme.colors.charcoal[700],
    fontFamily: Cloud9Theme.typography.fontFamily.primary,
  },
  emptyCard: {
    alignItems: 'center',
    paddingVertical: Cloud9Theme.spacing.xxl,
  },
  emptyText: {
    fontSize: Cloud9Theme.typography.fontSize.lg,
    fontWeight: Cloud9Theme.typography.fontWeight.semibold,
    color: Cloud9Theme.colors.charcoal[600],
    marginTop: Cloud9Theme.spacing.md,
    fontFamily: Cloud9Theme.typography.fontFamily.primary,
  },
  emptySubtext: {
    fontSize: Cloud9Theme.typography.fontSize.sm,
    color: Cloud9Theme.colors.charcoal[700],
    marginTop: Cloud9Theme.spacing.xs,
    fontFamily: Cloud9Theme.typography.fontFamily.primary,
  },
  viewFullButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Cloud9Theme.spacing.xs,
    marginTop: Cloud9Theme.spacing.md,
    paddingTop: Cloud9Theme.spacing.md,
    borderTopWidth: 1,
    borderTopColor: Cloud9Theme.colors.glass.border,
  },
  viewFullText: {
    fontSize: Cloud9Theme.typography.fontSize.sm,
    fontWeight: Cloud9Theme.typography.fontWeight.medium,
    color: Cloud9Theme.colors.primary[600],
    fontFamily: Cloud9Theme.typography.fontFamily.primary,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: Cloud9Theme.spacing.md,
  },
  modalContent: {
    width: '100%',
    maxWidth: 600,
    maxHeight: '80%',
  },
  modalCard: {
    width: '100%',
    maxHeight: '100%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Cloud9Theme.spacing.lg,
    paddingBottom: Cloud9Theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Cloud9Theme.colors.glass.border,
  },
  modalHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Cloud9Theme.spacing.md,
    flex: 1,
  },
  modalTitleContainer: {
    flex: 1,
  },
  modalTitle: {
    fontSize: Cloud9Theme.typography.fontSize.xl,
    fontWeight: Cloud9Theme.typography.fontWeight.bold,
    color: Cloud9Theme.colors.charcoal[700],
    marginBottom: Cloud9Theme.spacing.xs,
    fontFamily: Cloud9Theme.typography.fontFamily.primary,
  },
  modalCategory: {
    fontSize: Cloud9Theme.typography.fontSize.sm,
    fontWeight: Cloud9Theme.typography.fontWeight.medium,
    color: Cloud9Theme.colors.primary[600],
    textTransform: 'capitalize',
    fontFamily: Cloud9Theme.typography.fontFamily.primary,
  },
  closeButton: {
    padding: Cloud9Theme.spacing.xs,
  },
  modalScrollView: {
    maxHeight: 400,
    marginBottom: Cloud9Theme.spacing.lg,
  },
  modalContentText: {
    fontSize: Cloud9Theme.typography.fontSize.md,
    color: Cloud9Theme.colors.charcoal[700],
    lineHeight: 24,
    marginBottom: Cloud9Theme.spacing.lg,
    fontFamily: Cloud9Theme.typography.fontFamily.primary,
  },
  modalDate: {
    fontSize: Cloud9Theme.typography.fontSize.sm,
    color: Cloud9Theme.colors.charcoal[700],
    fontStyle: 'italic',
    fontFamily: Cloud9Theme.typography.fontFamily.primary,
  },
  modalActions: {
    flexDirection: 'row',
    gap: Cloud9Theme.spacing.md,
    paddingTop: Cloud9Theme.spacing.md,
    borderTopWidth: 1,
    borderTopColor: Cloud9Theme.colors.glass.border,
  },
  modalButton: {
    flex: 1,
  },
});
