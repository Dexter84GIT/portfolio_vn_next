import s from './CallbackModal.module.scss'

type Props = {
	open: boolean
}

export const CallbackModal = ({open}:Props) => {
	return (
		<div className={`${s.wrap} ${open ? s.openModal : ''}`}>
			<div className={s.modal}>MODAL</div>
		</div>
	)
}