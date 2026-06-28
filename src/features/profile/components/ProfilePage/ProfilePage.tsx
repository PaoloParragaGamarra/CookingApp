/**
 * ProfilePage Component
 * User profile dashboard with stats, saved recipes, preferences, and settings
 */

import { useState } from 'react';
import { useFavorites } from '@/shared/context';
import { useAuth } from '../../../auth';
import styles from './ProfilePage.module.css';

// Icons
const ChefHatIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M17 21v-2a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v2" />
        <path d="M19 9a7 7 0 1 0-14 0c0 1.44.44 2.78 1.19 3.89.73 1.09 1.29 2.33 1.42 3.65a1.98 1.98 0 0 0 1.97 1.76h6.84a1.98 1.98 0 0 0 1.97-1.76c.13-1.32.69-2.56 1.42-3.65A6.97 6.97 0 0 0 19 9Z" />
    </svg>
);

const HeartIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </svg>
);

const SettingsIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
        <circle cx="12" cy="12" r="3" />
    </svg>
);

const FlameIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
    </svg>
);

const ClockIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6v6l4 2" />
    </svg>
);

const EditIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" />
        <path d="m15 5 4 4" />
    </svg>
);

const MapPinIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
        <circle cx="12" cy="10" r="3" />
    </svg>
);

const ArrowLeftIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="m12 19-7-7 7-7M19 12H5" />
    </svg>
);

const StarIcon = () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
);

const ChevronRightIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="m9 18 6-6-6-6" />
    </svg>
);

type TabType = 'cookbook' | 'preferences' | 'settings';

export interface ProfilePageProps {
    onBack: () => void;
    onRecipeClick?: (recipeId: string) => void;
}

