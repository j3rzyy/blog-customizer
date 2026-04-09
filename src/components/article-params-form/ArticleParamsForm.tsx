import { Dispatch, useEffect, useRef, useState } from 'react';
import { ArrowButton } from 'src/ui/arrow-button';
import { Button } from 'src/ui/button';
import { Text } from 'src/ui/text/Text';
import styles from './ArticleParamsForm.module.scss';
import { Select } from 'src/ui/select';
import {
	ArticleStateType,
	backgroundColors,
	contentWidthArr,
	defaultArticleState,
	fontColors,
	fontFamilyOptions,
	fontSizeOptions,
} from 'src/constants/articleProps';
import { RadioGroup } from 'src/ui/radio-group';
import { Separator } from 'src/ui/separator';

type ArticleParamsFormProps = {
	articleState: ArticleStateType;
	setArticleState: Dispatch<ArticleStateType>;
};

export const ArticleParamsForm = (props: ArticleParamsFormProps) => {
	const [isOpen, setOpen] = useState(false);
	const asideRef = useRef<HTMLElement>(null);

	const [formState, setFormState] = useState(props.articleState);

	const handleReset = (e: React.FormEvent) => {
		e.preventDefault();
		setFormState(defaultArticleState);
		props.setArticleState(defaultArticleState);
	};

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		props.setArticleState(formState);
	};

	useEffect(() => {
		if (!isOpen) return;

		const handleClickOutside = (event: MouseEvent) => {
			if (
				asideRef.current &&
				!asideRef.current.contains(event.target as Node)
			) {
				setOpen(false);
			}
		};

		document.addEventListener('mousedown', handleClickOutside);

		return () => {
			document.removeEventListener('mousedown', handleClickOutside);
		};
	}, [isOpen]);

	return (
		<>
			<ArrowButton
				isOpen={isOpen}
				onClick={() => {
					setOpen((prevIsOpen) => !prevIsOpen);
				}}
			/>
			<aside
				ref={asideRef}
				className={`${styles.container} ${
					isOpen ? styles.container_open : ''
				}`}>
				<form
					className={styles.form}
					onSubmit={handleSubmit}
					onReset={handleReset}>
					<Text size={31} weight={800} uppercase={true}>
						Задайте параметры
					</Text>

					<Select
						selected={formState.fontFamilyOption}
						options={[...fontFamilyOptions]}
						onChange={(selected) => {
							setFormState((prev) => ({
								...prev,
								fontFamilyOption: selected,
							}));
						}}
						title={'Шрифт'}
					/>

					<RadioGroup
						name={''}
						options={[...fontSizeOptions]}
						selected={formState.fontSizeOption}
						onChange={(selected) => {
							setFormState((prev) => ({
								...prev,
								fontSizeOption: selected,
							}));
						}}
						title={'размер шрифта'}
					/>

					<Select
						selected={formState.fontColor}
						options={[...fontColors]}
						onChange={(selected) => {
							setFormState((prev) => ({
								...prev,
								fontColor: selected,
							}));
						}}
						title={'цвет шрифта'}
					/>

					<Separator />

					<Select
						selected={formState.backgroundColor}
						options={[...backgroundColors]}
						title={'цвет фона'}
						onChange={(selected) => {
							setFormState((prev) => ({
								...prev,
								backgroundColor: selected,
							}));
						}}
					/>

					<Select
						selected={formState.contentWidth}
						options={[...contentWidthArr]}
						title={'ширина контента'}
						onChange={(selected) => {
							setFormState((prev) => ({
								...prev,
								contentWidth: selected,
							}));
						}}
					/>

					<div className={styles.bottomContainer}>
						<Button title='Сбросить' htmlType='reset' type='clear' />
						<Button title='Применить' htmlType='submit' type='apply' />
					</div>
				</form>
			</aside>
		</>
	);
};
