import http from 'k6/http'
import exec from 'k6/execution'

export const options = {
    vus:2,
    duration:'10m',
    thresholds: {
        'checks':['rate>0.90'],
    }
}

export function setup(){
    // let res = http.get('https://test.k6.io/status');
    // console.log(res)
    // console.log(res.error)
    // if(res.error){
    //     exec.test.abort("Aborting as Application is down.")
    // }
}

export default function(data){
    let res = http.get('https://test.k6.io/status');
    console.log(res)
    console.log(res.error)
    if(res.error){
        exec.test.abort("Aborting as Application is down.")
    }
    let res1 = http.get('https://test.k6.io/some-page');
}

