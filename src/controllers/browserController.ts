import type { Request, Response } from "express";
import { clearBrowser, closeBrowser, getUrl, openBrowser } from "../services/browserServices";

// windows - start {browser} {url}
export const openBrowserHandler = async (req: Request, res: Response) => {
    const { browser, url } = req.query;
    
    if (!browser || !url) {
      return res.status(400).send('error: missing params');
    }
  
    const result = await openBrowser(browser as string, url as string);
    res.json({browser, url});
  };

  // windows - taskkill /F /IM chrome.exe
  export const closeBrowserHandler = async (req: Request, res: Response) => {
    const { browser } = req.query;
    
    if (!browser) {
      return res.status(400).send('error: missing browserName');
    }
  
    const result = await closeBrowser(browser as string);
    res.json({browser});
  };


//chrome
// 'rmdir /s /q "%LOCALAPPDATA%\\Google\\Chrome\\User Data\\Default\\Cache"';
// 'rmdir /s /q "%LOCALAPPDATA%\\Google\\Chrome\\User Data\\Default\\History"';

//firefox
//   'rmdir /s /q "%APPDATA%\\Mozilla\\Firefox\\Profiles\\*.default-release\\cache2"';
//   'rmdir /s /q "%APPDATA%\\Mozilla\\Firefox\\Profiles\\*.default-release\\storage"';
export const clearBrowserHandler = async(req: Request, res: Response) => {
    const { browser } = req.query;
    
    if (!browser) {
      return res.status(400).send('error: missing browserName');
    }
  
    const result = await clearBrowser(browser as string);
    res.json({browser});
}


export const getUrlHandler = async(req: Request, res: Response) => {
    const { browser } = req.query;
    
    if (!browser) {
      return res.status(400).send('error: missing browserName');
    }
  
    const result = await getUrl(browser as string);
    console.log(result);
    res.json({url: result});
}
