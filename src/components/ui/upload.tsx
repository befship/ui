import * as React from "react"
import { cva } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { Button } from "./button"
import { Icon } from "./icon"

/**
 * Upload — Ant Design Open Source kit (Figma page Upload).
 * API shape: Ant Design Upload. Visual from Upload / Upload-Drag /
 * Upload-Picture-Card / Upload-File-List-Item.
 *
 * Figma axes → props:
 *   Type file|picture → listType text|picture
 *   Upload-Drag → type="drag"
 *   Upload-Picture-Card Status → listType="picture-card" + file.status
 *   Upload-File-List-Item Status → list item hover/error (CSS + status)
 *   Uploaded → fileList length
 */

export type UploadFileStatus = "uploading" | "done" | "error" | "removed"

export interface UploadFile<T = unknown> {
  uid: string
  name: string
  status?: UploadFileStatus
  percent?: number
  url?: string
  thumbUrl?: string
  size?: number
  type?: string
  originFileObj?: File
  response?: T
  error?: unknown
  [key: string]: unknown
}

export interface UploadChangeParam<T = UploadFile> {
  file: T
  fileList: T[]
  event?: { percent?: number }
}

export type BeforeUploadValueType = boolean | string | void | Blob | File

export interface UploadProps
  extends Omit<
    React.HTMLAttributes<HTMLDivElement>,
    "onChange" | "onProgress"
  > {
  /** Figma Upload-Drag vs click Upload */
  type?: "select" | "drag"
  /** Figma Type file|picture + Upload-Picture-Card */
  listType?: "text" | "picture" | "picture-card"
  fileList?: UploadFile[]
  defaultFileList?: UploadFile[]
  onChange?: (info: UploadChangeParam) => void
  beforeUpload?: (
    file: File,
    fileList: File[]
  ) => BeforeUploadValueType | Promise<BeforeUploadValueType>
  accept?: string
  multiple?: boolean
  disabled?: boolean
  maxCount?: number
  showUploadList?:
    | boolean
    | {
        showRemoveIcon?: boolean
        showPreviewIcon?: boolean
        showDownloadIcon?: boolean
      }
  children?: React.ReactNode
  /** Directory upload */
  directory?: boolean
  name?: string
  openFileDialogOnClick?: boolean
  onRemove?: (file: UploadFile) => void | boolean | Promise<void | boolean>
  onPreview?: (file: UploadFile) => void
  onDrop?: (event: React.DragEvent<HTMLDivElement>) => void
  customRequest?: (options: {
    file: File
    onSuccess: (response?: unknown) => void
    onError: (error: Error) => void
    onProgress: (event: { percent: number }) => void
  }) => void
}

const pictureCardVariants = cva(
  [
    "relative flex size-[104px] flex-col items-center justify-center overflow-hidden",
    "rounded-[8px] border border-border bg-background text-sm",
    "transition-colors",
  ].join(" "),
  {
    variants: {
      status: {
        normal: "border-border",
        uploading: "border-border bg-accent",
        error: "border-destructive",
        hovered: "border-border",
      },
    },
    defaultVariants: {
      status: "normal",
    },
  }
)

function uid() {
  return `upload-${Date.now()}-${Math.random().toString(16).slice(2)}`
}

function fileToUploadFile(file: File): UploadFile {
  const preview =
    file.type.startsWith("image/") ? URL.createObjectURL(file) : undefined
  return {
    uid: uid(),
    name: file.name,
    size: file.size,
    type: file.type,
    originFileObj: file,
    status: "done",
    percent: 100,
    url: preview,
    thumbUrl: preview,
  }
}

function getShowUploadList(showUploadList: UploadProps["showUploadList"]) {
  if (showUploadList === false) {
    return {
      show: false,
      showRemoveIcon: false,
      showPreviewIcon: false,
      showDownloadIcon: false,
    }
  }
  const cfg = typeof showUploadList === "object" ? showUploadList : {}
  return {
    show: true,
    showRemoveIcon: cfg.showRemoveIcon !== false,
    showPreviewIcon: cfg.showPreviewIcon !== false,
    showDownloadIcon: !!cfg.showDownloadIcon,
  }
}

type UploadListProps = {
  listType: NonNullable<UploadProps["listType"]>
  fileList: UploadFile[]
  disabled?: boolean
  showRemoveIcon: boolean
  showPreviewIcon: boolean
  onRemove: (file: UploadFile) => void
  onPreview?: (file: UploadFile) => void
}

