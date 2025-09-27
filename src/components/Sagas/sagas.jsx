import db from '../../db.json';
import styles from './sagas.module.css';

export default function Sagas() {
    return (
        <div className={styles.cardsContainer}>
            {db.Sagas.map((item) => (
                <div key={item.id} className={styles.card}>
                    <img 
                        src={item.image} 
                        alt={item.name} 
                        className={styles.image}
                    />
                    <div className={styles.cardContent}>
                        <h2 className={styles.writing}>{item.name}</h2>
                        <p className={styles.description}>{item.description}</p>
                    </div>
                </div>
            ))}
        </div>
    );
}