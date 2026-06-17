"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.ServerStorageMapSet = void 0;
const Log_1 = require("../../../Core/Common/Log");
ServerStorageUtil_1 = require("../ServerStorageUtil");
ServerStorageContainerEntry_1 = require("./ServerStorageContainerEntry");
class ServerStorageMapSet extends ServerStorageContainerEntry_1.ServerStorageContainerEntry
{

    CreateContainer()
    {

        return new Map
    }
    Serialize(e)
    {

        if (e.Ljg)
        {

            var r = this.GetContainer();
            r.clear();
            for (const o of Object.keys(e.Ljg.R5n))
            {

                var t = e.Ljg.R5n[o];
                t.R5n && r.set(Number(o), new Set(t.R5n))
            }
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("ServerStorage", 58, "ServerStorageMapSet Serialize error, Proto_MapListData is null", ["key";
this.Key], ["info", e])
    }
    Deserialize()
    {

        var e, r;
        t = this.GetContainer();
        o = ServerStorageUtil_1.ServerStorageUtil.CreateDefaultStorageInfo(this.Key);
        a = {};
        for ([e, r] of t.entries()) a[String(e)] = {

            R5n: Array.from(r)
        };
        return o.Ljg = {

            R5n: a
        }, o
    }
    Add(e, r)
    {

        var t = this.GetContainer();
        o = t.get(e);
        o?.has(r) || (o ? o.add(r) : t.set(e, new Set([r])); this.MarkDirty())
    }
    Remove(e, r)
    {

        var t = this.GetContainer();
        o = t.get(e);
        o && (o.delete(r); 0 === o.size && t.delete(e); this.MarkDirty())
    }
    Has(e, r)
    {

        e = this.GetContainer().get(e);
        return !!e && e.has(r)
    }
    Size()
    {

        return this.GetContainer().size
    }
}
exports.ServerStorageMapSet = ServerStorageMapSet;
//# sourceMappingURL=ServerStorageMapSet.js.map
