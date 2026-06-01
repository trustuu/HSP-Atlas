import AppLayout from '../../../layouts/AppLayout'

const TransitionShell = ({ children, maxWidth = 'max-w-2xl' }) => {
  return (
    <AppLayout>
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className={`${maxWidth} mx-auto`}>
          {children}
        </div>
      </div>
    </AppLayout>
  )
}

export default TransitionShell
