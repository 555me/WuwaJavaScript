"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ActivityCache = void 0;
const Log_1 = require("../../../Core/Common/Log");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
ModelManager_1 = require("../../Manager/ModelManager");
class ActivityCache
{
    constructor()
    {
        this.d$g = void 0
    }
    InitData()
    {
        this.d$g = ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.XU1)
    }
    SaveCacheData(e, t, a, i, r)
    {
        t = this.f$g(t, a, i);
        this.d$g.Set(e.Id, t, r)
    }
    SaveCacheDataByKey(e, t, a)
    {
        this.d$g.Set(e.Id, t, a)
    }
    GetCacheData(e, t, a, i, r)
    {
        a = this.f$g(a, i, r);
        i = this.d$g.Get(e.Id, a);
        return void 0 !== i ? i : t
    }
    GetCacheDataByKey(e, t, a)
    {
        e = this.d$g.Get(e.Id, a);
        return void 0 !== e ? e : t
    }
    f$g(e, t, a)
    {
        var i = 1e5 * e + 1e3 * t + 100 * a;
        return (i < MathUtils_1.MathUtils.Int32Min || i > MathUtils_1.MathUtils.Int32Max) && Log_1.Log.CheckWarn() && Log_1.Log.Warn("Activity", 38, "GetCacheKey 结果超出int32范围，key会回绕并可能与其它key冲突，请检查key1/key2/key3的取值范围", ["key1", e], ["key2", t], ["key3", a], ["wideKey", i], ["wrappedKey", 0 | i]), i
    }
}
exports.ActivityCache = ActivityCache;
//# sourceMappingURL=ActivityCache.js.map
