const http = require('http');
const path = require('path');
const fs = require('fs').promises;

// Port declare
const PORT = 3000; 

// create server pages (html) to render on browser 
async function servePage(res, pagePath, content = 'text/html', code = 200) {
    try {
        const data = await fs.readFile(pagePath);
        res.writeHead(code, {'Content-Type': content});               // content type tells what kind of data is fetch 
        res.end(data);                                                // send res body complete to browser 
    } catch (error) {
        console.log('Error reading pages: ', error);
        res.writeHead(500, {'Content-Type': 'text/plain'});
        res.end('Internal Server Error')
    }
}

// creating server
const server = http.createServer(async (req, res) => {
    const routes = req.url;
    const pagesDir = path.join(__dirname ,'pages');                   // fetch directory of all html and css pages

    if(routes.endsWith('.css')){                                      // get all css files to render on html using func serverPage 
        const cssPath = path.join(pagesDir, routes)
        return await servePage(res, cssPath, 'text/css')
    }
    

    switch(routes) {                                                 // switch case to fetch url switch and append specific html pages
        case '/':
        case '/home':
            await servePage(res, path.join(pagesDir, 'home.html'));
            break;
        case '/about':
            await servePage(res, path.join(pagesDir, 'about.html'));
            break;
        case '/contact':
            await servePage(res, path.join(pagesDir, 'contact.html'));
            break;
        default:
            await servePage(res, path.join(pagesDir, '404.html'), 'text/html',  404);
            break;
    }
})

server.listen(PORT, () => {                                         // listen serves on specific port declare at start !
    console.log(`Server running at http://localhost:${PORT}`);
});