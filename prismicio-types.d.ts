import type * as prismic from "@prismicio/client";

type Simplify<T> = { [KeyType in keyof T]: T[KeyType] };


type PickContentRelationshipFieldData<
	TRelationship extends prismic.CustomTypeModelFetchCustomTypeLevel1 | prismic.CustomTypeModelFetchCustomTypeLevel2 | prismic.CustomTypeModelFetchGroupLevel1 | prismic.CustomTypeModelFetchGroupLevel2,
	TData extends Record<string, prismic.AnyRegularField | prismic.GroupField | prismic.NestedGroupField | prismic.SliceZone>,
	TLang extends string
> = |
	// Content relationship fields
	{
		[TSubRelationship in Extract<
			TRelationship["fields"][number], prismic.CustomTypeModelFetchContentRelationshipLevel1
		> as TSubRelationship["id"]]:
			ContentRelationshipFieldWithData<TSubRelationship["customtypes"], TLang>;
	} &
	// Group
	{
		[TGroup in Extract<
			TRelationship["fields"][number], prismic.CustomTypeModelFetchGroupLevel1 | prismic.CustomTypeModelFetchGroupLevel2
		> as TGroup["id"]]:
			TData[TGroup["id"]] extends prismic.GroupField<infer TGroupData>
				? prismic.GroupField<PickContentRelationshipFieldData<TGroup, TGroupData, TLang>>
				: never
	} &
	// Other fields
	{
		[TFieldKey in Extract<TRelationship["fields"][number], string>]:
			TFieldKey extends keyof TData ? TData[TFieldKey] : never;
	};

type ContentRelationshipFieldWithData<
	TCustomType extends readonly (prismic.CustomTypeModelFetchCustomTypeLevel1 | string)[] | readonly (prismic.CustomTypeModelFetchCustomTypeLevel2 | string)[],
	TLang extends string = string
> = {
	[ID in Exclude<TCustomType[number], string>["id"]]:
		prismic.ContentRelationshipField<
			ID,
			TLang,
			PickContentRelationshipFieldData<
				Extract<TCustomType[number], { id: ID }>,
				Extract<prismic.Content.AllDocumentTypes, { type: ID }>["data"],
				TLang
			>
		>
}[Exclude<TCustomType[number], string>["id"]];

type DestinationDocumentDataSlicesSlice = TextBlockSlice | RouteSlice | BudgetBreakdownSlice | SafetyChecklistSlice | HostelPicksSlice | TipBoxSlice | FaqSlice | CallToActionSlice | CurrencyConverterSlice

/**
 * Item in *Destination → Month by month*
 */
export interface DestinationDocumentDataSeasonsItem {
	/**
	 * Month field in *Destination → Month by month*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **API ID Path**: destination.seasons[].month
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	month: prismic.SelectField<"jan" | "feb" | "mar" | "apr" | "may" | "jun" | "jul" | "aug" | "sep" | "oct" | "nov" | "dec">;
	
	/**
	 * Rating field in *Destination → Month by month*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **API ID Path**: destination.seasons[].rating
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	rating: prismic.SelectField<"great" | "good" | "avoid">;
	
	/**
	 * Note field in *Destination → Month by month*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: destination.seasons[].note
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	note: prismic.KeyTextField;
}

/**
 * Content for Destination documents
 */
interface DestinationDocumentData {
	/**
	 * Slice Zone field in *Destination*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: destination.slices[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<DestinationDocumentDataSlicesSlice>;
	
	/**
	 * Country name field in *Destination*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: destination.name
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	name: prismic.RichTextField;
	
	/**
	 * Flag emoji field in *Destination*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: destination.flag
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	flag: prismic.KeyTextField;
	
	/**
	 * One-line summary field in *Destination*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: destination.summary
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	summary: prismic.KeyTextField;
	
	/**
	 * Shoestring budget (EUR per day) field in *Destination*
	 *
	 * - **Field Type**: Number
	 * - **Placeholder**: *None*
	 * - **API ID Path**: destination.budget_shoestring
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/number
	 */
	budget_shoestring: prismic.NumberField;
	
	/**
	 * Comfortable budget (EUR per day) field in *Destination*
	 *
	 * - **Field Type**: Number
	 * - **Placeholder**: *None*
	 * - **API ID Path**: destination.budget_comfortable
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/number
	 */
	budget_comfortable: prismic.NumberField;
	
