import * as React from "react"
import { cva } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { Icon } from "./icon"

/**
 * Form — Ant Design Open Source kit (Figma page Form).
 * API shape: Ant Design Form + Form.Item (subset). Visual from Form /
 * Form-Item/* / Vertical-Form-Item/*.
 *
 * Figma axes → props:
 *   Form Layout / Size / Items / Button → layout / size / children
 *   Form-Item Status → validateStatus
 *   Required / Optional / Tooltip / Help Text → required / optional / tooltip / help
 */

export type FormLayout = "horizontal" | "vertical" | "inline"
export type FormSize = "sm" | "default" | "lg"
export type ValidateStatus = "success" | "warning" | "error" | "validating" | ""

type NamePath = string | number | Array<string | number>

type RuleObject = {
  required?: boolean
  message?: React.ReactNode
  min?: number
  max?: number
  pattern?: RegExp
  type?: "string" | "number" | "email" | "url" | "array"
  whitespace?: boolean
  validator?: (
    rule: RuleObject,
    value: unknown
  ) => Promise<void> | void
}

type FieldError = { name: NamePath; errors: string[] }

type FormStore = {
  values: Record<string, unknown>
  errors: Record<string, string[]>
  setFieldValue: (name: string, value: unknown) => void
  setFieldsValue: (values: Record<string, unknown>) => void
  getFieldValue: (name: string) => unknown
  getFieldsValue: () => Record<string, unknown>
  setFieldError: (name: string, errors: string[]) => void
  validateFields: (names?: string[]) => Promise<Record<string, unknown>>
  resetFields: (names?: string[]) => void
  submit: () => void
  registerField: (name: string, meta: { rules?: RuleObject[]; initialValue?: unknown }) => () => void
}

export type FormInstance = {
  getFieldValue: (name: NamePath) => unknown
  getFieldsValue: () => Record<string, unknown>
  setFieldValue: (name: NamePath, value: unknown) => void
  setFieldsValue: (values: Record<string, unknown>) => void
  validateFields: (names?: NamePath[]) => Promise<Record<string, unknown>>
  resetFields: (names?: NamePath[]) => void
  submit: () => void
}

type FormContextValue = {
  store: FormStore
  layout: FormLayout
  size: FormSize
  labelCol?: number
  wrapperCol?: number
  requiredMark?: boolean | "optional"
  colon?: boolean
}

const FormContext = React.createContext<FormContextValue | null>(null)
const FormItemContext = React.createContext<{
  id?: string
  status?: ValidateStatus
  disabled?: boolean
} | null>(null)

/**
 * useForm() and <Form form={…}> must share one store. Otherwise Modal/Drawer
 * destroyOnClose remounts Form with a fresh empty store and drops values that
 * were set via form.setFieldsValue before open (edit modals look blank).
 */
type FormInstanceBag = {
  store: FormStore
  listeners: Set<() => void>
}
const formInstanceBag = new WeakMap<FormInstance, FormInstanceBag>()

function nameToString(name: NamePath): string {
  return Array.isArray(name) ? name.map(String).join(".") : String(name)
}

function getByPath(obj: Record<string, unknown>, path: string): unknown {
  return path.split(".").reduce<unknown>((acc, key) => {
    if (acc == null || typeof acc !== "object") return undefined
    return (acc as Record<string, unknown>)[key]
  }, obj)
}

function setByPath(
  obj: Record<string, unknown>,
  path: string,
  value: unknown
): Record<string, unknown> {
  const keys = path.split(".")
  const next = { ...obj }
  let cursor: Record<string, unknown> = next
  keys.forEach((key, i) => {
    if (i === keys.length - 1) {
      cursor[key] = value
    } else {
      const child = cursor[key]
      const cloned =
        child && typeof child === "object"
          ? { ...(child as Record<string, unknown>) }
          : {}
      cursor[key] = cloned
      cursor = cloned
    }
  })
  return next
}

