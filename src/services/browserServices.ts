import {exec} from "child_process"
// import { getOS } from "../utils/utils";

const chromeUrl = new Set();
const firefoxUrl = new Set();

export const openBrowser = (browser: string, url: string)=> {
    try {
        exec(`start ${browser} ${url}`);
        browser == "chrome" ? chromeUrl.add(url) : firefoxUrl.add(url)
    } catch (error) {
        console.log("error: starting browser")
    }

    //can use this approach for muliple os

    // try {
        // const os = getOS();
    // let command = '';
  
    // if (os === 'windows') {
    //   command = `start ${browser} "${url}"`;
    // } else if (os === 'mac') {
    //   const browserName = browser === 'chrome' ? 'Google Chrome' : 'Firefox';
    //   command = `open -a "${browserName}" ${url}`;
    // } else {
    //   const browserCmd = browser === 'chrome' ? 'google-chrome --no-sandbox' : 'firefox';
    //   command = `${browserCmd} ${url}`;
    // }
    // exec(command)
    // } catch (error) {
    //     console.log
    // }
}

export const closeBrowser = (browser: string) => {
    try {
        exec(`taskkill /F /IM ${browser}.exe`)
        browser == "chrome" ? chromeUrl.clear() : firefoxUrl.clear()
    } catch (error) {
        console.log("error: closing browser")
    }
}   

export const clearBrowser = (browser: string) => {
    try {
        if(!["chrome", "firefox"].includes(browser)){
            console.log("error: invalid browser choose: chrome or firefox");
            return;
        }

        if(browser == "chrome"){
            exec('taskkill /F /IM chrome.exe');
            exec('rmdir /s /q "%LOCALAPPDATA%\\Google\\Chrome\\User Data\\Default"');
        }else{
            exec('taskkill /F /IM firefox.exe');
            exec('cmd /c for /d %G in ("%APPDATA%\\Mozilla\\Firefox\\Profiles\\*.default*") do rmdir /s /q "%G"');
        }
        browser == "chrome" ? chromeUrl.clear() : firefoxUrl.clear()
    } catch (error) {
     console.log("error: unable to clear cache")   
    }
}

export const getUrl = (browser: string) => {
 try {
    const urls = browser == "chrome" ? Array.from(chromeUrl) : Array.from(firefoxUrl)
    console.log(urls);
    return urls;
 } catch (error) {
    console.log(`error: failed to get urls for ${browser}`)
 }
}