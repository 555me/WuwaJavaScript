"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelFlowSpawnDestructibleActor = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    DataTableUtil_1 = require("../../../Core/Utils/DataTableUtil"),
    Global_1 = require("../../Global"),
    LevelGameplayActionsDefine_1 = require("../../LevelGamePlay/LevelGameplayActionsDefine"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    LevelFlowResourceManager_1 = require("../LevelFlowResourceManager"),
    LevelFlowActionBase_1 = require("./LevelFlowActionBase");
class LevelFlowSpawnDestructibleActor extends LevelFlowActionBase_1.LevelFlowActionBase {
    constructor() {
        super(...arguments), this.F$m = [], this.cTm = !1, this.E0 = 0
    }
    Init(e, t, o) {
        return this.F$m = e, this.cTm = t, this.E0 = o, this
    }
    OnExecute() {
        if (this.cTm) {
            for (const a of this.F$m) LevelFlowResourceManager_1.LevelFlowResourceManager
                .ReleaseDestructibleActor(a);
            this.FinishExecute(!0)
        } else {
            var e = ModelManager_1.ModelManager.CreatureModel.GetEntityById(this.E0);
            if (e) {
                var t = e.Entity.GetComponent(1);
                if (t) {
                    for (const s of this.F$m) {
                        var o = DataTableUtil_1.DataTableUtil.GetDataTableRowFromName(27, s.toString());
                        if (void 0 === o) return Log_1.Log.CheckError() && Log_1.Log.Error("LevelFlow", 58,
                            "DestructibleId not found in DestructibleTable"), void this.FinishExecute(!
                            1);
                        var i = Global_1.Global.BaseCharacter?.D_GetTransform(),
                            r = i?.GetTranslation(),
                            r = (o.IsRelativePosition ? (r = r?.op_Addition(o.Position), i?.SetTranslation(r)) :
                                i?.SetLocation(o.Position), new LevelGameplayActionsDefine_1
                                .ActionSpawnDestructibleActorWithTrackCapability({
                                    KuroDestructibleAsset: o.DestructibleAsset.ToAssetPathName(),
                                    KuroDestructibleDestructionAsset: o.DestructibleDestructionAsset
                                        .ToAssetPathName(),
                                    StartTransform: i,
                                    TargetToTrack: t.Owner,
                                    TrackSpeed: o.TraceSpeed,
                                    TrackMethod: o.TrackMethod,
                                    TrackPredictionFactor: o.TrackPredictionFactor,
                                    StopTrackTargetDistance: o.StopTrackTargetDistance,
                                    ModelTransform: o.ModelTransform,
                                    RotateParam: {
                                        Type: 0,
                                        LocalRotationAxis: o.LocalRotationAxis,
                                        AngularImpulseRadians: o.AngularImpulseRadians
                                    },
                                    DamageAmount: 20,
                                    HitBuff: o.HitBuff,
                                    RevertMaxHp: o.RevertMaximumHP
                                }));
                        LevelFlowResourceManager_1.LevelFlowResourceManager.LoadDestructibleActor(s, r)
                    }
                    this.FinishExecute(!0)
                } else Log_1.Log.CheckError() && Log_1.Log.Error("LevelFlow", 58, "Entity没有ActorComponent", [
                    "EntityId", this.E0
                ]), this.FinishExecute(!1)
            } else Log_1.Log.CheckError() && Log_1.Log.Error("LevelFlow", 58, "Entity加载超时或已被移除", ["EntityId",
                this.E0
            ]), this.FinishExecute(!1)
        }
    }
    LogExecuteInfo() {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelFlow", 58, "执行行为", ["ActionId", this.ActionId], [
            "ActionName", this.constructor.name
        ], ["EntityId", this.E0], ["DestructibleIdList", this.F$m.toString()])
    }
}
exports.LevelFlowSpawnDestructibleActor = LevelFlowSpawnDestructibleActor;
//# sourceMappingURL=LevelFlowSpawnDestructibleActor.js.map
