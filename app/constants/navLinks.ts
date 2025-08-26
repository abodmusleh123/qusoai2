export type SubLinks = {
header?: string;
subMenu?:{label: string; href: string}[];
subImages?: {label: string; href: string; image:string; }[];
}
export type Links = {
    label: string;
    href: string;
    navImage?: string;
    caption?: string;
    subLinks?: SubLinks[];
}
export const card={}
export const links: Links[]=[
    {
        label:"Products",
        href: "/mens",
        navImage: "/",
        caption:"men's Snowboarding",
        subLinks: [
            {
                header:"AI Content Creator",
                subMenu: [
                    {
                        label:"AI Clips Generator",
                        href:"/"
                    },
                    {
                        label:"AI Video Generator",
                        href:"/"
                    },
                    {
                        label:"AI Content Repurposing",
                        href:"/"
                    },
                    {
                        label:"AI Influencer",
                        href:"/"
                    },
                    {
                        label:"Snowboard",
                        href:"/"
                    },
                    {
                        label:"Snowboard",
                        href:"/"
                    },
                    {
                        label:"Snowboard",
                        href:"/"
                    },
                    {
                        label:"Snowboard",
                        href:"/"
                    },
                    {
                        label:"Snowboard",
                        href:"/"
                    },
                    {
                        label:"Snowboard",
                        href:"/"
                    },
                    {
                        label:"Snowboard",
                        href:"/"
                    },
                    {
                        label:"Snowboard",
                        href:"/"
                    },
                ],
            },
        ],
    },
    {
        label:"women",
        href: "mens",
        navImage: "/",
        caption:"men s Snowboarding",
        subLinks: [
            {
                header:"Snowboarding",
                subMenu: [
                    {
                        label:"Snowboard",
                        href:"/"
                    },
                    {
                        label:"Snowboard",
                        href:"/"
                    },
                    {
                        label:"Snowboard",
                        href:"/"
                    },
                    {
                        label:"Snowboard",
                        href:"/"
                    },
                    {
                        label:"Snowboard",
                        href:"/"
                    },
                    {
                        label:"Snowboard",
                        href:"/"
                    },
                    {
                        label:"Snowboard",
                        href:"/"
                    },
                    {
                        label:"Snowboard",
                        href:"/"
                    },
                    {
                        label:"Snowboard",
                        href:"/"
                    },
                    {
                        label:"Snowboard",
                        href:"/"
                    },
                    {
                        label:"Snowboard",
                        href:"/"
                    },
                    {
                        label:"Snowboard",
                        href:"/"
                    },
                ]
            },
        ],
    },
    {
        label:"kids",
        href: "mens",
        navImage: "/",
        caption:"men s Snowboarding",
        subLinks: [
            {
                header:"Snowboarding",
                subMenu: [
                    {
                        label:"Snowboard",
                        href:"/"
                    },
                    {
                        label:"Snowboard",
                        href:"/"
                    },
                    {
                        label:"Snowboard",
                        href:"/"
                    },
                    {
                        label:"Snowboard",
                        href:"/"
                    },
                    {
                        label:"Snowboard",
                        href:"/"
                    },
                    {
                        label:"Snowboard",
                        href:"/"
                    },
                    {
                        label:"Snowboard",
                        href:"/"
                    },
                    {
                        label:"Snowboard",
                        href:"/"
                    },
                    {
                        label:"Snowboard",
                        href:"/"
                    },
                    {
                        label:"Snowboard",
                        href:"/"
                    },
                    {
                        label:"Snowboard",
                        href:"/"
                    },
                    {
                        label:"Snowboard",
                        href:"/"
                    },
                ]
            },
        ],
    },
    {
        label:"Resorts",
        href: "/resorts",
        subLinks:[
            {
                subImages:[
                    {
                        label:"Bear Mountain",
                        href:"/",
                        image:"/"
                    },
                    {
                        label:"Lions PeakBear ",
                        href:"/",
                        image:"/"
                    },
                    {
                        label:"copper Mountain",
                        href:"/",
                        image:"/"
                    },
                    {
                        label:"Fallen Valley",
                        href:"/",
                        image:"/"
                    },
                    {
                        label:"Bear Mountain",
                        href:"/",
                        image:"/"
                    },
                ],
            },
        ],
    },
    {
        label:"About",
        href:"/about",
    }
]