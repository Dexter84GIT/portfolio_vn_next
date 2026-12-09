'use client'

import { useState } from 'react'

import { CoffeeCup } from '../CoffeeCup/CoffeeCup'
import { KeyBoard } from '../KeyBoard/KeyBoard'
import { MyPhoto } from '../MyPhoto/MyPhoto'
import { RedPen } from '../RedPen/RedPen'
import { MobilePhone } from '../MobilePhone/MobilePhone'
import { CallbackModal } from '../CallbackModal/CallbackModal'
import { MyProjects } from '../MyProjects/MyProjects'
import { AboutMe } from '../AboutMe/AboutMe'
import { ExternalLinkModal } from '../ExternalLinkModal/ExternalLinkModal'

import s from './MainPage.module.scss'

export const MainPage = () => {

	const [openProjects, setOpenProjects] = useState(false)
	const [openModal, setOpenModal] = useState(false)
	const [openAbout, setOpenAbout] = useState(false)

	const letsOpenProjects = () => {
		setOpenProjects(openProjects => !openProjects)
	}

	const letsOpenModal = () => {
		return
		// setOpenModal(openModal => !openModal)
	}

	const letsOpenAbout = () => {
		setOpenAbout(openAbout => !openAbout)
	}
	const letsCloseAbout = () => {
		setOpenAbout(false)
	}

	const letsCloseProjects = () => {
		setOpenProjects(false)
	}

	const [externalLink, setExternalLink] = useState<{
		url: string
		title: string
	} | null>(null)

	const openExternalLink = (url: string, title: string) => {
		setExternalLink({ url, title })
	}

	const closeExternalLink = () => {
		setExternalLink(null)
	}

	return (
		<div className={`${s.wrap} 
		${openProjects ? s.openProjects : ''}
		${openAbout ? s.openAbout : ''}
		`}>
			<KeyBoard onClick={letsOpenProjects} />
			<RedPen onClick={letsOpenModal} />
			<MyPhoto onClick={letsOpenAbout} />
			<CoffeeCup />
			<MobilePhone onExternalLink={openExternalLink} />
			{/* {openModal &&
				<CallbackModal open={openModal} />
			} */}
			{openProjects &&
				<MyProjects open={openProjects} close={letsCloseProjects} onExternalLink={openExternalLink} />
			}
			{openAbout &&
				<AboutMe open={openAbout}
					close={letsCloseAbout}
					onExternalLink={openExternalLink} />
			}
			<ExternalLinkModal
				open={!!externalLink}
				url={externalLink?.url ?? ''}
				title={externalLink?.title ?? ''}
				close={closeExternalLink}
			/>
		</div>
	)
}