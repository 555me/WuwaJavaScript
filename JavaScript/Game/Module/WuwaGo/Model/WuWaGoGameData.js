"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.WuWaGoGameData = void 0;
const Log_1 = require("../../../../Core/Common/Log");
Quat_1 = require("../../../../Core/Utils/Math/Quat");
Rotator_1 = require("../../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../../Core/Utils/Math/Vector");
IComponent_1 = require("../../../../UniverseEditor/Interface/IComponent");
ModelManager_1 = require("../../../Manager/ModelManager");
WuWaGoDefine_1 = require("../WuWaGoDefine");
WuWaGoUtil_1 = require("../WuWaGoUtil");
WuWaGoBowTrapEntity_1 = require("./GameplayEntity/WuWaGoBowTrapEntity");
WuWaGoGearTrapEntity_1 = require("./GameplayEntity/WuWaGoGearTrapEntity");
WuWaGoMovableFloorEntity_1 = require("./GameplayEntity/WuWaGoMovableFloorEntity");
WuWaGoPressureTriggerEntity_1 = require("./GameplayEntity/WuWaGoPressureTriggerEntity");
WuWaGoPullRodEntity_1 = require("./GameplayEntity/WuWaGoPullRodEntity");
WuWaGoSpikeTrapEntity_1 = require("./GameplayEntity/WuWaGoSpikeTrapEntity");
WuWaGoTraversalGridEntity_1 = require("./GameplayEntity/WuWaGoTraversalGridEntity");
WuWaGoMainControlRole_1 = require("./Role/WuWaGoMainControlRole");
WuWaGoMoveMonster_1 = require("./Role/WuWaGoMoveMonster");
WuWaGoStaticMonster_1 = require("./Role/WuWaGoStaticMonster");
WuWaGoGrid_1 = require("./WuWaGoGrid");
WuWaGoRollbackPreStates_1 = require("./WuWaGoRollbackPreStates");
verticalGridExtraRotator = Rotator_1.Rotator.Create(90, 90, 0);
class WuWaGoGameData
{
    constructor()
    {
        this.PlayMode = 0;
        this.Stage = 0;
        this.IsWin = !1;
        this.Round = 0;
        this.OriginPosEntityId = 0;
        this.BackCount = 0;
        this.ResetCount = 0;
        this.TipCount = 0;
        this.PlaneMeshCache = void 0;
        this.OriginTransform = void 0;
        this.MainControlRole = void 0;
        this.ProgressTotalGridCount = 0;
        this.VisitedProgressGridIds = new Set;
        this.AllUnits = new Map;
        this.RollbackPreStates = new WuWaGoRollbackPreStates_1.WuWaGoRollbackPreStates;
        this.Girds = new Map;
        this.AllRoles = [];
        this.AllGameplayEntities = new Map;
        this.gv0 = new Map;
        this.fv0 = new Map;
        this.Cv0 = new Map;
        this.JV0 = new Map;
        this.ZV0 = new Map;
        this.e50 = new Map;
        this.t50 = new Map;
        this.Mrv = !1;
        this.Erv = !1
    }
    Init(t, i)
    {
        return this.Stage = 1;
        this.OriginTransform = t, WuWaGoRollbackPreStates_1.WuWaGoRollbackPreStates.Activate(this.RollbackPreStates);
        this.AllUnits.clear();
        this.Girds.clear();
        this.gv0.clear();
        this.fv0.clear();
        this.Cv0.clear();
        this.JV0.clear();
        this.ZV0.clear();
        this.e50.clear();
        this.t50.clear();
        this.gB(i.GridDatas);
        this.rB(i.LevelEntityIds);
        this.i50();
        this.Ad0();
        this.rs0(i.RoleInfos), !0
    }
    Ad0()
    {
        var t;
        i = ModelManager_1.ModelManager.WuWaGoModel;
        for ([, t] of this.Girds) t.BuildLinks(i)
    }
    RebuildAllGridLinks()
    {
        this.Mrv ? this.Erv = !0 : this.Ad0()
    }
    BeginGridLinkBatch()
    {
        this.Mrv = !0;
        this.Erv = !1
    }
    EndGridLinkBatch()
    {
        this.Mrv = !1;
        this.Erv && (this.Erv = !1; this.Ad0())
    }
    RemoveGridByKey(t)
    {
        this.Girds.delete(t)
    }
    RegisterRelocatedGrid(t, i)
    {
        var o = WuWaGoUtil_1.WuWaGoUtil.GetCoordinateKeyByVector(i);
        t.SetCoordinate(i);
        this.Girds.set(o, t)
    }
    RelocateGridKey(t, i)
    {
        var o = WuWaGoUtil_1.WuWaGoUtil.GetCoordinateKeyByVector(t.Coordinate);
        o !== WuWaGoUtil_1.WuWaGoUtil.GetCoordinateKeyByVector(i) && t === this.Girds.get(o) && this.Girds.delete(o);
        this.RegisterRelocatedGrid(t, i)
    }
    RebuildGirdsMap()
    {
        this.Girds.clear();
        for (const t of this.AllUnits.values()) t instanceof WuWaGoGrid_1.WuWaGoGrid && this.Girds.set(WuWaGoUtil_1.WuWaGoUtil.GetCoordinateKeyByVector(t.Coordinate), t);
        this.RebuildAllGridLinks()
    }
    gB(t)
    {
        for (const o of t)
        {
            let t = o.Rotation;
            i = void 0;
            "Vertical" === o.GridShape && (t = WuWaGoGameData.qx0(o.Rotation), o.AttachedGridCenter ? i = WuWaGoUtil_1.WuWaGoUtil.ConvertLocalPositionToCoordinate(o.AttachedGridCenter) : Log_1.Log.CheckError() && Log_1.Log.Error("WuWaGo", 18, "V格缺少AttachedGridCenter,将回退到几何反推", ["position", o.Position]));
            this.os0(o.Position, o.GridShape, o.GridLinkData, void 0, t, i)
        }
    }
    static qx0(t)
    {
        var t = Rotator_1.Rotator.Create(t.Y ?? 0, t.Z ?? 0, t.X ?? 0).Quaternion();
        i = verticalGridExtraRotator.Quaternion();
        o = Quat_1.Quat.Create();
        t = (t.Multiply(i, o), o.Rotator());
        return {
            X: t.Roll,
            Y: t.Pitch,
            Z: t.Yaw
        }
    }
    static Irv(t)
    {
        if (t && 0 !== t.length)
        {
            const i = WuWaGoGameData.Trv;
            return t.map(t => t.Type !== IComponent_1.EWuWaGoHintStepType.Move ? t : (WuWaGoUtil_1.WuWaGoUtil.ConvertLocalPositionToGridCoordinate(t.Position, i),
            {
                Type: IComponent_1.EWuWaGoHintStepType.Move,
                Position:
                {
                    X: i.X,
                    Y: i.Y,
                    Z: i.Z
                }
            }))
        }
    }
    rB(t)
    {
        var i = [];
        o = [];
        for (const a of t)
        {
            var e = this.k80(a);
            e && (e.NeedSetGridEntity ? i : o).push(e)
        }
        for (const r of i) this.q80(r);
        for (const n of o) this.q80(n)
    }
    k80(t)
    {
        var i = ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(t);
        if (i)
        {
            var o = i.Transform;
            if (o)
            {
                var e = (0, IComponent_1.getComponent)(i.ComponentsData, "WuWaGoComponent");
                if (e)
                {
                    var a;
                    r = e.WuWaGoEntity,
                    {
                        GridLinkData: n,
                        GearLinkData: s,
                        HintSteps: G,
                        NeedSetGridEntity: W
                    } = this.G80(r);
                    u = Vector_1.Vector.Create(o.Pos.X ?? 0, o.Pos.Y ?? 0, o.Pos.Z ?? 0);
                    o = WuWaGoUtil_1.WuWaGoUtil.ConvertRotatorConfigToLocal(this.OriginTransform, o.Rot);
                    _ = o.ToString();
                    _ = (WuWaGoUtil_1.WuWaGoUtil.RoundIfNotInteger(o) && Log_1.Log.CheckDebug() && Log_1.Log.Debug("WuWaGo", 18, "对实体Rotation进行了近似修复", ["pbDataId", t], ["before", _], ["after", o.ToString()]), Vector_1.Vector.Create());
                    h = WuWaGoUtil_1.WuWaGoUtil.ConvertWorldPositionToGridCoordinate(this.OriginTransform, u, _);
                    if (void 0 !== h) return a = Vector_1.Vector.Create();
                    this.OriginTransform.InverseTransformPosition(u, a),
                    {
                        PbDataId: t,
                        WuWaGoEntity: r,
                        ComponentsData: i.ComponentsData,
                        Coordinate: _,
                        EntityLocalPos: a,
                        InferredShape: h,
                        Rotator: o,
                        GridLinkData: n,
                        GearLinkData: s,
                        HintSteps: G,
                        NeedSetGridEntity: W,
                        OpenAddClientTags: e.OpenAddClientTags
                    };
                    Log_1.Log.CheckError() && Log_1.Log.Error("WuWaGo", 18, "实体坐标不合法，无法推断Shape", ["pbDataId", t], ["coordinate", _.ToString()])
                }
                else Log_1.Log.CheckError() && Log_1.Log.Error("WuWaGo", 18, "找不到玩法引用的实体的WuWaGoComponent", ["pbDataId", t])
            }
            else Log_1.Log.CheckError() && Log_1.Log.Error("WuWaGo", 18, "找不到玩法引用的实体的Transform", ["pbDataId", t])
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("WuWaGo", 18, "找不到玩法引用的实体配置", ["pbDataId", t])
    }
    q80(t)
    {
        var
        {
            PbDataId: t,
            WuWaGoEntity: i,
            ComponentsData: o,
            Coordinate: e,
            EntityLocalPos: a,
            InferredShape: r,
            Rotator: n,
            GridLinkData: s,
            GearLinkData: G,
            HintSteps: W,
            NeedSetGridEntity: u,
            OpenAddClientTags: _
        } = t;
        e = this.O80(this.Girds.get(WuWaGoUtil_1.WuWaGoUtil.GetCoordinateKeyByVector(e)), a, r, s, G, n, u);
        u && e.SetEntity(t, i.Type), i.Type !== IComponent_1.EWuWaGoEntityType.EndGrid && i.Type !== IComponent_1.EWuWaGoEntityType.SaveGrid || this.ProgressTotalGridCount++;
        this.pv0(t, i.Type, i, e, o, _, W), Log_1.Log.CheckDebug() && Log_1.Log.Debug("WuWaGo", 18, "InitEntity", ["pbDataId", t], ["coordinate", e.Coordinate])
    }
    G80(t)
    {
        switch (t.Type)
        {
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
                return {
                    GridLinkData: t.LinkData, NeedSetGridEntity: !0
                };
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
    O80(t, i, o, e, a, r, n)
    {
        var s = Vector_1.Vector.Create(r.Roll, r.Pitch, r.Yaw);
        return t ? (n && "Vertical" === t.GridShape && (t.SetRotator(r), t.InitOpeningDirections()), t) : this.os0(i, o, e ??
        {
            GridLinkType: IComponent_1.EWuWaGoGridLinkType.EmptyGrid,
            RotationType: IComponent_1.EWuWaGoGridRotationType.Front
        }, a, s)
    }
    os0(t, i, o, e, a, r)
    {
        var n;
        s = WuWaGoUtil_1.WuWaGoUtil.ConvertLocalPositionToCoordinate(t);
        G = (WuWaGoUtil_1.WuWaGoUtil.AlignCoordinateByGridShape(s, i), WuWaGoUtil_1.WuWaGoUtil.GetCoordinateKeyByVector(s));
        W = this.Girds.get(G);
        return W || (n = Rotator_1.Rotator.Create(a?.Y ?? 0, a?.Z ?? 0, a?.X ?? 0), (W = new WuWaGoGrid_1.WuWaGoGrid(s, n, i, o, e, r)).InitOpeningDirections(); this.Girds.set(G, W); this.AllUnits.set(W.Id, W), Log_1.Log.CheckDebug() && Log_1.Log.Debug("WuWaGo", 18, "AddGrid", ["localPosition", t], ["localRotation", a], ["coordinate", s])), W
    }
    rs0(t)
    {
        this.AllRoles.length = 0;
        for (const r of t)
        {
            var i = WuWaGoUtil_1.WuWaGoUtil.ConvertLocalPositionToCoordinate(r.Position);
            o = i.ToString();
            e = (WuWaGoUtil_1.WuWaGoUtil.RoundIfNotInteger(i) && Log_1.Log.CheckDebug() && Log_1.Log.Debug("WuWaGo", 18, "对角色Coordinate进行了近似修复", ["before", o], ["after", i.ToString()]), Rotator_1.Rotator.Create(r.Rotation?.Y ?? 0, r.Rotation?.Z ?? 0, r.Rotation?.X ?? 0));
            o = e.ToString();
            WuWaGoUtil_1.WuWaGoUtil.RoundIfNotInteger(e) && Log_1.Log.CheckDebug() && Log_1.Log.Debug("WuWaGo", 18, "对角色Rotation进行了近似修复", ["coordinate", i.ToString()], ["before", o], ["after", e.ToString()]);
            let t = void 0;
            switch (r.RoleType)
            {
                case "AircraftSoldiers":
                    var a = new WuWaGoMainControlRole_1.WuWaGoMainControlRole(i, e);
                    this.MainControlRole = a;
                    t = a;
                    break;
                case "HeatFusionEnemy":
                    t = new WuWaGoStaticMonster_1.WuWaGoStaticMonster(i, e);
                    break;
                case "DiffractionEnemy":
                    t = new WuWaGoMoveMonster_1.WuWaGoMoveMonster(i, e)
            }
            t ? (this.AllRoles.push(t); this.AllUnits.set(t.Id, t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("WuWaGo", 18, "InitRole", ["pos", i], ["rot", e])) : Log_1.Log.CheckError() && Log_1.Log.Error("WuWaGo", 18, "角色创建失败", ["type", r.RoleType])
        }
    }
    RemoveRole(t)
    {
        var i;
        t === this.MainControlRole ? Log_1.Log.CheckError() && Log_1.Log.Error("WuWaGo", 18, "RemoveRole：禁止通过此接口移除主控角色", ["id", t.Id]) : ((i = this.Girds.get(WuWaGoUtil_1.WuWaGoUtil.GetCoordinateKeyByVector(t.Coordinate))) && i.OccupiedUnitId === t.Id && i.SetOccupiedUnit(); this.AllUnits.delete(t.Id), 0 <= (i = this.AllRoles.indexOf(t)) && this.AllRoles.splice(i, 1), t.Destroy())
    }
    pv0(t, i, o, e, a, r, n)
    {
        let s = void 0;
        var G = Vector_1.Vector.Create(e.Coordinate);
        W = Rotator_1.Rotator.Create(e.Rotator);
        switch (i)
        {
            case IComponent_1.EWuWaGoEntityType.SpikeTrap:
                s = new WuWaGoSpikeTrapEntity_1.WuWaGoSpikeTrapEntity(t, G, W, o);
                break;
            case IComponent_1.EWuWaGoEntityType.BowTrap:
                s = new WuWaGoBowTrapEntity_1.WuWaGoBowTrapEntity(t, G, W, o);
                break;
            case IComponent_1.EWuWaGoEntityType.Gear:
                s = new WuWaGoGearTrapEntity_1.WuWaGoGearTrapEntity(t, G, W, o);
                break;
            case IComponent_1.EWuWaGoEntityType.PullRod:
                s = new WuWaGoPullRodEntity_1.WuWaGoPullRodEntity(t, G, W, o);
                break;
            case IComponent_1.EWuWaGoEntityType.PressureTrigger:
                s = new WuWaGoPressureTriggerEntity_1.WuWaGoPressureTriggerEntity(t, G, W, o);
                break;
            case IComponent_1.EWuWaGoEntityType.MovableFloor:
                var u = new WuWaGoMovableFloorEntity_1.WuWaGoMovableFloorEntity(t, G, W, o);
                u.InitializeMoveCoordinates(this.OriginTransform);
                s = u;
                break;
            case IComponent_1.EWuWaGoEntityType.SaveGrid:
            case IComponent_1.EWuWaGoEntityType.StartGrid:
            case IComponent_1.EWuWaGoEntityType.EndGrid:
                u = new WuWaGoTraversalGridEntity_1.WuWaGoTraversalGridEntity(i, t, G, W);
                u.SetHintSteps(n);
                s = u;
                break;
            default:
                return
        }
        s && (s.SetOpenAddClientTags(r); s.SetStandGridId(e.Id), e.AttachGameplayEntity(t); this.fv0.set(t, e), s instanceof WuWaGoTraversalGridEntity_1.WuWaGoTraversalGridEntity || (r = a ? (0, IComponent_1.getComponent)(a, "EntityStateComponent") : void 0) && (a = WuWaGoGameData.MapEntityStateTag(r.State); s.SetInitialState(a)), s instanceof WuWaGoMovableFloorEntity_1.WuWaGoMovableFloorEntity && this.vv0(s, e); this.AllGameplayEntities.set(s.Id, s); this.AllUnits.set(s.Id, s); this.gv0.set(t, s), (r = this.Cv0.get(i)) ? r.push(s) : this.Cv0.set(i, [s]), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("WuWaGo", 18, "创建交互物实体", ["type", i], ["pbDataId", t], ["coordinate", e.Coordinate])
    }
    vv0(t, i)
    {
        var o, e, a;
        r = t.GetInitialCoordinate();
        r && !i.Coordinate.Equals(r) && (o = WuWaGoUtil_1.WuWaGoUtil.GetCoordinateKeyByVector(i.Coordinate); e = WuWaGoUtil_1.WuWaGoUtil.GetCoordinateKeyByVector(r), (a = this.Girds.get(e)) && a !== i ? Log_1.Log.CheckError() && Log_1.Log.Error("WuWaGo", 18, "移动板初始位置与已有Grid冲突，跳过初始坐标同步", ["entityId", t.Id], ["pbDataId", t.EntityPbDataId], ["from", i.Coordinate.ToString()], ["to", r.ToString()]) : (this.RelocateGridKey(i, r); t.SetCoordinate(r), Log_1.Log.CheckInfo() && Log_1.Log.Info("WuWaGo", 18, "移动板初始坐标已对齐到MoveData配置", ["entityId", t.Id], ["pbDataId", t.EntityPbDataId], ["from", o], ["to", e])))
    }
    i50()
    {
        this.JV0.clear();
        this.ZV0.clear();
        this.e50.clear();
        this.t50.clear();
        this.r50(IComponent_1.EWuWaGoEntityType.PullRod);
        this.r50(IComponent_1.EWuWaGoEntityType.PressureTrigger)
    }
    r50(t)
    {
        var i = this.GetGameplayEntitiesByType(t);
        if (0 !== i.length)
        {
            var o = new Map;
            for (const u of i) o.set(u.EntityPbDataId, new Set([u.EntityPbDataId]));
            for (const _ of i)
            {
                var e = this.o50(_);
                a = o.get(_.EntityPbDataId);
                if (a)
                    for (const h of e)
                    {
                        a.add(h);
                        var r = o.get(h);
                        r && r.add(_.EntityPbDataId)
                    }
            }
            var n = new Set;
            for (const d of [...o.keys()].sort((t, i) => t - i))
                if (!n.has(d))
                {
                    var s = this.n50(d, o, n);
                    G = s[0];
                    W = new Set(s);
                    for (const l of s) this.JV0.set(l, s);
                    this.ZV0.set(l, G);
                    this.e50.set(G, W);
                    this.s50(t, s)
                }
        }
    }
    o50(t)
    {
        var i = new Set;
        if (t instanceof WuWaGoPullRodEntity_1.WuWaGoPullRodEntity)
            for (const o of t.InteractConfig) this.a50(o.ActionList, t.EntityType, i);
        else t instanceof WuWaGoPressureTriggerEntity_1.WuWaGoPressureTriggerEntity && (this.a50(t.EnterActionList, t.EntityType, i); this.a50(t.ExitActionList, t.EntityType, i));
        return [...i]
    }
    a50(t, i, o)
    {
        for (const a of t)
        {
            var e = a.Params;
            if (e.EntityIds && 0 !== e.EntityIds.length)
                for (const r of e.EntityIds) this.GetGameplayEntityByPbDataId(r)?.EntityType === i && o.add(r)
        }
    }
    n50(t, i, o)
    {
        var e = [t];
        a = [];
        for (o.add(t); 0 < e.length;)
        {
            var r = e.shift();
            if (void 0 !== r)
            {
                a.push(r);
                r = i.get(r);
                if (r)
                    for (const n of r) o.has(n) || (o.add(n), e.push(n))
            }
        }
        return a.sort((t, i) => t - i), a
    }
    s50(t, i)
    {
        if (!(i.length <= 1)) switch (t)
        {
            case IComponent_1.EWuWaGoEntityType.PullRod:
                this.h50(i);
                break;
            case IComponent_1.EWuWaGoEntityType.PressureTrigger:
                this.l50(i)
        }
    }
    h50(t)
    {
        var i = t[0];
        o = this.GetGameplayEntityByPbDataId(i);
        if (o instanceof WuWaGoPullRodEntity_1.WuWaGoPullRodEntity)
        {
            var e = this._50(i);
            for (const n of ["关卡.Common.状态.常态", "关卡.Common.状态.激活"])
            {
                var a = this.u50(o.GetActionByState(n)?.ActionList ?? [], e);
                for (const s of t)
                {
                    var r = this.GetGameplayEntityByPbDataId(s);
                    r instanceof WuWaGoPullRodEntity_1.WuWaGoPullRodEntity && this.u50(r.GetActionByState(n)?.ActionList ?? [], e) !== a && Log_1.Log.CheckWarn() && Log_1.Log.Warn("WuWaGo", 18, "联通拉杆行为列表不一致，将以触发源配置为准", ["groupRootPbDataId", i], ["pbDataId", s], ["state", n])
                }
            }
        }
    }
    l50(t)
    {
        var i = t[0];
        o = this.GetGameplayEntityByPbDataId(i);
        if (o instanceof WuWaGoPressureTriggerEntity_1.WuWaGoPressureTriggerEntity)
        {
            var e = this._50(i);
            a = this.u50(o.EnterActionList, e);
            r = this.u50(o.ExitActionList, e);
            for (const s of t)
            {
                var n = this.GetGameplayEntityByPbDataId(s);
                n instanceof WuWaGoPressureTriggerEntity_1.WuWaGoPressureTriggerEntity && (this.u50(n.EnterActionList, e) !== a && Log_1.Log.CheckWarn() && Log_1.Log.Warn("WuWaGo", 18, "联通压力板进入行为列表不一致，将以触发源配置为准", ["groupRootPbDataId", i], ["pbDataId", s]); this.u50(n.ExitActionList, e) !== r) && Log_1.Log.CheckWarn() && Log_1.Log.Warn("WuWaGo", 18, "联通压力板离开行为列表不一致，将以触发源配置为准", ["groupRootPbDataId", i], ["pbDataId", s])
            }
        }
    }
    GetLinkedGameplayEntityGroupPbDataIds(t)
    {
        return this.JV0.get(t) ?? [t]
    }
    GetLinkedGameplayEntityGroupRootPbDataId(t)
    {
        return this.ZV0.get(t) ?? t
    }
    FilterLinkedGameplayEntityActionList(t, i)
    {
        var o;
        return 0 === i.length ? i : (t = this.GetLinkedGameplayEntityGroupRootPbDataId(t), (o = this.c50(t)).get(i) || (t = this.d50(i; this._50(t)), o.set(i, t), t))
    }
    u50(t, i)
    {
        return JSON.stringify(this.d50(t, i))
    }
    d50(t, i)
    {
        let o = !1;
        var e = [];
        for (const n of t)
        {
            var a;
            r = n.Params;
            r.EntityIds && 0 !== r.EntityIds.length ? (a = r.EntityIds.filter(t => !i.has(t))).length === r.EntityIds.length ? e.push(n) : (o = !0, 0 !== a.length && e.push(
            {
                ...n,
                Params:
                {
                    ...r,
                    EntityIds: a
                }
            })) : e.push(n)
        }
        return o ? e : t
    }
    _50(t)
    {
        return this.e50.get(t) ?? new Set([t])
    }
    c50(t)
    {
        let i = this.t50.get(t);
        return i || (i = new WeakMap; this.t50.set(t, i)), i
    }
    static MapEntityStateTag(t)
    {
        switch (t)
        {
            case "关卡.Common.状态.封锁":
                return "关卡.Common.状态.封锁";
            case "关卡.Common.状态.激活":
                return "关卡.Common.状态.激活";
            case "关卡.Common.状态.完成":
                return "关卡.Common.状态.完成";
            default:
                return "关卡.Common.状态.常态"
        }
    }
    UnlockAllEntities()
    {
        for (var [, t] of this.AllGameplayEntities) t.Unlock()
    }
    GetGameplayEntityByPbDataId(t)
    {
        return this.gv0.get(t)
    }
    GetGameplayEntitiesByGrid(t)
    {
        if (!t.HasAttachedGameplayEntity) return [];
        var i = [];
        for (const e of t.AttachedGameplayEntityPbDataIds)
        {
            var o = this.GetGameplayEntityByPbDataId(e);
            o && i.push(o)
        }
        return i
    }
    GetGameplayEntityByGrid(t, i)
    {
        var o = this.GetGameplayEntitiesByGrid(t).filter(t => t.EntityType === i);
        if (!(o.length <= 0)) return 1 < o.length && Log_1.Log.CheckError() && Log_1.Log.Error("WuWaGo", 18, "同一格子存在多个同类型机关，按首个命中处理", ["gridId", t.Id], ["coordinate", t.Coordinate.ToString()], ["entityType", i], ["pbDataIds", o.map(t => t.EntityPbDataId).join(",")]), o[0]
    }
    GetGameplayGridByPbDataId(t)
    {
        return this.fv0.get(t)
    }
    GetGameplayEntitiesByType(t)
    {
        return this.Cv0.get(t) ?? []
    }
    GetGridByKey(t)
    {
        return this.Girds.get(t)
    }
    GetGrid(t)
    {
        t = WuWaGoUtil_1.WuWaGoUtil.GetCoordinateKeyByVector(t);
        return this.GetGridByKey(t)
    }
    GetGridById(t)
    {
        return t !== WuWaGoDefine_1.INVALID_UNIT_ID && (t = this.AllUnits.get(t)) instanceof WuWaGoGrid_1.WuWaGoGrid ? t : void 0
    }
    Reset()
    {
        this.Stage = 0, WuWaGoRollbackPreStates_1.WuWaGoRollbackPreStates.Activate(void 0);
        this.PlaneMeshCache = void 0;
        this.OriginTransform = void 0;
        this.AllRoles.length = 0;
        this.MainControlRole = void 0;
        this.ProgressTotalGridCount = 0;
        this.VisitedProgressGridIds.clear();
        this.Girds.clear();
        this.AllUnits.clear();
        this.AllGameplayEntities.clear();
        this.gv0.clear();
        this.fv0.clear();
        this.Cv0.clear();
        this.JV0.clear();
        this.ZV0.clear();
        this.e50.clear();
        this.t50.clear();
        this.IsWin = !1;
        this.Round = 0;
        this.OriginPosEntityId = 0;
        this.BackCount = 0;
        this.ResetCount = 0;
        this.TipCount = 0
    }
}(exports.WuWaGoGameData = WuWaGoGameData).Trv = Vector_1.Vector.Create();
//# sourceMappingURL=WuWaGoGameData.js.map
