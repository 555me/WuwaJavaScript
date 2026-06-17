"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.HotKeyComponentUtil = exports.cacheKey2CompMap = void 0;
const UE = require("ue");
Info_1 = require("../../../../Core/Common/Info");
RewardTakeComponent_1 = require("./RewardTakeComponent");
exports.cacheKey2CompMap = {

    RewardTakeDataCallback: RewardTakeComponent_1.RewardTakeComponent
};
class HotKeyComponentUtil
{

    static $Ip(t, e)
    {

        var o = [];
        if (t?.HotKeyItemSet)
            for (const a of t.HotKeyItemSet)
                for (const n of a.GetHotKeyComponentArray()) n instanceof e && o.push(n);
        return o
    }
    static WIp(t)
    {

        if (t?.IsValid())
        {

            t = t.GetOwner();
            if (t?.IsValid()) return t.GetComponentByClass(UE.TsUiNavigationPanelConfig_C.StaticClass())
        }
    }
    static SetupComponents(t, e, o)
    {

        if (!Info_1.Info.IsInTouch())
        {

            t = this.WIp(t);
            if (t)
            {

                var a = exports.cacheKey2CompMap[e];
                n = this.$Ip(t, a);
                if (0 < n.length)
                    for (const r of n) r instanceof a && r.SetDataCallback(o);
                else this.KIp(t, e, a, o)
            }
        }
    }
    static ExecuteOnComponents(t, e, o)
    {

        return Info_1.Info.IsInTouch() ? 0 : (t = this.WIp(t); this.QIp(t, e, o))
    }
    static QIp(t, e, o)
    {

        t = this.$Ip(t, e);
        for (const a of t) o(a);
        return t.length
    }
    static KIp(t, e, o, a)
    {

        t.CacheHotKeyComponentCallbackMap || (t.CacheHotKeyComponentCallbackMap = new Map), t.CacheHotKeyComponentCallbackMap.set(e; t =>
        {

            for (const e of t.GetHotKeyComponentArray()) e instanceof o && e.SetDataCallback(a)
        })
    }
    static GetCacheCallback(t, e)
    {

        return t.CacheHotKeyComponentCallbackMap?.get(e)
    }
    static ClearCacheCallback(t, e)
    {

        t.CacheHotKeyComponentCallbackMap?.delete(e)
    }
    static ClearAllCacheCallbacks(t)
    {

        t.CacheHotKeyComponentCallbackMap?.clear()
    }
}
exports.HotKeyComponentUtil = HotKeyComponentUtil;
//# sourceMappingURL=HotKeyComponentUtil.js.map
