const storage = {
    local:{
        set(key, value) {
            try {
                const data = JSON.stringify(value);
                localStorage.setItem(key, data);
            } catch (error) {
                console.error('Local Storage is not supported:', error);
            }            
        },

        get(key, defaultValue = null) {
            try {
                const data = localStorage.getItem(key);
                return data ? JSON.parse(data) : defaultValue;
            } catch (error) {
                console.error('Local Storage is not supported:', error);
            }
        },

        remove(key) {
            localStorage.removeItem(key);
        },

        clear() {
        localStorage.clear();
        }
    },
     session:{
        set(key, value) {
            try {
                const data = JSON.stringify(value);
                sessionStorage.setItem(key, data);
            } catch (error) {
                console.error('Session Storage is not supported:', error);
            }            
        },

        get(key, defaultValue = null) {
            try {
                const data = sessionStorage.getItem(key);
                return data ? JSON.parse(data) : defaultValue;
            } catch (error) {
                console.error('Session Storage is not supported:', error);
            }
        },

        remove(key) {
            sessionStorage.removeItem(key);
        },

        clear() {
        sessionStorage.clear();
        }
    }
};

