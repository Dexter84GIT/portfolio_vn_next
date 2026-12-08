import Image from 'next/image'

import photo from '../../assets/me.webp'
import heart from '../../assets/heart.webp'

import s from './MyPhoto.module.scss'

type Props = {
	onClick: () => void
}

export const MyPhoto = ({ onClick }: Props) => {
	return (
		<div className={`${s.wrap} myPhoto`} data-interactive="myPhoto" onClick={onClick}>
			<div className={s.border}>
				<Image src={photo} alt='photo' />
				<p>Nick, lập trình viên web</p>
				<p>Tạo nên website và ứng dụng tuyệt đẹp</p>
				<Image className={s.heart} src={heart} alt='heart' />
			</div>
			<div className={`${s.label} label`}>
				Giới thiệu
			</div>
		</div>
	)
}