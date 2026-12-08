import Image from 'next/image'
import Link from 'next/link'

import phone from '../../assets/zalo.webp'

import s from './MobilePhone.module.scss'

export const MobilePhone = () => {
	return (
		<Link href='https://zalo.me/0782512056' target='_blank' className={`${s.wrap} mobilePhone`} data-interactive="mobilePhone">
			<div className={`${s.body}`}>
				<Image src={phone} alt='phone' />
			</div>
			<div className={`${s.label} label`}>Nhắn Zalo</div>
		</Link>
	)
}