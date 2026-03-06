import React from "react";

/**
 * Type des props attendues par le composant Greeting.
 * Ici, name est une chaîne de caractères obligatoire.
 */
type GreetingProps = {
  name: string;
};

/**
 * Composant fonctionnel typé en TypeScript.
 * Il affiche un message de bienvenue avec le prénom/nom reçu en props.
 */
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  return <div>Bonjour, {name} !</div>;
};

export default Greeting;