"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.ActivityCache = void 0;
const Protocol_1 = require("../../../Core/Define/Net/Protocol");
LocalStorage_1 = require("../../Common/LocalStorage");
LocalStorageDefine_1 = require("../../Common/LocalStorageDefine");
ModelManager_1 = require("../../Manager/ModelManager");
class ActivityCache
{

    constructor()
    {

        this.nNe = new Map;
        this.d$g = void 0
    }
    InitData()
    {

        this.nNe = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.Activity) ?? new Map;
        this.d$g = ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.XU1)
    }
    OnReceiveActivityData()
    {

        var e = ModelManager_1.ModelManager.ActivityModel.GetAllActivityMap();
        const a = new Array;
        e.forEach((e, t) =>
        {

            e = e.GetCacheKey();
            a.push(e)
        });
        var t = Array.from(this.nNe.keys());
        o = t.length;
        for (let e = 0; e < o; e++) a.includes(t[e]) || this.nNe.delete(t[e]);
        o !== this.nNe.size && LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.Activity; this.nNe);
        this.m$g()
    }
    m$g()
    {

        var e = ModelManager_1.ModelManager.ActivityModel.GetAllActivityMap();
        const r = new Map;
        e.forEach((e, t) =>
        {

            e = e.GetCacheKey();
            r.set(e, t)
        });
        this.nNe.forEach((e, t) =>
        {

            if (r.has(t))
            {

                var a = r.get(t);
                for (const o of e) this.d$g.Get(a, o.Key) || this.d$g.Set(a, o.Key, o.Value)
            }
        })
    }
    SaveCacheData(e, t, a, o, r)
    {

        t = this.f$g(t, a, o);
        this.d$g.Set(e.Id, t, r)
    }
    GetCacheData(e, t, a, o, r)
    {

        a = this.f$g(a, o, r);
        o = this.d$g.Get(e.Id, a);
        return void 0 !== o ? o : t
    }
    f$g(e, t, a)
    {

        return 1e5 * e + 1e3 * t + 100 * a
    }
}
exports.ActivityCache = ActivityCache;
//# sourceMappingURL=ActivityCache.js.map
