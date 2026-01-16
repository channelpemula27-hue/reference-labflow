import React from 'react';
import { ServiceItem, ProjectItem, TestimonialItem, BrandItem } from './types';

export const ASSETS = {
  logo: (
    <svg width="121" height="41" viewBox="0 0 121 41" fill="none" xmlns="http://www.w3.org/2000/svg">
      <g clipPath="url(#clip0_210_1796)">
        <path d="M50.1772 32.6499V14.4308H53.645V16.1109C54.1232 15.4873 54.739 14.9829 55.4443 14.6372C56.1497 14.2914 56.9253 14.1136 57.7107 14.1177C61.0957 14.1177 63.5517 16.631 63.5517 21.0224C63.5517 25.4138 61.0957 27.9593 57.7107 27.9593C56.9226 27.9627 56.1446 27.7818 55.4387 27.431C54.7328 27.0801 54.1186 26.5691 53.645 25.9386V32.6591L50.1772 32.6499ZM56.6161 17.188C56.0397 17.2026 55.4737 17.3451 54.959 17.6055C54.4444 17.8658 53.994 18.2373 53.6404 18.6932V23.3608C53.9989 23.8118 54.4511 24.1793 54.9658 24.4376C55.4805 24.696 56.0452 24.839 56.6207 24.8568C58.6122 24.8568 59.9505 23.301 59.9505 21.004C59.9505 18.7071 58.6122 17.188 56.6207 17.188H56.6161Z" fill="currentColor"></path>
        <path d="M73.7022 19.5956C73.7022 17.7544 72.7502 17.1882 71.2462 17.1882C70.6606 17.2021 70.0859 17.35 69.5662 17.6205C69.0464 17.891 68.5954 18.2769 68.2476 18.7486V27.6188H64.7798V9.4043H68.2476V16.1525C68.828 15.4979 69.5426 14.9761 70.3425 14.6227C71.1425 14.2692 72.0092 14.0923 72.8835 14.1041C75.7764 14.1041 77.17 15.6876 77.17 18.2469V27.6188H73.7022V19.5956Z" fill="currentColor"></path>
        <path d="M88.139 25.9569C87.5499 26.5982 86.8319 27.1075 86.032 27.451C85.2322 27.7945 84.3687 27.9646 83.4984 27.95C80.6055 27.95 79.2441 26.3666 79.2441 23.8072V14.4307H82.7073V22.4355C82.7073 24.2767 83.664 24.8659 85.1403 24.8659C85.721 24.8568 86.2922 24.7167 86.8114 24.4561C87.3306 24.1955 87.7843 23.8211 88.139 23.3607V14.4307H91.6067V27.6186H88.139V25.9569Z" fill="currentColor"></path>
        <path d="M102.562 19.6461C102.562 17.8049 101.61 17.188 100.133 17.188C99.5459 17.1953 98.9682 17.3403 98.4466 17.6112C97.9251 17.8822 97.4742 18.2717 97.1302 18.7485V27.6187H93.667V14.4308H97.1302V16.1523C97.7041 15.4994 98.4122 14.9783 99.206 14.6248C99.9998 14.2712 100.861 14.0936 101.729 14.1039C104.622 14.1039 106.016 15.7427 106.016 18.3112V27.6187H102.562V19.6461Z" fill="currentColor"></path>
        <path d="M113.163 22.5554L111.581 24.2494V27.6188H108.118V9.4043H111.581V20.3045L116.576 14.4309H120.834L115.619 20.415L121 27.6188H116.658L113.163 22.5554Z" fill="currentColor"></path>
        <path d="M20.172 20.1893H9.78247C9.78004 17.5933 8.7486 15.1044 6.91456 13.2688C5.08052 11.4332 2.59372 10.4009 0 10.3984L0 0C5.34771 0.00730689 10.4743 2.13673 14.2557 5.92138C18.0371 9.70602 20.1647 14.837 20.172 20.1893Z" fill="#00E5D1"></path>
        <path d="M20.172 41.0001H9.78247C9.78004 38.4041 8.7486 35.9152 6.91456 34.0796C5.08052 32.244 2.59372 31.2117 0 31.2092L0 20.8108C5.34771 20.8181 10.4743 22.9475 14.2557 26.7322C18.0371 30.5168 20.1647 35.6478 20.172 41.0001Z" fill="#00E5D1"></path>
        <path d="M40.965 41.0001C35.6169 40.994 30.4896 38.865 26.7079 35.08C22.9263 31.2951 20.7991 26.1635 20.793 20.8108H31.1825C31.185 23.4067 32.2164 25.8957 34.0504 27.7313C35.8845 29.5669 38.3713 30.5992 40.965 30.6016V41.0001Z" fill="#00E5D1"></path>
        <path d="M40.965 20.1893C35.6173 20.182 30.4907 18.0526 26.7093 14.2679C22.9279 10.4833 20.8003 5.35229 20.793 0L31.1825 0C31.185 2.59594 32.2164 5.08487 34.0504 6.92048C35.8845 8.75609 38.3713 9.7884 40.965 9.79084V20.1893Z" fill="#00E5D1"></path>
      </g>
    </svg>
  ),
  robot: "https://cdn.prod.website-files.com/6501f1891917bde75ab542ee/653e8be9ae6bc59344b62ff3_robot-phunk%201.webp",
  heroGraphic: "https://cdn.prod.website-files.com/6501f1891917bde75ab542ee/650233d59b9a7a16b10beb85_Group%2069.svg",
  heroStars: "https://cdn.prod.website-files.com/6501f1891917bde75ab542ee/650347cc5ff83f6f05a40af2_Group%2060.svg",
  heroPattern: "https://cdn.prod.website-files.com/6501f1891917bde75ab542ee/65363b2d9ea7b7c5f9c07406_Grid.svg",
};