	/**
	 * Safety level for solo travellers field in *Destination*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: safe
	 * - **API ID Path**: destination.safety_level
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	safety_level: prismic.SelectField<"very-safe" | "safe" | "take-care", "filled">;
	
	/**
	 * Ease of meeting people (1-5) field in *Destination*
	 *
	 * - **Field Type**: Number
	 * - **Placeholder**: *None*
	 * - **API ID Path**: destination.social_score
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/number
	 */
	social_score: prismic.NumberField;
	
	/**
	 * Visa note field in *Destination*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: destination.visa_note
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	visa_note: prismic.KeyTextField;
	
	/**
	 * Emergency number(s) field in *Destination*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: destination.emergency_number
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	emergency_number: prismic.KeyTextField;
	
	/**
	 * Month by month field in *Destination*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: destination.seasons[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	seasons: prismic.GroupField<Simplify<DestinationDocumentDataSeasonsItem>>;/**
	 * Meta Title field in *Destination*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A title of the page used for social media and search engines
	 * - **API ID Path**: destination.meta_title
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_title: prismic.KeyTextField;
	
	/**
	 * Meta Description field in *Destination*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A brief summary of the page
	 * - **API ID Path**: destination.meta_description
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Meta Image field in *Destination*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: destination.meta_image
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	meta_image: prismic.ImageField<never>;
}

/**
 * Destination document from Prismic
 *
 * - **API ID**: `destination`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type DestinationDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<DestinationDocumentData>, "destination", Lang>;

type GuideDocumentDataSlicesSlice = TextBlockSlice | TipBoxSlice | SafetyChecklistSlice | BudgetBreakdownSlice | FaqSlice | HostelPicksSlice | DestinationGridSlice | CallToActionSlice | CurrencyConverterSlice

/**
 * Content for Guide documents
 */
interface GuideDocumentData {
	/**
	 * Slice Zone field in *Guide*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: guide.slices[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<GuideDocumentDataSlicesSlice>;
	
	/**
	 * Title field in *Guide*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: guide.title
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Excerpt field in *Guide*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: guide.excerpt
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	excerpt: prismic.KeyTextField;
	
	/**
	 * Emoji field in *Guide*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: guide.emoji
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	emoji: prismic.KeyTextField;
	
	/**
	 * Topic field in *Guide*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: planning
	 * - **API ID Path**: guide.topic
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	topic: prismic.SelectField<"safety" | "money" | "friends" | "planning", "filled">;
	
	/**
	 * Reading time (minutes) field in *Guide*
	 *
	 * - **Field Type**: Number
	 * - **Placeholder**: *None*
	 * - **API ID Path**: guide.reading_time
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/number
	 */
	reading_time: prismic.NumberField;/**
	 * Meta Title field in *Guide*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A title of the page used for social media and search engines
	 * - **API ID Path**: guide.meta_title
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_title: prismic.KeyTextField;
	
	/**
	 * Meta Description field in *Guide*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A brief summary of the page
	 * - **API ID Path**: guide.meta_description
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Meta Image field in *Guide*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: guide.meta_image
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	meta_image: prismic.ImageField<never>;
}

/**
 * Guide document from Prismic
 *
 * - **API ID**: `guide`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type GuideDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<GuideDocumentData>, "guide", Lang>;

type HomepageDocumentDataSlicesSlice = HeroSlice | TextBlockSlice | CallToActionSlice | TripFinderSlice | DestinationGridSlice | GuideGridSlice | TipBoxSlice | FaqSlice | HostelPicksSlice | CurrencyConverterSlice

/**
 * Content for Homepage documents
 */
interface HomepageDocumentData {
	/**
	 * Slice Zone field in *Homepage*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: homepage.slices[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<HomepageDocumentDataSlicesSlice>;/**
	 * Meta Title field in *Homepage*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A title of the page used for social media and search engines
	 * - **API ID Path**: homepage.meta_title
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_title: prismic.KeyTextField;
	
	/**
	 * Meta Description field in *Homepage*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A brief summary of the page
	 * - **API ID Path**: homepage.meta_description
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Meta Image field in *Homepage*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: homepage.meta_image
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	meta_image: prismic.ImageField<never>;
}

/**
 * Homepage document from Prismic
 *
 * - **API ID**: `homepage`
 * - **Repeatable**: `false`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type HomepageDocument<Lang extends string = string> = prismic.PrismicDocumentWithoutUID<Simplify<HomepageDocumentData>, "homepage", Lang>;

/**
 * Content for Hostel documents
 */
interface HostelDocumentData {
	/**
	 * Hostel name field in *Hostel*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hostel.name
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	name: prismic.KeyTextField;
	
	/**
	 * Destination field in *Hostel*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hostel.destination
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	destination: prismic.ContentRelationshipField<"destination">;
	
	/**
	 * City or area field in *Hostel*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hostel.city
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	city: prismic.KeyTextField;
	
	/**
	 * Vibe field in *Hostel*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: social
	 * - **API ID Path**: hostel.vibe
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	vibe: prismic.SelectField<"social" | "party" | "chill", "filled">;
	
	/**
	 * Has private rooms field in *Hostel*
	 *
	 * - **Field Type**: Boolean
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hostel.private_rooms
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/boolean
	 */
	private_rooms: prismic.BooleanField;
	
