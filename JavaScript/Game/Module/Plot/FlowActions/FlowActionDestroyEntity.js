"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FlowActionDestroyEntity = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    IComponent_1 = require("../../../../UniverseEditor/Interface/IComponent"),
    LevelGeneralCommons_1 = require("../../../LevelGamePlay/LevelGeneralCommons"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    WaitEntityTask_1 = require("../../../World/Define/WaitEntityTask"),
    FlowActionUtils_1 = require("../Flow/FlowActionUtils"),
    FlowActionServerAction_1 = require("./FlowActionServerAction");
class DestroyEntityActionRecord {
    constructor(e, o) {
        this.ActionInfo = e, this.EntityStateTagIdMap = new Map, this.EntityStateTagIdMap = o
    }
}
class FlowActionDestroyEntity extends FlowActionServerAction_1.FlowActionServerAction {
    constructor() {
        super(...arguments), this.Task = void 0, this.W$i = e => {
            this.Task = void 0;
            var o = this.ActionInfo.Params;
            e || ControllerHolder_1.ControllerHolder.FlowController.LogError("加载实体失败");
            let t = !1;
            var i = new Map;
            for (const s of o.EntityIds) {
                var r = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(s);
                if (r) {
                    var n = r.Entity.GetComponent(0)
                        .GetPbEntityInitData(),
                        l = r.Entity.GetComponent(147);
                    let e = !1;
                    n && (n = (0, IComponent_1.getComponent)(n?.ComponentsData,
                            "SceneItemLifeCycleComponent"), e = Boolean(l && n?.DestroyStageConfig
                            .PerformDuration)), e ? (i.set(s, l.StateTagId), LevelGeneralCommons_1
                            .LevelGeneralCommons.ChangeToDestroyState(s), l.HandleDestroyState()) :
                        ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(r.Entity, !1,
                            "FlowActionDestroyEntity.OnEntityReady")
                } else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 26, "实体未下发，联系服务端检查配置", ["ids", s]),
                    t = !0
            }
            t && this.RequestServerAction(!1), this.RecordAction(new DestroyEntityActionRecord(this
                .ActionInfo, i)), this.FinishExecute(!0)
        }
    }
    OnExecute() {
        if (ModelManager_1.ModelManager.AutoRunModel.IsInLogicTreeGmMode()) this.FinishExecute(!0);
        else if (this.ActionInfo.Params) {
            var o = this.ActionInfo.Params;
            if (o.EntityIds?.length) {
                let e = !1;
                for (const t of o.EntityIds) FlowActionUtils_1.FlowActionUtils.CheckEntityInAoi(t) || (Log_1.Log
                    .CheckWarn() && Log_1.Log.Warn("Plot", 26, "剧情中销毁实体过远，请检查配置", ["pbDataId", t], ["flow",
                        this.Context.FormatId
                    ], ["id", this.ActionInfo.ActionId]), e = !0);
                e ? (this.RequestServerAction(!1), this.FinishExecute(!0)) : this.Task = WaitEntityTask_1
                    .WaitEntityTask.CreateWithPbDataId("FlowActionDestroyEntity.OnExecute", o.EntityIds, this
                        .W$i, FlowActionUtils_1.WAIT_ENTITY_TIME)
            } else this.FinishExecute(!0)
        } else this.FinishExecute(!0)
    }
    OnBackgroundExecute() {
        this.OnExecute()
    }
    OnInterruptExecute() {
        this.Task?.Cancel(), this.Task = void 0, this.FinishExecute(!0)
    }
    OnRollback(e, o) {
        var t = e?.EntityStateTagIdMap;
        if (t)
            for (var [i, r] of t) LevelGeneralCommons_1.LevelGeneralCommons.RollbackDestroyState(i, r);
        for (const l of e.ActionInfo.Params.EntityIds) {
            var n = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(l);
            n?.IsInit && ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(n.Entity, !0,
                "FlowActionAwakeEntity.OnRollback")
        }
    }
}
exports.FlowActionDestroyEntity = FlowActionDestroyEntity;
//# sourceMappingURL=FlowActionDestroyEntity.js.map
