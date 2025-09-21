import styles from './app.module.css';
import data from './data.json';
import { useState } from 'react';

export const App = () => {
	const [steps] = useState(data);
	const [activeIndex, setActiveIndex] = useState(0);

	const isStepOne = () => {
		return activeIndex === 0;
	};

	const isStepLast = () => {
		return activeIndex === steps.length - 1;
	};

	const upButtonClick = () => {
		if (!isStepLast()) {
			setActiveIndex(activeIndex + 1);
		}
	};
	const downButtonClick = () => {
		if (!isStepOne()) {
			setActiveIndex(activeIndex - 1);
		}
	};

	const startOverButtonClick = () => {
		setActiveIndex(0);
	};

	return (
		<div className={styles.container}>
			<div className={styles.card}>
				<h1>Инструкция по готовке пельменей</h1>
				<div className={styles.steps}>
					<div className={styles['steps-content']}>
						{steps[activeIndex].content}
					</div>
					<ul className={styles['steps-list']}>
						{steps.map(({ id, title }, index) => (
							<li
								key={id}
								className={`${styles['steps-item']}  ${activeIndex === index ? styles.active : ''} ${index <= activeIndex ? styles.done : ''}`}
							>
								<button
									className={styles['steps-item-button']}
									onClick={() => {
										setActiveIndex(index);
									}}
								>
									{index + 1}
								</button>
								{title}
							</li>
						))}
					</ul>
					<div className={styles['buttons-container']}>
						<button
							className={styles.button}
							onClick={downButtonClick}
							disabled={isStepOne()}
						>
							Назад
						</button>
						<button
							className={styles.button}
							onClick={isStepLast() ? startOverButtonClick : upButtonClick}
						>
							{!isStepLast() ? 'Далее' : 'Начать сначала'}
						</button>
					</div>
				</div>
			</div>
		</div>
	);
};
