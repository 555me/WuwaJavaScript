"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityCache = void 0;
const LocalStorage_1 = require("../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../Common/LocalStorageDefine"),
    ModelManager_1 = require("../../Manager/ModelManager");
class ActivityCache {
    constructor() {
        this.nNe = new Map, this.Gjg = void 0
    }
    InitData() {
        this.nNe = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.Activity) ?? new Map, this.Gjg = ModelManager_1.ModelManager.ServerStorageModel.Get(1)
    }
    OnReceiveActivityData() {
        var e = ModelManager_1.ModelManager.ActivityModel.GetAllActivityMap();
        const t = new Array;
        e.forEach((e, a) => {
            e = e.GetCacheKey();
            t.push(e)
        });
        var a = Array.from(this.nNe.keys()),
            r = a.length;
        for (let e = 0; e < r; e++) t.includes(a[e]) || this.nNe.delete(a[e]);
        r !== this.nNe.size && LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.Activity, this.nNe), this.Fjg()
    }
    Fjg() {
        var e = ModelManager_1.ModelManager.ActivityModel.GetAllActivityMap();
        const o = new Map;
        e.forEach((e, a) => {
            e = e.GetCacheKey();
            o.set(e, a)
        }), this.nNe.forEach((e, a) => {
            if (o.has(a)) {
                var t = o.get(a);
                for (const r of e) this.Gjg.Get(t, r.Key) || this.Gjg.Set(t, r.Key, r.Value)
            }
        })
    }
    SaveCacheData(e, a, t, r, o) {
        a = this.Njg(a, t, r);
        this.Gjg.Set(e.Id, a, o)
    }
    GetCacheData(e, a, t, r, o) {
        t = this.Njg(t, r, o), r = this.Gjg.Get(e.Id, t);
        return void 0 !== r ? r : a
    }
    Njg(e, a, t) {
        return 1e5 * e + 1e3 * a + 100 * t
    }
}
exports.ActivityCache = ActivityCache;
//# sourceMappingURL=ActivityCache.js.map