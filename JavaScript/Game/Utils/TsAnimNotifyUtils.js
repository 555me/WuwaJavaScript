"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.TsAnimNotifyUtils = void 0;
class TsAnimNotifyUtils
{

    static CheckTags(t, r, e)
    {

        var s = r.Num();
        if (t)
        {

            for (let t = 0; t < s; t++)
            {

                var i = r.GetKey(t);
                o = r.Get(i);
                if (e(i.TagId) === o) return !0
            }
            return !1
        }
        for (let t = 0; t < s; t++)
        {

            var a = r.GetKey(t);
            f = r.Get(a);
            if (e(a.TagId) !== f) return !1
        }
        return !0
    }
}
exports.TsAnimNotifyUtils = TsAnimNotifyUtils;
//# sourceMappingURL=TsAnimNotifyUtils.js.map
