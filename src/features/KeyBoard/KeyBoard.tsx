import Image from 'next/image'

import keyboard from '../../assets/keyboard2.webp'

import s from './KeyBoard.module.scss'

type Props = {
	onClick: () => void
}

export const KeyBoard = ({onClick}:Props) => {
	return (
		<div className={`${s.wrap} keyBoard`} data-interactive="keyBoard" onClick={onClick}>
			<Image src={keyboard} alt='keyboard' />
			<div className={`${s.label} label`}>Dự án</div>
		</div>
	)
}