async function runRules(
  rules: RuleObject[] | undefined,
  value: unknown
): Promise<string[]> {
  if (!rules?.length) return []
  const errors: string[] = []
  for (const rule of rules) {
    if (rule.required) {
      const empty =
        value == null ||
        value === "" ||
        (Array.isArray(value) && value.length === 0)
      if (empty) {
        errors.push(String(rule.message ?? "This field is required"))
        continue
      }
    }
    if (rule.whitespace && typeof value === "string" && value.trim() === "") {
      errors.push(String(rule.message ?? "Cannot be empty"))
      continue
    }
    if (rule.min != null) {
      if (typeof value === "string" && value.length < rule.min) {
        errors.push(String(rule.message ?? `Min length is ${rule.min}`))
      } else if (typeof value === "number" && value < rule.min) {
        errors.push(String(rule.message ?? `Min is ${rule.min}`))
      } else if (Array.isArray(value) && value.length < rule.min) {
        errors.push(String(rule.message ?? `Select at least ${rule.min}`))
      }
    }
    if (rule.max != null) {
      if (typeof value === "string" && value.length > rule.max) {
        errors.push(String(rule.message ?? `Max length is ${rule.max}`))
      } else if (typeof value === "number" && value > rule.max) {
        errors.push(String(rule.message ?? `Max is ${rule.max}`))
      }
    }
    // Skip format checks on empty optional values (Ant Design / async-validator behavior).
    if (rule.pattern && typeof value === "string" && value !== "" && !rule.pattern.test(value)) {
      errors.push(String(rule.message ?? "Invalid format"))
    }
    if (rule.type === "email" && typeof value === "string" && value !== "") {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        errors.push(String(rule.message ?? "Invalid email"))
      }
    }
    if (rule.validator) {
      try {
        await rule.validator(rule, value)
      } catch (err) {
        errors.push(err instanceof Error ? err.message : String(err))
      }
    }
  }
  return errors
}

function createFormStore(
  initialValues: Record<string, unknown>,
  listeners: Set<() => void>
): FormStore {
  let values = { ...initialValues }
  let errors: Record<string, string[]> = {}
  const fields = new Map<string, { rules?: RuleObject[]; initialValue?: unknown }>()

  const notify = () => listeners.forEach((l) => l())

  const store: FormStore = {
    get values() {
      return values
    },
    get errors() {
      return errors
    },
    setFieldValue(name, value) {
      values = setByPath(values, name, value)
      notify()
    },
    setFieldsValue(next) {
      values = { ...values, ...next }
      notify()
    },
    getFieldValue(name) {
      return getByPath(values, name)
    },
    getFieldsValue() {
      return { ...values }
    },
    setFieldError(name, fieldErrors) {
      errors = { ...errors, [name]: fieldErrors }
      notify()
    },
    async validateFields(names) {
      const targets = names ?? Array.from(fields.keys())
      const nextErrors = { ...errors }
      let hasError = false
      for (const name of targets) {
        const meta = fields.get(name)
        const fieldErrors = await runRules(
          meta?.rules,
          getByPath(values, name)
        )
        nextErrors[name] = fieldErrors
        if (fieldErrors.length) hasError = true
      }
      errors = nextErrors
      notify()
      if (hasError) {
        const list: FieldError[] = targets
          .filter((n) => (errors[n] ?? []).length)
          .map((n) => ({ name: n, errors: errors[n] }))
        const err = new Error("Validation failed") as Error & {
          errorFields: FieldError[]
          values: Record<string, unknown>
        }
        err.errorFields = list
        err.values = { ...values }
        throw err
      }
      return { ...values }
    },
    resetFields(names) {
      const targets = names ?? Array.from(fields.keys())
      let next = { ...values }
      const nextErrors = { ...errors }
      for (const name of targets) {
        const meta = fields.get(name)
        next = setByPath(
          next,
          name,
          meta?.initialValue !== undefined
            ? meta.initialValue
            : getByPath(initialValues, name)
        )
        nextErrors[name] = []
      }
      values = next
      errors = nextErrors
      notify()
    },
    submit() {
      // wired by Form
    },
    registerField(name, meta) {
      fields.set(name, meta)
      if (
        getByPath(values, name) === undefined &&
        meta.initialValue !== undefined
      ) {
        values = setByPath(values, name, meta.initialValue)
      }
      return () => {
        fields.delete(name)
      }
    },
  }

  return store
}

