import Image from 'next/image'
import Link from 'next/link'

import paper from '../../assets/sticker.webp'

import s from './AboutMe.module.scss'

type Props = {
	open: boolean
	close: () => void
}

export const AboutMe = ({ open, close }: Props) => {
	return (
		<div className={`${s.wrap} ${open ? s.open : ''} aboutMe`}>
			<div className={s.modal}>
				<Image src={paper} alt='about' />
				<div className={s.content}>
					<p>Xin chào! Mình là Nick, một lập trình viên web đang sống tại Tuy Hòa.</p>
					<p>Bạn muốn có website riêng hay một ứng dụng cho công việc hoặc ý tưởng của mình? Cứ nhắn mình qua <a href="https://zalo.me/0782512056" target='_blank'>Zalo</a> hoặc <a href="https://t.me/nzaicev">Telegram</a> nhé!!</p>
					<p>Rất vui được kết nối với bạn. Cảm ơn! ❤️</p>
					<div className="controls">
						<button className={`${s.close} ${s.btn}`} onClick={close}>
							Đóng
						</button>
						<Link href='https://zalo.me/0782512056' className={`${s.zalo} ${s.btn}`} target='_blank'>
							Nhắn Zalo
						</Link>
						<Link href='https://zalo.me/0782512056' className={`${s.telegram} ${s.btn}`} target='_blank'>
							TG
						</Link>
					</div>
				</div>
			</div>
		</div>
	)
}