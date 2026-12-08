import Image from 'next/image';

import { X } from 'lucide-react';
import arismed from '../../assets/arismed.webp'
import psa from '../../assets/psa.webp'
import octoglass from '../../assets/octoglass.webp'

import s from './MyProjects.module.scss'

type Props = {
	open: boolean
	close: () => void
}

export const MyProjects = ({ open, close }: Props) => {
	const PROJECTS = [
		{
			id: 'p_001',
			name: 'trang web của tổ chức y tế',
			url: 'arismed.ru',
			img: arismed
		},
		{
			id: 'p_002',
			name: 'trang web của công ty tiếp thị',
			url: 'psamarketing.de',
			img: psa
		},
		{
			id: 'p_003',
			name: 'trang web của công ty tiếp thị',
			url: 'octoglass.ru',
			img: octoglass
		}
	]
	return (
		<div className={`${s.wrap} ${open ? s.open : ''}`}>
			<div className={s.modal}>
				<div className={s.close} onClick={close}>
					<X />
				</div>
				{PROJECTS.map(p => {
					return (
						<div key={p.id} className={s.item}>
							{p.name}
							<Image src={p.img} alt={p.name} width={100} height={50} />
						</div>
					)
				})}
			</div>
		</div>
	)
}