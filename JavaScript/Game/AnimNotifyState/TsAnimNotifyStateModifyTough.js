"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const Log_1 = require("../../Core/Common/Log");
ToughCalcRatioById_1 = require("../../Core/Define/ConfigQuery/ToughCalcRatioById");
Protocol_1 = require("../../Core/Define/Net/Protocol");
MathUtils_1 = require("../../Core/Utils/MathUtils");
TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
CombatMessage_1 = require("../Module/CombatMessage/CombatMessage");
TsAnimNotifyStateBase_1 = require("./TsAnimNotifyStateBase");
class TsAnimNotifyStateModifyTough extends TsAnimNotifyStateBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.ToughModifierId = ""
    }
    Constructor()
    {
        super.Constructor()
    }
    K2_NotifyBegin(t, o, a)
    {
        t = t.GetOwner();
        if (t instanceof TsBaseCharacter_1.default)
        {
            let e = void 0;
            try
            {
                e = BigInt(this.ToughModifierId)
            }
            catch (t)
            {
                return Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 20, "在修改被削韧倍率中配置了不合法的id", ["id", e], ["animationName", o?.GetName()]), !0
            }
            var t = t.CharacterActorComponent?.Entity;
            r = t?.CheckGetComponent(21);
            i = ToughCalcRatioById_1.configToughCalcRatioById.GetConfig(e);
            void 0 === i ? Log_1.Log.CheckError() && Log_1.Log.Error("Character", 20, "韧性系数计算表对应id非法", ["id", e], ["animationName", o?.GetName()]) : t && r && r?.Valid && (r.AddToughModifier("ToughRate", i.RatioNormal), r.AddToughModifier("ToughRateOnCounter", i.RatioSpecial), r.ActorComponent.IsAutonomousProxy) && CombatMessage_1.CombatNet.Send(24319, t, Protocol_1.Aki.Protocol.ve_.create(
            {
                s5n: MathUtils_1.MathUtils.BigIntToLong(e),
                n5n: a
            }))
        }
        return !0
    }
    K2_NotifyEnd(e, t)
    {
        e = e.GetOwner();
        if (e instanceof TsBaseCharacter_1.default)
        {
            let t = void 0;
            try
            {
                t = BigInt(this.ToughModifierId)
            }
            catch (t)
            {
                return !0
            }
            var e = (e.CharacterActorComponent?.Entity)?.CheckGetComponent(21);
            o = ToughCalcRatioById_1.configToughCalcRatioById.GetConfig(t);
            void 0 === o ? Log_1.Log.CheckError() && Log_1.Log.Error("Character", 20, "韧性系数计算表对应id非法", ["id", t]) : e?.Valid && (e.RemoveToughModifier("ToughRate", o.RatioNormal), e.RemoveToughModifier("ToughRateOnCounter", o.RatioSpecial))
        }
        return !0
    }
    GetNotifyName()
    {
        return "修改被削韧倍率"
    }
}
exports.default = TsAnimNotifyStateModifyTough;
//# sourceMappingURL=TsAnimNotifyStateModifyTough.js.map
