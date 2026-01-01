
import Expo from "../assets/icons/expo.png";
import Express from "../assets/icons/express.png"
import NextJs from "../assets/icons/nextJs.jpg"
import ReactLogo from "../assets/icons/react.png"
import NuxtJs from "../assets/icons/nuxtJs.png"
import NodeJs from "../assets/icons/nodejs.png"
import NestJs from "../assets/icons/NestJs.png"
import MongoDb from "../assets/icons/MongoDb.png"
import PostgreSql from "../assets/icons/postgresql.png"
import MySql from "../assets/icons/Mysql.png"
import Demo1 from "../assets/Demos/Demo1.png"
import Demo2 from "../assets/Demos/Demo2.png"
import Demo3 from "../assets/Demos/Demo3.png"
import Demo4 from "../assets/Demos/Demo4.png"
export const headerMenu = [
    {
        id : 1, 
        name: "Home", 
        link : "/"
    }, 
     {
        id : 2, 
        name: "About", 
        link : "/about"
    }, 
     {
        id : 3, 
        name: "Work", 
        link : "/projects"
    },
    
     {
        id : 5, 
        name: "Links", 
        link : "/Links"
    }


]

export const stack = [
    {
        id : 1, 
        name : "Expo", 
        logo : Expo
    }, 
    {
        id : 3, 
        name : "Express.Js", 
        logo : Express
    }, 
    {
        id : 2, 
        name : "Node.js", 
        logo : NodeJs
    },
    {
        id : 4, 
        name : "Nest.js", 
        logo : NestJs
    },
    {
        id : 5, 
        name : "Next.js", 
        logo : NextJs
    }, 
    {
        id : 9, 
        name : "React.js", 
        logo : ReactLogo
    }, 
    {
        id : 7, 
        name : "React Native", 
        logo : ReactLogo
    },
    {
        id : 8, 
        name: "Nuxt.js", 
        logo : NuxtJs
    }, 
    {
        id : 6, 
        name : "MongoDb", 
        logo : MongoDb
    }, 
    {
        id : 10, 
        name : "MySql", 
        logo : MySql
    }, 
    {
        id : 11, 
        name : "PostgreSql", 
        logo : PostgreSql
    }

]

export const demos = [
    {
        id : 1, 
        image : Demo1,
        name : "Pour Elle",
        link : "pourelle.ma", 
        techs : [
           "Next.js", "Tailwindcss", "Shadcnui"
        ],
        description : "Pour Elle , it's a showcase website for a medical center, to highlight the medical and aesthetic rehabilitation services it offers"
    }, 
    {
        id : 2, 
        image : Demo2, 
        name : "GioSoft", 
         techs : [
           "React.js", "React Native", "Tailwindcss",  "Zustand", "Express.js", "Rest Api", "MongoDb", "Mongoose"
        ],
        link : null,
        description : "GioSoft is a dedicated solution for real-time vehicle tracking"

    }, 
    {
        id : 3, 
        image : Demo3, 
        name : "Kanz Chase", 
          techs : [
           "React Native","Zustand", "Express.js", "Rest Api", "MongoDb", "Mongoose"
        ],
        link : null, 
        description : "Kenz Chase revolutionizes tourism by transforming  historical exploration into an engaging mobile adventure. Through innovative gamification, we're redefining the traditional tourist guide experience, turning passive visits into interactive journeys that inspire deeper cultural discovery and knowledge expansion."
    }, 
    {
        id : 4, 
        image : Demo4, 
        name : "ERP Solution", 
          techs : [
           "Next.js", "Tailwindcss", "Shadcnui", "Redux toolkit", "Express.js", "Rest Api", "WebSocket", "Rest Api",  "Postgresql", "prisma", "Docker", "K8s"
        ],
        link : null, 
        description : "Development of a customized ERP solution, including a sales module for sales representatives and cashiers, with sales, invoice, and credit note management. Implementation of loan, profit, and expense management for store managers, ensuring accurate financial tracking."
    }
]
