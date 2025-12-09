import { __ } from '@wordpress/i18n';
import { useBlockProps, RichText, MediaUpload } from '@wordpress/block-editor';
import { Button } from '@wordpress/components';
import { renderToString } from '@wordpress/element';
import './editor.scss';

const generateId = ( prefix ) => `${ prefix }-${ Date.now() }`;

const getImageSrc = ( answer ) => {
	if ( ! answer || ! Array.isArray( answer ) ) {
		return '';
	}
	const img = answer.find( ( el ) => el?.type === 'img' );
	return img?.props?.src || '';
};

function QuestionItem( {
	question,
	index,
	onChange,
	onRemove,
	onMoveUp,
	onMoveDown,
	onInsert,
	isFirst,
	isLast,
} ) {
	const onSelectImage = ( media ) => {
		const img = (
			<img
				key={ media.id }
				className={ `wp-image-${ media.id }` }
				src={ media.url }
				alt={ media.alt }
				style={ { maxWidth: '100%', height: 'auto' } }
			/>
		);
		let newAnswer = question.answer ? [ ...question.answer ] : [];
		if ( Array.isArray( newAnswer ) ) {
			newAnswer.push( img );
		} else {
			newAnswer = [ newAnswer, img ];
		}
		onChange( index, {
			...question,
			answer: newAnswer,
			jsonAnswer: renderToString( newAnswer ),
			jsonImageSrc: media.url,
		} );
	};

	return (
		<div className="schema-faq-section">
			<RichText
				tagName="p"
				className="schema-faq-question"
				placeholder={ __( 'Enter a question', 'ts-faq-block' ) }
				value={ question.question }
				onChange={ ( value ) => {
					onChange( index, {
						...question,
						question: value,
						jsonQuestion: renderToString( value ),
					} );
				} }
				allowedFormats={ [
					'core/bold',
					'core/italic',
					'core/strikethrough',
					'core/link',
				] }
			/>
			<RichText
				tagName="p"
				className="schema-faq-answer"
				placeholder={ __( 'Enter the answer to the question', 'ts-faq-block' ) }
				value={ question.answer }
				onChange={ ( value ) => {
					onChange( index, {
						...question,
						answer: value,
						jsonAnswer: renderToString( value ),
						jsonImageSrc: getImageSrc( value ),
					} );
				} }
			/>
			<div className="schema-faq-section-controls">
				<div className="schema-faq-section-mover">
					<Button
						icon="arrow-up-alt2"
						label={ __( 'Move question up', 'ts-faq-block' ) }
						onClick={ () => onMoveUp( index ) }
						disabled={ isFirst }
					/>
					<Button
						icon="arrow-down-alt2"
						label={ __( 'Move question down', 'ts-faq-block' ) }
						onClick={ () => onMoveDown( index ) }
						disabled={ isLast }
					/>
				</div>
				<div className="schema-faq-section-buttons">
					<MediaUpload
						onSelect={ onSelectImage }
						allowedTypes={ [ 'image' ] }
						render={ ( { open } ) => (
							<Button
								icon="format-image"
								label={ __( 'Add image', 'ts-faq-block' ) }
								onClick={ open }
							/>
						) }
					/>
					<Button
						icon="insert"
						label={ __( 'Insert question', 'ts-faq-block' ) }
						onClick={ () => onInsert( index ) }
					/>
					<Button
						icon="trash"
						label={ __( 'Delete question', 'ts-faq-block' ) }
						onClick={ () => onRemove( index ) }
						isDestructive
					/>
				</div>
			</div>
		</div>
	);
}

export default function Edit( { attributes, setAttributes } ) {
	const { questions } = attributes;
	const blockProps = useBlockProps( { className: 'schema-faq' } );

	const updateQuestion = ( index, updatedQuestion ) => {
		const newQuestions = [ ...questions ];
		newQuestions[ index ] = updatedQuestion;
		setAttributes( { questions: newQuestions } );
	};

	const addQuestion = ( afterIndex = null ) => {
		const newQuestion = {
			id: generateId( 'faq-question' ),
			question: [],
			answer: [],
			jsonQuestion: '',
			jsonAnswer: '',
		};
		const newQuestions = [ ...questions ];
		if ( afterIndex === null ) {
			newQuestions.push( newQuestion );
		} else {
			newQuestions.splice( afterIndex + 1, 0, newQuestion );
		}
		setAttributes( { questions: newQuestions } );
	};

	const removeQuestion = ( index ) => {
		const newQuestions = questions.filter( ( _, i ) => i !== index );
		setAttributes( { questions: newQuestions } );
	};

	const moveQuestion = ( from, to ) => {
		if ( to < 0 || to >= questions.length ) {
			return;
		}
		const newQuestions = [ ...questions ];
		const [ moved ] = newQuestions.splice( from, 1 );
		newQuestions.splice( to, 0, moved );
		setAttributes( { questions: newQuestions } );
	};

	// Initialize with one empty question if none exist
	if ( ! questions || questions.length === 0 ) {
		addQuestion();
		return null;
	}

	return (
		<div { ...blockProps }>
			{ questions.map( ( question, index ) => (
				<QuestionItem
					key={ question.id }
					question={ question }
					index={ index }
					onChange={ updateQuestion }
					onRemove={ removeQuestion }
					onMoveUp={ ( i ) => moveQuestion( i, i - 1 ) }
					onMoveDown={ ( i ) => moveQuestion( i, i + 1 ) }
					onInsert={ addQuestion }
					isFirst={ index === 0 }
					isLast={ index === questions.length - 1 }
				/>
			) ) }
			<div className="schema-faq-buttons">
				<Button
					icon="insert"
					variant="secondary"
					onClick={ () => addQuestion() }
				>
					{ __( 'Add question', 'ts-faq-block' ) }
				</Button>
			</div>
		</div>
	);
}