function useForm(form?: FormInstance): [FormInstance] {
  const listeners = React.useRef(new Set<() => void>()).current
  const storeRef = React.useRef<FormStore | null>(null)
  if (!storeRef.current) {
    storeRef.current = createFormStore({}, listeners)
  }
  const internal = storeRef.current

  const api = React.useMemo<FormInstance>(
    () => ({
      getFieldValue: (name) => internal.getFieldValue(nameToString(name as NamePath)),
      getFieldsValue: () => internal.getFieldsValue(),
      setFieldValue: (name, value) =>
        internal.setFieldValue(nameToString(name as NamePath), value),
      setFieldsValue: (v) => internal.setFieldsValue(v),
      validateFields: (names) =>
        internal.validateFields(names?.map((n) => nameToString(n as NamePath))),
      resetFields: (names) =>
        internal.resetFields(names?.map((n) => nameToString(n as NamePath))),
      submit: () => internal.submit(),
    }),
    [internal]
  )

  const instance = form ?? api
  if (!formInstanceBag.has(instance)) {
    formInstanceBag.set(instance, { store: internal, listeners })
  }

  return [instance]
}

/** Internal hook for Form to attach store */
function useFormStore(
  form?: FormInstance,
  initialValues?: Record<string, unknown>
): FormStore {
  const localListeners = React.useRef(new Set<() => void>()).current
  const linked = form ? formInstanceBag.get(form) : undefined
  const listeners = linked?.listeners ?? localListeners

  const [, bump] = React.useState(0)
  React.useEffect(() => {
    const l = () => bump((n) => n + 1)
    listeners.add(l)
    return () => {
      listeners.delete(l)
    }
  }, [listeners])

  const storeRef = React.useRef<FormStore | null>(null)
  if (!storeRef.current) {
    if (linked) {
      storeRef.current = linked.store
    } else {
      const created = createFormStore(initialValues ?? {}, listeners)
      storeRef.current = created
      if (form) {
        formInstanceBag.set(form, { store: created, listeners })
      }
    }
  }

  return storeRef.current
}

const formVariants = cva("w-full", {
  variants: {
    layout: {
      horizontal: "flex flex-col gap-6",
      vertical: "flex flex-col gap-6",
      inline: "flex flex-row flex-wrap items-start gap-x-4 gap-y-2",
    },
  },
  defaultVariants: { layout: "horizontal" },
})

export interface FormProps
  extends Omit<React.FormHTMLAttributes<HTMLFormElement>, "onSubmit" | "onChange"> {
  form?: FormInstance
  layout?: FormLayout
  size?: FormSize
  colon?: boolean
  requiredMark?: boolean | "optional"
  labelCol?: number
  wrapperCol?: number
  initialValues?: Record<string, unknown>
  onFinish?: (values: Record<string, unknown>) => void
  onFinishFailed?: (info: {
    values: Record<string, unknown>
    errorFields: FieldError[]
  }) => void
  onValuesChange?: (
    changed: Record<string, unknown>,
    all: Record<string, unknown>
  ) => void
  children?: React.ReactNode
}

const Form = React.forwardRef<HTMLFormElement, FormProps>(
  (
    {
      className,
      form,
      layout = "horizontal",
      size = "default",
      colon = true,
      requiredMark = true,
      labelCol = 6,
      wrapperCol = 18,
      initialValues,
      onFinish,
      onFinishFailed,
      onValuesChange,
      children,
      ...props
    },
    ref
  ) => {
    const store = useFormStore(form, initialValues)

    store.submit = () => {
      void store
        .validateFields()
        .then((values) => onFinish?.(values))
        .catch((err: Error & { errorFields?: FieldError[]; values?: Record<string, unknown> }) => {
          onFinishFailed?.({
            values: err.values ?? store.getFieldsValue(),
            errorFields: err.errorFields ?? [],
          })
        })
    }

    // Bridge public FormInstance methods if provided.
    // initialValues only seed a store created without useForm(); with
    // form={useForm()} the page owns fill via setFieldsValue (shadcn-style).
    React.useEffect(() => {
      if (!form) return
      form.submit = () => store.submit()
      form.validateFields = (names) =>
        store.validateFields(names?.map((n) => nameToString(n as NamePath)))
      form.resetFields = (names) =>
        store.resetFields(names?.map((n) => nameToString(n as NamePath)))
      form.getFieldsValue = () => store.getFieldsValue()
      form.getFieldValue = (name) =>
        store.getFieldValue(nameToString(name as NamePath))
      form.setFieldsValue = (v) => store.setFieldsValue(v)
      form.setFieldValue = (name, value) =>
        store.setFieldValue(nameToString(name as NamePath), value)
    }, [form, store])

    const ctx: FormContextValue = {
      store: {
        ...store,
        setFieldValue(name, value) {
          const prev = store.getFieldsValue()
          store.setFieldValue(name, value)
          onValuesChange?.({ [name]: value }, store.getFieldsValue())
          void prev
        },
      },
      layout,
      size,
      labelCol,
      wrapperCol,
      requiredMark,
      colon,
    }

    return (
      <FormContext.Provider value={ctx}>
        <form
          ref={ref}
          className={cn(formVariants({ layout }), className)}
          onSubmit={(e) => {
            e.preventDefault()
            store.submit()
          }}
          {...props}
        >
          {children}
        </form>
      </FormContext.Provider>
    )
  }
)
Form.displayName = "Form"

