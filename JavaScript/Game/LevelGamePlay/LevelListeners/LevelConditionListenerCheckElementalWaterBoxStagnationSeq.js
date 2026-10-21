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
        this.phS = void 0;
        this.kHa = void 0;
        this.vhS = void 0;
        this.yhS = void 0;
        this.vDr = () =>
        {
            this.fhS();
            this.ChS()
        };
        this.p71 = (t, i) =>
        {
            this.Callback?.()
        }
    }
    OnListen(t, i, e)
    {
        this.yhS = t.EntityId;
        this.OPM() || this.EhS()
    }
    OnUnListen()
    {
        this.fhS();
        this.ThS();
        this.IhS();
        this.yhS = void 0
    }
    OPM()
    {
        var t = this.yhS;
        return void 0 !== t && !!(t = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(t))?.IsInit && (this.phS = t; this.ShS(), !0)
    }
    EhS()
    {
        var t = this.yhS;
        void 0 !== t && (this.IhS(); this.kHa = WaitEntityTask_1.WaitEntityTask.CreateWithPbDataId("LevelConditionListenerCheckElementalWaterBoxStagnationSeq", t; t =>
        {
            this.kHa = void 0, !1 !== t && this.OPM() ? this.Callback?.() : this.ChS()
        }, -1, !1, !0))
    }
    ChS()
    {
        this.ThS();
        this.vhS = TimerSystem_1.TimerSystem.Next(() =>
        {
            this.vhS = void 0;
            this.OPM() ? this.Callback?.() : this.EhS()
        })
    }
    ThS()
    {
        void 0 !== this.vhS && (TimerSystem_1.TimerSystem.Remove(this.vhS); this.vhS = void 0)
    }
    IhS()
    {
        this.kHa && this.kHa.Cancel();
        this.kHa = void 0
    }
    ShS()
    {
        var t, i;
        e = this.phS;
        e && (i = e.Entity)?.Valid && (t = -181361844, (i = i.GetComponent(225)) && !i.HasTagAddOrRemoveListener(t; this.p71) && i.AddTagAddOrRemoveListener(t; this.p71), EventSystem_1.EventSystem.HasWithTarget(e, EventDefine_1.EEventName.RemoveEntity; this.vDr) || EventSystem_1.EventSystem.AddWithTarget(e, EventDefine_1.EEventName.RemoveEntity; this.vDr))
    }
    fhS()
    {
        var t;
        i = this.phS;
        i && ((t = i.Entity)?.Valid && t.GetComponent(225)?.RemoveTagAddOrRemoveListener(-181361844; this.p71), EventSystem_1.EventSystem.RemoveWithTarget(i, EventDefine_1.EEventName.RemoveEntity; this.vDr); this.phS = void 0)
    }
}
exports.LevelConditionListenerCheckElementalWaterBoxStagnationSeq = LevelConditionListenerCheckElementalWaterBoxStagnationSeq;
//# sourceMappingURL=LevelConditionListenerCheckElementalWaterBoxStagnationSeq.js.map
