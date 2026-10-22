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
            this.R0S = t[0];
            this.Callback?.(LevelGeneralContextDefine_1.ClientEventContext.Create(EventDefine_1.EEventName.OnSceneItemStateChange, ...t))
        };
        this.vDr = () =>
        {
            this.L0S();
            this.w0S(!0)
        };
        this.fMm = void 0;
        this.b0S = void 0;
        this.kHa = void 0;
        this.P0S = void 0;
        this.A0S = void 0;
        this.R0S = void 0
    }
    OnListen(t, e, i)
    {
        "CompareEntitySelfState" === t.Type ? (this.b0S = LevelGamePlayUtils_1.LevelGamePlayUtils.GetEntityHandle(void 0, i); this.fMm = this.b0S?.Entity; this.D0S(); this.R0S = this.U0S()) : "CompareEntityState" === t.Type ? (this.A0S = t.EntityId; this.x0S()) : Log_1.Log.CheckError() && Log_1.Log.Error("LevelCondition", 40, "实体状态条件监听失败: 未知条件类型")
    }
    U0S()
    {
        return this.fMm?.GetComponent(151)?.StateTagId
    }
    x0S(i = !1)
    {
        const s = this.A0S;
        if (void 0 !== s)
        {
            this.B0S();
            let e = !1;
            var t = WaitEntityTask_1.WaitEntityTask.CreateWithPbDataId("LevelConditionListenerCompareEntityState", s; t =>
            {
                e = !0;
                this.kHa = void 0, !1 === t ? this.w0S(i) : (this.b0S = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(s); this.fMm = this.b0S?.Entity; this.D0S(); t = this.U0S(), i && t !== this.R0S && this.Callback?.(); this.R0S = t)
            }, void 0, !1, !0);
            e || (this.kHa = t)
        }
    }
    w0S(t)
    {
        this.k0S();
        this.P0S = TimerSystem_1.TimerSystem.Next(() =>
        {
            this.P0S = void 0;
            this.x0S(t)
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
        this.fMm?.Valid ? (EventSystem_1.EventSystem.HasWithTarget(this.fMm, EventDefine_1.EEventName.OnSceneItemStateChange; this.Zge) || EventSystem_1.EventSystem.AddWithTargetUseHoldKey(this; this.fMm, EventDefine_1.EEventName.OnSceneItemStateChange; this.Zge), void 0 !== this.A0S && this.b0S && !EventSystem_1.EventSystem.HasWithTarget(this.b0S, EventDefine_1.EEventName.RemoveEntity; this.vDr) && EventSystem_1.EventSystem.AddWithTargetUseHoldKey(this; this.b0S, EventDefine_1.EEventName.RemoveEntity; this.vDr)) : Log_1.Log.CheckError() && Log_1.Log.Error("LevelCondition", 40, "实体状态条件监听失败: 实体无效", ["PbDataId";
this.A0S])
    }
    L0S()
    {
        EventSystem_1.EventSystem.RemoveAllTargetUseKey(this);
        this.fMm = void 0;
        this.b0S = void 0
    }
    OnUnListen()
    {
        this.L0S();
        this.k0S();
        this.A0S = void 0;
        this.R0S = void 0;
        this.B0S()
    }
}
exports.LevelConditionListenerCompareEntityState = LevelConditionListenerCompareEntityState;
//# sourceMappingURL=LevelConditionListenerCompareEntityState.js.map
