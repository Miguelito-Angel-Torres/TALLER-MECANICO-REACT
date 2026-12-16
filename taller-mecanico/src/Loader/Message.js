import React from 'react'

const Message = ({ msg, bgColor }) => {
  let styles = {
    padding: "1rem",
    marginBottom: "1rem", // Corregido con 'm' al final
    textAlign: "center",
    color: "#fff",
    backgroundColor: bgColor,
    fontWeight: "bold",
    borderRadius: "0.5rem" // Opcional: bordes ligeramente redondeados para que combine con tus tarjetas
  }

  return (
    <div style={styles}>
      <p>{msg}</p>
    </div>
  )
}

export default Message