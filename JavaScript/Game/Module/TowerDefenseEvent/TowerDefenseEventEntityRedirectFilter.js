"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TowerDefenseEventEntityRedirectFilter = void 0;
const UE = require("ue"),
    ActorSystem_1 = require("../../../Core/Actor/ActorSystem"),
    Log_1 = require("../../../Core/Common/Log"),
    Pool_1 = require("../../../Core/Container/Pool"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    GlobalData_1 = require("../../GlobalData"),
    KscSubControllerBase_1 = require("../../KuroSimpleCombat/KscSubControllerBase"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    TowerDefenseEventRemoveReason_1 = require("./Define/TowerDefenseEventRemoveReason"),
    TsTowerDefenseEventActor_1 = require("./Item/TsTowerDefenseEventActor"),
    TowerDefenseEventEntityModel_1 = require("./Model/TowerDefenseEventEntityModel"),
    TowerDefenseEventConfig_1 = require("./TowerDefenseEventConfig"),
    ENTITY_POOL_SIZE = 100;
class TowerDefenseEventWorldEntityModel {
    constructor() {
        this.Uid = 0, this.CombatId = 0, this.PropertyId = 0, this.AssetPath = void 0, this.SplineId = void 0, this
            .BuffIdLayers = void 0
    }
}
class TowerDefenseEventEntityRedirectFilter extends KscSubControllerBase_1.KscEntityRedirectFilter {
        constructor() {
            super(...arguments), this.Bed = [], this.JNu = [], this.IYc = new Map
        }
        OnCreateEntity(e, t) {
            e = TowerDefenseEventEntityModel_1.TowerDefenseEventEntityModelBuilder.Get(e, t);
            return !!e && ((t = TowerDefenseEventConfig_1.TowerDefenseEventConfig.FillUpModelInfo(e)) ? (Log_1.Log
                .CheckError() && Log_1.Log.Error("TowerDefenseEvent", 60, "创建塔防实体失败: " + t, ["creatureId", e
                    .Uid
                ], ["templateId", e.TemplateId], ["combatId", e.CombatId], ["subTypeId", e.SubTypeId]), e
                .Release()) : this.YNu(e), !0)
        }
        YNu(e) {
            let t = e;
            var e = ModelManager_1.ModelManager.TowerDefenseEventModel,
                r = e.GetEntity(t.Uid);
            if (r) r.Update(t), t.Release(), t = r;
            else {
                r = e.TryAddEntity(t);
                if (r) return Log_1.Log.CheckError() && Log_1.Log.Error("TowerDefenseEvent", 60, "创建塔防实体失败: " + r, [
                    "creatureId", t.Uid
                ], ["templateId", t.TemplateId], ["subTypeId", t.SubTypeId]), void t.Release()
            }
            ModelManager_1.ModelManager.GameModeModel.MapDone ? this.ZNu(t) : this.Bed.push(t)
        }
        OnInstantiateEntities() {
            for (const e of this.Bed) this.ZNu(e);
            this.Bed.length = 0
        }
        ZNu(t) {
            let r = void 0,
                o = void 0,
                n = void 0,
                e = void 0;
            var i = t;
            if ((0, TowerDefenseEventEntityModel_1.isTypeOfTrapInfo)(i)) {
                var s = UE.KuroBuildingGridSubsystem.K2_FindBuildingGrid(GlobalData_1.GlobalData.World, i.GridId);
                if (!s?.IsValid()) return void(Log_1.Log.CheckError() && Log_1.Log.Error("TowerDefenseEvent", 60,
                    "创建陷阱失败，找不到目标网格", ["creatureId", i.Uid], ["templateId", i.TemplateId], ["gridId", i
                        .GridId
                    ], ["coords", i.Coords]));
                let e = TsTowerDefenseEventActor_1.default.GetTrapActor(i.Uid);
                e = e || ActorSystem_1.ActorSystem.Get(UE.TsTowerDefenseEventActor_C.StaticClass(), MathUtils_1
                    .MathUtils.DefaultTransformDouble), o = e, n = 2;
                s = e.Init(i, s);
                if (s) return Log_1.Log.CheckError() && Log_1.Log.Error("TowerDefenseEvent", 60, "创建陷阱失败: " + s, [
                        "creatureId", i.Uid
                    ], ["templateId", i.TemplateId], ["gridId", i.GridId], ["coords", i.Coords]), void e
                    .Destroy("TowerDefenseEventController.InstantiateEntity");
                i.UpdateTransform(e.D_K2_GetActorLocation(), e.K2_GetActorRotation()), r = e.D_GetTransform()
            } else {
                r = new UE.TransformDouble(t.Rotation.ToUeRotator(), t.Position.ToUeVector(), Vector_1.Vector
                    .OneVectorDouble);
                var a, s = t;
                (0, TowerDefenseEventEntityModel_1.isTypeOfSpecialCellBaseInfo)(s) && ((i = UE
                        .KuroBuildingGridSubsystem.K2_FindBuildingGrid(GlobalData_1.GlobalData.World, s.GridId))
                    ?.IsValid() ? ((l = new UE.KuroBuildingGridCellVector)
                        .X = s.GridSize.X, l.Y = s.GridSize.Y, (a = new UE.KuroBuildingGridCellVector)
                        .X = s.Coords.X, a.Y = s.Coords.Y, i = i.GetPosition(l, a), r.SetLocation(i)) : Log_1.Log
                    .CheckError() && Log_1.Log.Error("TowerDefenseEvent", 31, "创建特殊地块失败，找不到目标网格", ["creatureId", s
                        .Uid
                    ], ["templateId", s.TemplateId], ["gridId", s.GridId], ["coords", s.Coords]), e = this.Zcd(t))
            }
            var l = this.IYc.get(t.Uid);
            if (l) {
                if (l.CombatId === t.CombatId && l.PropertyId === t.PropertyId && l.SplineId === t.SplineId && l
                    .AssetPath === t.AssetPath) return;
                l.SplineId && ModelManager_1.ModelManager.GameSplineModel.ReleaseSpline(l.SplineId, t.Uid, 2), l
                    .CombatId = t.CombatId, l.PropertyId = t.PropertyId, l.SplineId = t.SplineId, l.AssetPath = t
                    .AssetPath, l.BuffIdLayers = t.BuffIdLayers, ControllerHolder_1.ControllerHolder
                    .KuroSimpleCombatController.RemoveEntity(t.Uid, TowerDefenseEventRemoveReason_1
                        .TowerDefenseEventRemoveReason.CombatDirty)
            } else {
                let e = TowerDefenseEventEntityRedirectFilter.TYc.Get();
                (e = e || TowerDefenseEventEntityRedirectFilter.TYc.Create())
                .Uid = t.Uid, e.CombatId = t.CombatId, e.PropertyId = t.PropertyId, e.AssetPath = t.AssetPath, e
                    .SplineId = t.SplineId, e.BuffIdLayers = t.BuffIdLayers, this.IYc.set(t.Uid, e)
            }
            let d = void 0;
            t.SplineId && (d = ModelManager_1.ModelManager.GameSplineModel.LoadAndGetSplineComponent(t.SplineId, t
                .Uid, 2)), ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.AsyncAddEntity({
                CreatureId: t.Uid,
                SimpleCombatId: t.CombatId,
                AssetPath: t.AssetPath,
                PropertyId: t.PropertyId,
                Transform: r,
                Spline: d,
                Buffs: t.BuffIdLayers,
                Faction: n,
                RenderActor: o,
                FinishCallback: e
            })
        }
        OnRemoveEntity(e) {
            e = ModelManager_1.ModelManager.TowerDefenseEventModel.RemoveEntity(e);
            return e && (this.kpr(e), e.Release()), !0
        }
        kpr(e) {
            var t = e,
                t = ((0, TowerDefenseEventEntityModel_1.isTypeOfTrapInfo)(t) && (t = TsTowerDefenseEventActor_1
                        .default.GetTrapActor(t.Uid)) && t.Destroy("TowerDefenseEventController.DestroyEntity"),
                    this.IYc.get(e.Uid));
            t && (this.IYc.delete(e.Uid), TowerDefenseEventEntityRedirectFilter.TYc.Put(t), ControllerHolder_1
                    .ControllerHolder.KuroSimpleCombatController.RemoveEntity(e.Uid, TowerDefenseEventRemoveReason_1
                        .TowerDefenseEventRemoveReason.Destroy), t.SplineId) && ModelManager_1.ModelManager
                .GameSplineModel.ReleaseSpline(t.SplineId, e.Uid, 2)
        }
        Reset() {
            ModelManager_1.ModelManager.TowerDefenseEventModel.GetAllEntities(this.JNu);
            for (const e of this.JNu) this.TryRemoveEntity(e.Uid);
            this.JNu.length = 0, TowerDefenseEventEntityModel_1.TowerDefenseEventEntityModelBuilder.Clear(), super
                .Reset();
            for (const t of this.IYc.values()) TowerDefenseEventEntityRedirectFilter.TYc.Put(t);
            this.IYc.clear(), TowerDefenseEventEntityRedirectFilter.TYc.Clear(), this.Bed.length = 0
        }
        UpdateEntity(e) {
            var t, r, o, n, i = ModelManager_1.ModelManager.TowerDefenseEventModel.GetEntity(MathUtils_1.MathUtils
                .LongToNumber(e.F4n));
            i ? (t = i, (0, TowerDefenseEventEntityModel_1.isTypeOfConfigInfo)(t) && ((r = (t = e.Uzc)
                    .QVu?.v9n ?? t.SKu?.v9n ?? t.bWc?.v9n ?? t.nld?.v9n) ? ((o = i.Clone())
                    .ConfigId = r, t.QVu && (0, TowerDefenseEventEntityModel_1.isTypeOfTrapBaseInfo)(o) && (
                        (n = o)
                        .Level = t.QVu.wpd, n.DeconstructReturn = t.QVu.AJc), (n = TowerDefenseEventConfig_1
                        .TowerDefenseEventConfig.FillUpModelInfo(o, !0)) ? (o.Release(), Log_1.Log
                        .CheckError() && Log_1.Log.Error("TowerDefenseEvent", 60, "塔防实体数据变更失败: " + n, [
                            "creatureDataId", i.Uid
                        ], ["configId", r])) : (i.Update(o), o.Release(), ModelManager_1.ModelManager
                        .GameModeModel.MapDone && this.ZNu(i))) : Log_1.Log.CheckError() && Log_1.Log.Error(
                    "TowerDefenseEvent", 60, "塔防实体数据变更失败: 未找到配置ID", ["entityId", e.F4n]))) : Log_1.Log
            .CheckError() && Log_1.Log.Error("TowerDefenseEvent", 60, "塔防实体数据变更失败: 未找到实体模型", ["entityId", e.F4n])
        }
        Zcd(e) {
            var t = e;
            return (0, TowerDefenseEventEntityModel_1.isTypeOfSpecialCellBaseInfo)(t) && 1 === t.CellType ? this
                .edd(e) : void 0
        }
        edd(e) {
            var t = (ModelManager_1.ModelManager.TowerDefenseEventModel?.GetEntity(e.OwnerId))
                ?.ExtraInfo;
            e.ExtraInfo = t;
            return t => {
                if (e.ExtraInfo && e.ExtraInfo[1]) {
                    var r = e.ExtraInfo[1];
                    if (r && r.Params)
                        for (let e = 0; e < r.Params.Num(); e++) {
                            var o = r.Params.GetKey(e),
                                n = r.Params.Get(o);
                            void 0 !== o && void 0 !== n && t.SetAttr(o, n)
                        }
                }
            }
        }
    }(exports.TowerDefenseEventEntityRedirectFilter = TowerDefenseEventEntityRedirectFilter)
    .TYc = new Pool_1.Pool(ENTITY_POOL_SIZE, () => new TowerDefenseEventWorldEntityModel);
//# sourceMappingURL=TowerDefenseEventEntityRedirectFilter.js.map
