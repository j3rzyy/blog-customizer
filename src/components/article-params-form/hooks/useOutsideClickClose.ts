import { RefObject, useEffect } from 'react';

type UseOutsideClickClose = {
	isOpen: boolean;
	setOpen: (newValue: boolean) => void;
	asideRef: RefObject<HTMLElement>;
};

export function useOutsideClickClose({
	isOpen,
	setOpen,
	asideRef,
}: UseOutsideClickClose) {
	useEffect(() => {
		if (!isOpen) return;

		const handleClickOutside = (event: MouseEvent) => {
			if (
				asideRef?.current &&
				!asideRef?.current.contains(event.target as Node)
			) {
				setOpen(false);
			}
		};

		document.addEventListener('mousedown', handleClickOutside);

		return () => {
			document.removeEventListener('mousedown', handleClickOutside);
		};
	}, [isOpen]);
}
