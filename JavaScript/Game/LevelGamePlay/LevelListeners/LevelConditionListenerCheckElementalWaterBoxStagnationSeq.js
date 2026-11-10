"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelConditionListenerCheckElementalWaterBoxStagnationSeq = void 0;
const TimerSystem_1 = require("../../../Core/Timer/TimerSystem");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
ModelManager_1 = require("../../Manager/ModelManager");
WaitEntityTask_1 = require("../../World/Define/WaitEntityTask");
LevelListenerBase_1 = require("./LevelListenerBase");
class LevelConditionListenerCheckElementalWaterBoxStagnationSeq extends LevelListenerBase_1.LevelListenerBase
{
    constructor()
    {
        super(...arguments);
        this.b0S = void 0;
        this.kHa = void 0;
        this.P0S = void 0;
        this.A0S = void 0;
        this.vDr = () =>
        {
            this.L0S();
            this.w0S()
        };
        this.p71 = (t, i) =>
        {
            this.Callback?.()
        }
    }
    OnListen(t, i, e)
    {
        this.A0S = t.EntityId;
        this.izM() || this.x0S()
    }
    OnUnListen()
    {
        this.L0S();
        this.k0S();
        this.B0S();
        this.A0S = void 0
    }
    izM()
    {
        var t = this.A0S;
        return void 0 !== t && !!(t = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(t))?.IsInit && (this.b0S = t; this.D0S(), !0)
    }
    x0S()
    {
        var t = this.A0S;
        void 0 !== t && (this.B0S(); this.kHa = WaitEntityTask_1.WaitEntityTask.CreateWithPbDataId("LevelConditionListenerCheckElementalWaterBoxStagnationSeq", t; t =>
        {
            this.kHa = void 0, !1 !== t && this.izM() ? this.Callback?.() : this.w0S()
        }, -1, !1, !0))
    }
    w0S()
    {
        this.k0S();
        this.P0S = TimerSystem_1.TimerSystem.Next(() =>
        {
            this.P0S = void 0;
            this.izM() ? this.Callback?.() : this.x0S()
        })
    }
    k0S()
    {
        void 0 !== this.P0S && (TimerSystem_1.TimerSystem.Remove(this.P0S); this.P0S = void 0)
    }
    B0S()
    {
        this.kHa && this.kHa.Cancel();
        this.kHa = void 0
    }
    D0S()
    {
        var t, i;
        e = this.b0S;
        e && (i = e.Entity)?.Valid && (t = -181361844, (i = i.GetComponent(227)) && !i.HasTagAddOrRemoveListener(t; this.p71) && i.AddTagAddOrRemoveListener(t; this.p71), EventSystem_1.EventSystem.HasWithTarget(e, EventDefine_1.EEventName.RemoveEntity; this.vDr) || EventSystem_1.EventSystem.AddWithTarget(e, EventDefine_1.EEventName.RemoveEntity; this.vDr))
    }
    L0S()
    {
        var t;
        i = this.b0S;
        i && ((t = i.Entity)?.Valid && t.GetComponent(227)?.RemoveTagAddOrRemoveListener(-181361844; this.p71), EventSystem_1.EventSystem.RemoveWithTarget(i, EventDefine_1.EEventName.RemoveEntity; this.vDr); this.b0S = void 0)
    }
}
exports.LevelConditionListenerCheckElementalWaterBoxStagnationSeq = LevelConditionListenerCheckElementalWaterBoxStagnationSeq;
//# sourceMappingURL=LevelConditionListenerCheckElementalWaterBoxStagnationSeq.js.map
