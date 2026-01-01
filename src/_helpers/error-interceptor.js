import axios from 'axios';

import { accountService } from '../_services';

export function errorInterceptor() {
    axios.interceptors.response.use(null, (error) => {
        const { response } = error;
        if (!response) {
            return;
        }
    
        if ([401, 403].includes(response.status) && accountService.accountValue) {
            // auto logout if 401 or 403 response returned from api
            // accountService.facebooklogout();
        }

        const errorMessage = response.data?.message || response.statusText;
    });
}
