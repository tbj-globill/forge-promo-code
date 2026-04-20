import React, { useState, useCallback, useRef, useEffect } from 'react';
import ForgeReconciler, { Box, Label, RequiredAsterisk, Textfield } from '@forge/react';
import { CustomFieldEdit } from '@forge/react/jira';
import { view } from '@forge/bridge';

const VALID_PROMO_CODE = "PROMO123"

const Edit = () => {
	const pendingValidationRef = useRef(null)
	const [promoCode, setPromoCode] = useState("")
	const [status, setStatus] = useState(null)

	useEffect(() => {
		if (!promoCode) return;
		if (status !== null) return

		const timeout = setTimeout(async () => {
			setStatus("loading");

			const isValid = promoCode === VALID_PROMO_CODE

			if (isValid) {
				setStatus("valid");
				setPromoCode(`VALID:${promoCode}`);
			} else {
				setStatus("invalid");
				setPromoCode(`INVALID:${promoCode}`);
			}
		}, 1000);

		return () => clearTimeout(timeout);
	}, [promoCode])

	const onSubmit = useCallback(async () => {
		try {
			console.log(promoCode)
			await view.submit(promoCode);
		} catch (e) {
			console.error(e);
		}
	}, [view, promoCode]);

	const handleOnChange = useCallback((e) => {
		setPromoCode(e.target.value);
	}, []);

	const handleFocus = () => {
		setPromoCode((prev) => prev.replace(/^(INVALID:|VALID:)\s*/, ""))
	}

	return (
		<CustomFieldEdit onSubmit={onSubmit}>
			<Box>
				<Label labelFor='promoCode'>Promo Code</Label>
				<Textfield name='promoCode' onChange={handleOnChange} 
					placeholder='Enter your promo code.'
					onFocus={handleFocus}
				/>
			</Box>
		</CustomFieldEdit>
	);
};

ForgeReconciler.render(
	<React.StrictMode>
		<Edit />
	</React.StrictMode>
);
