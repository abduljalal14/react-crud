//import axios
import axios from 'axios';

const Api = axios.create({
    //set default endpoint API
    baseURL: 'https://yellowgreen-opossum-165737.hostingersite.com/'
})

export default Api
