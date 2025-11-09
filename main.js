const http = require('node:http');

const os = require('node:os');

const bytestogb =(bytes) => (bytes /1024 /1024 /1024). toFixed (2);

const informaciondelsistema = {
    nombreDelsistema: os.type(),
    versionSO: os.release(),
    arquitectura: os.arch(),
    memoriaTotal :`${bytestogb(os.totalmem())} GB`,
    memoriaLibre :`${bytestogb(os.freemem())} GB`,
    procesadores : os.cpus().lenght,
    modeloprocesador: os.cpus()[0].model,
    tiempoActivo: `${(os.uptime()/3600).tofixed(2)}horas`,
    nombreHost : os.hostname(),
}

console.info ('informacion del sistema', informaciondelsistema);
























const port = 6767;
const generalHTML = () => {
    return `
    <html>
    <head> <title> General Page </title> </head>
    <body>
    <h1> Welcome to General Page </h1>
    <p> This is a General Page accesible to all users. </p>
    </body>
    </html>
    `
     }
//Create Server Http para mostrar 
const server = http.createServer((req, ress) => {
    res.whireHead(200, {'content-type': 'text/html; charset=utf-8' });
    const html = generalHtml();
    res.end(html);
})
//Iniciar Servidor 
server.listen(port, ()=>{
    console.log(`server running at http://localhost:${port}/`);
})
