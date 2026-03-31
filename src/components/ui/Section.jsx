import Container from './Container'

const Section = ({
  id,
  children,
  className = '',
  bgColor = 'bg-white',
  paddingY = 'py-16 md:py-24'
}) => {
  return (
    <section id={id} className={`${bgColor} ${paddingY} ${className}`}>
      <Container>
        {children}
      </Container>
    </section>
  )
}

export default Section
