"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ItemInspectEffectCenter = void 0;
const Log_1 = require("../../../../Core/Common/Log");
TimerSystem_1 = require("../../../../Core/Timer/TimerSystem");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
ItemInspectEffectModifyTipText_1 = require("./ItemInspectEffectModifyTipText");
ItemInspectEffectPlayPerform_1 = require("./ItemInspectEffectPlayPerform");
ItemInspectEffectTriggerDialogues_1 = require("./ItemInspectEffectTriggerDialogues");
ItemInspectEffectTriggerVoiceDialogues_1 = require("./ItemInspectEffectTriggerVoiceDialogues");
class ItemInspectEffectDefine
{
    constructor()
    {
        this.zWu = void 0;
        this.nzu = !1
    }
    Init(e, t)
    {
        this.zWu = e;
        this.nzu = t
    }
    GetEffect()
    {
        return new this.zWu
    }
    IsRepeatable()
    {
        return this.nzu
    }
}
class ItemInspectEffectCenter
{
    constructor()
    {
        this.JWu = new Map;
        this.szu = new Set;
        this.eQu = void 0;
        this.GVd = void 0;
        this.iQu = (e, t) =>
        {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 49, "物品检视效果执行完成", ["EffectType";
t.GetEffectType()], ["Result", e]);
            this.szu.delete(t);
            this.kxe()
        }
    }
    Init()
    {
        this.oQu(0, ItemInspectEffectModifyTipText_1.ItemInspectEffectModifyTipText, !0);
        this.oQu(1, ItemInspectEffectPlayPerform_1.ItemInspectEffectPlayPerform);
        this.oQu(2, ItemInspectEffectTriggerDialogues_1.ItemInspectEffectTriggerDialogues, !0);
        this.oQu(3, ItemInspectEffectTriggerVoiceDialogues_1.ItemInspectEffectTriggerVoiceDialogues, !0)
    }
    oQu(e, t; i = !1)
    {
        var s = new ItemInspectEffectDefine;
        s.Init(t, i);
        this.JWu.set(e, s)
    }
    ExecuteEffects(e, t, i, s)
    {
        this.ClearEffects();
        for (const c of e)
        {
            var r = this.JWu.get(c.Type);
            !r || t && !r.IsRepeatable() || (r = r.GetEffect(); this.szu.add(r), r.ExecuteEffect(c; this.iQu))
        }
        0 < i && (this.GVd = TimerSystem_1.TimerSystem.Delay(() =>
        {
            this.GVd = void 0;
            this.kxe()
        }, i * MathUtils_1.MathUtils.SecondToMillisecond));
        this.eQu = s;
        this.kxe()
    }
    ClearEffects()
    {
        this.szu.clear();
        this.GVd?.Remove();
        this.GVd = void 0;
        this.eQu = void 0
    }
    kxe()
    {
        0 !== this.szu.size || this.GVd || (this.eQu?.(); this.eQu = void 0)
    }
}
exports.ItemInspectEffectCenter = ItemInspectEffectCenter;
//# sourceMappingURL=ItemInspectEffectCenter.js.map
