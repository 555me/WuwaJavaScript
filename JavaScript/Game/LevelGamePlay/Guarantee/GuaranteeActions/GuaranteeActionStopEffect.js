"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GuaranteeActionStopEffect = void 0;
const EffectSystem_1 = require("../../../Effect/EffectSystem"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    GuaranteeActionBase_1 = require("./GuaranteeActionBase");
class GuaranteeActionStopEffect extends GuaranteeActionBase_1.GuaranteeActionBase {
    OnExecute(e) {
        e && (e.ScreenEffectHandle && ModelManager_1.ModelManager.ScreenEffectModel.EndScreenEffect(e
                .ScreenEffectHandle), e.EffectId && EffectSystem_1.EffectSystem.StopEffectById(e.EffectId,
                "[GuaranteeActionStopEffect] 行为树保底销毁特效", !0), e.Mp4Name) && ControllerHolder_1.ControllerHolder
            .VideoBpController.RemoveBp()
    }
    OnClear(e, t) {
        6 === t?.Type && (t = t.TreeIncId, ModelManager_1.ModelManager.GeneralLogicTreeModel
            .GuaranteeActionsWhenLogicTreeRemove.has(t) || ModelManager_1.ModelManager.GeneralLogicTreeModel
            .GuaranteeActionsWhenLogicTreeRemove.set(t, []), ModelManager_1.ModelManager
            .GeneralLogicTreeModel.GuaranteeActionsWhenLogicTreeRemove.get(t)
            .push({
                Name: "StopEffect",
                Params: e
            }))
    }
}
exports.GuaranteeActionStopEffect = GuaranteeActionStopEffect;
//# sourceMappingURL=GuaranteeActionStopEffect.js.map
