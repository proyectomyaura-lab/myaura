
export type AuraCondition<T> = (values: T) => boolean;

export type AuraConditionalRule<T> = {
  visible?: AuraCondition<T>;
  required?: AuraCondition<T>;
};

export function evaluateConditionalRule<T>(
  rule: AuraConditionalRule<T>,
  values: T
) {
  const visible = rule.visible?.(values) ?? true;

  return {
    visible,
    required: visible && (rule.required?.(values) ?? false),
  };
}
