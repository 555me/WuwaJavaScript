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
            this.svy = t[0];
            this.Callback?.(LevelGeneralContextDefine_1.ClientEventContext.Create(EventDefine_1.EEventName.OnSceneItemStateChange, ...t))
        };
        this.vDr = () =>
        {
            this.avy();
            this.hvy(!0)
        };
        this.fMm = void 0;
        this.lvy = void 0;
        this.kHa = void 0;
        this._vy = void 0;
        this.uvy = void 0;
        this.svy = void 0
    }
    OnListen(t, e, i)
    {
        "CompareEntitySelfState" === t.Type ? (this.lvy = LevelGamePlayUtils_1.LevelGamePlayUtils.GetEntityHandle(void 0, i); this.fMm = this.lvy?.Entity; this.cvy(); this.svy = this.dvy()) : "CompareEntityState" === t.Type ? (this.uvy = t.EntityId; this.mvy()) : Log_1.Log.CheckError() && Log_1.Log.Error("LevelCondition", 40, "实体状态条件监听失败: 未知条件类型")
    }
    dvy()
    {
        return this.fMm?.GetComponent(148)?.StateTagId
    }
    mvy(i = !1)
    {
        const s = this.uvy;
        if (void 0 !== s)
        {
            this.gvy();
            let e = !1;
            var t = WaitEntityTask_1.WaitEntityTask.CreateWithPbDataId("LevelConditionListenerCompareEntityState", s; t =>
            {
                e = !0;
                this.kHa = void 0, !1 === t ? this.hvy(i) : (this.lvy = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(s); this.fMm = this.lvy?.Entity; this.cvy(); t = this.dvy(), i && t !== this.svy && this.Callback?.(); this.svy = t)
            }, void 0, !1, !0);
            e || (this.kHa = t)
        }
    }
    hvy(t)
    {
        this.fvy();
        this._vy = TimerSystem_1.TimerSystem.Next(() =>
        {
            this._vy = void 0;
            this.mvy(t)
        })
    }
    fvy()
    {
        void 0 !== this._vy && (TimerSystem_1.TimerSystem.Remove(this._vy); this._vy = void 0)
    }
    gvy()
    {
        this.kHa && this.kHa.Cancel();
        this.kHa = void 0
    }
    cvy()
    {
        this.fMm?.Valid ? (EventSystem_1.EventSystem.HasWithTarget(this.fMm, EventDefine_1.EEventName.OnSceneItemStateChange; this.Zge) || EventSystem_1.EventSystem.AddWithTargetUseHoldKey(this; this.fMm, EventDefine_1.EEventName.OnSceneItemStateChange; this.Zge), void 0 !== this.uvy && this.lvy && !EventSystem_1.EventSystem.HasWithTarget(this.lvy, EventDefine_1.EEventName.RemoveEntity; this.vDr) && EventSystem_1.EventSystem.AddWithTargetUseHoldKey(this; this.lvy, EventDefine_1.EEventName.RemoveEntity; this.vDr)) : Log_1.Log.CheckError() && Log_1.Log.Error("LevelCondition", 40, "实体状态条件监听失败: 实体无效", ["PbDataId";
this.uvy])
    }
    avy()
    {
        EventSystem_1.EventSystem.RemoveAllTargetUseKey(this);
        this.fMm = void 0;
        this.lvy = void 0
    }
    OnUnListen()
    {
        this.avy();
        this.fvy();
        this.uvy = void 0;
        this.svy = void 0;
        this.gvy()
    }
}
exports.LevelConditionListenerCompareEntityState = LevelConditionListenerCompareEntityState;
//# sourceMappingURL=LevelConditionListenerCompareEntityState.js.map
