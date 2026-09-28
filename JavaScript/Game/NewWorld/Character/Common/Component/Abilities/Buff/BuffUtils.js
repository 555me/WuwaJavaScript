"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CustomTimesConfigParser = void 0;
const Log_1 = require("../../../../../../../Core/Common/Log");
CUSTOM_TIMES_PARAM_COUNT = 6;
class CustomTimesConfigParser
{
    static ParseConfigs(e, r)
    {
        return (e ?? []).map(e =>
        {
            if (1 === Number(e?.split("#")[0])) return CustomTimesConfigParser.O5v(e, r)
        })
    }
    static O5v(e, r)
    {
        if (e)
        {
            var t = e.split("#").map(e => e.trim());
            if (t.length < CUSTOM_TIMES_PARAM_COUNT) Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 104, "自定义Times(Buff配置的ExtraEffectParametersGrow3)参数个数错误", ["buffId", r], ["config", e]);
            else
            {
                var u = 0;
                u = {
                    CalcType: Number(t[u++]),
                    AttributeId: Number(t[u++]),
                    ValueTarget: Number(t[u++]),
                    ValueType: Number(t[u++]),
                    Rate: Number(t[+u]),
                    Limit: Number(t[5])
                };
                if (Number.isFinite(u.CalcType) && Number.isFinite(u.AttributeId) && Number.isFinite(u.ValueTarget) && Number.isFinite(u.ValueType) && Number.isFinite(u.Rate) && Number.isFinite(u.Limit)) return u;
                Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 104, "自定义Times(Buff配置的ExtraEffectParametersGrow3)存在无法解析为数字的字段", ["buffId", r], ["config", e])
            }
        }
    }
    static CalcCustomTimes(e, r)
    {
        r = 1 === e.ValueType ? r.GetCurrentValue(e.AttributeId) : r.GetBaseValue(e.AttributeId);
        r = Math.floor(r * e.Rate);
        return Math.min(r, e.Limit)
    }
}
exports.CustomTimesConfigParser = CustomTimesConfigParser;
//# sourceMappingURL=BuffUtils.js.map