	/**
	 * Private room from (EUR per night) field in *Hostel*
	 *
	 * - **Field Type**: Number
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hostel.private_from
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/number
	 */
	private_from: prismic.NumberField;
	
	/**
	 * Why solo travellers like it field in *Hostel*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hostel.description
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	description: prismic.KeyTextField;
	
	/**
	 * Social highlights field in *Hostel*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hostel.highlights
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	highlights: prismic.RichTextField;
	
	/**
	 * Booking link (e.g. Hostelworld) field in *Hostel*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hostel.booking_link
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	booking_link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
	/**
	 * Hostel website field in *Hostel*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hostel.website
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	website: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
}

/**
 * Hostel document from Prismic
 *
 * - **API ID**: `hostel`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type HostelDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<HostelDocumentData>, "hostel", Lang>;

type PageDocumentDataSlicesSlice = HeroSlice | TextBlockSlice | CallToActionSlice | TripFinderSlice | DestinationGridSlice | GuideGridSlice | TipBoxSlice | FaqSlice | SafetyChecklistSlice | BudgetBreakdownSlice | HostelPicksSlice | CurrencyConverterSlice

/**
 * Content for Page documents
 */
interface PageDocumentData {
	/**
	 * Slice Zone field in *Page*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: page.slices[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<PageDocumentDataSlicesSlice>;
	
	/**
	 * Title field in *Page*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: page.title
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;/**
	 * Meta Title field in *Page*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A title of the page used for social media and search engines
	 * - **API ID Path**: page.meta_title
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_title: prismic.KeyTextField;
	
	/**
	 * Meta Description field in *Page*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A brief summary of the page
	 * - **API ID Path**: page.meta_description
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Meta Image field in *Page*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: page.meta_image
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	meta_image: prismic.ImageField<never>;
}

/**
 * Page document from Prismic
 *
 * - **API ID**: `page`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type PageDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<PageDocumentData>, "page", Lang>;

type PillarDocumentDataSlicesSlice = TextBlockSlice | CallToActionSlice

/**
 * Content for Pillar documents
 */
interface PillarDocumentData {
	/**
	 * Slice Zone field in *Pillar*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: pillar.slices[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<PillarDocumentDataSlicesSlice>;
	
	/**
	 * Name field in *Pillar*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: pillar.name
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	name: prismic.RichTextField;
	
	/**
	 * Emoji field in *Pillar*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: pillar.emoji
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	emoji: prismic.KeyTextField;
	
	/**
	 * Colour theme field in *Pillar*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: strong
	 * - **API ID Path**: pillar.theme
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	theme: prismic.SelectField<"strong" | "abundant" | "brave" | "rising" | "leo", "filled">;
	
	/**
	 * Description field in *Pillar*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: pillar.description
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	description: prismic.RichTextField;/**
	 * Meta Title field in *Pillar*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A title of the page used for social media and search engines
	 * - **API ID Path**: pillar.meta_title
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_title: prismic.KeyTextField;
	
	/**
	 * Meta Description field in *Pillar*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A brief summary of the page
	 * - **API ID Path**: pillar.meta_description
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Meta Image field in *Pillar*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: pillar.meta_image
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	meta_image: prismic.ImageField<never>;
}

/**
 * Pillar document from Prismic
 *
 * - **API ID**: `pillar`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type PillarDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<PillarDocumentData>, "pillar", Lang>;

/**
 * Item in *Settings → Navigation*
 */
export interface SettingsDocumentDataNavigationItem {
	/**
	 * Label field in *Settings → Navigation*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: settings.navigation[].label
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	label: prismic.KeyTextField;
	
	/**
	 * Link field in *Settings → Navigation*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: settings.navigation[].link
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
}

/**
 * Content for Settings documents
 */
interface SettingsDocumentData {
	/**
	 * Site title field in *Settings*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: settings.site_title
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	site_title: prismic.KeyTextField;
	
	/**
	 * Tagline field in *Settings*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: settings.tagline
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	tagline: prismic.KeyTextField;
	
	/**
	 * Navigation field in *Settings*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: settings.navigation[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	navigation: prismic.GroupField<Simplify<SettingsDocumentDataNavigationItem>>;
	
	/**
	 * Footer text field in *Settings*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: settings.footer_text
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	footer_text: prismic.RichTextField;
	
	/**
	 * Mantra field in *Settings*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: settings.mantra
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	mantra: prismic.KeyTextField;
}

/**
 * Settings document from Prismic
 *
 * - **API ID**: `settings`
 * - **Repeatable**: `false`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type SettingsDocument<Lang extends string = string> = prismic.PrismicDocumentWithoutUID<Simplify<SettingsDocumentData>, "settings", Lang>;

export type AllDocumentTypes = DestinationDocument | GuideDocument | HomepageDocument | HostelDocument | PageDocument | PillarDocument | SettingsDocument;

/**
 * Item in *Budget Breakdown → Default → Primary → Rows*
 */
export interface BudgetBreakdownSliceDefaultPrimaryRowsItem {
	/**
	 * Item field in *Budget Breakdown → Default → Primary → Rows*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: budget_breakdown.default.primary.rows[].item
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	item: prismic.KeyTextField;
	
	/**
	 * Shoestring (EUR per day) field in *Budget Breakdown → Default → Primary → Rows*
	 *
	 * - **Field Type**: Number
	 * - **Placeholder**: *None*
	 * - **API ID Path**: budget_breakdown.default.primary.rows[].shoestring
	 * - **Documentation**: https://prismic.io/docs/fields/number
	 */
	shoestring: prismic.NumberField;
	
