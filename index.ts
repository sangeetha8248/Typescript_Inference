


//url part
let url = "https://jsonplaceholder.typicode.com/users"

interface GEO{
    lat:string;
    lng:string;
}
interface ADDRESS{
    street:string;
    suite:string;
    city:string;
    zipcode:number;
    geo:GEO;

}
interface COMPANY{
    name:string;
    catchPhrase:string;
    bs:string;
}
interface USERS{
    id:number;
    name:string;
    username:string;
    email:string;
    address:ADDRESS;
    phone:string;
    website:string;
    company:COMPANY;
}



async function getUserDetails(url1:string) {
    try {
        let res = await fetch(url1)
        let data:USERS[] = await res.json()
        // console.log(data)
        // console.log(typeof data)
       
        data.forEach(ele=>{
            // console.log( typeof ele.address.geo.lat)
            console.log(ele)
        })
     
        }
         catch (error) {
        console.log("check the API wether its  right?")
    }

}
getUserDetails(url)


