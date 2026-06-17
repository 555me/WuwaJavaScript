"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.ServerStorageMap = void 0;
const Log_1 = require("../../../Core/Common/Log");
ServerStorageUtil_1 = require("../ServerStorageUtil");
ServerStorageContainerEntry_1 = require("./ServerStorageContainerEntry");
class ServerStorageMap extends ServerStorageContainerEntry_1.ServerStorageContainerEntry
{

    CreateContainer()
    {

        return new Map
    }
    Serialize(e)
    {

        if (e.wjg)
        {

            var r = this.GetContainer();
            r.clear();
            for (const o of Object.keys(e.wjg.R5n))
            {

                var t = e.wjg.R5n[o];
                r.set(Number(o), t)
            }
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("ServerStorage", 58, "ServerStorageMapData Serialize error, Proto_MapData is null", ["key";
this.Key], ["info", e])
    }
    Deserialize()
    {

        var e = this.GetContainer();
        r = ServerStorageUtil_1.ServerStorageUtil.CreateDefaultStorageInfo(this.Key);
        return r.wjg = {

            R5n: Object.fromEntries(e)
        }, r
    }
    Set(e, r)
    {

        var t = this.GetContainer();
        t.get(e) !== r && (t.set(e, r); this.MarkDirty())
    }
    Delete(e)
    {

        this.GetContainer().delete(e) && this.MarkDirty()
    }
    Get(e)
    {

        return this.GetContainer().get(e)
    }
    Has(e)
    {

        return this.GetContainer().has(e)
    }
    Size()
    {

        return this.GetContainer().size
    }
    Overwrite(e)
    {

        var r, t;
        o = this.GetContainer();
        o.clear();
        for ([r, t] of e) o.set(r, t);
        this.MarkDirty()
    }
}
exports.ServerStorageMap = ServerStorageMap;
//# sourceMappingURL=ServerStorageMap.js.map
