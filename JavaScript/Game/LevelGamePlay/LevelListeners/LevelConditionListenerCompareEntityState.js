"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelConditionListenerCompareEntityState = void 0;
const Log_1 = require("../../../Core/Common/Log");
TimerSystem_1 = require("../../../Core/Timer/TimerSystem");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
ModelManager_1 = require("../../Manager/ModelManager");
WaitEntityTask_1 = require("../../World/Define/WaitEntityTask");
LevelGamePlayUtils_1 = require("../LevelGamePlayUtils");
LevelGeneralContextDefine_1 = require("../LevelGeneralContextDefine");
LevelListenerBase_1 = require("./LevelListenerBase");
class LevelConditionListenerCompareEntityState extends LevelListenerBase_1.LevelListenerBase
{
    constructor()
    {
        super(...arguments);
        this.Zge = (...t) =>
        {
            this.ghS = t[0];
            this.Callback?.(LevelGeneralContextDefine_1.ClientEventContext.Create(EventDefine_1.EEventName.OnSceneItemStateChange, ...t))
        };
        this.vDr = () =>
        {
            this.fhS();
            this.ChS(!0)
        };
        this.fMm = void 0;
        this.phS = void 0;
        this.kHa = void 0;
        this.vhS = void 0;
        this.yhS = void 0;
        this.ghS = void 0
    }
    OnListen(t, e, i)
    {
        "CompareEntitySelfState" === t.Type ? (this.phS = LevelGamePlayUtils_1.LevelGamePlayUtils.GetEntityHandle(void 0, i); this.fMm = this.phS?.Entity; this.ShS(); this.ghS = this.MhS()) : "CompareEntityState" === t.Type ? (this.yhS = t.EntityId; this.EhS()) : Log_1.Log.CheckError() && Log_1.Log.Error("LevelCondition", 40, "实体状态条件监听失败: 未知条件类型")
    }
    MhS()
    {
        return this.fMm?.GetComponent(150)?.StateTagId
    }
    EhS(i = !1)
    {
        const s = this.yhS;
        if (void 0 !== s)
        {
            this.IhS();
            let e = !1;
            var t = WaitEntityTask_1.WaitEntityTask.CreateWithPbDataId("LevelConditionListenerCompareEntityState", s; t =>
            {
                e = !0;
                this.kHa = void 0, !1 === t ? this.ChS(i) : (this.phS = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(s); this.fMm = this.phS?.Entity; this.ShS(); t = this.MhS(), i && t !== this.ghS && this.Callback?.(); this.ghS = t)
            }, void 0, !1, !0);
            e || (this.kHa = t)
        }
    }
    ChS(t)
    {
        this.ThS();
        this.vhS = TimerSystem_1.TimerSystem.Next(() =>
        {
            this.vhS = void 0;
            this.EhS(t)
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
        this.fMm?.Valid ? (EventSystem_1.EventSystem.HasWithTarget(this.fMm, EventDefine_1.EEventName.OnSceneItemStateChange; this.Zge) || EventSystem_1.EventSystem.AddWithTargetUseHoldKey(this; this.fMm, EventDefine_1.EEventName.OnSceneItemStateChange; this.Zge), void 0 !== this.yhS && this.phS && !EventSystem_1.EventSystem.HasWithTarget(this.phS, EventDefine_1.EEventName.RemoveEntity; this.vDr) && EventSystem_1.EventSystem.AddWithTargetUseHoldKey(this; this.phS, EventDefine_1.EEventName.RemoveEntity; this.vDr)) : Log_1.Log.CheckError() && Log_1.Log.Error("LevelCondition", 40, "实体状态条件监听失败: 实体无效", ["PbDataId";
this.yhS])
    }
    fhS()
    {
        EventSystem_1.EventSystem.RemoveAllTargetUseKey(this);
        this.fMm = void 0;
        this.phS = void 0
    }
    OnUnListen()
    {
        this.fhS();
        this.ThS();
        this.yhS = void 0;
        this.ghS = void 0;
        this.IhS()
    }
}
exports.LevelConditionListenerCompareEntityState = LevelConditionListenerCompareEntityState;
//# sourceMappingURL=LevelConditionListenerCompareEntityState.js.map