const itemVariants = cva("", {
  variants: {
    layout: {
      horizontal: "grid items-start gap-x-2",
      vertical: "flex flex-col gap-2",
      inline: "inline-flex items-center gap-2",
    },
  },
  defaultVariants: { layout: "horizontal" },
})

export interface FormItemProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  name?: NamePath
  label?: React.ReactNode
  rules?: RuleObject[]
  required?: boolean
  /** Figma Optional */
  optional?: boolean
  /** Figma Help Text / validate message */
  help?: React.ReactNode
  extra?: React.ReactNode
  /** Figma Status / State */
  validateStatus?: ValidateStatus
  hasFeedback?: boolean
  tooltip?: React.ReactNode
  htmlFor?: string
  initialValue?: unknown
  valuePropName?: string
  trigger?: string
  getValueFromEvent?: (...args: unknown[]) => unknown
  noStyle?: boolean
  children?: React.ReactElement | ((control: Record<string, unknown>) => React.ReactNode)
}

function statusIcon(status?: ValidateStatus) {
  if (status === "error") return <Icon name="close-circle" theme="filled" size="sm" className="text-destructive" />
  if (status === "warning") return <Icon name="info-circle" theme="filled" size="sm" className="text-warning" />
  if (status === "success") return <Icon name="check-circle" theme="filled" size="sm" className="text-success" />
  if (status === "validating") return <Icon name="loading" size="sm" spin className="text-primary" />
  return null
}

