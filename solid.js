let context = []; // stack of effects LIFO (last in first out)

export function createSignal(value) {
  const subscribers = new Set();
  const read = () => {
    const observer = context[context.length - 1];
    if (observer) {
      console.log("Subscribing", observer.name);
      // subscribe the observer to changes in this signal
      subscribers.add(observer);
    }

    console.log("Reading value", value);
    return value;
  };
  const write = (newValue) => {
    console.log("Writing value", newValue);
    if (typeof newValue === "function") {
      newValue = newValue(value);
    }
    value = newValue;
    subscribers.forEach((subscriber) => subscriber());
  };
  return [read, write];
}

export function createEffect(effect) {
  context.push(effect);
  effect();
  context.pop();
}

export function createMemo(memo) {
  const [signal, setSignal] = createSignal();
  createEffect(() => {
    const value = memo();
    if (value !== signal()) {
      setSignal(value);
    }
  });
  return signal;
}
