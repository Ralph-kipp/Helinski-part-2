const OpenCountryButton = () => {

    const openPage = () => {
        <Country country={country} />
    }

  return (
    <button onClick={openPage}>Show details</button>
  )
}