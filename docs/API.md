# [![flæði](../flaedi-logo.svg)](https://www.npmjs.com/package/@fimbul-works/flaedi)

## Type Aliases

### AnimationFunction

```ts
type AnimationFunction = (deltaMs) => number;
```

A function that returns the current animation progress between 0...1.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `deltaMs` | `number` | The time elapsed since the last frame in milliseconds. |

#### Returns

`number`

The current animation progress.

## Functions

### animate()

```ts
function animate(callback): () => void;
```

Animate a tween

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `callback` | [`AnimationFunction`](#animationfunction) | The tween to animate |

#### Returns

A function to stop the animation

() => `void`

***

### createTween()

```ts
function createTween(durationMs, easing?): AnimationFunction;
```

Create a tweening function.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `durationMs` | `number` | Duration of the tween in milliseconds |
| `easing?` | (`t`) => `number` | Easing function |

#### Returns

[`AnimationFunction`](#animationfunction)

Tweening function, which optionally accepts the current delta in milliseconds, and reurns the current progress.

***

### easeInBack()

```ts
function easeInBack(t): number;
```

Ease in with anticipation (pulls back before going forward).

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `t` | `number` | Number to ease |

#### Returns

`number`

Interpolated value

***

### easeInBounce()

```ts
function easeInBounce(t): number;
```

Ease in bouncing; accelerating from zero velocity.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `t` | `number` | Number to ease |

#### Returns

`number`

Interpolated value

***

### easeInCubic()

```ts
function easeInCubic(t): number;
```

Ease in cubic; accelerating from zero velocity.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `t` | `number` | Number to ease |

#### Returns

`number`

Interpolated value

***

### easeInElastic()

```ts
function easeInElastic(t): number;
```

Ease in elastically; accelerating from zero velocity.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `t` | `number` | Number to ease |

#### Returns

`number`

Interpolated value

***

### easeInExpo()

```ts
function easeInExpo(t): number;
```

Ease in exponentially; accelerating from zero velocity.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `t` | `number` | Number to ease |

#### Returns

`number`

Interpolated value

***

### easeInOutBack()

```ts
function easeInOutBack(t): number;
```

Ease in-out with anticipation and overshoot.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `t` | `number` | Number to ease |

#### Returns

`number`

Interpolated value

***

### easeInOutBounce()

```ts
function easeInOutBounce(t): number;
```

Ease in-out bouncing.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `t` | `number` | Number to ease |

#### Returns

`number`

Interpolated value

***

### easeInOutCubic()

```ts
function easeInOutCubic(t): number;
```

Ease in-out cubic; acceleration until halfway, then deceleration.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `t` | `number` | Number to ease |

#### Returns

`number`

Interpolated value

***

### easeInOutElastic()

```ts
function easeInOutElastic(t): number;
```

Ease in-out elastically.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `t` | `number` | Number to ease |

#### Returns

`number`

Interpolated value

***

### easeInOutExpo()

```ts
function easeInOutExpo(t): number;
```

Ease in-out exponentially; acceleration until halfway, then deceleration.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `t` | `number` | Number to ease |

#### Returns

`number`

Interpolated value

***

### easeInOutQuad()

```ts
function easeInOutQuad(t): number;
```

Ease in-out quadratic; acceleration until halfway, then deceleration.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `t` | `number` | Number to ease |

#### Returns

`number`

Interpolated value

***

### easeInOutQuart()

```ts
function easeInOutQuart(t): number;
```

Ease in-out quartic; acceleration until halfway, then deceleration.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `t` | `number` | Number to ease |

#### Returns

`number`

Interpolated value

***

### easeInOutQuint()

```ts
function easeInOutQuint(t): number;
```

Ease in-out quintic; acceleration until halfway, then deceleration.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `t` | `number` | Number to ease |

#### Returns

`number`

Interpolated value

***

### easeInQuad()

```ts
function easeInQuad(t): number;
```

Ease in quadratic; accelerating from zero velocity.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `t` | `number` | Number to ease |

#### Returns

`number`

Interpolated value

***

### easeInQuart()

```ts
function easeInQuart(t): number;
```

Ease in quartic; accelerating from zero velocity.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `t` | `number` | Number to ease |

#### Returns

`number`

Interpolated value

***

### easeInQuint()

```ts
function easeInQuint(t): number;
```

Ease in quintic; accelerating from zero velocity.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `t` | `number` | Number to ease |

#### Returns

`number`

Interpolated value

***

### easeOutBack()

```ts
function easeOutBack(t): number;
```

Ease out with overshoot (goes past target then settles).

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `t` | `number` | Number to ease |

#### Returns

`number`

Interpolated value

***

### easeOutBounce()

```ts
function easeOutBounce(t): number;
```

Ease out bouncing; decelerating to zero velocity.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `t` | `number` | Number to ease |

#### Returns

`number`

Interpolated value

***

### easeOutCubic()

```ts
function easeOutCubic(t): number;
```

Ease out cubic; decelerating to zero velocity.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `t` | `number` | Number to ease |

#### Returns

`number`

Interpolated value

***

### easeOutElastic()

```ts
function easeOutElastic(t): number;
```

Ease out elastically; decelerating to zero velocity.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `t` | `number` | Number to ease |

#### Returns

`number`

Interpolated value

***

### easeOutExpo()

```ts
function easeOutExpo(t): number;
```

Ease out exponentially; decelerating to zero velocity.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `t` | `number` | Number to ease |

#### Returns

`number`

Interpolated value

***

### easeOutQuad()

```ts
function easeOutQuad(t): number;
```

Ease out quadratic; decelerating to zero velocity.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `t` | `number` | Number to ease |

#### Returns

`number`

Interpolated value

***

### easeOutQuart()

```ts
function easeOutQuart(t): number;
```

Ease out quartic; decelerating to zero velocity.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `t` | `number` | Number to ease |

#### Returns

`number`

Interpolated value

***

### easeOutQuint()

```ts
function easeOutQuint(t): number;
```

Ease out quntic; decelerating to zero velocity.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `t` | `number` | Number to ease |

#### Returns

`number`

Interpolated value

***

### linear()

```ts
function linear(t): number;
```

Ease linearly; no easing, no acceleration.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `t` | `number` | Number to ease |

#### Returns

`number`

Interpolated value

***

### smoothstep()

```ts
function smoothstep(x): number;
```

Smoothly interpolate between two values.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `x` | `number` | Number to ease |

#### Returns

`number`

Interpolated value

***

### tween()

```ts
function tween<T, K>(
   object, 
   property, 
   to, 
   durationMs, 
   easing?
): Promise<void> & {
  stop: () => void;
};
```

Tween an object value to a target value.

#### Type Parameters

| Type Parameter | Default type | Description |
| ------ | ------ | ------ |
| <a id="type-parameter-t"></a> `T` | - | Type of object |
| <a id="type-parameter-k"></a> `K` *extends* `string` \| `number` \| `symbol` | keyof `T` | Object property |

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `object` | `T` | The object to tween |
| `property` | `K` | The property name to tween |
| `to` | `number` | The target value |
| `durationMs` | `number` | The duration of the tween in milliseconds |
| `easing?` | (`t`) => `number` | The easing function to use |

#### Returns

`Promise`\<`void`\> & \{
  `stop`: () => `void`;
\}

A function to stop the tween
