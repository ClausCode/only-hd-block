import "./block-title.scss"

interface BlockTitleProps {
	title: string
}

/**
 * Компонент заголовка блока
 * Отображает заголовок с декоративной линией
 */
export function BlockTitle({ title }: BlockTitleProps) {
	return (
		<div className="block-title">
			<div className="block-title__line" />
			<h2 className="block-title__title">{title}</h2>
		</div>
	)
}
