import Image from 'next/image'

import cup from '../../assets/coffee.webp'

import s from './CoffeeCup.module.scss'

export const CoffeeCup = () => {
	return (
		<div className={`${s.wrap} coffeeCup`} data-interactive="coffeeCup">
			<Image src={cup} alt='coffee' />
		</div>
	)
}