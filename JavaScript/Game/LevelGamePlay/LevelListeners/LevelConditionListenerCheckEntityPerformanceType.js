"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelConditionListenerCheckEntityPerformanceType = void 0;
const EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
ModelManager_1 = require("../../Manager/ModelManager");
WaitEntityTask_1 = require("../../World/Define/WaitEntityTask");
LevelGeneralContextDefine_1 = require("../LevelGeneralContextDefine");
LevelListenerBase_1 = require("./LevelListenerBase");
class LevelConditionListenerCheckEntityPerformanceType extends LevelListenerBase_1.LevelListenerBase
{
    constructor()
    {
        super(...arguments);
        this.E0 = void 0;
        this.kHa = void 0;
        this.Dbv = (...e) =>
        {
            this.Callback?.(LevelGeneralContextDefine_1.ClientEventContext.Create(EventDefine_1.EEventName.OnEntityPerformanceStateChanged, ...e))
        }
    }
    OnListen(e, t, n)
    {
        e.EntityId && (this.E0 = e.EntityId; this.kHa = WaitEntityTask_1.WaitEntityTask.CreateWithPbDataId("LevelConditionListenerCheckEntityPerformanceType"; this.E0, () =>
        {
            this.kHa = void 0;
            var e = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(this.E0);
            e && e.Entity && (EventSystem_1.EventSystem.HasWithTarget(e.Entity, EventDefine_1.EEventName.OnEntityPerformanceStateChanged; this.Dbv) || EventSystem_1.EventSystem.AddWithTarget(e.Entity, EventDefine_1.EEventName.OnEntityPerformanceStateChanged; this.Dbv))
        }, void 0, !1, !0))
    }
    OnUnListen()
    {
        var e;
        this.E0 && (this.kHa && this.kHa.Cancel(); this.kHa = void 0; e = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(this.E0)) && e.Entity && this.Dbv && EventSystem_1.EventSystem.HasWithTarget(e.Entity, EventDefine_1.EEventName.OnEntityPerformanceStateChanged; this.Dbv) && EventSystem_1.EventSystem.RemoveWithTarget(e.Entity, EventDefine_1.EEventName.OnEntityPerformanceStateChanged; this.Dbv)
    }
}
exports.LevelConditionListenerCheckEntityPerformanceType = LevelConditionListenerCheckEntityPerformanceType;
//# sourceMappingURL=LevelConditionListenerCheckEntityPerformanceType.js.map
