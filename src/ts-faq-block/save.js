import { useBlockProps, RichText } from '@wordpress/block-editor';

export default function save( { attributes } ) {
	const { questions } = attributes;
	const blockProps = useBlockProps.save( { className: 'schema-faq' } );

	if ( ! questions || questions.length === 0 ) {
		return null;
	}

	return (
		<div
			{ ...blockProps }
			itemScope
			itemType="https://schema.org/FAQPage"
		>
			{ questions.map( ( item ) => {
				// Skip if no answer content
				if ( ! item.jsonAnswer ) {
					return null;
				}

				return (
					<div
						key={ item.id }
						id={ item.id }
						className="schema-faq-section"
						itemScope
						itemProp="mainEntity"
						itemType="https://schema.org/Question"
					>
						<RichText.Content
							tagName="strong"
							className="schema-faq-question"
							itemProp="name"
							value={ item.question }
						/>
						<div
							itemScope
							itemProp="acceptedAnswer"
							itemType="https://schema.org/Answer"
						>
							<RichText.Content
								tagName="p"
								className="schema-faq-answer"
								itemProp="text"
								value={ item.answer }
							/>
						</div>
					</div>
				);
			} ) }
		</div>
	);
}
