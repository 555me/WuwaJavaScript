"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WuWaGoGrid = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    Quat_1 = require("../../../../Core/Utils/Math/Quat"),
    Rotator_1 = require("../../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    IComponent_1 = require("../../../../UniverseEditor/Interface/IComponent"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    WuWaGoActorMoveHelper_1 = require("../Movement/WuWaGoActorMoveHelper"),
    WuWaGoDefine_1 = require("../WuWaGoDefine"),
    WuWaGoFactory_1 = require("../WuWaGoFactory"),
    WuWaGoUtil_1 = require("../WuWaGoUtil"),
    WuWaGoBaseUnit_1 = require("./WuWaGoBaseUnit"),
    WuWaGoRollbackPreStates_1 = require("./WuWaGoRollbackPreStates"),
    rotationTypeToAngle = {
        [IComponent_1.EWuWaGoGridRotationType.Front]: 0,
        [IComponent_1.EWuWaGoGridRotationType.Right]: 90,
        [IComponent_1.EWuWaGoGridRotationType.Behind]: 180,
        [IComponent_1.EWuWaGoGridRotationType.Left]: 270
    },
    baseOpeningPatterns = new Map([
        [IComponent_1.EWuWaGoGridLinkType.EmptyGrid, []],
        [IComponent_1.EWuWaGoGridLinkType.SingleLinkGrid, [Vector_1.Vector.ForwardVectorProxy]],
        [IComponent_1.EWuWaGoGridLinkType.RightAngleLinkGrid, [Vector_1.Vector.ForwardVectorProxy, Vector_1.Vector
            .RightVectorProxy
        ]],
        [IComponent_1.EWuWaGoGridLinkType.StraightLinkGrid, [Vector_1.Vector.ForwardVectorProxy, Vector_1.Vector
            .BackwardVectorProxy
        ]],
        [IComponent_1.EWuWaGoGridLinkType.ThreeLinkGrid, [Vector_1.Vector.ForwardVectorProxy, Vector_1.Vector
            .RightVectorProxy, Vector_1.Vector.BackwardVectorProxy
        ]],
        [IComponent_1.EWuWaGoGridLinkType.AllLinkGrid, [Vector_1.Vector.ForwardVectorProxy, Vector_1.Vector
            .RightVectorProxy, Vector_1.Vector.BackwardVectorProxy, Vector_1.Vector.LeftVectorProxy
        ]]
    ]);
class GridRollbackCapture {
    constructor(t) {
        this._Ne = t, this.gz0 = void 0, this.gz0 = Vector_1.Vector.Create(), this.gz0.DeepCopy(t.Coordinate)
    }
    Restore() {
        var t, i, e, r = ModelManager_1.ModelManager.WuWaGoModel?.GameData;
        r && (t = r.OriginTransform) && !(i = this._Ne.Coordinate)
            .Equals(this.gz0) && ((e = this._Ne.Applique)
                ?.IsValid() && WuWaGoActorMoveHelper_1.WuWaGoActorMoveHelper.SnapMoveTargetsByGridCoordinateDelta(t,
                    i, this.gz0, [{
                        Actor: e
                    }]), r.RelocateGridKey(this._Ne, this.gz0), r.RebuildAllGridLinks())
    }
}
class WuWaGoGrid extends WuWaGoBaseUnit_1.WuWaGoBaseUnit {
        constructor(t, i, e, r, o, a) {
            super(t, i), this.GridShape = e, this.GridLinkConfig = r, this.GearLinkConfig = o, this
                .AttachedCubeCoordinate = a, this.Ud0 = [], this.yN0 = [], this.ss0 = [], this.SN0 = [], this
                .MN0 = !1, this.Dd0 = void 0, this.ns0 = void 0, this.as0 = WuWaGoDefine_1.INVALID_UNIT_ID, this
                .yv0 = new Set, this.Hk0 = new Set, this.hs0 = WuWaGoDefine_1.INVALID_PB_DATA_ID, this.ls0 = void 0,
                this.F80 = [], this.Rrv = void 0, this.Actionable = !1, this.MoveAbility = !1
        }
        get Applique() {
            return this.ns0
        }
        GetActorRaw() {
            return this.EntityHandle?.Entity?.EntityData?.GetActor()
        }
        CaptureRollback() {
            return new GridRollbackCapture(this)
        }
        get EntityHandle() {
            return ModelManager_1.ModelManager.CreatureModel?.GetEntityByPbDataId(this.hs0)
        }
        get SceneItemMoveComponent() {
            return this.EntityHandle?.Entity?.GetComponent(142)
        }
        get IsOccupied() {
            return this.as0 !== WuWaGoDefine_1.INVALID_UNIT_ID
        }
        get OccupiedUnitId() {
            return this.as0
        }
        get IsEntityGrid() {
            return this.hs0 !== WuWaGoDefine_1.INVALID_PB_DATA_ID
        }
        get EntityPbDataId() {
            return this.hs0
        }
        get EntityType() {
            return this.ls0
        }
        get HasAttachedGameplayEntity() {
            return 0 < this.F80.length
        }
        get AttachedGameplayEntityPbDataIds() {
            return this.F80
        }
        get IsEndPoint() {
            return this.ls0 === IComponent_1.EWuWaGoEntityType.EndGrid
        }
        get HintSteps() {
            return this.Rrv
        }
        get LinkedDirections() {
            return this.ss0
        }
        get GearLinkDirections() {
            return this.SN0
        }
        get HasGearPath() {
            return this.MN0
        }
        get WallFrame() {
            return this.Dd0
        }
        IsBidirectionalLinkedTo(t) {
            const i = t.Coordinate.X - this.Coordinate.X,
                e = t.Coordinate.Y - this.Coordinate.Y,
                r = t.Coordinate.Z - this.Coordinate.Z;
            return this.ss0.some(t => t.X === i && t.Y === e && t.Z === r) && t.ss0.some(t => t.X === -i && t.Y ===
                -e && t.Z === -r)
        }
        InitOpeningDirections() {
            this.EN0(this.GridLinkConfig.GridLinkType, this.Ud0), this.MN0 = this.IN0(this.GearLinkConfig
                ?.GridLinkType, this.yN0)
        }
        EN0(t, i) {
            i.length = 0;
            t = baseOpeningPatterns.get(t);
            if (t && 0 !== t.length) {
                var e = this.GetLinkRotator()
                    .Quaternion();
                for (const o of t) {
                    var r = Vector_1.Vector.Create();
                    e.RotateVector(o, r), r.Set(Math.round(r.X), Math.round(r.Y), Math.round(r.Z)), i.push(r)
                }
            }
        }
        IN0(t, i) {
            if (i.length = 0, !t) return !1;
            t = baseOpeningPatterns.get(t);
            if (!t || 0 === t.length) return !1;
            var e = this.Rotator.Quaternion();
            for (const o of t) {
                var r = Vector_1.Vector.Create();
                e.RotateVector(o, r), r.Set(Math.round(r.X), Math.round(r.Y), Math.round(r.Z)), i.push(r)
            }
            return !0
        }
        async Create() {
            return await this._s0(), !0
        }
        Destroy() {
            this.ns0?.IsValid() && WuWaGoFactory_1.WuWaGoFactory.DestroyApplique(this.ns0), this.ss0.length = 0,
                this.SN0.length = 0, this.yv0.clear(), this.Hk0.clear(), this.as0 = WuWaGoDefine_1.INVALID_UNIT_ID,
                this.Ud0.length = 0, this.yN0.length = 0, this.MN0 = !1, this.Dd0 = void 0, this.ns0?.IsValid() &&
                WuWaGoFactory_1.WuWaGoFactory.DestroyApplique(this.ns0), this.ns0 = void 0, this.hs0 =
                WuWaGoDefine_1.INVALID_PB_DATA_ID, this.ls0 = void 0, this.F80.length = 0, this.Rrv = void 0
        }
        async _s0() {
            if (this.GridLinkConfig.GridLinkType !== IComponent_1.EWuWaGoGridLinkType.EmptyGrid) {
                this.ns0?.IsValid() && (WuWaGoFactory_1.WuWaGoFactory.DestroyApplique(this.ns0), this.ns0 = void 0);
                var t = ModelManager_1.ModelManager.WuWaGoModel.GameData,
                    i = WuWaGoUtil_1.WuWaGoUtil.GetWorldPositionByCoordinate(t.OriginTransform, this.Coordinate),
                    e = WuWaGoUtil_1.WuWaGoUtil.GetWorldRotator(t.OriginTransform, this.GetLinkRotator()),
                    e = await WuWaGoFactory_1.WuWaGoFactory.CreateGridLinkApplique(this.GridLinkConfig.GridLinkType,
                        i, e, t.PlaneMeshCache);
                if (!e) return Log_1.Log.CheckError() && Log_1.Log.Error("WuWaGo", 18, "创建Grid贴花失败", ["id", this
                    .Id], ["InitPosition", i]), !1;
                this.ns0 = e
            }
            return !0
        }
        BuildLinks(t) {
            if (this.ss0.length = 0, this.SN0.length = 0, this.Dd0 = void 0, 0 !== this.Ud0.length || 0 !== this.yN0
                .length) switch (this.GridShape) {
                case "Horizontal":
                    this.xd0(t, this.Ud0, this.ss0), this.xd0(t, this.yN0, this.SN0, !0);
                    break;
                case "Vertical":
                    this.Dd0 = this.kd0(t, this.Coordinate), this.Dd0 ? (this.Bd0(t, this.Ud0, this.ss0), this
                        .Bd0(t, this.yN0, this.SN0, !0)) : Log_1.Log.CheckError() && Log_1.Log.Error(
                        "WuWaGo", 18, "VerticalGrid 坐标非法或两侧均无归属cube,放弃构建link", ["id", this.Id], [
                            "coordinate", this.Coordinate.ToString()
                        ])
            }
        }
        xd0(t, i, e, r = !1) {
            if (0 !== i.length) {
                var o = Vector_1.Vector.Create();
                for (const n of i) {
                    this.Coordinate.Addition(n, o);
                    var a, s = t.GetGrid(o);
                    s && "Horizontal" === s.GridShape ? r && !s.HasGearPath || ((s = Vector_1.Vector.Create())
                        .DeepCopy(n), e.push(s)) : (s = Vector_1.Vector.Create(.5 * n.X, .5 * n.Y, .5), this
                        .Coordinate.Addition(s, o), (a = t.GetGrid(o)) && "Vertical" === a.GridShape ? r && !a
                        .HasGearPath || e.push(s) : (a = Vector_1.Vector.Create(.5 * n.X, .5 * n.Y, -.5), this
                            .Coordinate.Addition(a, o), !(s = t.GetGrid(o)) || "Vertical" !== s.GridShape ||
                            r && !s.HasGearPath || e.push(a)))
                }
            }
        }
        Bd0(t, i, e, r = !1) {
            if (0 !== i.length && this.Dd0) {
                var o, a, s, n = this.Dd0.OwnerOffsetX,
                    h = this.Dd0.OwnerOffsetY,
                    u = this.Dd0.WallTangentX,
                    l = this.Dd0.WallTangentY;
                for (const c of i) 0 !== c.Z ? (o = c.Z, this.qd0(t, n * o, h * o, .5 * o, "Horizontal", e, r) ||
                    this.qd0(t, 0, 0, o, "Vertical", e, r)) : 0 == (o = c.X * u + c.Y * l) || this.qd0(t, .5 * (
                    a = u * o) + n, .5 * (s = l * o) + h, 0, "Vertical", e, r) || this.qd0(t, a, s, 0,
                    "Vertical", e, r)
            }
        }
        kd0(t, i) {
            if (this.AttachedCubeCoordinate) {
                var e = this.ZG0(i, this.AttachedCubeCoordinate);
                if (e) return e
            }
            if (this.IsEntityGrid) {
                e = this.eO0(i);
                if (e) return e
            }
            return this.tO0(t, i)
        }
        ZG0(t, i) {
            var e, r = i.X - t.X,
                i = i.Y - t.Y,
                t = 0 != r && 0 == i,
                o = 0 != i && 0 == r;
            if (t != o) return {
                WallNormalX: o = t ? 1 : 0,
                WallNormalY: e = t ? 0 : 1,
                WallTangentX: t ? 0 : 1,
                WallTangentY: t ? 1 : 0,
                OwnerSign: t = 0 < (t ? r : i) ? 1 : -1,
                OwnerOffsetX: .5 * o * t,
                OwnerOffsetY: .5 * e * t
            }
        }
        eO0(t) {
            var i = .5 == t.X - Math.floor(t.X),
                t = .5 == t.Y - Math.floor(t.Y);
            if (i != t) {
                var e, r, t = Vector_1.Vector.Create(),
                    t = (this.Rotator.Quaternion()
                        .GetAxisZ(t), i ? t.X : t.Y),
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
        tO0(i, e) {
            var t = .5 == e.X - Math.floor(e.X),
                r = .5 == e.Y - Math.floor(e.Y);
            if (t != r) {
                var o = t ? 1 : 0,
                    a = t ? 0 : 1,
                    s = t ? 0 : 1,
                    n = t ? 1 : 0;
                for (let t = 0; t < WuWaGoGrid.Gx0; t++) {
                    var h = e.Z + .5 + t;
                    for (const c of [1, -1]) {
                        var u = e.X + .5 * o * c,
                            l = e.Y + .5 * a * c,
                            u = (WuWaGoGrid.Gd0.Set(u, l, h), i.GetGrid(WuWaGoGrid.Gd0));
                        if (void 0 !== u && "Horizontal" === u.GridShape) return {
                            WallNormalX: o,
                            WallNormalY: a,
                            WallTangentX: s,
                            WallTangentY: n,
                            OwnerSign: c,
                            OwnerOffsetX: .5 * o * c,
                            OwnerOffsetY: .5 * a * c
                        }
                    }
                }
            }
        }
        qd0(t, i, e, r, o, a, s = !1) {
            WuWaGoGrid.Gd0.Set(this.Coordinate.X + i, this.Coordinate.Y + e, this.Coordinate.Z + r);
            t = t.GetGrid(WuWaGoGrid.Gd0);
            return !(!t || t.GridShape !== o || (s && !t.HasGearPath || a.push(Vector_1.Vector.Create(i, e, r)), 0))
        }
        GetLinkRotator() {
            var t = rotationTypeToAngle[this.GridLinkConfig.RotationType],
                t = Rotator_1.Rotator.Create(0, t, 0),
                i = this.Rotator.Quaternion(),
                t = t.Quaternion(),
                e = Quat_1.Quat.Create(),
                i = (i.Multiply(t, e), e.Rotator());
            return i
        }
        AddOccupiedUnitChangedListener(t) {
            this.yv0.add(t)
        }
        RemoveOccupiedUnitChangedListener(t) {
            this.yv0.delete(t)
        }
        SetOccupiedUnit(t) {
            var i = t ?? WuWaGoDefine_1.INVALID_UNIT_ID;
            if (this.as0 !== i) {
                var e = this.as0;
                if (this.as0 = i, !WuWaGoRollbackPreStates_1.WuWaGoRollbackPreStates.IsSuppressed())
                    for (const r of this.yv0) r(this, e, i)
            }
        }
        RegisterMoveParticipant(t) {
            this.Hk0.add(t)
        }
        UnregisterMoveParticipant(t) {
            this.Hk0.delete(t)
        }
        SnapshotMoveParticipants() {
            return [...this.Hk0]
        }
        SetEntity(t, i) {
            this.hs0 = t, this.ls0 = i
        }
        SetHintSteps(t) {
            this.Rrv = t
        }
        AttachGameplayEntity(t) {
            this.F80.includes(t) || this.F80.push(t)
        }
    }(exports.WuWaGoGrid = WuWaGoGrid)
    .Gd0 = Vector_1.Vector.Create(), WuWaGoGrid.Gx0 = 16;
//# sourceMappingURL=WuWaGoGrid.js.map
