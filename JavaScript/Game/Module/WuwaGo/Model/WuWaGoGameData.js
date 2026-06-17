"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WuWaGoGameData = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    Quat_1 = require("../../../../Core/Utils/Math/Quat"),
    Rotator_1 = require("../../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    IComponent_1 = require("../../../../UniverseEditor/Interface/IComponent"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    WuWaGoDefine_1 = require("../WuWaGoDefine"),
    WuWaGoUtil_1 = require("../WuWaGoUtil"),
    WuWaGoBowTrapEntity_1 = require("./GameplayEntity/WuWaGoBowTrapEntity"),
    WuWaGoGearTrapEntity_1 = require("./GameplayEntity/WuWaGoGearTrapEntity"),
    WuWaGoMovableFloorEntity_1 = require("./GameplayEntity/WuWaGoMovableFloorEntity"),
    WuWaGoPressureTriggerEntity_1 = require("./GameplayEntity/WuWaGoPressureTriggerEntity"),
    WuWaGoPullRodEntity_1 = require("./GameplayEntity/WuWaGoPullRodEntity"),
    WuWaGoSpikeTrapEntity_1 = require("./GameplayEntity/WuWaGoSpikeTrapEntity"),
    WuWaGoMainControlRole_1 = require("./Role/WuWaGoMainControlRole"),
    WuWaGoMoveMonster_1 = require("./Role/WuWaGoMoveMonster"),
    WuWaGoStaticMonster_1 = require("./Role/WuWaGoStaticMonster"),
    WuWaGoGrid_1 = require("./WuWaGoGrid"),
    WuWaGoRollbackPreStates_1 = require("./WuWaGoRollbackPreStates"),
    verticalGridExtraRotator = Rotator_1.Rotator.Create(90, 90, 0);
class WuWaGoGameData {
    constructor() {
        this.PlayMode = 0, this.Stage = 0, this.IsWin = !1, this.Round = 0, this.PlaneMeshCache = void 0, this
            .OriginTransform = void 0, this.MainControlRole = void 0, this.ProgressTotalGridCount = 0, this
            .AllUnits = new Map, this.RollbackPreStates = new WuWaGoRollbackPreStates_1.WuWaGoRollbackPreStates,
            this.Girds = new Map, this.AllRoles = [], this.AllGameplayEntities = new Map, this.gv0 = new Map, this
            .fv0 = new Map, this.Cv0 = new Map, this.JV0 = new Map, this.ZV0 = new Map, this.e50 = new Map, this
            .t50 = new Map, this.Mrv = !1, this.Erv = !1
    }
    Init(t, o) {
        return this.Stage = 1, this.OriginTransform = t, WuWaGoRollbackPreStates_1.WuWaGoRollbackPreStates.Activate(
                this.RollbackPreStates), this.AllUnits.clear(), this.Girds.clear(), this.gv0.clear(), this.fv0
            .clear(), this.Cv0.clear(), this.JV0.clear(), this.ZV0.clear(), this.e50.clear(), this.t50.clear(), this
            .gB(o.GridDatas), this.rB(o.LevelEntityIds), this.i50(), this.Ad0(), this.rs0(o.RoleInfos), !0
    }
    Ad0() {
        var t, o = ModelManager_1.ModelManager.WuWaGoModel;
        for ([, t] of this.Girds) t.BuildLinks(o)
    }
    RebuildAllGridLinks() {
        this.Mrv ? this.Erv = !0 : this.Ad0()
    }
    BeginGridLinkBatch() {
        this.Mrv = !0, this.Erv = !1
    }
    EndGridLinkBatch() {
        this.Mrv = !1, this.Erv && (this.Erv = !1, this.Ad0())
    }
    RemoveGridByKey(t) {
        this.Girds.delete(t)
    }
    RegisterRelocatedGrid(t, o) {
        var i = WuWaGoUtil_1.WuWaGoUtil.GetCoordinateKeyByVector(o);
        t.SetCoordinate(o), this.Girds.set(i, t)
    }
    RelocateGridKey(t, o) {
        var i = WuWaGoUtil_1.WuWaGoUtil.GetCoordinateKeyByVector(t.Coordinate);
        i !== WuWaGoUtil_1.WuWaGoUtil.GetCoordinateKeyByVector(o) && this.Girds.delete(i), this
            .RegisterRelocatedGrid(t, o)
    }
    gB(t) {
        for (const i of t) {
            let t = i.Rotation,
                o = void 0;
            "Vertical" === i.GridShape && (t = WuWaGoGameData.qx0(i.Rotation), i.AttachedGridCenter ? o =
                WuWaGoUtil_1.WuWaGoUtil.ConvertLocalPositionToCoordinate(i.AttachedGridCenter) : Log_1.Log
                .CheckError() && Log_1.Log.Error("WuWaGo", 18, "V格缺少AttachedGridCenter,将回退到几何反推", ["position", i
                    .Position
                ])), this.os0(i.Position, i.GridShape, i.GridLinkData, void 0, t, o)
        }
    }
    static qx0(t) {
        var t = Rotator_1.Rotator.Create(t.Y ?? 0, t.Z ?? 0, t.X ?? 0)
            .Quaternion(),
            o = verticalGridExtraRotator.Quaternion(),
            i = Quat_1.Quat.Create(),
            t = (t.Multiply(o, i), i.Rotator());
        return {
            X: t.Roll,
            Y: t.Pitch,
            Z: t.Yaw
        }
    }
    static Irv(t) {
        if (t && 0 !== t.length) {
            const o = WuWaGoGameData.Trv;
            return t.map(t => t.Type !== IComponent_1.EWuWaGoHintStepType.Move ? t : (WuWaGoUtil_1.WuWaGoUtil
                .ConvertLocalPositionToGridCoordinate(t.Position, o), {
                    Type: IComponent_1.EWuWaGoHintStepType.Move,
                    Position: {
                        X: o.X,
                        Y: o.Y,
                        Z: o.Z
                    }
                }))
        }
    }
    rB(t) {
        var o = [],
            i = [];
        for (const a of t) {
            var e = this.k80(a);
            e && (e.NeedSetGridEntity ? o : i)
                .push(e)
        }
        for (const r of o) this.q80(r);
        for (const n of i) this.q80(n)
    }
    k80(t) {
        var o = ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(t);
        if (o) {
            var i = o.Transform;
            if (i) {
                var e = (0, IComponent_1.getComponent)(o.ComponentsData, "WuWaGoComponent");
                if (e) {
                    var a, e = e.WuWaGoEntity,
                        {
                            GridLinkData: r,
                            GearLinkData: n,
                            HintSteps: s,
                            NeedSetGridEntity: G
                        } = this.G80(e),
                        W = Vector_1.Vector.Create(i.Pos.X ?? 0, i.Pos.Y ?? 0, i.Pos.Z ?? 0),
                        i = WuWaGoUtil_1.WuWaGoUtil.ConvertRotatorConfigToLocal(this.OriginTransform, i.Rot),
                        u = i.ToString(),
                        u = (WuWaGoUtil_1.WuWaGoUtil.RoundIfNotInteger(i) && Log_1.Log.CheckDebug() && Log_1.Log
                            .Debug("WuWaGo", 18, "对实体Rotation进行了近似修复", ["pbDataId", t], ["before", u], ["after", i
                                .ToString()
                            ]), Vector_1.Vector.Create()),
                        _ = WuWaGoUtil_1.WuWaGoUtil.ConvertWorldPositionToGridCoordinate(this.OriginTransform, W,
                        u);
                    if (void 0 !== _) return a = Vector_1.Vector.Create(), this.OriginTransform
                        .InverseTransformPosition(W, a), {
                            PbDataId: t,
                            WuWaGoEntity: e,
                            ComponentsData: o.ComponentsData,
                            Coordinate: u,
                            EntityLocalPos: a,
                            InferredShape: _,
                            Rotator: i,
                            GridLinkData: r,
                            GearLinkData: n,
                            HintSteps: s,
                            NeedSetGridEntity: G
                        };
                    Log_1.Log.CheckError() && Log_1.Log.Error("WuWaGo", 18, "实体坐标不合法，无法推断Shape", ["pbDataId", t], [
                        "coordinate", u.ToString()
                    ])
                } else Log_1.Log.CheckError() && Log_1.Log.Error("WuWaGo", 18, "找不到玩法引用的实体的WuWaGoComponent", [
                    "pbDataId", t
                ])
            } else Log_1.Log.CheckError() && Log_1.Log.Error("WuWaGo", 18, "找不到玩法引用的实体的Transform", ["pbDataId", t])
        } else Log_1.Log.CheckError() && Log_1.Log.Error("WuWaGo", 18, "找不到玩法引用的实体配置", ["pbDataId", t])
    }
    q80(t) {
        var {
            PbDataId: t,
            WuWaGoEntity: o,
            ComponentsData: i,
            Coordinate: e,
            EntityLocalPos: a,
            InferredShape: r,
            Rotator: n,
            GridLinkData: s,
            GearLinkData: G,
            HintSteps: W,
            NeedSetGridEntity: u
        } = t, e = this.O80(this.Girds.get(WuWaGoUtil_1.WuWaGoUtil.GetCoordinateKeyByVector(e)), a, r, s, G, n, u);
        u && (e.SetEntity(t, o.Type), e.SetHintSteps(W)), o.Type !== IComponent_1.EWuWaGoEntityType.EndGrid && o
            .Type !== IComponent_1.EWuWaGoEntityType.SaveGrid || this.ProgressTotalGridCount++, this.pv0(t, o.Type,
                o, e, i), Log_1.Log.CheckDebug() && Log_1.Log.Debug("WuWaGo", 18, "InitEntity", ["pbDataId", t], [
                "coordinate", e.Coordinate
            ])
    }
    G80(t) {
        switch (t.Type) {
            case IComponent_1.EWuWaGoEntityType.MovableFloor:
                return {
                    GridLinkData: t.LinkData, GearLinkData: t.GearLinkData, NeedSetGridEntity: !0
                };
            case IComponent_1.EWuWaGoEntityType.SaveGrid:
            case IComponent_1.EWuWaGoEntityType.StartGrid:
                return {
                    GridLinkData: t.LinkData, HintSteps: WuWaGoGameData.Irv(t.HintSteps), NeedSetGridEntity: !0
                };
            case IComponent_1.EWuWaGoEntityType.EndGrid:
            case IComponent_1.EWuWaGoEntityType.PressureTrigger:
            case IComponent_1.EWuWaGoEntityType.SpikeTrap:
                return {
                    GridLinkData: t.LinkData, NeedSetGridEntity: !0
                };
            default:
                return {
                    NeedSetGridEntity: !1
                }
        }
    }
    O80(t, o, i, e, a, r, n) {
        var s = Vector_1.Vector.Create(r.Roll, r.Pitch, r.Yaw);
        return t ? (n && "Vertical" === t.GridShape && (t.SetRotator(r), t.InitOpeningDirections()), t) : this.os0(
            o, i, e ?? {
                GridLinkType: IComponent_1.EWuWaGoGridLinkType.EmptyGrid,
                RotationType: IComponent_1.EWuWaGoGridRotationType.Front
            }, a, s)
    }
    os0(t, o, i, e, a, r) {
        var n, s = WuWaGoUtil_1.WuWaGoUtil.ConvertLocalPositionToCoordinate(t),
            G = (WuWaGoUtil_1.WuWaGoUtil.AlignCoordinateByGridShape(s, o), WuWaGoUtil_1.WuWaGoUtil
                .GetCoordinateKeyByVector(s)),
            W = this.Girds.get(G);
        return W || (n = Rotator_1.Rotator.Create(a?.Y ?? 0, a?.Z ?? 0, a?.X ?? 0), (W = new WuWaGoGrid_1
                .WuWaGoGrid(s, n, o, i, e, r))
            .InitOpeningDirections(), this.Girds.set(G, W), this.AllUnits.set(W.Id, W), Log_1.Log
        .CheckDebug() && Log_1.Log.Debug("WuWaGo", 18, "AddGrid", ["localPosition", t], ["localRotation", a], [
                "coordinate", s
            ])), W
    }
    rs0(t) {
        this.AllRoles.length = 0;
        for (const r of t) {
            var o = WuWaGoUtil_1.WuWaGoUtil.ConvertLocalPositionToCoordinate(r.Position),
                i = o.ToString(),
                e = (WuWaGoUtil_1.WuWaGoUtil.RoundIfNotInteger(o) && Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                        "WuWaGo", 18, "对角色Coordinate进行了近似修复", ["before", i], ["after", o.ToString()]), Rotator_1
                    .Rotator.Create(r.Rotation?.Y ?? 0, r.Rotation?.Z ?? 0, r.Rotation?.X ?? 0)),
                i = e.ToString();
            WuWaGoUtil_1.WuWaGoUtil.RoundIfNotInteger(e) && Log_1.Log.CheckDebug() && Log_1.Log.Debug("WuWaGo", 18,
                "对角色Rotation进行了近似修复", ["coordinate", o.ToString()], ["before", i], ["after", e.ToString()]);
            let t = void 0;
            switch (r.RoleType) {
                case "AircraftSoldiers":
                    var a = new WuWaGoMainControlRole_1.WuWaGoMainControlRole(o, e);
                    this.MainControlRole = a, t = a;
                    break;
                case "HeatFusionEnemy":
                    t = new WuWaGoStaticMonster_1.WuWaGoStaticMonster(o, e);
                    break;
                case "DiffractionEnemy":
                    t = new WuWaGoMoveMonster_1.WuWaGoMoveMonster(o, e)
            }
            t ? (this.AllRoles.push(t), this.AllUnits.set(t.Id, t), Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                "WuWaGo", 18, "InitRole", ["pos", o], ["rot", e])) : Log_1.Log.CheckError() && Log_1.Log.Error(
                "WuWaGo", 18, "角色创建失败", ["type", r.RoleType])
        }
    }
    RemoveRole(t) {
        var o;
        t === this.MainControlRole ? Log_1.Log.CheckError() && Log_1.Log.Error("WuWaGo", 18,
            "RemoveRole：禁止通过此接口移除主控角色", ["id", t.Id]) : ((o = this.Girds.get(WuWaGoUtil_1.WuWaGoUtil
                .GetCoordinateKeyByVector(t.Coordinate))) && o.OccupiedUnitId === t.Id && o.SetOccupiedUnit(),
            this.AllUnits.delete(t.Id), 0 <= (o = this.AllRoles.indexOf(t)) && this.AllRoles.splice(o, 1), t
            .Destroy())
    }
    pv0(t, o, i, e, a) {
        let r = void 0;
        var n = Vector_1.Vector.Create(e.Coordinate),
            s = Rotator_1.Rotator.Create(e.Rotator);
        switch (o) {
            case IComponent_1.EWuWaGoEntityType.SpikeTrap:
                r = new WuWaGoSpikeTrapEntity_1.WuWaGoSpikeTrapEntity(t, n, s, i);
                break;
            case IComponent_1.EWuWaGoEntityType.BowTrap:
                r = new WuWaGoBowTrapEntity_1.WuWaGoBowTrapEntity(t, n, s, i);
                break;
            case IComponent_1.EWuWaGoEntityType.Gear:
                r = new WuWaGoGearTrapEntity_1.WuWaGoGearTrapEntity(t, n, s, i);
                break;
            case IComponent_1.EWuWaGoEntityType.PullRod:
                r = new WuWaGoPullRodEntity_1.WuWaGoPullRodEntity(t, n, s, i);
                break;
            case IComponent_1.EWuWaGoEntityType.PressureTrigger:
                r = new WuWaGoPressureTriggerEntity_1.WuWaGoPressureTriggerEntity(t, n, s, i);
                break;
            case IComponent_1.EWuWaGoEntityType.MovableFloor:
                var G = new WuWaGoMovableFloorEntity_1.WuWaGoMovableFloorEntity(t, n, s, i);
                G.InitializeMoveCoordinates(this.OriginTransform), r = G;
                break;
            default:
                return
        }
        r && (r.SetStandGridId(e.Id), e.AttachGameplayEntity(t), this.fv0.set(t, e), (a = a ? (0, IComponent_1
                .getComponent)(a, "EntityStateComponent") : void 0) && (a = WuWaGoGameData.MapEntityStateTag(a
                .State), r.SetInitialState(a)), r instanceof WuWaGoMovableFloorEntity_1
            .WuWaGoMovableFloorEntity && this.vv0(r, e), this.AllGameplayEntities.set(r.Id, r), this.AllUnits
            .set(r.Id, r), this.gv0.set(t, r), (a = this.Cv0.get(o)) ? a.push(r) : this.Cv0.set(o, [r]), Log_1
            .Log.CheckDebug()) && Log_1.Log.Debug("WuWaGo", 18, "创建交互物实体", ["type", o], ["pbDataId", t], [
            "coordinate", e.Coordinate
        ])
    }
    vv0(t, o) {
        var i, e, a, r = t.GetInitialCoordinate();
        r && !o.Coordinate.Equals(r) && (i = WuWaGoUtil_1.WuWaGoUtil.GetCoordinateKeyByVector(o.Coordinate), e =
            WuWaGoUtil_1.WuWaGoUtil.GetCoordinateKeyByVector(r), (a = this.Girds.get(e)) && a !== o ? Log_1.Log
            .CheckError() && Log_1.Log.Error("WuWaGo", 18, "移动板初始位置与已有Grid冲突，跳过初始坐标同步", ["entityId", t.Id], [
                "pbDataId", t.EntityPbDataId
            ], ["from", o.Coordinate.ToString()], ["to", r.ToString()]) : (this.RelocateGridKey(o, r), t
                .SetCoordinate(r), Log_1.Log.CheckInfo() && Log_1.Log.Info("WuWaGo", 18,
                    "移动板初始坐标已对齐到MoveData配置", ["entityId", t.Id], ["pbDataId", t.EntityPbDataId], ["from", i], [
                        "to", e
                    ])))
    }
    i50() {
        this.JV0.clear(), this.ZV0.clear(), this.e50.clear(), this.t50.clear(), this.r50(IComponent_1
            .EWuWaGoEntityType.PullRod), this.r50(IComponent_1.EWuWaGoEntityType.PressureTrigger)
    }
    r50(t) {
        var o = this.GetGameplayEntitiesByType(t);
        if (0 !== o.length) {
            var i = new Map;
            for (const u of o) i.set(u.EntityPbDataId, new Set([u.EntityPbDataId]));
            for (const _ of o) {
                var e = this.o50(_),
                    a = i.get(_.EntityPbDataId);
                if (a)
                    for (const h of e) {
                        a.add(h);
                        var r = i.get(h);
                        r && r.add(_.EntityPbDataId)
                    }
            }
            var n = new Set;
            for (const d of [...i.keys()].sort((t, o) => t - o))
                if (!n.has(d)) {
                    var s = this.n50(d, i, n),
                        G = s[0],
                        W = new Set(s);
                    for (const l of s) this.JV0.set(l, s), this.ZV0.set(l, G);
                    this.e50.set(G, W), this.s50(t, s)
                }
        }
    }
    o50(t) {
        var o = new Set;
        if (t instanceof WuWaGoPullRodEntity_1.WuWaGoPullRodEntity)
            for (const i of t.InteractConfig) this.a50(i.ActionList, t.EntityType, o);
        else t instanceof WuWaGoPressureTriggerEntity_1.WuWaGoPressureTriggerEntity && (this.a50(t.EnterActionList,
            t.EntityType, o), this.a50(t.ExitActionList, t.EntityType, o));
        return [...o]
    }
    a50(t, o, i) {
        for (const a of t) {
            var e = a.Params;
            if (e.EntityIds && 0 !== e.EntityIds.length)
                for (const r of e.EntityIds) this.GetGameplayEntityByPbDataId(r)
                    ?.EntityType === o && i.add(r)
        }
    }
    n50(t, o, i) {
        var e = [t],
            a = [];
        for (i.add(t); 0 < e.length;) {
            var r = e.shift();
            if (void 0 !== r) {
                a.push(r);
                r = o.get(r);
                if (r)
                    for (const n of r) i.has(n) || (i.add(n), e.push(n))
            }
        }
        return a.sort((t, o) => t - o), a
    }
    s50(t, o) {
        if (!(o.length <= 1)) switch (t) {
            case IComponent_1.EWuWaGoEntityType.PullRod:
                this.h50(o);
                break;
            case IComponent_1.EWuWaGoEntityType.PressureTrigger:
                this.l50(o)
        }
    }
    h50(t) {
        var o = t[0],
            i = this.GetGameplayEntityByPbDataId(o);
        if (i instanceof WuWaGoPullRodEntity_1.WuWaGoPullRodEntity) {
            var e = this._50(o);
            for (const n of ["关卡.Common.状态.常态", "关卡.Common.状态.激活"]) {
                var a = this.u50(i.GetActionByState(n)
                    ?.ActionList ?? [], e);
                for (const s of t) {
                    var r = this.GetGameplayEntityByPbDataId(s);
                    r instanceof WuWaGoPullRodEntity_1.WuWaGoPullRodEntity && this.u50(r.GetActionByState(n)
                        ?.ActionList ?? [], e) !== a && Log_1.Log.CheckWarn() && Log_1.Log.Warn("WuWaGo", 18,
                        "联通拉杆行为列表不一致，将以触发源配置为准", ["groupRootPbDataId", o], ["pbDataId", s], ["state", n])
                }
            }
        }
    }
    l50(t) {
        var o = t[0],
            i = this.GetGameplayEntityByPbDataId(o);
        if (i instanceof WuWaGoPressureTriggerEntity_1.WuWaGoPressureTriggerEntity) {
            var e = this._50(o),
                a = this.u50(i.EnterActionList, e),
                r = this.u50(i.ExitActionList, e);
            for (const s of t) {
                var n = this.GetGameplayEntityByPbDataId(s);
                n instanceof WuWaGoPressureTriggerEntity_1.WuWaGoPressureTriggerEntity && (this.u50(n
                    .EnterActionList, e) !== a && Log_1.Log.CheckWarn() && Log_1.Log.Warn("WuWaGo", 18,
                    "联通压力板进入行为列表不一致，将以触发源配置为准", ["groupRootPbDataId", o], ["pbDataId", s]), this.u50(n
                    .ExitActionList, e) !== r) && Log_1.Log.CheckWarn() && Log_1.Log.Warn("WuWaGo", 18,
                    "联通压力板离开行为列表不一致，将以触发源配置为准", ["groupRootPbDataId", o], ["pbDataId", s])
            }
        }
    }
    GetLinkedGameplayEntityGroupPbDataIds(t) {
        return this.JV0.get(t) ?? [t]
    }
    GetLinkedGameplayEntityGroupRootPbDataId(t) {
        return this.ZV0.get(t) ?? t
    }
    FilterLinkedGameplayEntityActionList(t, o) {
        var i;
        return 0 === o.length ? o : (t = this.GetLinkedGameplayEntityGroupRootPbDataId(t), (i = this.c50(t))
            .get(o) || (t = this.d50(o, this._50(t)), i.set(o, t), t))
    }
    u50(t, o) {
        return JSON.stringify(this.d50(t, o))
    }
    d50(t, o) {
        let i = !1;
        var e = [];
        for (const n of t) {
            var a, r = n.Params;
            r.EntityIds && 0 !== r.EntityIds.length ? (a = r.EntityIds.filter(t => !o.has(t)))
                .length === r.EntityIds.length ? e.push(n) : (i = !0, 0 !== a.length && e.push({
                    ...n,
                    Params: {
                        ...r,
                        EntityIds: a
                    }
                })) : e.push(n)
        }
        return i ? e : t
    }
    _50(t) {
        return this.e50.get(t) ?? new Set([t])
    }
    c50(t) {
        let o = this.t50.get(t);
        return o || (o = new WeakMap, this.t50.set(t, o)), o
    }
    static MapEntityStateTag(t) {
        switch (t) {
            case "关卡.Common.状态.激活":
                return "关卡.Common.状态.激活";
            case "关卡.Common.状态.完成":
                return "关卡.Common.状态.完成";
            default:
                return "关卡.Common.状态.常态"
        }
    }
    UnlockAllEntities() {
        for (var [, t] of this.AllGameplayEntities) t.Unlock()
    }
    GetGameplayEntityByPbDataId(t) {
        return this.gv0.get(t)
    }
    GetGameplayEntitiesByGrid(t) {
        if (!t.HasAttachedGameplayEntity) return [];
        var o = [];
        for (const e of t.AttachedGameplayEntityPbDataIds) {
            var i = this.GetGameplayEntityByPbDataId(e);
            i && o.push(i)
        }
        return o
    }
    GetGameplayEntityByGrid(t, o) {
        var i = this.GetGameplayEntitiesByGrid(t)
            .filter(t => t.EntityType === o);
        if (!(i.length <= 0)) return 1 < i.length && Log_1.Log.CheckError() && Log_1.Log.Error("WuWaGo", 18,
            "同一格子存在多个同类型机关，按首个命中处理", ["gridId", t.Id], ["coordinate", t.Coordinate.ToString()], [
                "entityType", o
            ], ["pbDataIds", i.map(t => t.EntityPbDataId)
                .join(",")
            ]), i[0]
    }
    GetGameplayGridByPbDataId(t) {
        return this.fv0.get(t)
    }
    GetGameplayEntitiesByType(t) {
        return this.Cv0.get(t) ?? []
    }
    GetGridByKey(t) {
        return this.Girds.get(t)
    }
    GetGrid(t) {
        t = WuWaGoUtil_1.WuWaGoUtil.GetCoordinateKeyByVector(t);
        return this.GetGridByKey(t)
    }
    GetGridById(t) {
        return t !== WuWaGoDefine_1.INVALID_UNIT_ID && (t = this.AllUnits.get(t)) instanceof WuWaGoGrid_1
            .WuWaGoGrid ? t : void 0
    }
    Reset() {
        this.Stage = 0, WuWaGoRollbackPreStates_1.WuWaGoRollbackPreStates.Activate(void 0), this.PlaneMeshCache =
            void 0, this.OriginTransform = void 0, this.AllRoles.length = 0, this.MainControlRole = void 0, this
            .ProgressTotalGridCount = 0, this.Girds.clear(), this.AllUnits.clear();
        for (var [, t] of this.AllGameplayEntities) t.RestoreInitialStateForGameOver(), t.Destroy();
        this.AllGameplayEntities.clear(), this.gv0.clear(), this.fv0.clear(), this.Cv0.clear(), this.JV0.clear(),
            this.ZV0.clear(), this.e50.clear(), this.t50.clear(), this.IsWin = !1, this.Round = 0
    }
}(exports.WuWaGoGameData = WuWaGoGameData)
.Trv = Vector_1.Vector.Create();
//# sourceMappingURL=WuWaGoGameData.js.map
