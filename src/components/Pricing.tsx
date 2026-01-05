import './Pricing.css'

export type Plan = 'monthly' | 'yearly' | 'school'

interface PricingProps {
    onSubscribe?: (plan: Plan) => void
}

export default function Pricing({ onSubscribe }: PricingProps) {
    const handleSubscribe = (plan: Plan) => {
        if (onSubscribe) onSubscribe(plan)
        else alert(`Subscribing to: ${plan}`)
    }

    return (
        <section id="packages" className="pricing" aria-label="Subscription plans">
            <h2 className="pricing__title">Choose your plan</h2>

            <div className="pricing__grid">
                {/* Monthly */}
                <article className="pricing__card pricing__card--monthly" aria-label="Monthly plan">
                    <header className="pricing__head">
                        <h3 className="pricing__plan">Monthly</h3>
                        <p className="pricing__price">
                            <span className="pricing__currency">£**</span>
                            <span className="pricing__per">/month</span>
                        </p>
                    </header>
                    <footer className="pricing__cta">
                        <button
                            type="button"
                            className="pricing__btn pricing__btn--monthly"
                            onClick={() => handleSubscribe('monthly')}
                        >
                            Subscribe
                        </button>
                    </footer>
                </article>

                {/* Yearly */}
                <article className="pricing__card pricing__card--yearly" aria-label="Yearly plan">
                    <header className="pricing__head">
                        <h3 className="pricing__plan">Yearly</h3>
                        <p className="pricing__price">
                            <span className="pricing__currency">£**</span>
                            <span className="pricing__per">/year</span>
                        </p>
                        <span className="pricing__badge">Save 17%</span>
                    </header>
                    <footer className="pricing__cta">
                        <button
                            type="button"
                            className="pricing__btn pricing__btn--yearly"
                            onClick={() => handleSubscribe('yearly')}
                        >
                            Subscribe
                        </button>
                    </footer>
                </article>

                {/* School Multi User */}
                <article className="pricing__card pricing__card--school" aria-label="School Multi User plan">
                    <header className="pricing__head">
                        <h3 className="pricing__plan">School Multi User</h3>
                        <p className="pricing__price">
                            <span className="pricing__currency">£**</span>
                            <span className="pricing__per">/teacher per year</span>
                        </p>
                        <span className="pricing__badge">Save 17%</span>
                    </header>
                    <footer className="pricing__cta">
                        <button
                            type="button"
                            className="pricing__btn pricing__btn--school"
                            onClick={() => handleSubscribe('school')}
                        >
                            Subscribe
                        </button>
                    </footer>
                </article>
            </div>
        </section>
    )
}