import { useEffect } from 'react'

// Exercise 1: Higher Order Component named withLogger
function withLogger(WrappedComponent, componentName) {
  return function LoggedComponent(props) {
    useEffect(() => {
      console.log(`[withLogger] ${componentName} mounted`)
      return () => {
        console.log(`[withLogger] ${componentName} unmounted`)
      }
    }, [])

    console.log(`[withLogger] ${componentName} rendered with props:`, props)
    return <WrappedComponent {...props} />
  }
}

export default withLogger
