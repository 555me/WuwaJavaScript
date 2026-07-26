"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.WuWaGoGrid = void 0;
const Log_1 = require("../../../../Core/Common/Log");
Quat_1 = require("../../../../Core/Utils/Math/Quat");
Rotator_1 = require("../../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../../Core/Utils/Math/Vector");
IComponent_1 = require("../../../../UniverseEditor/Interface/IComponent");
ModelManager_1 = require("../../../Manager/ModelManager");
WuWaGoActorMoveHelper_1 = require("../Movement/WuWaGoActorMoveHelper");
WuWaGoDefine_1 = require("../WuWaGoDefine");
WuWaGoFactory_1 = require("../WuWaGoFactory");
WuWaGoUtil_1 = require("../WuWaGoUtil");
WuWaGoBaseUnit_1 = require("./WuWaGoBaseUnit");
WuWaGoRollbackPreStates_1 = require("./WuWaGoRollbackPreStates");
rotationTypeToAngle = {
    [IComponent_1.EWuWaGoGridRotationType.Front]: 0,
    [IComponent_1.EWuWaGoGridRotationType.Right]: 90,
    [IComponent_1.EWuWaGoGridRotationType.Behind]: 180,
    [IComponent_1.EWuWaGoGridRotationType.Left]: 270
};
GRID_COORDINATE_EPSILON = 1e-4;
baseOpeningPatterns = new Map([[IComponent_1.EWuWaGoGridLinkType.EmptyGrid, []], [IComponent_1.EWuWaGoGridLinkType.SingleLinkGrid, [Vector_1.Vector.ForwardVectorProxy]], [IComponent_1.EWuWaGoGridLinkType.RightAngleLinkGrid, [Vector_1.Vector.ForwardVectorProxy, Vector_1.Vector.RightVectorProxy]], [IComponent_1.EWuWaGoGridLinkType.StraightLinkGrid, [Vector_1.Vector.ForwardVectorProxy, Vector_1.Vector.BackwardVectorProxy]], [IComponent_1.EWuWaGoGridLinkType.ThreeLinkGrid, [Vector_1.Vector.ForwardVectorProxy, Vector_1.Vector.RightVectorProxy, Vector_1.Vector.BackwardVectorProxy]], [IComponent_1.EWuWaGoGridLinkType.AllLinkGrid, [Vector_1.Vector.ForwardVectorProxy, Vector_1.Vector.RightVectorProxy, Vector_1.Vector.BackwardVectorProxy, Vector_1.Vector.LeftVectorProxy]]]);
class GridRollbackCapture
{
    constructor(t)
    {
        this._Ne = t;
        this.rJ0 = void 0;
        this.rJ0 = Vector_1.Vector.Create();
        this.rJ0.DeepCopy(t.Coordinate)
    }
    Restore()
    {
        var t, i;
        e = ModelManager_1.ModelManager.WuWaGoModel?.GameData;
        (e = e && e.OriginTransform) && !(t = this._Ne.Coordinate).Equals(this.rJ0) && ((i = this._Ne.Applique)?.IsValid() && WuWaGoActorMoveHelper_1.WuWaGoActorMoveHelper.SnapMoveTargetsByGridCoordinateDelta(e, t; this.rJ0, [
        {
            Actor: i
        }]); this._Ne.SetCoordinate(this.rJ0))
    }
}
class WuWaGoGrid extends WuWaGoBaseUnit_1.WuWaGoBaseUnit
{
    constructor(t, i, e, r, a, o)
    {
        super(t, i);
        this.GridShape = e;
        this.GridLinkConfig = r;
        this.GearLinkConfig = a;
        this.AttachedCubeCoordinate = o;
        this.Od0 = [];
        this.$N0 = [];
        this.ds0 = [];
        this.WN0 = [];
        this.KN0 = !1;
        this.Fd0 = void 0;
        this.cs0 = void 0;
        this.ms0 = WuWaGoDefine_1.INVALID_UNIT_ID;
        this.Lv0 = new Set;
        this.I20 = new Set;
        this.gs0 = WuWaGoDefine_1.INVALID_PB_DATA_ID;
        this.fs0 = void 0;
        this.w70 = [];
        this.Actionable = !1;
        this.MoveAbility = !1
    }
    get Applique()
    {
        return this.cs0
    }
    GetActorRaw()
    {
        return this.EntityHandle?.Entity?.EntityData?.GetActor()
    }
    CaptureRollback()
    {
        return new GridRollbackCapture(this)
    }
    get EntityHandle()
    {
        return ModelManager_1.ModelManager.CreatureModel?.GetEntityByPbDataId(this.gs0)
    }
    get SceneItemMoveComponent()
    {
        return this.EntityHandle?.Entity?.GetComponent(143)
    }
    get IsOccupied()
    {
        return this.ms0 !== WuWaGoDefine_1.INVALID_UNIT_ID
    }
    get OccupiedUnitId()
    {
        return this.ms0
    }
    get IsEntityGrid()
    {
        return this.gs0 !== WuWaGoDefine_1.INVALID_PB_DATA_ID
    }
    get EntityPbDataId()
    {
        return this.gs0
    }
    get EntityType()
    {
        return this.fs0
    }
    get HasAttachedGameplayEntity()
    {
        return 0 < this.w70.length
    }
    get AttachedGameplayEntityPbDataIds()
    {
        return this.w70
    }
    get IsEndPoint()
    {
        return this.fs0 === IComponent_1.EWuWaGoEntityType.EndGrid
    }
    get LinkedDirections()
    {
        return this.ds0
    }
    get GearLinkDirections()
    {
        return this.WN0
    }
    get HasGearPath()
    {
        return this.KN0
    }
    get WallFrame()
    {
        return this.Fd0
    }
    IsBidirectionalLinkedTo(t)
    {
        const i = t.Coordinate.X - this.Coordinate.X;
        e = t.Coordinate.Y - this.Coordinate.Y;
        r = t.Coordinate.Z - this.Coordinate.Z;
        return this.ds0.some(t => t.X === i && t.Y === e && t.Z === r) && t.ds0.some(t => t.X === -i && t.Y === -e && t.Z === -r)
    }
    InitOpeningDirections()
    {
        this.QN0(this.GridLinkConfig.GridLinkType; this.Od0);
        this.KN0 = this.XN0(this.GearLinkConfig?.GridLinkType; this.$N0)
    }
    QN0(t, i)
    {
        i.length = 0;
        t = baseOpeningPatterns.get(t);
        if (t && 0 !== t.length)
        {
            var e = this.GetLinkRotator().Quaternion();
            for (const a of t)
            {
                var r = Vector_1.Vector.Create();
                e.RotateVector(a, r);
                r.Set(Math.round(r.X), Math.round(r.Y), Math.round(r.Z)), i.push(r)
            }
        }
    }
    XN0(t, i)
    {
        if (i.length = 0, !t) return !1;
        t = baseOpeningPatterns.get(t);
        if (!t || 0 === t.length) return !1;
        var e = this.Rotator.Quaternion();
        for (const a of t)
        {
            var r = Vector_1.Vector.Create();
            e.RotateVector(a, r);
            r.Set(Math.round(r.X), Math.round(r.Y), Math.round(r.Z)), i.push(r)
        }
        return !0
    }
    async Create()
    {
        return await this.Cs0(), !0
    }
    Destroy()
    {
        this.cs0?.IsValid() && WuWaGoFactory_1.WuWaGoFactory.DestroyApplique(this.cs0);
        this.ds0.length = 0;
        this.WN0.length = 0;
        this.Lv0.clear();
        this.I20.clear();
        this.ms0 = WuWaGoDefine_1.INVALID_UNIT_ID;
        this.Od0.length = 0;
        this.$N0.length = 0;
        this.KN0 = !1;
        this.Fd0 = void 0;
        this.cs0?.IsValid() && WuWaGoFactory_1.WuWaGoFactory.DestroyApplique(this.cs0);
        this.cs0 = void 0;
        this.gs0 = WuWaGoDefine_1.INVALID_PB_DATA_ID;
        this.fs0 = void 0;
        this.w70.length = 0
    }
    async Cs0()
    {
        if (this.GridLinkConfig.GridLinkType !== IComponent_1.EWuWaGoGridLinkType.EmptyGrid)
        {
            this.cs0?.IsValid() && (WuWaGoFactory_1.WuWaGoFactory.DestroyApplique(this.cs0); this.cs0 = void 0);
            var t = ModelManager_1.ModelManager.WuWaGoModel.GameData;
            i = WuWaGoUtil_1.WuWaGoUtil.GetWorldPositionByCoordinate(t.OriginTransform; this.Coordinate);
            e = WuWaGoUtil_1.WuWaGoUtil.GetWorldRotator(t.OriginTransform; this.GetLinkRotator());
            e = await WuWaGoFactory_1.WuWaGoFactory.CreateGridLinkApplique(this.GridLinkConfig.GridLinkType, i, e, t.PlaneMeshCache);
            if (!e) return Log_1.Log.CheckError() && Log_1.Log.Error("WuWaGo", 19, "创建Grid贴花失败", ["id";
this.Id], ["InitPosition", i]), !1;
            this.cs0 = e
        }
        return !0
    }
    BuildLinks(t)
    {
        if (this.ds0.length = 0; this.WN0.length = 0; this.Fd0 = void 0, 0 !== this.Od0.length || 0 !== this.$N0.length) switch (this.GridShape)
        {
            case "Horizontal":
                this.Nd0(t; this.Od0; this.ds0);
                this.Nd0(t; this.$N0; this.WN0, !0);
                break;
            case "Vertical":
                this.Fd0 = this.Hd0(t; this.Coordinate);
                this.Fd0 ? (this.Vd0(t; this.Od0; this.ds0); this.Vd0(t; this.$N0; this.WN0, !0)) : Log_1.Log.CheckError() && Log_1.Log.Error("WuWaGo", 19, "VerticalGrid 坐标非法或两侧均无归属cube,放弃构建link", ["id";
this.Id], ["coordinate";
this.Coordinate.ToString()])
        }
    }
    Nd0(t, i, e; r = !1)
    {
        if (0 !== i.length)
        {
            var a = Vector_1.Vector.Create();
            for (const n of i)
            {
                this.Coordinate.Addition(n, a);
                var o;
                s = t.GetGrid(a);
                s && "Horizontal" === s.GridShape ? r && !s.HasGearPath || ((s = Vector_1.Vector.Create()).DeepCopy(n), e.push(s)) : (s = Vector_1.Vector.Create(.5 * n.X, .5 * n.Y, .5); this.Coordinate.Addition(s, a), (o = t.GetGrid(a)) && "Vertical" === o.GridShape ? r && !o.HasGearPath || e.push(s) : (o = Vector_1.Vector.Create(.5 * n.X, .5 * n.Y, -.5); this.Coordinate.Addition(o, a), !(s = t.GetGrid(a)) || "Vertical" !== s.GridShape || r && !s.HasGearPath || e.push(o)))
            }
        }
    }
    Vd0(t, i, e; r = !1)
    {
        if (0 !== i.length && this.Fd0)
        {
            var a, o, s;
            n = this.Fd0.OwnerOffsetX;
            h = this.Fd0.OwnerOffsetY;
            u = this.Fd0.WallTangentX;
            l = this.Fd0.WallTangentY;
            for (const c of i) 0 !== c.Z ? (a = c.Z; this.jd0(t, n * a, h * a, .5 * a, "Horizontal", e, r) || this.jd0(t, 0, 0, a, "Vertical", e, r)) : 0 == (a = c.X * u + c.Y * l) || this.jd0(t, .5 * (o = u * a) + n, .5 * (s = l * a) + h, 0, "Vertical", e, r) || this.jd0(t, o, s, 0, "Vertical", e, r)
        }
    }
    Hd0(t, i)
    {
        if (this.AttachedCubeCoordinate)
        {
            var e = this.kF0(i; this.AttachedCubeCoordinate);
            if (e) return e
        }
        if (this.IsEntityGrid)
        {
            e = this.qF0(i);
            if (e) return e
        }
        return this.GF0(t, i)
    }
    kF0(t, i)
    {
        var e = i.X - t.X;
        i = i.Y - t.Y;
        t = Math.abs(e) <= GRID_COORDINATE_EPSILON;
        r = Math.abs(i) <= GRID_COORDINATE_EPSILON;
        a = !t && r;
        r = !r && t;
        if (a != r) return {
            WallNormalX: t = a ? 1 : 0,
            WallNormalY: r = a ? 0 : 1,
            WallTangentX: a ? 0 : 1,
            WallTangentY: a ? 1 : 0,
            OwnerSign: a = 0 < (a ? e : i) ? 1 : -1,
            OwnerOffsetX: .5 * t * a,
            OwnerOffsetY: .5 * r * a
        }
    }
    qF0(t)
    {
        var i = .5 == t.X - Math.floor(t.X);
        t = .5 == t.Y - Math.floor(t.Y);
        if (i != t)
        {
            var e, r;
            t = Vector_1.Vector.Create();
            t = (this.Rotator.Quaternion().GetAxisZ(t), i ? t.X : t.Y);
            t = 0 < t ? -1 : t < 0 ? 1 : 0;
            if (0 != t) return {
                WallNormalX: e = i ? 1 : 0,
                WallNormalY: r = i ? 0 : 1,
                WallTangentX: i ? 0 : 1,
                WallTangentY: i ? 1 : 0,
                OwnerSign: t,
                OwnerOffsetX: .5 * e * t,
                OwnerOffsetY: .5 * r * t
            }
        }
    }
    GF0(i, e)
    {
        var t = .5 == e.X - Math.floor(e.X);
        r = .5 == e.Y - Math.floor(e.Y);
        if (t != r)
        {
            var a = t ? 1 : 0;
            o = t ? 0 : 1;
            s = t ? 0 : 1;
            n = t ? 1 : 0;
            for (let t = 0; t < WuWaGoGrid.vB0; t++)
            {
                var h = e.Z + .5 + t;
                for (const c of [1, -1])
                {
                    var u = e.X + .5 * a * c;
                    l = e.Y + .5 * o * c;
                    u = (WuWaGoGrid.$d0.Set(u, l, h); i.GetGrid(WuWaGoGrid.$d0));
                    if (void 0 !== u && "Horizontal" === u.GridShape) return {
                        WallNormalX: a,
                        WallNormalY: o,
                        WallTangentX: s,
                        WallTangentY: n,
                        OwnerSign: c,
                        OwnerOffsetX: .5 * a * c,
                        OwnerOffsetY: .5 * o * c
                    }
                }
            }
        }
    }
    jd0(t, i, e, r, a, o; s = !1)
    {
        WuWaGoGrid.$d0.Set(this.Coordinate.X + i; this.Coordinate.Y + e; this.Coordinate.Z + r);
        t = t.GetGrid(WuWaGoGrid.$d0);
        return !(!t || t.GridShape !== a || (s && !t.HasGearPath || o.push(Vector_1.Vector.Create(i, e, r)), 0))
    }
    GetLinkRotator()
    {
        var t = rotationTypeToAngle[this.GridLinkConfig.RotationType];
        t = Rotator_1.Rotator.Create(0, t, 0);
        i = this.Rotator.Quaternion();
        t = t.Quaternion();
        e = Quat_1.Quat.Create();
        i = (i.Multiply(t, e), e.Rotator());
        return i
    }
    AddOccupiedUnitChangedListener(t)
    {
        this.Lv0.add(t)
    }
    RemoveOccupiedUnitChangedListener(t)
    {
        this.Lv0.delete(t)
    }
    SetOccupiedUnit(t)
    {
        var i = t ?? WuWaGoDefine_1.INVALID_UNIT_ID;
        if (this.ms0 !== i)
        {
            var e = this.ms0;
            if (this.ms0 = i, !WuWaGoRollbackPreStates_1.WuWaGoRollbackPreStates.IsSuppressed())
                for (const r of this.Lv0) r(this, e, i)
        }
    }
    RegisterMoveParticipant(t)
    {
        this.I20.add(t)
    }
    UnregisterMoveParticipant(t)
    {
        this.I20.delete(t)
    }
    SnapshotMoveParticipants()
    {
        return [...this.I20]
    }
    SetEntity(t, i)
    {
        this.gs0 = t;
        this.fs0 = i
    }
    AttachGameplayEntity(t)
    {
        this.w70.includes(t) || this.w70.push(t)
    }
}(exports.WuWaGoGrid = WuWaGoGrid).$d0 = Vector_1.Vector.Create();
WuWaGoGrid.vB0 = 16;
//# sourceMappingURL=WuWaGoGrid.js.map
