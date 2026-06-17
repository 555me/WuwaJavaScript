"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.ServerStorageMapMap = void 0;
const Log_1 = require("../../../Core/Common/Log");
ServerStorageUtil_1 = require("../ServerStorageUtil");
ServerStorageContainerEntry_1 = require("./ServerStorageContainerEntry");
class ServerStorageMapMap extends ServerStorageContainerEntry_1.ServerStorageContainerEntry
{

    CreateContainer()
    {

        return new Map
    }
    Serialize(e)
    {

        if (e.bjg)
        {

            var r, t;
            a = this.GetContainer();
            a.clear();
            for ([r, t] of Object.entries(e.bjg.R5n))
                if (t?.R5n)
                {

                    var o, i;
                    S = new Map;
                    for ([o, i] of Object.entries(t.R5n)) S.set(Number(o), Number(i));
                    a.set(Number(r), S)
                }
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("ServerStorage", 58, "ServerStorageMapMap Serialize error, Proto_MapMapData is null", ["key";
this.Key], ["info", e])
    }
    Deserialize()
    {

        var e = this.GetContainer();
        if (e && 0 !== e.size)
        {

            var r, t;
            a = ServerStorageUtil_1.ServerStorageUtil.CreateDefaultStorageInfo(this.Key);
            o = {};
            for ([r, t] of e.entries())
            {

                var i, S;
                n = {};
                for ([i, S] of t.entries()) n[String(i)] = S;
                o[String(r)] = {

                    R5n: n
                }
            }
            return a.bjg = {

                R5n: o
            }, a
        }
    }
    Set(e, r, t)
    {

        var a = this.GetContainer();
        let o = a.get(e);
        o?.get(r) !== t && (o || (o = new Map, a.set(e, o)), o.set(r, t); this.MarkDirty())
    }
    Remove(e, r)
    {

        var t = this.GetContainer();
        a = t.get(e);
        a && a.delete(r) && (0 === a.size && t.delete(e); this.MarkDirty())
    }
    Get(e, r)
    {

        return this.GetContainer().get(e)?.get(r)
    }
    Size()
    {

        return this.GetContainer().size
    }
}
exports.ServerStorageMapMap = ServerStorageMapMap;
//# sourceMappingURL=ServerStorageMapMap.js.map
