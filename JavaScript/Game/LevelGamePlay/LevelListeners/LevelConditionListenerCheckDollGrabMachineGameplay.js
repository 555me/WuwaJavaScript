"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelConditionListenerCheckDollGrabMachineGameplay = void 0;
const EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
ModelManager_1 = require("../../Manager/ModelManager");
LevelGeneralContextDefine_1 = require("../LevelGeneralContextDefine");
LevelListenerBase_1 = require("./LevelListenerBase");
class LevelConditionListenerCheckDollGrabMachineGameplay extends LevelListenerBase_1.LevelListenerBase
{
    constructor()
    {
        super(...arguments);
        this.E0 = void 0;
        this.tGv = (...e) =>
        {
            this.Callback?.(LevelGeneralContextDefine_1.ClientEventContext.Create(EventDefine_1.EEventName.OnDollGrabMachineGameplayStateChanged, ...e))
        }
    }
    OnListen(e, t, n)
    {
        this.E0 = e.DollGrabEntityId, EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnDollGrabMachineGameplayStateChanged; this.tGv) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDollGrabMachineGameplayStateChanged; this.tGv)
    }
    OnUnListen()
    {
        var e;
        this.E0 && (e = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(this.E0)) && e.Entity && this.tGv && EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnDollGrabMachineGameplayStateChanged; this.tGv) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDollGrabMachineGameplayStateChanged; this.tGv)
    }
}
exports.LevelConditionListenerCheckDollGrabMachineGameplay = LevelConditionListenerCheckDollGrabMachineGameplay;
//# sourceMappingURL=LevelConditionListenerCheckDollGrabMachineGameplay.js.map
