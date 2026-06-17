"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FinalBattleSubController = void 0;
const UE = require("ue"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    KscEnv_1 = require("../KscEnv"),
    KscLog_1 = require("../KscLog"),
    KscSubControllerBase_1 = require("../KscSubControllerBase"),
    FinalBattleEntityRedirectFilter_1 = require("./FinalBattleEntityRedirectFilter"),
    FinalBattleSubModel_1 = require("./FinalBattleSubModel");
class FinalBattleSubController extends KscSubControllerBase_1.KscSubControllerBase {
    constructor() {
        super(...arguments), this.EYc = new FinalBattleEntityRedirectFilter_1.FinalBattleEntityRedirectFilter
    }
    CreateModel() {
        this.SubModel = new FinalBattleSubModel_1.FinalBattleSubModel
    }
    GetModel() {
        return this.SubModel
    }
    IsTargetMap(e) {
        return !1
    }
    CreateEntityFilter() {
        this.RedirectFilter = this.EYc
    }
    OnInitMap() {}
    OnMapLoaded() {
        this.InitBulletWorld(), this.w20()
    }
    OnWorldDone() {
        ControllerHolder_1.ControllerHolder.DamageUiController.UpdateKscWorld()
    }
    OnWorldReset() {
        this.ClearBulletWorld(), this.GetModel()
            .BulletDataTable = void 0
    }
    AddKscPlayerEntity() {}
    w20() {
        var e, t, r = this.GetModel(),
            o = r.GetBulletDtPath();
        o ? (e = ResourceSystem_1.ResourceSystem.Load(o, UE.DataTable))
            ?.IsValid() ? (r.BulletDataTable = e, (t = ModelManager_1.ModelManager.BulletModel
                ?.GetKuroBulletWorld()) && t.AddCommonBulletDataTable(e)) : (r.BulletDataTable = void 0,
                KscLog_1.KscLog.Warn("Common", 17, KscEnv_1.KscEnv.KscWorld, "FinalBattle加载子弹DT失败", ["Path", o])
                ) : r.BulletDataTable = void 0
    }
    OnEntityRemoved(e, t) {
        var r, o, l = this.GetModel()
            .GetEntity(e.CreatureDataId);
        l && (r = Protocol_1.Aki.Protocol.RWc.create(), (o = Protocol_1.Aki.Protocol.Gks.create())
            .X = e.Location.X, o.Y = e.Location.Y, o.Z = e.Location.Z, r.DJc = o, 1 === l.EntityType ? ((o =
                    Protocol_1.Aki.Protocol.$90.create())
                .F4n = e.CreatureDataId, r.V90 = o) : 2 === l.EntityType && ((o = Protocol_1.Aki.Protocol
                    .W90.create())
                .F4n = e.CreatureDataId, r.H90 = o), t[e.CreatureDataId] = r)
    }
    SyncPlayerTransform() {
        var e;
        this.GetModel()
            .KscPlayerEntity && (e = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity) && e.Entity &&
            (e = e.Entity.GetComponent(3)
                .Actor.D_GetTransform(), this.GetModel()
                .KscPlayerEntity?.SetTransformByWorld(e))
    }
}
exports.FinalBattleSubController = FinalBattleSubController;
//# sourceMappingURL=FinalBattleSubController.js.map
