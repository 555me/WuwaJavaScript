"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.formatNetHostInfos = exports.NetHostInfo = void 0;
const Json_1 = require("../Common/Json");
class NetHostInfo extends Json_1.JsonObjBase
{

    constructor()
    {

        super(...arguments);
        this.host = "";
        this.port = 0
    }
}

function formatNetHostInfos(o)
{

    if (!o?.length) return "";
    var s = new Array(o.length);
    for (let t = 0; t < o.length; t++)
    {

        var e = o[t];
        s[t] = e.host + ":" + e.port
    }
    return s.join(", ")
}
exports.NetHostInfo = NetHostInfo;
exports.formatNetHostInfos = formatNetHostInfos;
//# sourceMappingURL=NetHostInfo.js.map