const FormItem = React.forwardRef<HTMLDivElement, FormItemProps>(
  (
    {
      className,
      name,
      label,
      rules,
      required,
      optional,
      help,
      extra,
      validateStatus,
      hasFeedback,
      tooltip,
      htmlFor,
      initialValue,
      valuePropName = "value",
      trigger = "onChange",
      getValueFromEvent,
      noStyle,
      children,
      style,
      ...props
    },
    ref
  ) => {
    const form = React.useContext(FormContext)
    const id = React.useId()
    const fieldName = name != null ? nameToString(name) : undefined

    const isRequired =
      required ?? rules?.some((r) => r.required) ?? false

    React.useEffect(() => {
      if (!form || !fieldName) return
      return form.store.registerField(fieldName, { rules, initialValue })
    }, [form, fieldName, rules, initialValue])

    if (!form) {
      return (
        <div ref={ref} className={className} style={style} {...props}>
          {typeof children === "function" ? children({}) : children}
        </div>
      )
    }

    const { store, layout, labelCol, wrapperCol, requiredMark, colon } = form
    const value = fieldName ? store.getFieldValue(fieldName) : undefined
    const errors = fieldName ? store.errors[fieldName] ?? [] : []
    const status: ValidateStatus =
      validateStatus ?? (errors.length ? "error" : "")

    const controlProps: Record<string, unknown> = {}
    if (fieldName) {
      // Keep null as null (InputNumber). Only coerce undefined → "" for text inputs.
      controlProps[valuePropName] =
        valuePropName === "checked"
          ? (value ?? false)
          : value === undefined
            ? ""
            : value
      controlProps.id = htmlFor ?? id
      controlProps[trigger] = (...args: unknown[]) => {
        const next = getValueFromEvent
          ? getValueFromEvent(...args)
          : defaultGetValueFromEvent(valuePropName, ...args)
        store.setFieldValue(fieldName, next)
        void store.validateFields([fieldName]).catch(() => undefined)
      }
    }

    const control =
      typeof children === "function"
        ? children(controlProps)
        : children
          ? React.cloneElement(children, {
              ...controlProps,
              ...(children.props as object),
              [trigger]: (...args: unknown[]) => {
                ;(controlProps[trigger] as (...a: unknown[]) => void)?.(...args)
                const childHandler = (children.props as Record<string, unknown>)[
                  trigger
                ]
                if (typeof childHandler === "function") {
                  ;(childHandler as (...a: unknown[]) => void)(...args)
                }
              },
            })
          : null

    const helpText = help ?? (errors[0] || undefined)
    const showOptional =
      optional || (requiredMark === "optional" && !isRequired)
    const labelSpan = labelCol ?? 6
    const wrapperSpan = wrapperCol ?? 18

    if (noStyle) {
      return (
        <FormItemContext.Provider value={{ id: htmlFor ?? id, status }}>
          <>{control}</>
        </FormItemContext.Provider>
      )
    }

    const labelNode = label != null ? (
      <label
        htmlFor={htmlFor ?? id}
        className={cn(
          "inline-flex items-center gap-1 text-sm leading-[32px] text-foreground",
          layout === "horizontal" && "justify-end text-right",
          layout === "vertical" && "leading-[22px]"
        )}
        style={
          layout === "horizontal"
            ? { width: `${(labelSpan / 24) * 100}%`, flexShrink: 0 }
            : undefined
        }
      >
        {isRequired && requiredMark !== false && requiredMark !== "optional" ? (
          <span className="text-destructive" aria-hidden>
            *
          </span>
        ) : null}
        <span>{label}</span>
        {showOptional ? (
          <span className="text-foreground-secondary">(optional)</span>
        ) : null}
        {tooltip ? (
          <span title={typeof tooltip === "string" ? tooltip : undefined} className="text-muted-foreground">
            <Icon name="question-circle" size="sm" />
          </span>
        ) : null}
        {colon && layout !== "vertical" ? <span>:</span> : null}
      </label>
    ) : null

    return (
      <FormItemContext.Provider value={{ id: htmlFor ?? id, status }}>
        <div
          ref={ref}
          className={cn(
            itemVariants({ layout }),
            layout === "horizontal" && "flex flex-row items-start gap-2",
            className
          )}
          style={style}
          {...props}
        >
          {labelNode}
          <div
            className={cn("min-w-0 flex-1", layout === "inline" && "inline-flex flex-col")}
            style={
              layout === "horizontal" && label != null
                ? { width: `${(wrapperSpan / 24) * 100}%`, flex: "0 0 auto" }
                : undefined
            }
          >
            <div className="relative flex items-center gap-2">
              <div className="min-w-0 flex-1">{control}</div>
              {hasFeedback ? statusIcon(status) : null}
            </div>
            {helpText ? (
              <div
                className={cn(
                  "mt-1 text-sm leading-[22px]",
                  status === "error" && "text-destructive",
                  status === "warning" && "text-warning",
                  !status && "text-foreground-secondary"
                )}
              >
                {helpText}
              </div>
            ) : null}
            {extra ? (
              <div className="mt-1 text-sm text-foreground-secondary">{extra}</div>
            ) : null}
          </div>
        </div>
      </FormItemContext.Provider>
    )
  }
)
FormItem.displayName = "Form.Item"

function defaultGetValueFromEvent(valuePropName: string, ...args: unknown[]) {
  const event = args[0]
  if (
    event &&
    typeof event === "object" &&
    "target" in event &&
    (event as { target: unknown }).target
  ) {
    const target = (event as { target: Record<string, unknown> }).target
    return valuePropName in target ? target[valuePropName] : target.value
  }
  return event
}

const FormNamespace = Object.assign(Form, {
  Item: FormItem,
  useForm,
})

export {
  FormNamespace as Form,
  FormItem,
  useForm,
  formVariants,
}
