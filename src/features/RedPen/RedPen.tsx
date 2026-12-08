import Image from 'next/image'

import pen from '../../assets/pen.webp'

import s from './RedPen.module.scss'

type Props = {
	onClick: () => void
}

export const RedPen = ({onClick}:Props) => {
	return (
		<div className={`${s.wrap} redPen`} onClick={onClick} data-interactive="redPen">
			<Image src={pen} alt='pen' />
		</div>
	)
}