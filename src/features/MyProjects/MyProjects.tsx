
import Image from 'next/image'
import { X } from 'lucide-react'

import { CoffeeCup } from '../CoffeeCup/CoffeeCup'

import arismed from '../../assets/arismed.webp'
import psa from '../../assets/psa.webp'
import octoglass from '../../assets/octoglass.webp'
import also from '../../assets/also.webp'

import s from './MyProjects.module.scss'

type Props = {
    open: boolean
    close: () => void
    onExternalLink: (url: string, title: string) => void
}

export const MyProjects = ({ open, close, onExternalLink }: Props) => {
    const PROJECTS = [
        {
            id: 'p_001',
            name: 'cửa hàng trực tuyến của một công ty y tế',
            url: 'https://arismed.ru',
            img: arismed
        },
        {
            id: 'p_002',
            name: 'trang web của công ty tiếp thị',
            url: 'https://psamarketing.de',
            img: psa
        },
        {
            id: 'p_003',
            name: 'trang web của công ty tiếp thị',
            url: 'https://octoglass.ru',
            img: octoglass
        },
        {
            id: 'p_004',
            name: 'ứng dụng web dành cho trường đào tạo tâm lý học',
            url: 'https://also.school',
            img: also
        },
    ]

    return (
        <div className={`${s.wrap} ${open ? s.open : ''}`}>
            <div className={s.modal}>
                <div className={s.close} onClick={close}>
                    <X />
                </div>

                <div className={s.content}>
                    {PROJECTS.map(p => (
                        <a
                            key={p.id}
                            href={p.url}
                            className={s.item}
                            onClick={e => {
                                e.preventDefault()
                                onExternalLink(p.url, new URL(p.url).hostname)
                            }}
                        >
                            {p.name}
                            <Image src={p.img} alt={p.name} width={100} height={50} />
                        </a>
                    ))}
                </div>
            </div>
        </div>
    )
}
