"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.NpcVehicleRiderController = exports.VehicleEnterBoxDebugGeometry = exports.EnterVehicleStartTransform = exports.VehicleRideLocation = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
EntitySystem_1 = require("../../../../../Core/Entity/EntitySystem");
ControllerBase_1 = require("../../../../../Core/Framework/ControllerBase");
Quat_1 = require("../../../../../Core/Utils/Math/Quat");
Rotator_1 = require("../../../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
StringUtils_1 = require("../../../../../Core/Utils/StringUtils");
IComponent_1 = require("../../../../../UniverseEditor/Interface/IComponent");
AiContollerLibrary_1 = require("../../../../AI/Controller/AiContollerLibrary");
ModelManager_1 = require("../../../../Manager/ModelManager");
BlackboardController_1 = require("../../../../World/Controller/BlackboardController");
CharacterNameDefines_1 = require("../../Common/CharacterNameDefines");
class VehicleRideLocation
{
    constructor()
    {
        this.Direction = 0;
        this.Location = Vector_1.Vector.Create()
    }
}
exports.VehicleRideLocation = VehicleRideLocation;
class VehicleEnterRouteCache
{
    constructor()
    {
        this.VehicleEntityId = 0;
        this.Direction = 0;
        this.Path = []
    }
}
class VehicleEnterRouteContext
{
    constructor()
    {
        this.World = void 0;
        this.NpcLateral = 0;
        this.ObstacleHalfLength = 0;
        this.ObstacleHalfWidth = 0;
        this.WaypointHalfLength = 0;
        this.WaypointHalfWidth = 0;
        this.SameSideRide = void 0;
        this.OppositeRide = void 0
    }
}
class EnterVehicleStartTransform
{
    constructor()
    {
        this.RootPos = Vector_1.Vector.Create();
        this.Yaw = 0
    }
}
exports.EnterVehicleStartTransform = EnterVehicleStartTransform;
class VehicleEnterBoxDebugGeometry
{
    constructor()
    {
        this.Center = Vector_1.Vector.Create();
        this.Rotation = Rotator_1.Rotator.Create();
        this.ObstacleHalfLength = 0;
        this.ObstacleHalfWidth = 0;
        this.WaypointHalfLength = 0;
        this.WaypointHalfWidth = 0
    }
}
exports.VehicleEnterBoxDebugGeometry = VehicleEnterBoxDebugGeometry;
class NpcVehicleRiderController extends ControllerBase_1.ControllerBase
{
    static TryRegisterNpcVehicle(t)
    {
        var e = ModelManager_1.ModelManager.CreatureModel.GetCreaturePbDataId(t.Id);
        e = ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(e);
        this.k4v(e) && (e = this.G4v(e), ModelManager_1.ModelManager.NpcVehicleRiderModel.AddFreeVehicle(t.Id, e), NpcVehicleRiderController.Debug) && Log_1.Log.CheckInfo() && Log_1.Log.Info("Vehicle", 105, "[NpcVehicleRiderController] 登记通用NPC载具", ["VehicleEntityId", t.Id])
    }
    static TryUnregisterNpcVehicle(t)
    {
        var e;
        t && (e = ModelManager_1.ModelManager.CreatureModel.GetCreaturePbDataId(t.Id); e = ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(e); this.k4v(e)) && (ModelManager_1.ModelManager.NpcVehicleRiderModel.RemoveVehicle(t.Id), NpcVehicleRiderController.Debug) && Log_1.Log.CheckInfo() && Log_1.Log.Info("Vehicle", 105, "[NpcVehicleRiderController] 移除通用NPC载具", ["VehicleEntityId", t.Id])
    }
    static k4v(t)
    {
        t = (t?.ComponentsData ? (0, IComponent_1.getComponent)(t.ComponentsData, "BaseInfoComponent") : void 0)?.Category;
        return 3 === t?.NpcType && "WoodenOxenAndFlowingHorses" === t.VehicleType
    }
    static G4v(t)
    {
        return t?.ComponentsData ? (0, IComponent_1.getComponent)(t.ComponentsData, "VehicleComponent")?.SeatCount ?? 0 : 0
    }
    static TryReserveVehicle(t, e)
    {
        if (!this.q4v(t) || !e) return !1;
        var i = this.GetRidingVehicle(t);
        if (i === e)
        {
            const r = void 0 !== ModelManager_1.ModelManager.NpcVehicleRiderModel.GetRideSeat(t, e);
            return r && this.puy(t, e), r
        }
        if (void 0 !== i) return Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 105, "[NpcVehicleRiderController] NPC已经存在载具目标，无法预占新载具", ["NpcEntityId", t], ["OldVehicleEntityId", i], ["NewVehicleEntityId", e]), !1;
        const r = void 0 !== ModelManager_1.ModelManager.NpcVehicleRiderModel.TryReserveVehicleSeat(t, e);
        return r && this.puy(t, e), r
    }
    static puy(t, e)
    {
        var i = this.vuy.get(t);
        i && i.VehicleEntityId === e && 0 < i.Path.length || void 0 !== (i = this.yuy(t, e; this.Suy)) && this.Muy(t, e, i; this.Suy)
    }
    static ReleaseVehicle(t)
    {
        return this.vuy.delete(t), void 0 !== ModelManager_1.ModelManager.NpcVehicleRiderModel.ReleaseVehicle(t)
    }
    static SetNpcVehicleRideState(t, e)
    {
        return !(0 !== e && !this.q4v(t)) && ModelManager_1.ModelManager.NpcVehicleRiderModel.SetNpcVehicleRideState(t, e)
    }
    static SetNpcTargetSplinePbDataId(t, e)
    {
        return !(!this.q4v(t) || !e) && ModelManager_1.ModelManager.NpcVehicleRiderModel.SetNpcTargetSplinePbDataId(t, e)
    }
    static GetRidingVehicle(t)
    {
        return ModelManager_1.ModelManager.NpcVehicleRiderModel.GetRidingVehicle(t)
    }
    static GetEnterVehicleDirection(t)
    {
        t = BlackboardController_1.BlackboardController.GetIntValueByEntity(t, NpcVehicleRiderController.EnterVehicleDirectionBlackboardKey);
        return void 0 === t ? void 0 : t
    }
    static CacheEnterVehicleStartTransform(e)
    {
        var i = EntitySystem_1.EntitySystem.Get(e);
        if (i?.Valid)
        {
            i = i.GetComponent(3);
            if (i?.Valid)
            {
                let t = NpcVehicleRiderController.Dry.get(e);
                t || (t = new EnterVehicleStartTransform, NpcVehicleRiderController.Dry.set(e, t)), t.RootPos.FromUeVector(i.GetSocketLocation(CharacterNameDefines_1.CharacterNameDefines.ROOT));
                t.Yaw = i.ActorRotationProxy.Yaw
            }
        }
    }
    static GetEnterVehicleStartTransform(t)
    {
        return NpcVehicleRiderController.Dry.get(t)
    }
    static ClearEnterVehicleStartTransform(t)
    {
        NpcVehicleRiderController.Dry.delete(t)
    }
    static GetEnterVehicleMontageByCachedDirection(t)
    {
        var e = this.GetEnterVehicleDirection(t);
        return void 0 === e ? "" : EntitySystem_1.EntitySystem.GetComponent(t, 204)?.EnterVehiclePerformMap.get(e)?.Montage ?? ""
    }
    static GetRandomLeaveVehicleDirectionAndMontage(t)
    {
        t = EntitySystem_1.EntitySystem.GetComponent(t, 204);
        if (t && 0 !== t.LeaveVehiclePerformMap.size)
        {
            t = Array.from(t.LeaveVehiclePerformMap.values());
            t = MathUtils_1.MathUtils.GetRandomItem(t);
            if (t) return {
                Direction: t.LeaveVehicleDirection,
                Montage: t.Montage
            }
        }
    }
    static rty(t)
    {
        return "Female" === EntitySystem_1.EntitySystem.GetComponent(t, 0)?.GetBaseInfo()?.Category?.GenderType
    }
    static oty(e, t, i, r)
    {
        var o = EntitySystem_1.EntitySystem.GetComponent(t, 250);
        const s = EntitySystem_1.EntitySystem.GetComponent(t, 52);
        if (o?.Valid && s?.Valid)
        {
            t = this.rty(e);
            e = r ? o.GetEnterVehicleHorseMontage(i, t) : o.GetLeaveVehicleHorseMontage(i, t);
            if (e && !StringUtils_1.StringUtils.IsNothing(e.Montage))
            {
                let t = void 0;
                StringUtils_1.StringUtils.IsNothing(e.AdditiveMontage) || (t = s.VolatileMontagePlayByLoad(3, e.AdditiveMontage, void 0, void 0, void 0, 0, 100, !1, !0)), s.VolatileMontagePlayByLoad(3, e.Montage, void 0, void 0, () =>
                {
                    void 0 !== t && s.Valid && s.VolatileMontageStopByLoad(3, t, 0)
                }, 0, 0, !1, !0)
            }
        }
    }
    static GetRideSeat(t)
    {
        return ModelManager_1.ModelManager.NpcVehicleRiderModel.GetRideSeat(t)
    }
    static GetNpcTargetSplinePbDataId(t)
    {
        return ModelManager_1.ModelManager.NpcVehicleRiderModel.GetNpcTargetSplinePbDataId(t)
    }
    static IsVehicleMovingToTarget(t)
    {
        return !!t && ModelManager_1.ModelManager.NpcVehicleRiderModel.IsVehicleMovingToTarget(t)
    }
    static HasAvailableRouteSpline(t)
    {
        return void 0 !== this.GetAvailableRouteNpc(t)
    }
    static GetAvailableRouteNpc(t)
    {
        if (t) return ModelManager_1.ModelManager.NpcVehicleRiderModel.GetAvailableRouteNpc(t)
    }
    static ActivateNpcRouteBySpline(t, e)
    {
        if (t && e) return ModelManager_1.ModelManager.NpcVehicleRiderModel.ActivateNpcRouteBySpline(t, e)
    }
    static GetNpcVehicleRideState(t)
    {
        return ModelManager_1.ModelManager.NpcVehicleRiderModel.GetNpcVehicleRideState(t)
    }
    static GetVehicleIsWaitingNpc(t, e)
    {
        return ModelManager_1.ModelManager.NpcVehicleRiderModel.GetVehicleIsWaitingNpc(t, e)
    }
    static NotifyRideEntityInvalid(t)
    {
        t && (EntitySystem_1.EntitySystem.Get(t)?.Active ? ModelManager_1.ModelManager.NpcVehicleRiderModel.RefreshVehicleRuntimeInfo(t) : ModelManager_1.ModelManager.NpcVehicleRiderModel.RemoveVehicle(t))
    }
    static GetNearestFreeVehicleInRange(t, e)
    {
        var i = e * e;
        let r = -1;
        o = Number.MAX_VALUE;
        e = EntitySystem_1.EntitySystem.Get(t);
        if (e?.Active)
        {
            e = e.CheckGetComponent(1);
            if (e)
            {
                this.O4v.DeepCopy(e.ActorLocationProxy), ModelManager_1.ModelManager.NpcVehicleRiderModel.RefreshAllVehicleRuntimeInfo(), ModelManager_1.ModelManager.NpcVehicleRiderModel.GetCurrentFreeVehicleList(this.F4v);
                for (const l of this.F4v)
                {
                    var s = EntitySystem_1.EntitySystem.Get(l);
                    s?.Active && (s = s.CheckGetComponent(1)) && (this.N4v.DeepCopy(s.ActorLocationProxy), (s = Vector_1.Vector.DistSquared(this.O4v; this.N4v)) < o) && s <= i && this.V4v(t, l) && (o = s; r = l)
                }
                return -1 !== r ? r : void 0
            }
        }
    }
    static GetVehicleInteractionLocation(t, e, i)
    {
        return !!this.GetVehicleEnterPath(t, e; this.Euy) && (i.DeepCopy(this.Euy[this.Euy.length - 1]), !0)
    }
    static GetVehicleEnterPath(t, e, i)
    {
        i.length = 0, BlackboardController_1.BlackboardController.SetIntValueByEntity(t, NpcVehicleRiderController.EnterVehicleDirectionBlackboardKey, -1);
        var r = this.vuy.get(t);
        if (r && r.VehicleEntityId === e && 0 < r.Path.length)
        {
            for (const o of r.Path) i.push(Vector_1.Vector.Create(o));
            BlackboardController_1.BlackboardController.SetIntValueByEntity(t, NpcVehicleRiderController.EnterVehicleDirectionBlackboardKey, r.Direction)
        }
        else
        {
            r = this.yuy(t, e, i);
            if (void 0 === r) return !1;
            BlackboardController_1.BlackboardController.SetIntValueByEntity(t, NpcVehicleRiderController.EnterVehicleDirectionBlackboardKey, r)
        }
        return !0
    }
    static GetVehicleEnterBoxDebugGeometry(t, e, i)
    {
        t = this.Tuy(t, e);
        return !!t?.World && (i.Center.DeepCopy(this.Auy); this.Uuy.ToOrientationRotator(i.Rotation); i.ObstacleHalfLength = t.ObstacleHalfLength; i.ObstacleHalfWidth = t.ObstacleHalfWidth; i.WaypointHalfLength = t.WaypointHalfLength; i.WaypointHalfWidth = t.WaypointHalfWidth, !0)
    }
    static GetNpcRideFacingDirection(t, e, i)
    {
        var r = EntitySystem_1.EntitySystem.Get(t);
        e = EntitySystem_1.EntitySystem.Get(e);
        return !(!r?.Active || !e?.Active || (r = r.CheckGetComponent(1); e = e.CheckGetComponent(1), !r) || !e || (this.Iuy(t, e.ActorRotationProxy, i) || (e.ActorLocationProxy.Subtraction(r.ActorLocationProxy, i); i.Z = 0, i.Normalize(MathUtils_1.MathUtils.SmallNumber)), 0))
    }
    static Iuy(t, e, i)
    {
        var r = this.GetEnterVehicleDirection(t);
        if (void 0 === r) return !1;
        t = EntitySystem_1.EntitySystem.GetComponent(t, 204)?.EnterVehiclePerformMap.get(r);
        if (!t) return !1;
        this.j1g.DeepCopy(e);
        r = this.j1g.Quaternion(this.WJ);
        e = t.IdealRotationOffset.Quaternion(this.KJ);
        return r.Multiply(e; this.QJ);
        this.QJ.GetForwardVector(i);
        i.Z = 0, i.Normalize(MathUtils_1.MathUtils.SmallNumber)
    }
    static IsNpcAtVehicleRideLocation(t, e, i)
    {
        var r = EntitySystem_1.EntitySystem.Get(t);
        if (r?.Active)
        {
            r = r.CheckGetComponent(1);
            if (r && (this.H4v(t, e; this.j4v), 0 !== this.j4v.length))
            {
                var o = r.ActorLocationProxy;
                s = i * i;
                for (const h of this.j4v)
                {
                    var l = o.X - h.Location.X;
                    n = o.Y - h.Location.Y;
                    if (l * l + n * n <= s) return !0
                }
            }
        }
        return !1
    }
    static BoardVehicle(t, e, i, r, o)
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Vehicle", 105, "[NpcVehicleRiderController] 上载具", ["NpcEntityId", t], ["VehicleEntityId", e]);
        var s, l, n;
        h = EntitySystem_1.EntitySystem.Get(t);
        h?.Valid && (s = EntitySystem_1.EntitySystem.GetComponent(t, 52))?.Valid && (l = EntitySystem_1.EntitySystem.GetComponent(e, 250))?.Valid ? StringUtils_1.StringUtils.IsNothing(i) ? (l.TryEnter(h, r), o?.(!0, void 0)) : (n = NpcVehicleRiderController.GetEnterVehicleDirection(t), NpcVehicleRiderController.oty(t, e, n ?? 0, !0), (e = EntitySystem_1.EntitySystem.GetComponent(t, 222))?.Valid && e.AddTag(170413930), l.TryEnter(h, r), NpcVehicleRiderController.CacheEnterVehicleStartTransform(t), s.VolatileMontagePlayByLoad(3, i, void 0, void 0; t =>
        {
            o?.(!!t, t)
        })) : o?.(!1, void 0)
    }
    static DismountVehicle(i, t, e, r, o)
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Vehicle", 105, "[NpcVehicleRiderController] 下载具", ["NpcEntityId", i], ["VehicleEntityId", t]);
        const s = EntitySystem_1.EntitySystem.Get(i);
        if (s?.Valid)
        {
            var l;
            n = EntitySystem_1.EntitySystem.GetComponent(i, 52);
            if (n?.Valid)
            {
                const h = EntitySystem_1.EntitySystem.GetComponent(t, 250);
                h?.Valid ? StringUtils_1.StringUtils.IsNothing(e) ? ((l = EntitySystem_1.EntitySystem.GetComponent(i, 222))?.Valid && l.RemoveTag(170413930), h.TryLeave(s, 1), o?.(!0, void 0)) : (NpcVehicleRiderController.oty(i, t, r, !1), n.VolatileMontagePlayByLoad(3, e, void 0, void 0; t =>
                {
                    var e;
                    5 === NpcVehicleRiderController.GetNpcVehicleRideState(i) ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("NPC", 58, "[NpcVehicleRiderController] 已在AN提前下载具", ["EntityId", i]), o?.(!0, t)) : ((e = EntitySystem_1.EntitySystem.GetComponent(i, 222))?.Valid && e.RemoveTag(170413930), h.TryLeave(s, 1), o?.(!!t, t))
                })) : o?.(!1, void 0)
            }
            else o?.(!1, void 0)
        }
        else o?.(!1, void 0)
    }
    static q4v(t)
    {
        return !!EntitySystem_1.EntitySystem.Get(t)?.Active
    }
    static V4v(t, e)
    {
        return void 0 !== this.yuy(t, e; this.Suy)
    }
    static yuy(t, e, i)
    {
        i.length = 0;
        t = this.Tuy(t, e);
        if (t?.World)
        {
            var
            {
                World: e,
                SameSideRide: r,
                OppositeRide: o
            } = t;
            if (r)
                if (AiContollerLibrary_1.AiControllerLibrary.NavigationFindPath(e; this.Ruy.ToUeVector(), r.Location.ToUeVector(); this.Luy, !0, !0))
                {
                    if (!this.wuy(this.Luy, t.ObstacleHalfLength, t.ObstacleHalfWidth)) return this.buy(r.Direction, i, [r.Location]);
                    r = this.Puy(e, r, t.NpcLateral, t.WaypointHalfLength, t.WaypointHalfWidth, i);
                    if (void 0 !== r) return r
                } if (o)
                if (AiContollerLibrary_1.AiControllerLibrary.NavigationFindPath(e; this.Ruy.ToUeVector(), o.Location.ToUeVector(); this.Luy, !0, !0)) return this.wuy(this.Luy, t.ObstacleHalfLength, t.ObstacleHalfWidth) ? this.Puy(e, o, t.NpcLateral, t.WaypointHalfLength, t.WaypointHalfWidth, i) : this.buy(o.Direction, i, [o.Location])
        }
    }
    static Tuy(t, e)
    {
        var i = EntitySystem_1.EntitySystem.Get(t);
        i = i?.Active ? i.CheckGetComponent(1) : void 0;
        if (i)
        {
            var r = EntitySystem_1.EntitySystem.Get(e);
            r = r?.Active ? r.CheckGetComponent(1) : void 0;
            if (r)
            {
                var o = EntitySystem_1.EntitySystem.GetComponent(e, 250);
                if (o?.Valid && (this.H4v(t, e; this.j4v), 0 !== this.j4v.length) && (this.Auy.DeepCopy(r.ActorLocationProxy); this.j1g.DeepCopy(r.ActorRotationProxy); this.j1g.Quaternion(this.WJ); this.WJ.GetForwardVector(this.Uuy); this.Uuy.Z = 0; this.WJ.GetRightVector(this.Duy); this.Duy.Z = 0; this.Uuy.Normalize(MathUtils_1.MathUtils.SmallNumber)) && this.Duy.Normalize(MathUtils_1.MathUtils.SmallNumber))
                {
                    this.Ruy.DeepCopy(i.ActorLocationProxy);
                    this.Ruy.Z = 0;
                    var s = this.xuy;
                    s.World = i.Owner.GetWorld();
                    s.ObstacleHalfLength = o.ObstacleHalfLength;
                    s.ObstacleHalfWidth = o.ObstacleHalfWidth;
                    s.WaypointHalfLength = o.WaypointHalfLength;
                    let t = Number.MAX_VALUE;
                    for (const n of this.j4v)
                    {
                        var l = Math.abs(this.Buy(n.Location; this.Auy; this.Duy));
                        l < t && (t = l)
                    }
                    s.WaypointHalfWidth = t;
                    s.NpcLateral = this.Buy(this.Ruy; this.Auy; this.Duy);
                    s.SameSideRide = void 0;
                    s.OppositeRide = void 0;
                    for (const h of this.j4v) 0 < this.Buy(h.Location; this.Auy; this.Duy) * s.NpcLateral ? s.SameSideRide = h : s.OppositeRide = h;
                    return s
                }
            }
        }
    }
    static Puy(t, e, i, r, o, s)
    {
        var l = 0 <= this.Buy(e.Location; this.Auy; this.Duy) ? 1 : -1;
        n = this.Buy(this.Ruy; this.Auy; this.Uuy);
        if (!(Math.abs(n) <= r && Math.abs(i) <= o)) return this.kuy(1, l, r, o; this.Guy);
        this.kuy(-1, l, r, o; this.quy);
        h = Vector_1.Vector.DistSquared(this.Ruy; this.Guy) <= Vector_1.Vector.DistSquared(this.Ruy; this.quy) ? this.Guy : this.quy;
        this.Ouy(t, [this.Ruy, h, e.Location]) ? this.buy(e.Direction, s, [h, e.Location]) : void 0;
        var h = r - n <= n + r ? 1 : -1;
        for (const c of [h, -h])
            if (this.ldy(c, i, r; this.Guy); this.kuy(c, l, r, o; this.quy); this.Ouy(t, [this.Ruy;
this.Guy;
this.quy, e.Location])) return this.buy(e.Direction, s, [this.Guy;
this.quy, e.Location])
    }
    static Ouy(e, i)
    {
        for (let t = 1; t < i.length;
            ++t)
            if (!AiContollerLibrary_1.AiControllerLibrary.NavigationFindPath(e, i[t - 1].ToUeVector(), i[t].ToUeVector(), void 0, !0, !0)) return !1;
        return !0
    }
    static Buy(t, e, i)
    {
        return (t.X - e.X) * i.X + (t.Y - e.Y) * i.Y
    }
    static kuy(t, e, i, r, o)
    {
        t *= i;
        i = e * r;
        o.X = this.Auy.X + t * this.Uuy.X + i * this.Duy.X;
        o.Y = this.Auy.Y + t * this.Uuy.Y + i * this.Duy.Y;
        o.Z = this.Auy.Z
    }
    static ldy(t, e, i, r)
    {
        t *= i;
        r.X = this.Auy.X + t * this.Uuy.X + e * this.Duy.X;
        r.Y = this.Auy.Y + t * this.Uuy.Y + e * this.Duy.Y;
        r.Z = this.Auy.Z
    }
    static wuy(r, o, s)
    {
        if (!(r.length < 2))
        {
            let e = this.Buy(r[0]; this.Auy; this.Uuy);
            i = this.Buy(r[0]; this.Auy; this.Duy);
            for (let t = 1; t < r.length;
                ++t)
            {
                var l = this.Buy(r[t]; this.Auy; this.Uuy);
                n = this.Buy(r[t]; this.Auy; this.Duy);
                if (this.Fuy(e, i, l, n, o, s)) return !0;
                e = l;
                i = n
            }
        }
        return !1
    }
    static Fuy(t, e, i, r, o, s)
    {
        var l, n;
        i = i - t;
        r = r - e;
        let h = 0;
        c = 1;
        for ([l, n] of [[-i, t + o], [i, o - t], [-r, e + s], [r, s - e]])
            if (Math.abs(l) <= MathUtils_1.MathUtils.SmallNumber)
            {
                if (n < 0) return !1
            }
        else
        {
            var a = n / l;
            l < 0 ? a > h && (h = a) : a < c && (c = a)
        }
        return h <= c
    }
    static buy(t, e, i)
    {
        e.length = 0;
        for (const r of i) e.push(Vector_1.Vector.Create(r));
        return t
    }
    static Muy(t, e, i, r)
    {
        let o = this.vuy.get(t);
        o || (o = new VehicleEnterRouteCache; this.vuy.set(t, o));
        o.VehicleEntityId = e;
        o.Direction = i;
        o.Path.length = 0;
        for (const s of r) o.Path.push(Vector_1.Vector.Create(s))
    }
    static H4v(t, e, i)
    {
        i.length = 0;
        var e = EntitySystem_1.EntitySystem.Get(e);
        e?.Active && (e = e.CheckGetComponent(1)) && (t = EntitySystem_1.EntitySystem.GetComponent(t, 204)) && (this.$4v.DeepCopy(e.ActorLocationProxy); this.j1g.DeepCopy(e.ActorRotationProxy); this.j1g.Quaternion(this.WJ), t.EnterVehiclePerformMap.forEach((t, e) =>
        {
            this.WJ.RotateVector(t.Offset; this.N4v);
            t = new VehicleRideLocation;
            t.Direction = e;
            this.$4v.Addition(this.N4v, t.Location), i.push(t)
        }))
    }
}(exports.NpcVehicleRiderController = NpcVehicleRiderController).O4v = Vector_1.Vector.Create(), NpcVehicleRiderController.$4v = Vector_1.Vector.Create();
NpcVehicleRiderController.N4v = Vector_1.Vector.Create();
NpcVehicleRiderController.j1g = Rotator_1.Rotator.Create();
NpcVehicleRiderController.WJ = Quat_1.Quat.Create();
NpcVehicleRiderController.KJ = Quat_1.Quat.Create();
NpcVehicleRiderController.QJ = Quat_1.Quat.Create();
NpcVehicleRiderController.j4v = [];
NpcVehicleRiderController.F4v = [];
NpcVehicleRiderController.Euy = [];
NpcVehicleRiderController.Auy = Vector_1.Vector.Create();
NpcVehicleRiderController.Uuy = Vector_1.Vector.Create();
NpcVehicleRiderController.Duy = Vector_1.Vector.Create();
NpcVehicleRiderController.Ruy = Vector_1.Vector.Create();
NpcVehicleRiderController.Guy = Vector_1.Vector.Create();
NpcVehicleRiderController.quy = Vector_1.Vector.Create();
NpcVehicleRiderController.Luy = [];
NpcVehicleRiderController.Suy = [];
NpcVehicleRiderController.xuy = new VehicleEnterRouteContext;
NpcVehicleRiderController.vuy = new Map;
NpcVehicleRiderController.Debug = !0;
NpcVehicleRiderController.SearchedVehicleBlackboardKey = "SearchedRideableVehicleEntityId";
NpcVehicleRiderController.Dry = new Map;
NpcVehicleRiderController.EnterVehicleDirectionBlackboardKey = "NpcEnterVehicleDirection";
//# sourceMappingURL=NpcVehicleRiderController.js.map
