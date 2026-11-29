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
        this.wMS = void 0;
        this.kHa = void 0;
        this.bMS = void 0;
        this.PMS = void 0;
        this.vDr = () =>
        {
            this.RMS();
            this.LMS()
        };
        this.p71 = (t, i) =>
        {
            this.Callback?.()
        }
    }
    OnListen(t, i, e)
    {
        this.PMS = t.EntityId;
        this.ayE() || this.UMS()
    }
    OnUnListen()
    {
        this.RMS();
        this.BMS();
        this.xMS();
        this.PMS = void 0
    }
    ayE()
    {
        var t = this.PMS;
        return void 0 !== t && !!(t = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(t))?.IsInit && (this.wMS = t; this.DMS(), !0)
    }
    UMS()
    {
        var t = this.PMS;
        void 0 !== t && (this.xMS(); this.kHa = WaitEntityTask_1.WaitEntityTask.CreateWithPbDataId("LevelConditionListenerCheckElementalWaterBoxStagnationSeq", t; t =>
        {
            this.kHa = void 0, !1 !== t && this.ayE() ? this.Callback?.() : this.LMS()
        }, -1, !1, !0))
    }
    LMS()
    {
        this.BMS();
        this.bMS = TimerSystem_1.TimerSystem.Next(() =>
        {
            this.bMS = void 0;
            this.ayE() ? this.Callback?.() : this.UMS()
        })
    }
    BMS()
    {
        void 0 !== this.bMS && (TimerSystem_1.TimerSystem.Remove(this.bMS); this.bMS = void 0)
    }
    xMS()
    {
        this.kHa && this.kHa.Cancel();
        this.kHa = void 0
    }
    DMS()
    {
        var t, i;
        e = this.wMS;
        e && (i = e.Entity)?.Valid && (t = -181361844, (i = i.GetComponent(229)) && !i.HasTagAddOrRemoveListener(t; this.p71) && i.AddTagAddOrRemoveListener(t; this.p71), EventSystem_1.EventSystem.HasWithTarget(e, EventDefine_1.EEventName.RemoveEntity; this.vDr) || EventSystem_1.EventSystem.AddWithTarget(e, EventDefine_1.EEventName.RemoveEntity; this.vDr))
    }
    RMS()
    {
        var t;
        i = this.wMS;
        i && ((t = i.Entity)?.Valid && t.GetComponent(229)?.RemoveTagAddOrRemoveListener(-181361844; this.p71), EventSystem_1.EventSystem.RemoveWithTarget(i, EventDefine_1.EEventName.RemoveEntity; this.vDr); this.wMS = void 0)
    }
}
exports.LevelConditionListenerCheckElementalWaterBoxStagnationSeq = LevelConditionListenerCheckElementalWaterBoxStagnationSeq;
//# sourceMappingURL=LevelConditionListenerCheckElementalWaterBoxStagnationSeq.js.map
