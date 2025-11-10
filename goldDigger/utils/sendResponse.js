export function sendResponse(res,code,header,content){
    res.statusCode = code;
    res.setHeader('Content-Type',header);
    res.end(content);
}  