"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FlowActionAwakeEntity = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    WaitEntityTask_1 = require("../../../World/Define/WaitEntityTask"),
    FlowActionUtils_1 = require("../Flow/FlowActionUtils"),
    FlowActionServerAction_1 = require("./FlowActionServerAction");
class FlowActionAwakeEntity extends FlowActionServerAction_1.FlowActionServerAction {
    constructor() {
        super(...arguments), this.Task = void 0, this.Bu0 = void 0, this.W$i = t => {
            if (this.Task = void 0, t || ControllerHolder_1.ControllerHolder.FlowController.LogError(
                    "加载实体失败"), this.Bu0) {
                var o = new Array;
                for (const e of this.Bu0) {
                    var i = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(e);
                    i ? ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(i.Entity, !0,
                        "FlowActionAwakeEntity.OnEntityReady") : o.push(e)
                }
                0 < o.length && ControllerHolder_1.ControllerHolder.FlowController.LogError(
                    "AwakeEntity失败的实体列表", ["pbDataIds", o])
            }
            this.Bu0 = void 0, this.RecordAction(), this.FinishExecute(!0)
        }
    }
    OnExecute() {
        if (ModelManager_1.ModelManager.AutoRunModel.IsInLogicTreeGmMode()) this.FinishExecute(!0);
        else if (this.ActionInfo.Params) {
            var o = this.ActionInfo.Params;
            if (o.EntityIds?.length) {
                let t = !1;
                var i = [];
                for (const e of o.EntityIds) FlowActionUtils_1.FlowActionUtils.CheckEntityInAoi(e) ? i.push(e) :
                    (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 26, "剧情中唤醒实体过远，请检查配置", ["pbDataId", e], [
                        "flow", this.Context.FormatId
                    ], ["id", this.ActionInfo.ActionId]), t = !0);
                if (t) return this.RequestServerAction(!1), i.length <= 0 ? void this.FinishExecute(!0) :
                    void this.Frd(i);
                this.Frd(o.EntityIds)
            } else this.FinishExecute(!0)
        } else this.FinishExecute(!0)
    }
    Frd(t) {
        if (t) {
            for (const o of t) ControllerHolder_1.ControllerHolder.CreatureController.RecoverDensityEntity(o,
                "Plot");
            this.Bu0 = t, this.Task = WaitEntityTask_1.WaitEntityTask.CreateWithPbDataId(
                "FlowActionAwakeEntity.OnExecute", t, this.W$i, FlowActionUtils_1.WAIT_ENTITY_TIME, !1)
        }
    }
    OnBackgroundExecute() {
        this.OnExecute()
    }
    OnInterruptExecute() {
        this.Task?.Cancel(), this.Task = void 0, this.Bu0 = void 0, this.FinishExecute(!0)
    }
    OnRollback(t, o) {
        for (const e of t.ActionInfo.Params.EntityIds) {
            var i = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(e);
            i?.IsInit && ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(i.Entity, !1,
                "FlowActionAwakeEntity.OnRollback")
        }
    }
}
exports.FlowActionAwakeEntity = FlowActionAwakeEntity;
//# sourceMappingURL=FlowActionAwakeEntity.js.map
