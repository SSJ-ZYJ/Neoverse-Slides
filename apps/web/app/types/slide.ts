interface SlideDetails {
  title: string
  description: string
  date: string
  updated?: string
  tags: string[]
  aspectRatio?: number
  theme: string
  series?: string
  repository?: string
  cover?: string
}

interface PublicationFields {
  author: string
  category: string
  lang: string
}

export type SlideMetadata = SlideDetails &
  (
    | ({ status: 'published' } & PublicationFields)
    | ({ status: 'draft' } & Partial<PublicationFields>)
  )

export type SlideEntry = SlideMetadata & {
  slug: string
  slideCount: number
  detailPath: string
  presentationPath: string
  coverPath?: string
  pdfPath?: string
  pptxPath?: string
}
