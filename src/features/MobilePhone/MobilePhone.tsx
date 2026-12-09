import Image from 'next/image'

import phone from '../../assets/zalo.webp'

import s from './MobilePhone.module.scss'

type Props = {
	onExternalLink: (url: string, title: string) => void
}

export const MobilePhone = ({ onExternalLink }: Props) => {
	return (
		<div
			className={`${s.wrap} mobilePhone`}
			data-interactive="mobilePhone"
			onClick={() => onExternalLink('https://zalo.me/0782512056', 'Zalo')}
		>
			<div className={s.body}>
				<Image src={phone} alt="phone" />
			</div>
			<div className={`${s.label} label`}>Nhắn Zalo</div>
		</div>
	)
}