function UploadList({
  listType,
  fileList,
  disabled,
  showRemoveIcon,
  showPreviewIcon,
  onRemove,
  onPreview,
}: UploadListProps) {
  if (listType === "picture-card") {
    return (
      <>
        {fileList.map((file) => {
          const isError = file.status === "error"
          const isUploading = file.status === "uploading"
          return (
            <div
              key={file.uid}
              className={cn(
                pictureCardVariants({
                  status: isError
                    ? "error"
                    : isUploading
                      ? "uploading"
                      : "normal",
                }),
                "group"
              )}
            >
              {isUploading ? (
                <div className="flex w-full flex-col items-center gap-2 px-2">
                  <span className="text-sm text-foreground">Uploading</span>
                  <div className="h-0.5 w-[88px] overflow-hidden rounded-full bg-border">
                    <div
                      className="h-full bg-primary transition-all"
                      style={{ width: `${file.percent ?? 0}%` }}
                    />
                  </div>
                </div>
              ) : (
                <>
                  {file.thumbUrl || file.url ? (
                    <img
                      src={file.thumbUrl || file.url}
                      alt={file.name}
                      className="size-[86px] object-cover"
                    />
                  ) : (
                    <div className="flex flex-col items-center gap-1 px-2 text-center">
                      <Icon
                        name="file"
                        className={cn(
                          "size-7",
                          isError
                            ? "text-destructive"
                            : "text-foreground-secondary"
                        )}
                      />
                      <span
                        className={cn(
                          "line-clamp-2 w-[88px] text-xs",
                          isError ? "text-destructive" : "text-foreground"
                        )}
                      >
                        {file.name}
                      </span>
                    </div>
                  )}
                  <div
                    className={cn(
                      "absolute inset-0 hidden items-center justify-center gap-2 bg-black/50 text-white",
                      !isUploading && "group-hover:flex"
                    )}
                  >
                    {showPreviewIcon && (file.url || file.thumbUrl) ? (
                      <button
                        type="button"
                        className="inline-flex size-6 items-center justify-center"
                        aria-label="Preview"
                        onClick={() => onPreview?.(file)}
                      >
                        <Icon name="eye" className="size-4" />
                      </button>
                    ) : null}
                    {showRemoveIcon && !disabled ? (
                      <button
                        type="button"
                        className="inline-flex size-6 items-center justify-center"
                        aria-label="Remove"
                        onClick={() => onRemove(file)}
                      >
                        <Icon name="delete" theme="filled" className="size-4" />
                      </button>
                    ) : null}
                  </div>
                </>
              )}
            </div>
          )
        })}
      </>
    )
  }

  return (
    <div
      className={cn(
        "mt-2 flex flex-col",
        listType === "picture" ? "gap-2" : "gap-1"
      )}
    >
      {fileList.map((file) => {
        const isError = file.status === "error"
        const isUploading = file.status === "uploading"
        if (listType === "picture") {
          return (
            <div
              key={file.uid}
              className={cn(
                "group flex h-16 items-center gap-3 rounded-[8px] border border-border px-2",
                "hover:bg-accent",
                isError && "border-destructive"
              )}
            >
              <div className="flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-[4px] bg-accent">
                {file.thumbUrl || file.url ? (
                  <img
                    src={file.thumbUrl || file.url}
                    alt={file.name}
                    className="size-full object-cover"
                  />
                ) : (
                  <Icon name="file" className="size-5 text-foreground-secondary" />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <div
                  className={cn(
                    "truncate text-sm",
                    isError ? "text-destructive" : "text-primary"
                  )}
                >
                  {file.name}
                </div>
                {isUploading ? (
                  <div className="mt-1 h-0.5 w-full overflow-hidden rounded-full bg-border">
                    <div
                      className="h-full bg-primary transition-all"
                      style={{ width: `${file.percent ?? 0}%` }}
                    />
                  </div>
                ) : null}
              </div>
              {showRemoveIcon && !disabled ? (
                <button
                  type="button"
                  className="inline-flex size-5 items-center justify-center text-foreground-secondary opacity-0 group-hover:opacity-100 hover:text-foreground"
                  aria-label="Remove"
                  onClick={() => onRemove(file)}
                >
                  <Icon name="close" className="size-3" />
                </button>
              ) : null}
            </div>
          )
        }

        return (
          <div
            key={file.uid}
            className={cn(
              "group flex h-[22px] items-center gap-2 rounded-[4px] px-1 text-sm hover:bg-accent",
              isError && "text-destructive"
            )}
          >
            <Icon
              name="paper-clip"
              className={cn(
                "size-3.5 shrink-0",
                isError ? "text-destructive" : "text-foreground-secondary"
              )}
            />
            <span
              className={cn(
                "min-w-0 flex-1 truncate",
                isError ? "text-destructive" : "text-primary"
              )}
            >
              {file.name}
            </span>
            {isUploading ? (
              <Icon name="loading" spin className="size-3.5 text-primary" />
            ) : null}
            {showRemoveIcon && !disabled ? (
              <button
                type="button"
                className="inline-flex size-4 shrink-0 items-center justify-center text-foreground-secondary opacity-0 group-hover:opacity-100 hover:text-foreground"
                aria-label="Remove"
                onClick={() => onRemove(file)}
              >
                <Icon name="close" className="size-3" />
              </button>
            ) : null}
          </div>
        )
      })}
    </div>
  )
}

const Upload = React.forwardRef<HTMLDivElement, UploadProps>(
  (
    {
      className,
      type = "select",
      listType = "text",
      fileList: fileListProp,
      defaultFileList,
      onChange,
      beforeUpload,
      accept,
      multiple = false,
      disabled = false,
      maxCount,
      showUploadList = true,
      children,
      directory = false,
      name,
      openFileDialogOnClick = true,
      onRemove,
      onPreview,
      onDrop,
      customRequest,
      style,
      ...props
    },
    ref
  ) => {
    const inputRef = React.useRef<HTMLInputElement>(null)
    const [uncontrolled, setUncontrolled] = React.useState<UploadFile[]>(
      () => defaultFileList ?? []
    )
    const [dragOver, setDragOver] = React.useState(false)
    const fileList = fileListProp ?? uncontrolled
    const listOpts = getShowUploadList(showUploadList)

    const setFileList = (next: UploadFile[], file: UploadFile) => {
      if (fileListProp === undefined) setUncontrolled(next)
      onChange?.({ file, fileList: next })
    }

    const mergedDisabled =
      disabled ||
      (maxCount !== undefined && maxCount <= fileList.length && maxCount === 1)

    const processFiles = async (files: File[]) => {
      if (disabled) return
      let incoming = files
      if (maxCount !== undefined) {
        const remain = Math.max(0, maxCount - fileList.length)
        if (maxCount === 1) {
          incoming = files.slice(0, 1)
        } else {
          incoming = files.slice(0, remain)
        }
        if (incoming.length === 0) return
      }

      let nextList = maxCount === 1 ? [] : [...fileList]

      for (const raw of incoming) {
        let file = raw
        if (beforeUpload) {
          try {
            const result = await beforeUpload(raw, incoming)
            if (result === false) {
              const local = fileToUploadFile(raw)
              nextList = maxCount === 1 ? [local] : [...nextList, local]
              if (maxCount === 1) {
                setFileList(nextList, local)
                return
              }
              setFileList(nextList, local)
              continue
            }
            if (result instanceof Blob) {
              file =
                result instanceof File
                  ? result
                  : new File([result], raw.name, { type: raw.type })
            }
          } catch {
            const errFile: UploadFile = {
              ...fileToUploadFile(raw),
              status: "error",
            }
            nextList = [...nextList, errFile]
            setFileList(nextList, errFile)
            continue
          }
        }

        const uploading: UploadFile = {
          ...fileToUploadFile(file),
          status: customRequest ? "uploading" : "done",
          percent: customRequest ? 0 : 100,
        }

        nextList = maxCount === 1 ? [uploading] : [...nextList, uploading]
        setFileList(nextList, uploading)

        if (customRequest) {
          const currentUid = uploading.uid
          customRequest({
            file,
            onProgress: ({ percent }) => {
              nextList = nextList.map((f) =>
                f.uid === currentUid
                  ? { ...f, percent, status: "uploading" as const }
                  : f
              )
              const current = nextList.find((f) => f.uid === currentUid)!
              setFileList(nextList, current)
            },
            onSuccess: (response) => {
              nextList = nextList.map((f) =>
                f.uid === currentUid
                  ? {
                      ...f,
                      status: "done" as const,
                      percent: 100,
                      response,
                    }
                  : f
              )
              const current = nextList.find((f) => f.uid === currentUid)!
              setFileList(nextList, current)
            },
            onError: (error) => {
              nextList = nextList.map((f) =>
                f.uid === currentUid
                  ? { ...f, status: "error" as const, error }
                  : f
              )
              const current = nextList.find((f) => f.uid === currentUid)!
              setFileList(nextList, current)
            },
          })
        }
      }
    }

    const openDialog = () => {
      if (mergedDisabled || !openFileDialogOnClick) return
      inputRef.current?.click()
    }

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const files = Array.from(e.target.files ?? [])
      e.target.value = ""
      void processFiles(files)
    }

    const handleRemove = async (file: UploadFile) => {
      if (disabled) return
      if (onRemove) {
        const result = await onRemove(file)
        if (result === false) return
      }
      const next = fileList.filter((f) => f.uid !== file.uid)
      setFileList(next, { ...file, status: "removed" })
    }

    const hidePictureCardTrigger =
      listType === "picture-card" &&
      maxCount !== undefined &&
      fileList.length >= maxCount

    const renderSelectTrigger = () => {
      if (listType === "picture-card" && hidePictureCardTrigger) return null

      if (children) {
        if (React.isValidElement(children)) {
          const child = children as React.ReactElement<{
            onClick?: React.MouseEventHandler
            disabled?: boolean
          }>
          return React.cloneElement(child, {
            disabled: mergedDisabled || child.props.disabled,
            onClick: (e: React.MouseEvent) => {
              child.props.onClick?.(e)
              if (!e.defaultPrevented) openDialog()
            },
          })
        }
        return (
          <span
            role="button"
            tabIndex={mergedDisabled ? -1 : 0}
            onClick={openDialog}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault()
                openDialog()
              }
            }}
          >
            {children}
          </span>
        )
      }

      if (listType === "picture-card") {
        return (
          <button
            type="button"
            disabled={mergedDisabled}
            className={cn(
              pictureCardVariants({ status: "normal" }),
              "cursor-pointer border-dashed bg-accent text-foreground-secondary",
              "hover:border-primary-hover hover:text-primary",
              mergedDisabled && "pointer-events-none opacity-50"
            )}
            onClick={openDialog}
          >
            <Icon name="plus" className="size-5" />
            <div className="mt-1 text-sm">Upload</div>
          </button>
        )
      }

      return (
        <Button
          type="button"
          variant="secondary"
          disabled={mergedDisabled}
          onClick={openDialog}
        >
          <Icon name="upload" className="size-4" />
          Click to Upload
        </Button>
      )
    }

    const inputNode = (
      <input
        ref={inputRef}
        type="file"
        className="hidden"
        accept={accept}
        multiple={multiple || (maxCount !== undefined && maxCount > 1)}
        disabled={mergedDisabled}
        name={name}
        {...(directory
          ? ({ webkitdirectory: "", directory: "" } as React.InputHTMLAttributes<HTMLInputElement>)
          : {})}
        onChange={handleInputChange}
      />
    )

    if (type === "drag") {
      return (
        <div ref={ref} className={cn("inline-flex flex-col", className)} style={style} {...props}>
          {inputNode}
          <div
            role="button"
            tabIndex={mergedDisabled ? -1 : 0}
            aria-disabled={mergedDisabled || undefined}
            className={cn(
              "flex w-full max-w-[395px] cursor-pointer flex-col items-center justify-center rounded-[8px]",
              "border border-dashed border-border bg-accent px-4 py-8 text-center transition-colors",
              dragOver && "border-primary",
              mergedDisabled && "pointer-events-none opacity-50"
            )}
            onClick={openDialog}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault()
                openDialog()
              }
            }}
            onDragOver={(e) => {
              e.preventDefault()
              if (!mergedDisabled) setDragOver(true)
            }}
            onDragLeave={() => setDragOver(false)}
            onDrop={(e) => {
              e.preventDefault()
              setDragOver(false)
              onDrop?.(e)
              void processFiles(Array.from(e.dataTransfer.files ?? []))
            }}
          >
            <Icon name="inbox" className="mb-4 size-12 text-primary" />
            <div className="text-base text-foreground">
              Click or drag file to this area to upload
            </div>
            <div className="mt-1 text-sm text-foreground-secondary">
              Support for a single or bulk upload. Strictly prohibit from
              uploading company data or other band files.
            </div>
          </div>
          {listOpts.show ? (
            <UploadList
              listType={listType === "picture-card" ? "text" : listType}
              fileList={fileList}
              disabled={disabled}
              showRemoveIcon={listOpts.showRemoveIcon}
              showPreviewIcon={listOpts.showPreviewIcon}
              onRemove={handleRemove}
              onPreview={onPreview}
            />
          ) : null}
        </div>
      )
    }

    if (listType === "picture-card") {
      return (
        <div
          ref={ref}
          className={cn("inline-flex flex-wrap items-start gap-2", className)}
          style={style}
          {...props}
        >
          {inputNode}
          {listOpts.show ? (
            <UploadList
              listType="picture-card"
              fileList={fileList}
              disabled={disabled}
              showRemoveIcon={listOpts.showRemoveIcon}
              showPreviewIcon={listOpts.showPreviewIcon}
              onRemove={handleRemove}
              onPreview={onPreview}
            />
          ) : null}
          {renderSelectTrigger()}
        </div>
      )
    }

    return (
      <div ref={ref} className={cn("inline-flex flex-col", className)} style={style} {...props}>
        {inputNode}
        {renderSelectTrigger()}
        {listOpts.show ? (
          <UploadList
            listType={listType}
            fileList={fileList}
            disabled={disabled}
            showRemoveIcon={listOpts.showRemoveIcon}
            showPreviewIcon={listOpts.showPreviewIcon}
            onRemove={handleRemove}
            onPreview={onPreview}
          />
        ) : null}
      </div>
    )
  }
)
Upload.displayName = "Upload"

export { Upload, pictureCardVariants }
