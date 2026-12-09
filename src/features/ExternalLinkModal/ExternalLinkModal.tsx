
'use client'

import { X } from 'lucide-react'

import s from './ExternalLinkModal.module.scss'

type Props = {
    open: boolean
    url: string
    title: string
    close: () => void
}

export const ExternalLinkModal = ({ open, url, title, close }: Props) => {
    const confirm = () => {
        window.open(url, '_blank', 'noopener,noreferrer')
        close()
    }

    return (
        <div className={`${s.wrap} ${open ? s.open : ''}`}>
            <div className={s.modal}>
                <div className={s.close} onClick={close}>
                    <X />
                </div>

                <div className={s.content}>
                    <p>Mở liên kết {title}?</p>

                    <div className={s.buttons}>
                        <button className={s.yes} onClick={confirm}>Có</button>
                        <button className={s.no} onClick={close}>Không</button>
                    </div>
                </div>
            </div>
        </div>
    )
}
