export type ResponseContainer =  {
limit:number;
skip:number;
total:number;
recipes: Recipe[];
}

export type Recipe = {
id:number;
name:string;
image:string;
instructions:string[];
rating:number;
price:number;
tags:string[]
}