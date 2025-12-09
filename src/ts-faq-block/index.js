import { registerBlockType } from '@wordpress/blocks';
import { RichText } from '@wordpress/block-editor';

import './style.scss';

import Edit from './edit';
import save from './save';
import metadata from './block.json';

/**
 * Yoast FAQ block save output (for deprecated compatibility)
 */
function yoastSave( { attributes } ) {
	const { questions, className } = attributes;

	if ( ! questions || questions.length === 0 ) {
		return null;
	}

	const classes = [ 'schema-faq', className ].filter( Boolean ).join( ' ' );

	return (
		<div className={ classes }>
			{ questions.map( ( item ) => (
				<div
					key={ item.id }
					className="schema-faq-section"
					id={ item.id }
				>
					<RichText.Content
						tagName="strong"
						className="schema-faq-question"
						value={ item.question }
					/>
					{ ' ' }
					<RichText.Content
						tagName="p"
						className="schema-faq-answer"
						value={ item.answer }
					/>
					{ ' ' }
				</div>
			) ) }
		</div>
	);
}

/**
 * Deprecated versions for Yoast compatibility
 */
const deprecated = [
	// Yoast SEO FAQ block format (current)
	{
		attributes: {
			questions: {
				type: 'array',
			},
			additionalListCssClasses: {
				type: 'string',
			},
		},
		save: yoastSave,
	},
	// Yoast SEO FAQ block format (v13.1 and earlier)
	{
		attributes: {
			questions: {
				type: 'array',
			},
			additionalListCssClasses: {
				type: 'string',
			},
		},
		save( { attributes } ) {
			const { questions, className } = attributes;

			if ( ! questions || questions.length === 0 ) {
				return null;
			}

			const classes = [ 'schema-faq', className ]
				.filter( Boolean )
				.join( ' ' );

			return (
				<div className={ classes }>
					{ questions.map( ( item ) => (
						<div key={ item.id } className="schema-faq-section">
							<RichText.Content
								tagName="strong"
								className="schema-faq-question"
								value={ item.question }
							/>
							{ ' ' }
							<RichText.Content
								tagName="p"
								className="schema-faq-answer"
								value={ item.answer }
							/>
							{ ' ' }
						</div>
					) ) }
				</div>
			);
		},
	},
];

registerBlockType( metadata.name, {
	edit: Edit,
	save,
	deprecated,
} );