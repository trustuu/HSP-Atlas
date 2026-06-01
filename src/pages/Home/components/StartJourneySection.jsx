const StartJourneySection = ({ onStartClick }) => {
  return (
    <section className="container mx-auto px-4 py-12 md:py-16">
      <div className="max-w-2xl mx-auto text-center">
        <button
          onClick={onStartClick}
          className="min-h-[48px] w-full max-w-[200px] py-3.5 bg-amber-700/80 hover:bg-amber-600 text-amber-50 rounded-lg transition-colors duration-200 text-base font-medium"
        >
          开始体验
        </button>
      </div>
    </section>
  )
}

export default StartJourneySection