export const SERVICES: ServiceItem[] = [
  {
    number: "01",
    title: "Web Design",
    description: "We create stunning, engaging and high-conversion websites based on the versatile and future-proof Webflow platform. Search engine optimisation and cutting-edge user experience design come as standard.",
    image: "https://cdn.prod.website-files.com/6501f1891917bde75ab542ee/65425ac34ea05fb8d97509ce_Group%20614%20copy.webp",
    link: "#"
  },
  {
    number: "02",
    title: "Graphic Design",
    description: "Whether you’re building a brand from scratch, or developing new assets for your next campaign, we have a wealth of experience in logo design, brand identity development, and social media presence.",
    image: "https://cdn.prod.website-files.com/6501f1891917bde75ab542ee/65425ab23e6624e67dd25f6d_Group%20658%20copy.webp",
    link: "#"
  },
  {
    number: "03",
    title: "Custom System Development",
    description: "Finding an off-the-shelf app that fits your business model can be tricky. At Phunk we create custom systems to meet specific needs — from customer portals to dashboards, quoting tools, mobile apps, SaaS solutions and more.",
    image: "https://cdn.prod.website-files.com/6501f1891917bde75ab542ee/65425d03ac2dd88a7a91bbc6_Group%20656%20copy.webp",
    link: "#"
  }
];

export const PROJECTS: ProjectItem[] = [
  {
    title: "Drivelodge",
    description: "Founded as a passion project by enthusiasts David and Joanne, Drivelodge has built on its reputation for crafting high-quality high-top and elevating camper van roofs.",
    tags: ["Web Design/Development", "UI/UX Design", "Configurator"],
    image: "https://cdn.prod.website-files.com/6501f1891917bde75ab542ee/68c13393a3119407825526b7_Graph.avif",
    link: "#"
  },
  {
    title: "Hacien",
    description: "HACIEN is a premium tequila brand supplying high-end hospitality and retail locations worldwide. They approached Phunk to undertake a comprehensive design project.",
    tags: ["Webflow Development", "UI/UX Design", "Graphic Design"],
    image: "https://cdn.prod.website-files.com/6501f1891917bde75ab542ee/65411cf4f8251ab33a7d442b_HACIEN%20Thumbnail.webp",
    link: "#"
  },
  {
    title: "Mobilleo",
    description: "Mobilleo is a SaaS solution making it easy for organisations to manage global business travel for their employees.",
    tags: ["Splash Screens", "Illustrations", "Lottie Animations"],
    image: "https://cdn.prod.website-files.com/6501f1891917bde75ab542ee/65411d0755e48e6b5ec08e9a_Mobilio%20Thumbnail.webp",
    link: "#"
  }
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    name: "Josh Gudgeon",
    role: "Breaking Bread",
    image: "https://cdn.prod.website-files.com/6501f1891917bde75ab542ee/65367dca7a29e74cf679b061_61e6ed77c904254d16048ee3_1612423437659-p-500.webp",
    quote: "Phunk Creative recently delivered on the branding of our new podcast. The team were responsive, professional & a real pleasure to work with."
  },
  {
    name: "Sarah Baugh",
    role: "Get Dynamic",
    image: "https://cdn.prod.website-files.com/6501f1891917bde75ab542ee/65367dca71de9b7b0c5f5dbf_61e6ee1171a9ee244c4cb9a7_1642174119631-p-500.webp",
    quote: "Our new website is so cool, really engaging and user friendly. Will definitely be using them again on future projects."
  },
  {
    name: "Stuart Crowder",
    role: "Mannson Freight",
    image: "https://cdn.prod.website-files.com/6501f1891917bde75ab542ee/65367dc97e9a87b13a2d3999_61e6ecef59d0b04f7727fb97_003.webp",
    quote: "Our brand means the world to us and if yours does too then we could not recommend any other partner more highly than Phunk Creative."
  }
];

export const BRANDS: BrandItem[] = [
  { name: "Wow Hydrate", logo: "https://cdn.prod.website-files.com/6501f1891917bde75ab542ee/6501fb1b618f4d71653bd61c_Wow_Hydrate%20(1)%201.webp" },
  { name: "Nakd", logo: "https://cdn.prod.website-files.com/6501f1891917bde75ab542ee/6501fb1b8b0748e20f682936_Isolation_Mode.webp" },
  { name: "Unilever", logo: "https://cdn.prod.website-files.com/6501f1891917bde75ab542ee/6501fb1b78387e54d77a990d_Isolation_Mode-1.webp" },
  { name: "Yorkshire Wildlife Park", logo: "https://cdn.prod.website-files.com/6501f1891917bde75ab542ee/6501fb1b2f0f4f498af511fc_Asset%204%402x%201.webp" },
  { name: "University of Sheffield", logo: "https://cdn.prod.website-files.com/6501f1891917bde75ab542ee/6501fb1b1ef85a5a15912562_uos_logo_white-de0c1a34b6edf3611093555bc2b228fb22a085c8c82627f8a40ff286e4443c14%201.webp" },
  { name: "Majenta", logo: "https://cdn.prod.website-files.com/6501f1891917bde75ab542ee/6501fb1be3413fa9db001636_Majenta%20Light%201.webp" },
  { name: "BoxIQ", logo: "https://cdn.prod.website-files.com/6501f1891917bde75ab542ee/6501fb1bfe691484cd6e1b42_Layer_1.webp" }
];