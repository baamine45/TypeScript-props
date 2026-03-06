import React, { Component } from "react";

/**
 * Le composant Counter ne reçoit aucune prop pour le moment.
 * On définit quand même un type pour garder une structure claire.
 */
type CounterProps = {};

/**
 * Type du state du compteur.
 * count est un nombre.
 */
type CounterState = {
  count: number;
};

/**
 * Composant classe typé :
 * - Props : CounterProps
 * - State : CounterState
 */
class Counter extends Component<CounterProps, CounterState> {
  /**
   * Initialisation du state avec un compteur à 0.
   */
  state: CounterState = {
    count: 0,
  };

  /**
   * Incrémente le compteur.
   * On utilise la forme "fonction" de setState pour être sûr de partir
   * de la valeur la plus récente (bonne pratique React).
   */
  increment = (): void => {
    this.setState((prevState) => ({
      count: prevState.count + 1,
    }));
  };

  render() {
    return (
      <div>
        <p>Count : {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

export default Counter;