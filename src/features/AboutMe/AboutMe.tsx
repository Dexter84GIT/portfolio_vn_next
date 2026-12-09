
import Image from 'next/image'

import paper from '../../assets/sticker.webp'

import s from './AboutMe.module.scss'

type Props = {
	open: boolean
	close: () => void
	onExternalLink: (url: string, title: string) => void
}

export const AboutMe = ({ open, close, onExternalLink }: Props) => {
	const openLink = (url: string, title: string) => {
		onExternalLink(url, title)
	}

	return (
		<div className={`${s.wrap} ${open ? s.open : ''} aboutMe`}>
			<div className={s.modal}>
				<Image src={paper} alt='about' />
				<div className={s.content}>
					<p>Xin chào! Mình là Nick, một lập trình viên web đang sống tại Tuy Hòa.</p>
					<p>
						Bạn muốn có website riêng hay một ứng dụng cho công việc hoặc ý tưởng của mình? Cứ nhắn mình qua{' '}
						<a
							href='https://zalo.me/0782512056'
							onClick={e => {
								e.preventDefault()
								openLink('https://zalo.me/0782512056', 'Zalo')
							}}
						>
							Zalo
						</a>
						{' '}hoặc{' '}
						<a
							href='https://t.me/nzaicev'
							onClick={e => {
								e.preventDefault()
								openLink('https://t.me/nzaicev', 'Telegram')
							}}
						>
							Telegram
						</a>
						{' '} nhé!!
					</p>
					<p>Rất vui được kết nối với bạn. Cảm ơn! ❤️</p>
					<div className="controls">
						<button className={`${s.close} ${s.btn}`} onClick={close}>
							Đóng
						</button>
						<button
							className={`${s.zalo} ${s.btn}`}
							onClick={() => openLink('https://zalo.me/0782512056', 'Zalo')}
						>
							Nhắn Zalo
						</button>
						<button
							className={`${s.telegram} ${s.btn}`}
							onClick={() => openLink('https://t.me/nzaicev', 'Telegram')}
						>
							TG
						</button>
					</div>
				</div>
			</div>
		</div>
	)
}
