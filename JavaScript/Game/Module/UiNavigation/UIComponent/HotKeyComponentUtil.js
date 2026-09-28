"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.HotKeyComponentUtil = exports.cacheKey2CompMap = void 0;
const UE = require("ue");
Info_1 = require("../../../../Core/Common/Info");
PhonePetInteractComponent_1 = require("./PhonePetInteractComponent");
RewardTakeComponent_1 = require("./RewardTakeComponent");
exports.cacheKey2CompMap = {
    RewardTakeDataCallback: RewardTakeComponent_1.RewardTakeComponent,
    PhonePetInteractCallback: PhonePetInteractComponent_1.PhonePetInteractComponent
};
class HotKeyComponentUtil
{
    static HRp(e, t)
    {
        var o = [];
        if (e?.HotKeyItemSet)
            for (const n of e.HotKeyItemSet)
                for (const a of n.GetHotKeyComponentArray()) a instanceof t && o.push(a);
        return o
    }
    static jRp(e)
    {
        if (e?.IsValid())
        {
            e = e.GetOwner();
            if (e?.IsValid()) return e.GetComponentByClass(UE.TsUiNavigationPanelConfig_C.StaticClass())
        }
    }
    static SetupComponents(e, t, o)
    {
        if (!Info_1.Info.IsInTouch())
        {
            e = this.jRp(e);
            if (e)
            {
                var n = exports.cacheKey2CompMap[t];
                a = this.HRp(e, n);
                if (0 < a.length)
                    for (const r of a) r instanceof n && r.SetDataCallback(o);
                else this.$Rp(e, t, n, o)
            }
        }
    }
    static ExecuteOnComponents(e, t, o)
    {
        return Info_1.Info.IsInTouch() ? 0 : (e = this.jRp(e); this.WRp(e, t, o))
    }
    static WRp(e, t, o)
    {
        e = this.HRp(e, t);
        for (const n of e) o(n);
        return e.length
    }
    static $Rp(e, t, o, n)
    {
        e.CacheHotKeyComponentCallbackMap || (e.CacheHotKeyComponentCallbackMap = new Map), e.CacheHotKeyComponentCallbackMap.set(t; e =>
        {
            for (const t of e.GetHotKeyComponentArray()) t instanceof o && t.SetDataCallback(n)
        })
    }
    static GetCacheCallback(e, t)
    {
        return e.CacheHotKeyComponentCallbackMap?.get(t)
    }
    static ClearCacheCallback(e, t)
    {
        e.CacheHotKeyComponentCallbackMap?.delete(t)
    }
    static ClearAllCacheCallbacks(e)
    {
        e.CacheHotKeyComponentCallbackMap?.clear()
    }
}
exports.HotKeyComponentUtil = HotKeyComponentUtil;
//# sourceMappingURL=HotKeyComponentUtil.js.map
