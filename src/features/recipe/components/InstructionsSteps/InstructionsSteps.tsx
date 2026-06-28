/**
 * InstructionsSteps Component
 * Step-by-step cooking instructions
 */

/* eslint-disable jsx-a11y/no-noninteractive-element-interactions, jsx-a11y/no-noninteractive-tabindex */
import { useState } from 'react';
import styles from './InstructionsSteps.module.css';

// Check Icon
const CheckIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <polyline points="20 6 9 17 4 12" />
    </svg>
);

export interface InstructionsStepsProps {
    instructions: string;
    youtubeUrl?: string | null;
}

export function InstructionsSteps({ instructions, youtubeUrl }: InstructionsStepsProps) {
    const [completedSteps, setCompletedSteps] = useState<Set<number>>(new Set());

    // Split instructions into steps
    const steps = instructions
        .split(/\r?\n/)
        .map(s => s.trim())
        .filter(s => s.length > 0)
        .map(s => s.replace(/^STEP\s*\d+:?\s*/i, '').replace(/^\d+\.\s*/, ''));

    const toggleStep = (index: number) => {
        setCompletedSteps(prev => {
            const next = new Set(prev);
            if (next.has(index)) {
                next.delete(index);
            } else {
                next.add(index);
            }
            return next;
        });
    };

    const completedCount = completedSteps.size;
    const progress = steps.length > 0 ? (completedCount / steps.length) * 100 : 0;

    // Extract YouTube video ID
    const getYouTubeId = (url: string) => {
        const match = url.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([^&\n?#]+)/);
        return match?.[1];
    };

    const videoId = youtubeUrl ? getYouTubeId(youtubeUrl) : null;

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <div>
                    <h3 className={styles.title}>Instructions</h3>
                    <p className={styles.progress}>
                        {completedCount} of {steps.length} steps completed
                    </p>
                </div>
                <div className={styles.progressBar}>
                    <div
                        className={styles.progressFill}
                        style={{ width: `${progress}%` }}
                    />
                </div>
            </div>

            {videoId && (
                <div className={styles.video}>
                    <iframe
                        src={`https://www.youtube.com/embed/${videoId}`}
                        title="Recipe Video"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                    />
                </div>
            )}

            <ol className={styles.steps}>
                {steps.map((step, index) => {
                    const isCompleted = completedSteps.has(index);

                    return (
                        <li
                            key={index}
                            className={`${styles.step} ${isCompleted ? styles.completed : ''}`}
                            onClick={() => toggleStep(index)}
                            tabIndex={0}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === ' ') {
                                    e.preventDefault();
                                    toggleStep(index);
                                }
                            }}
                        >
                            <div className={`${styles.stepNumber} ${isCompleted ? styles.stepCompleted : ''}`}>
                                {isCompleted ? <CheckIcon /> : index + 1}
                            </div>
                            <p className={styles.stepText}>{step}</p>
                        </li>
                    );
                })}
            </ol>

            {completedCount === steps.length && steps.length > 0 && (
                <div className={styles.congrats}>
                    🎉 Congratulations! You've completed all steps!
                </div>
            )}
        </div>
    );
}

export default InstructionsSteps;
