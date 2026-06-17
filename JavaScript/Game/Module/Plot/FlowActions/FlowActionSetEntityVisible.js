"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FlowActionSetEntityVisible = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    IComponent_1 = require("../../../../UniverseEditor/Interface/IComponent"),
    LevelGeneralCommons_1 = require("../../../LevelGamePlay/LevelGeneralCommons"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    WaitEntityTask_1 = require("../../../World/Define/WaitEntityTask"),
    FlowActionUtils_1 = require("../Flow/FlowActionUtils"),
    FlowActionServerAction_1 = require("./FlowActionServerAction");
class SetEntityVisibleActionRecord {
    constructor(e, t) {
        this.ActionInfo = e, this.EntityStateTagIdMap = new Map, this.EntityStateTagIdMap = t
    }
}
class FlowActionSetEntityVisible extends FlowActionServerAction_1.FlowActionServerAction {
    constructor() {
        super(...arguments), this.Task = void 0, this.W$i = e => {
            this.Task = void 0;
            var t = this.ActionInfo.Params,
                o = (e || ControllerHolder_1.ControllerHolder.FlowController.LogError("加载实体失败"), new Array),
                i = new Map;
            for (const r of t.EntityIds) {
                var n = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(r);
                n ? this.RLu(r, n.Entity, t.Visible, t.PerformDestroy, i) : o.push(r)
            }
            0 < o.length && (ControllerHolder_1.ControllerHolder.FlowController.LogError("实体未下发，联系服务端检查配置",
                ["ids", o]), t.Visible || this.RequestServerAction(!1)), this.RecordAction(
                new SetEntityVisibleActionRecord(this.ActionInfo, i)), this.FinishExecute(!0)
        }
    }
    OnExecute() {
        if (ModelManager_1.ModelManager.AutoRunModel.IsInLogicTreeGmMode()) this.FinishExecute(!0);
        else if (this.ActionInfo.Params) {
            var t = this.ActionInfo.Params;
            if (t.EntityIds?.length) {
                let e = !1;
                for (const o of t.EntityIds) FlowActionUtils_1.FlowActionUtils.CheckEntityInAoi(o) || (Log_1.Log
                    .CheckWarn() && Log_1.Log.Warn("Plot", 26, "剧情中显隐实体过远，请检查配置", ["pbDataId", o], ["flow",
                        this.Context.FormatId
                    ], ["id", this.ActionInfo.ActionId]), e = !0);
                if (e) this.RequestServerAction(!1), this.FinishExecute(!0);
                else {
                    if (t.Visible)
                        for (const i of t.EntityIds) ControllerHolder_1.ControllerHolder.CreatureController
                            .RecoverDensityEntity(i, "Plot");
                    this.Task = WaitEntityTask_1.WaitEntityTask.CreateWithPbDataId(
                        "FlowActionSetEntityVisible.OnExecute", t.EntityIds, this.W$i, FlowActionUtils_1
                        .WAIT_ENTITY_TIME, !t.Visible)
                }
            } else this.FinishExecute(!0)
        } else this.FinishExecute(!0)
    }
    RLu(t, o, i, n, r) {
        if (i) ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(o, !0,
            "FlowActionSetEntityVisible.OnEntityReady");
        else {
            var i = o.GetComponent(0)
                .GetPbEntityInitData(),
                l = o.GetComponent(147);
            let e = !1;
            n && i && (n = (0, IComponent_1.getComponent)(i?.ComponentsData, "SceneItemLifeCycleComponent"), e =
                    Boolean(l && n?.DestroyStageConfig.PerformDuration)), e ? (r.set(t, l.StateTagId),
                    LevelGeneralCommons_1.LevelGeneralCommons.ChangeToDestroyState(t), l.HandleDestroyState()) :
                ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(o, !1,
                    "FlowActionSetEntityVisible.OnEntityReady")
        }
    }
    OnBackgroundExecute() {
        this.OnExecute()
    }
    OnInterruptExecute() {
        this.Task?.Cancel(), this.Task = void 0, this.FinishExecute(!0)
    }
    OnRollback(e, t) {
        var o = e?.EntityStateTagIdMap;
        if (o)
            for (var [i, n] of o) LevelGeneralCommons_1.LevelGeneralCommons.RollbackDestroyState(i, n);
        var r = e.ActionInfo.Params;
        for (const s of r.EntityIds) {
            var l = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(s);
            l?.IsInit && ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(l.Entity, !r
                .Visible, "FlowActionAwakeEntity.OnRollback")
        }
    }
}
exports.FlowActionSetEntityVisible = FlowActionSetEntityVisible;
//# sourceMappingURL=FlowActionSetEntityVisible.js.map