export function ProfilePage({ onBack, onRecipeClick }: ProfilePageProps) {
    const { user } = useAuth();
    const { favorites, removeFavorite, favoritesCount } = useFavorites();
    const [activeTab, setActiveTab] = useState<TabType>('cookbook');

    // Mock user data - in production this would come from user profile API
    const userData = {
        name: user?.email?.split('@')[0] || 'Guest Chef',
        title: 'Home Chef',
        bio: 'Exploring the world one flavor at a time.',
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.email || 'guest'}`,
        cover: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1600&q=80',
        location: 'Foodie City',
        stats: {
            recipesCooked: 42,
            saved: favoritesCount,
            streak: 7,
        },
    };

    const handleRecipeClick = (recipeId: string) => {
        onRecipeClick?.(recipeId);
    };

    return (
        <div className={styles.container}>
            {/* Header with Cover Image */}
            <header className={styles.header}>
                <img src={userData.cover} alt="" className={styles.coverImage} width="1600" height="400" loading="eager" decoding="async" />
                <div className={styles.coverOverlay} />

                {/* Nav */}
                <div className={styles.nav}>
                    <button className={styles.backButton} onClick={onBack}>
                        <ArrowLeftIcon />
                    </button>
                    <button className={styles.settingsButton}>
                        <SettingsIcon />
                        <span>Settings</span>
                    </button>
                </div>

                {/* Profile Info */}
                <div className={styles.profileInfo}>
                    <div className={styles.avatarWrapper}>
                        <img src={userData.avatar} alt={userData.name} className={styles.avatar} width="120" height="120" loading="eager" decoding="async" />
                        <span className={styles.levelBadge}>LVL 5</span>
                    </div>

                    <div className={styles.userInfo}>
                        <div className={styles.nameRow}>
                            <h1 className={styles.userName}>{userData.name}</h1>
                            <span className={styles.titleBadge}>{userData.title}</span>
                        </div>
                        <p className={styles.bio}>{userData.bio}</p>
                        <div className={styles.metaRow}>
                            <span className={styles.location}>
                                <MapPinIcon /> {userData.location}
                            </span>
                        </div>
                    </div>

                    <button className={styles.editButton}>
                        <EditIcon />
                    </button>
                </div>
            </header>

            {/* Stats Row */}
            <div className={styles.statsRow}>
                <div className={styles.statCard}>
                    <div className={`${styles.statIcon} ${styles.statBlue}`}>
                        <ChefHatIcon />
                    </div>
                    <div className={styles.statContent}>
                        <span className={styles.statLabel}>Dishes Cooked</span>
                        <span className={styles.statValue}>{userData.stats.recipesCooked}</span>
                    </div>
                </div>
                <div className={styles.statCard}>
                    <div className={`${styles.statIcon} ${styles.statPink}`}>
                        <HeartIcon />
                    </div>
                    <div className={styles.statContent}>
                        <span className={styles.statLabel}>Saved Recipes</span>
                        <span className={styles.statValue}>{userData.stats.saved}</span>
                    </div>
                </div>
                <div className={styles.statCard}>
                    <div className={`${styles.statIcon} ${styles.statOrange}`}>
                        <FlameIcon />
                    </div>
                    <div className={styles.statContent}>
                        <span className={styles.statLabel}>Daily Streak</span>
                        <span className={styles.statValue}>{userData.stats.streak} Days</span>
                    </div>
                </div>
            </div>

            {/* Tabs */}
            <div className={styles.tabs}>
                <button
                    className={`${styles.tab} ${activeTab === 'cookbook' ? styles.activeTab : ''}`}
                    onClick={() => setActiveTab('cookbook')}
                >
                    My Cookbook
                    <span className={styles.tabCount}>{favoritesCount}</span>
                </button>
                <button
                    className={`${styles.tab} ${activeTab === 'preferences' ? styles.activeTab : ''}`}
                    onClick={() => setActiveTab('preferences')}
                >
                    Taste Profile
                </button>
                <button
                    className={`${styles.tab} ${activeTab === 'settings' ? styles.activeTab : ''}`}
                    onClick={() => setActiveTab('settings')}
                >
                    Settings
                </button>
            </div>

            {/* Tab Content */}
            <div className={styles.tabContent}>
                {activeTab === 'cookbook' && (
                    <div className={styles.cookbookTab}>
                        {favorites.length === 0 ? (
                            <div className={styles.emptyState}>
                                <div className={styles.emptyIcon}>
                                    <HeartIcon />
                                </div>
                                <h3>No saved recipes yet</h3>
                                <p>Start exploring and save your favorite recipes!</p>
                            </div>
                        ) : (
                            <div className={styles.recipeGrid}>
                                {favorites.map(recipe => (
                                    <div
                                        key={recipe.id}
                                        className={styles.recipeCard}
                                        onClick={() => handleRecipeClick(recipe.id)}
                                        role="button"
                                        tabIndex={0}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === ' ') {
                                                e.preventDefault();
                                                handleRecipeClick(recipe.id);
                                            }
                                        }}
                                    >
                                        <div className={styles.recipeImageWrapper}>
                                            <img src={recipe.image} alt={recipe.name} className={styles.recipeImage} width="400" height="300" loading="lazy" decoding="async" />
                                            <button
                                                className={styles.removeButton}
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    removeFavorite(recipe.id);
                                                }}
                                            >
                                                ×
                                            </button>
                                            <div className={styles.recipeOverlay}>
                                                <span className={styles.recipeMeta}>
                                                    <ClockIcon /> 30 min
                                                </span>
                                            </div>
                                        </div>
                                        <div className={styles.recipeInfo}>
                                            <h3 className={styles.recipeName}>{recipe.name}</h3>
                                            <div className={styles.recipeDetails}>
                                                <span className={styles.recipeCategory}>{recipe.category}</span>
                                                <span className={styles.recipeRating}>
                                                    <StarIcon /> 4.8
                                                </span>
                                            </div>
                                        </div>
                                        <button className={styles.viewButton}>
                                            <ChevronRightIcon />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}

                {activeTab === 'preferences' && (
                    <div className={styles.preferencesTab}>
                        <section className={styles.preferenceSection}>
                            <h3 className={styles.sectionTitle}>Dietary Requirements</h3>
                            <div className={styles.tagGrid}>
                                {['Vegetarian', 'Vegan', 'Pescatarian', 'Keto', 'Paleo', 'Gluten Free'].map(diet => (
                                    <button key={diet} className={styles.dietTag}>
                                        {diet}
                                    </button>
                                ))}
                            </div>
                        </section>

                        <section className={styles.preferenceSection}>
                            <h3 className={styles.sectionTitle}>Spice Tolerance</h3>
                            <div className={styles.spiceSlider}>
                                <div className={styles.spiceTrack}>
                                    <div className={styles.spiceFill} style={{ width: '65%' }} />
                                </div>
                                <div className={styles.spiceLabels}>
                                    <span>Mild</span>
                                    <span>Medium</span>
                                    <span>Hot</span>
                                </div>
                            </div>
                        </section>
                    </div>
                )}

                {activeTab === 'settings' && (
                    <div className={styles.settingsTab}>
                        <section className={styles.settingSection}>
                            <h3 className={styles.sectionTitle}>Account</h3>
                            <div className={styles.settingItem}>
                                <span>Email</span>
                                <span className={styles.settingValue}>{user?.email || 'Not signed in'}</span>
                            </div>
                            <div className={styles.settingItem}>
                                <span>Display Name</span>
                                <span className={styles.settingValue}>{userData.name}</span>
                            </div>
                        </section>

                        <section className={styles.settingSection}>
                            <h3 className={styles.sectionTitle}>Notifications</h3>
                            <div className={styles.toggleItem}>
                                <span>New Recipe Alerts</span>
                                <div className={styles.toggle}>
                                    <div className={styles.toggleKnob} />
                                </div>
                            </div>
                            <div className={styles.toggleItem}>
                                <span>Weekly Meal Plan</span>
                                <div className={`${styles.toggle} ${styles.toggleActive}`}>
                                    <div className={styles.toggleKnob} />
                                </div>
                            </div>
                        </section>
                    </div>
                )}
            </div>
        </div>
    );
}

export default ProfilePage;