	/**
	 * Comfortable (EUR per day) field in *Budget Breakdown → Default → Primary → Rows*
	 *
	 * - **Field Type**: Number
	 * - **Placeholder**: *None*
	 * - **API ID Path**: budget_breakdown.default.primary.rows[].comfortable
	 * - **Documentation**: https://prismic.io/docs/fields/number
	 */
	comfortable: prismic.NumberField;
}

/**
 * Primary content in *Budget Breakdown → Default → Primary*
 */
export interface BudgetBreakdownSliceDefaultPrimary {
	/**
	 * Heading field in *Budget Breakdown → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: budget_breakdown.default.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	heading: prismic.RichTextField;
	
	/**
	 * Note field in *Budget Breakdown → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: budget_breakdown.default.primary.note
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	note: prismic.RichTextField;
	
	/**
	 * Rows field in *Budget Breakdown → Default → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: budget_breakdown.default.primary.rows[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	rows: prismic.GroupField<Simplify<BudgetBreakdownSliceDefaultPrimaryRowsItem>>;
}

/**
 * Default variation for Budget Breakdown Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type BudgetBreakdownSliceDefault = prismic.SharedSliceVariation<"default", Simplify<BudgetBreakdownSliceDefaultPrimary>, never>;

/**
 * Slice variation for *Budget Breakdown*
 */
type BudgetBreakdownSliceVariation = BudgetBreakdownSliceDefault

/**
 * Budget Breakdown Shared Slice
 *
 * - **API ID**: `budget_breakdown`
 * - **Description**: *None*
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type BudgetBreakdownSlice = prismic.SharedSlice<"budget_breakdown", BudgetBreakdownSliceVariation>;

/**
 * Primary content in *Call To Action → Default → Primary*
 */
export interface CallToActionSliceDefaultPrimary {
	/**
	 * Heading field in *Call To Action → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: call_to_action.default.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	heading: prismic.RichTextField;
	
	/**
	 * Text field in *Call To Action → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: call_to_action.default.primary.text
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	text: prismic.RichTextField;
	
	/**
	 * Button field in *Call To Action → Default → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: call_to_action.default.primary.button
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	button: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
}

/**
 * Default variation for Call To Action Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type CallToActionSliceDefault = prismic.SharedSliceVariation<"default", Simplify<CallToActionSliceDefaultPrimary>, never>;

/**
 * Slice variation for *Call To Action*
 */
type CallToActionSliceVariation = CallToActionSliceDefault

/**
 * Call To Action Shared Slice
 *
 * - **API ID**: `call_to_action`
 * - **Description**: *None*
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type CallToActionSlice = prismic.SharedSlice<"call_to_action", CallToActionSliceVariation>;

/**
 * Item in *Currency Converter → Default → Primary → Price examples (in euros)*
 */
export interface CurrencyConverterSliceDefaultPrimaryExamplesItem {
	/**
	 * What it is (e.g. Street food meal) field in *Currency Converter → Default → Primary → Price examples (in euros)*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: currency_converter.default.primary.examples[].label
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	label: prismic.KeyTextField;
	
	/**
	 * Price in euros field in *Currency Converter → Default → Primary → Price examples (in euros)*
	 *
	 * - **Field Type**: Number
	 * - **Placeholder**: *None*
	 * - **API ID Path**: currency_converter.default.primary.examples[].euros
	 * - **Documentation**: https://prismic.io/docs/fields/number
	 */
	euros: prismic.NumberField;
}

/**
 * Primary content in *Currency Converter → Default → Primary*
 */
export interface CurrencyConverterSliceDefaultPrimary {
	/**
	 * Heading field in *Currency Converter → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: currency_converter.default.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	heading: prismic.RichTextField;
	
	/**
	 * Intro field in *Currency Converter → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: currency_converter.default.primary.intro
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	intro: prismic.RichTextField;
	
	/**
	 * Default local currency field in *Currency Converter → Default → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: THB
	 * - **API ID Path**: currency_converter.default.primary.default_currency
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	default_currency: prismic.SelectField<"THB" | "VND" | "IDR", "filled">;
	
	/**
	 * Price examples (in euros) field in *Currency Converter → Default → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: currency_converter.default.primary.examples[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	examples: prismic.GroupField<Simplify<CurrencyConverterSliceDefaultPrimaryExamplesItem>>;
}

/**
 * Default variation for Currency Converter Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type CurrencyConverterSliceDefault = prismic.SharedSliceVariation<"default", Simplify<CurrencyConverterSliceDefaultPrimary>, never>;

/**
 * Slice variation for *Currency Converter*
 */
type CurrencyConverterSliceVariation = CurrencyConverterSliceDefault

/**
 * Currency Converter Shared Slice
 *
 * - **API ID**: `currency_converter`
 * - **Description**: *None*
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type CurrencyConverterSlice = prismic.SharedSlice<"currency_converter", CurrencyConverterSliceVariation>;

/**
 * Primary content in *Destination Grid → Default → Primary*
 */
export interface DestinationGridSliceDefaultPrimary {
	/**
	 * Heading field in *Destination Grid → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: destination_grid.default.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	heading: prismic.RichTextField;
	
	/**
	 * Intro field in *Destination Grid → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: destination_grid.default.primary.intro
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	intro: prismic.RichTextField;
}

/**
 * Default variation for Destination Grid Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type DestinationGridSliceDefault = prismic.SharedSliceVariation<"default", Simplify<DestinationGridSliceDefaultPrimary>, never>;

/**
 * Slice variation for *Destination Grid*
 */
type DestinationGridSliceVariation = DestinationGridSliceDefault

/**
 * Destination Grid Shared Slice
 *
 * - **API ID**: `destination_grid`
 * - **Description**: *None*
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type DestinationGridSlice = prismic.SharedSlice<"destination_grid", DestinationGridSliceVariation>;

/**
 * Item in *FAQ → Default → Primary → Questions*
 */
export interface FaqSliceDefaultPrimaryQuestionsItem {
	/**
	 * Question field in *FAQ → Default → Primary → Questions*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: faq.default.primary.questions[].question
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	question: prismic.KeyTextField;
	
	/**
	 * Answer field in *FAQ → Default → Primary → Questions*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: faq.default.primary.questions[].answer
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	answer: prismic.RichTextField;
}

/**
 * Primary content in *FAQ → Default → Primary*
 */
export interface FaqSliceDefaultPrimary {
	/**
	 * Heading field in *FAQ → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: faq.default.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	heading: prismic.RichTextField;
	
	/**
	 * Questions field in *FAQ → Default → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: faq.default.primary.questions[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	questions: prismic.GroupField<Simplify<FaqSliceDefaultPrimaryQuestionsItem>>;
}

/**
 * Default variation for FAQ Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type FaqSliceDefault = prismic.SharedSliceVariation<"default", Simplify<FaqSliceDefaultPrimary>, never>;

/**
 * Slice variation for *FAQ*
 */
type FaqSliceVariation = FaqSliceDefault

/**
 * FAQ Shared Slice
 *
 * - **API ID**: `faq`
 * - **Description**: *None*
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type FaqSlice = prismic.SharedSlice<"faq", FaqSliceVariation>;

/**
 * Primary content in *Guide Grid → Default → Primary*
 */
export interface GuideGridSliceDefaultPrimary {
	/**
	 * Heading field in *Guide Grid → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: guide_grid.default.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	heading: prismic.RichTextField;
	
	/**
	 * Only this topic (optional) field in *Guide Grid → Default → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **API ID Path**: guide_grid.default.primary.topic
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	topic: prismic.SelectField<"safety" | "money" | "friends" | "planning">;
}

/**
 * Default variation for Guide Grid Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type GuideGridSliceDefault = prismic.SharedSliceVariation<"default", Simplify<GuideGridSliceDefaultPrimary>, never>;

/**
 * Slice variation for *Guide Grid*
 */
type GuideGridSliceVariation = GuideGridSliceDefault

/**
 * Guide Grid Shared Slice
 *
 * - **API ID**: `guide_grid`
 * - **Description**: *None*
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type GuideGridSlice = prismic.SharedSlice<"guide_grid", GuideGridSliceVariation>;

/**
 * Primary content in *Hero → Default → Primary*
 */
export interface HeroSliceDefaultPrimary {
	/**
	 * Eyebrow field in *Hero → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.default.primary.eyebrow
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	eyebrow: prismic.KeyTextField;
	
	/**
	 * Heading field in *Hero → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.default.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	heading: prismic.RichTextField;
	
	/**
	 * Subheading field in *Hero → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.default.primary.subheading
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	subheading: prismic.RichTextField;
	
	/**
	 * Button field in *Hero → Default → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.default.primary.button
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	button: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
}

/**
 * Default variation for Hero Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type HeroSliceDefault = prismic.SharedSliceVariation<"default", Simplify<HeroSliceDefaultPrimary>, never>;

/**
 * Slice variation for *Hero*
 */
type HeroSliceVariation = HeroSliceDefault

/**
 * Hero Shared Slice
 *
 * - **API ID**: `hero`
 * - **Description**: *None*
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type HeroSlice = prismic.SharedSlice<"hero", HeroSliceVariation>;

/**
 * Primary content in *Hostel Picks → Default → Primary*
 */
export interface HostelPicksSliceDefaultPrimary {
	/**
	 * Heading field in *Hostel Picks → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hostel_picks.default.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	heading: prismic.RichTextField;
	
	/**
	 * Intro field in *Hostel Picks → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hostel_picks.default.primary.intro
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	intro: prismic.RichTextField;
	
	/**
	 * Destination (leave empty on a destination page to use that page) field in *Hostel Picks → Default → Primary*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hostel_picks.default.primary.destination
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	destination: prismic.ContentRelationshipField<"destination">;
}

/**
 * Default variation for Hostel Picks Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type HostelPicksSliceDefault = prismic.SharedSliceVariation<"default", Simplify<HostelPicksSliceDefaultPrimary>, never>;

/**
 * Slice variation for *Hostel Picks*
 */
type HostelPicksSliceVariation = HostelPicksSliceDefault

/**
 * Hostel Picks Shared Slice
 *
 * - **API ID**: `hostel_picks`
 * - **Description**: *None*
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type HostelPicksSlice = prismic.SharedSlice<"hostel_picks", HostelPicksSliceVariation>;

/**
 * Item in *Route → Default → Primary → Stops*
 */
export interface RouteSliceDefaultPrimaryStopsItem {
	/**
	 * Place field in *Route → Default → Primary → Stops*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: route.default.primary.stops[].place
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	place: prismic.KeyTextField;
	
	/**
	 * Days field in *Route → Default → Primary → Stops*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: route.default.primary.stops[].days
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	days: prismic.KeyTextField;
	
	/**
	 * Highlight field in *Route → Default → Primary → Stops*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: route.default.primary.stops[].highlight
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	highlight: prismic.KeyTextField;
}

/**
 * Primary content in *Route → Default → Primary*
 */
export interface RouteSliceDefaultPrimary {
	/**
	 * Heading field in *Route → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: route.default.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	heading: prismic.RichTextField;
	
	/**
	 * Intro field in *Route → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: route.default.primary.intro
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	intro: prismic.RichTextField;
	
	/**
	 * Stops field in *Route → Default → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: route.default.primary.stops[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	stops: prismic.GroupField<Simplify<RouteSliceDefaultPrimaryStopsItem>>;
}

/**
 * Default variation for Route Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type RouteSliceDefault = prismic.SharedSliceVariation<"default", Simplify<RouteSliceDefaultPrimary>, never>;

/**
 * Slice variation for *Route*
 */
type RouteSliceVariation = RouteSliceDefault

/**
 * Route Shared Slice
 *
 * - **API ID**: `route`
 * - **Description**: *None*
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type RouteSlice = prismic.SharedSlice<"route", RouteSliceVariation>;

/**
 * Item in *Safety Checklist → Default → Primary → Tips*
 */
export interface SafetyChecklistSliceDefaultPrimaryTipsItem {
	/**
	 * Tip field in *Safety Checklist → Default → Primary → Tips*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: safety_checklist.default.primary.tips[].tip
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	tip: prismic.KeyTextField;
	
	/**
	 * Detail field in *Safety Checklist → Default → Primary → Tips*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: safety_checklist.default.primary.tips[].detail
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	detail: prismic.KeyTextField;
}

/**
 * Primary content in *Safety Checklist → Default → Primary*
 */
export interface SafetyChecklistSliceDefaultPrimary {
	/**
	 * Heading field in *Safety Checklist → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: safety_checklist.default.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	heading: prismic.RichTextField;
	
	/**
	 * Tips field in *Safety Checklist → Default → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: safety_checklist.default.primary.tips[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	tips: prismic.GroupField<Simplify<SafetyChecklistSliceDefaultPrimaryTipsItem>>;
}

/**
 * Default variation for Safety Checklist Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type SafetyChecklistSliceDefault = prismic.SharedSliceVariation<"default", Simplify<SafetyChecklistSliceDefaultPrimary>, never>;

/**
 * Slice variation for *Safety Checklist*
 */
type SafetyChecklistSliceVariation = SafetyChecklistSliceDefault

/**
 * Safety Checklist Shared Slice
 *
 * - **API ID**: `safety_checklist`
 * - **Description**: *None*
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type SafetyChecklistSlice = prismic.SharedSlice<"safety_checklist", SafetyChecklistSliceVariation>;

/**
 * Primary content in *Text Block → Default → Primary*
 */
export interface TextBlockSliceDefaultPrimary {
	/**
	 * Content field in *Text Block → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: text_block.default.primary.content
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	content: prismic.RichTextField;
}

/**
 * Default variation for Text Block Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type TextBlockSliceDefault = prismic.SharedSliceVariation<"default", Simplify<TextBlockSliceDefaultPrimary>, never>;

/**
 * Slice variation for *Text Block*
 */
type TextBlockSliceVariation = TextBlockSliceDefault

/**
 * Text Block Shared Slice
 *
 * - **API ID**: `text_block`
 * - **Description**: *None*
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type TextBlockSlice = prismic.SharedSlice<"text_block", TextBlockSliceVariation>;

/**
 * Primary content in *Tip Box → Default → Primary*
 */
export interface TipBoxSliceDefaultPrimary {
	/**
	 * Title field in *Tip Box → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: tip_box.default.primary.title
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Content field in *Tip Box → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: tip_box.default.primary.content
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	content: prismic.RichTextField;
	
	/**
	 * Style field in *Tip Box → Default → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: tip
	 * - **API ID Path**: tip_box.default.primary.style
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	style: prismic.SelectField<"tip" | "warning", "filled">;
}

/**
 * Default variation for Tip Box Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type TipBoxSliceDefault = prismic.SharedSliceVariation<"default", Simplify<TipBoxSliceDefaultPrimary>, never>;

/**
 * Slice variation for *Tip Box*
 */
type TipBoxSliceVariation = TipBoxSliceDefault

/**
 * Tip Box Shared Slice
 *
 * - **API ID**: `tip_box`
 * - **Description**: *None*
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type TipBoxSlice = prismic.SharedSlice<"tip_box", TipBoxSliceVariation>;

/**
 * Primary content in *Trip Finder → Default → Primary*
 */
export interface TripFinderSliceDefaultPrimary {
	/**
	 * Heading field in *Trip Finder → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: trip_finder.default.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	heading: prismic.RichTextField;
	
	/**
	 * Intro field in *Trip Finder → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: trip_finder.default.primary.intro
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	intro: prismic.RichTextField;
}

/**
 * Default variation for Trip Finder Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type TripFinderSliceDefault = prismic.SharedSliceVariation<"default", Simplify<TripFinderSliceDefaultPrimary>, never>;

/**
 * Slice variation for *Trip Finder*
 */
type TripFinderSliceVariation = TripFinderSliceDefault

/**
 * Trip Finder Shared Slice
 *
 * - **API ID**: `trip_finder`
 * - **Description**: *None*
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type TripFinderSlice = prismic.SharedSlice<"trip_finder", TripFinderSliceVariation>;

declare module "@prismicio/client" {
	interface CreateClient {
		(repositoryNameOrEndpoint: string, options?: prismic.ClientConfig): prismic.Client<AllDocumentTypes>;
	}
	
	interface CreateWriteClient {
		(repositoryNameOrEndpoint: string, options: prismic.WriteClientConfig): prismic.WriteClient<AllDocumentTypes>;
	}
	
	interface CreateMigration {
		(): prismic.Migration<AllDocumentTypes>;
	}
	
	namespace Content {
		export type {
			DestinationDocument,
			DestinationDocumentData,
			DestinationDocumentDataSlicesSlice,
			DestinationDocumentDataSeasonsItem,
			GuideDocument,
			GuideDocumentData,
			GuideDocumentDataSlicesSlice,
			HomepageDocument,
			HomepageDocumentData,
			HomepageDocumentDataSlicesSlice,
			HostelDocument,
			HostelDocumentData,
			PageDocument,
			PageDocumentData,
			PageDocumentDataSlicesSlice,
			PillarDocument,
			PillarDocumentData,
			PillarDocumentDataSlicesSlice,
			SettingsDocument,
			SettingsDocumentData,
			SettingsDocumentDataNavigationItem,
			AllDocumentTypes,
			BudgetBreakdownSlice,
			BudgetBreakdownSliceDefaultPrimaryRowsItem,
			BudgetBreakdownSliceDefaultPrimary,
			BudgetBreakdownSliceVariation,
			BudgetBreakdownSliceDefault,
			CallToActionSlice,
			CallToActionSliceDefaultPrimary,
			CallToActionSliceVariation,
			CallToActionSliceDefault,
			CurrencyConverterSlice,
			CurrencyConverterSliceDefaultPrimaryExamplesItem,
			CurrencyConverterSliceDefaultPrimary,
			CurrencyConverterSliceVariation,
			CurrencyConverterSliceDefault,
			DestinationGridSlice,
			DestinationGridSliceDefaultPrimary,
			DestinationGridSliceVariation,
			DestinationGridSliceDefault,
			FaqSlice,
			FaqSliceDefaultPrimaryQuestionsItem,
			FaqSliceDefaultPrimary,
			FaqSliceVariation,
			FaqSliceDefault,
			GuideGridSlice,
			GuideGridSliceDefaultPrimary,
			GuideGridSliceVariation,
			GuideGridSliceDefault,
			HeroSlice,
			HeroSliceDefaultPrimary,
			HeroSliceVariation,
			HeroSliceDefault,
			HostelPicksSlice,
			HostelPicksSliceDefaultPrimary,
			HostelPicksSliceVariation,
			HostelPicksSliceDefault,
			RouteSlice,
			RouteSliceDefaultPrimaryStopsItem,
			RouteSliceDefaultPrimary,
			RouteSliceVariation,
			RouteSliceDefault,
			SafetyChecklistSlice,
			SafetyChecklistSliceDefaultPrimaryTipsItem,
			SafetyChecklistSliceDefaultPrimary,
			SafetyChecklistSliceVariation,
			SafetyChecklistSliceDefault,
			TextBlockSlice,
			TextBlockSliceDefaultPrimary,
			TextBlockSliceVariation,
			TextBlockSliceDefault,
			TipBoxSlice,
			TipBoxSliceDefaultPrimary,
			TipBoxSliceVariation,
			TipBoxSliceDefault,
			TripFinderSlice,
			TripFinderSliceDefaultPrimary,
			TripFinderSliceVariation,
			TripFinderSliceDefault
		}
	}
}