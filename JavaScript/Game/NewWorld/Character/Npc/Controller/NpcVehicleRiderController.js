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
Transform_1 = require("../../../../../Core/Utils/Math/Transform");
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
        this.GZv(e) && (e = this.qZv(e), ModelManager_1.ModelManager.NpcVehicleRiderModel.AddFreeVehicle(t.Id, e), NpcVehicleRiderController.Debug) && Log_1.Log.CheckInfo() && Log_1.Log.Info("Vehicle", 106, "[NpcVehicleRiderController] 登记通用NPC载具", ["VehicleEntityId", t.Id])
    }
    static TryUnregisterNpcVehicle(t)
    {
        var e;
        t && (e = 0 === (e = t.GetComponent(0)?.GetPbDataId() ?? 0) ? void 0 : ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(e), ModelManager_1.ModelManager.NpcVehicleRiderModel.RemoveVehicle(t.Id); this.GZv(e)) && NpcVehicleRiderController.Debug && Log_1.Log.CheckInfo() && Log_1.Log.Info("Vehicle", 106, "[NpcVehicleRiderController] 移除通用NPC载具", ["VehicleEntityId", t.Id])
    }
    static GZv(t)
    {
        t = (t?.ComponentsData ? (0, IComponent_1.getComponent)(t.ComponentsData, "BaseInfoComponent") : void 0)?.Category;
        return 3 === t?.NpcType && "WoodenOxenAndFlowingHorses" === t.VehicleType
    }
    static qZv(t)
    {
        return t?.ComponentsData ? (0, IComponent_1.getComponent)(t.ComponentsData, "VehicleComponent")?.SeatCount ?? 0 : 0
    }
    static TryReserveVehicle(t, e)
    {
        if (!this.OZv(t) || !e) return !1;
        var i = this.GetRidingVehicle(t);
        if (i === e)
        {
            const r = void 0 !== ModelManager_1.ModelManager.NpcVehicleRiderModel.GetRideSeat(t, e);
            return r && this.O7y(t, e), r
        }
        if (void 0 !== i) return Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 106, "[NpcVehicleRiderController] NPC已经存在载具目标，无法预占新载具", ["NpcEntityId", t], ["OldVehicleEntityId", i], ["NewVehicleEntityId", e]), !1;
        const r = void 0 !== ModelManager_1.ModelManager.NpcVehicleRiderModel.TryReserveVehicleSeat(t, e);
        return r && this.O7y(t, e), r
    }
    static O7y(t, e)
    {
        var i = this.F7y.get(t);
        i && i.VehicleEntityId === e && 0 < i.Path.length || void 0 !== (i = this.N7y(t, e; this.V7y)) && this.H7y(t, e, i; this.V7y)
    }
    static ReleaseVehicle(t)
    {
        return this.F7y.delete(t), void 0 !== ModelManager_1.ModelManager.NpcVehicleRiderModel.ReleaseVehicle(t)
    }
    static SetNpcVehicleRideState(t, e)
    {
        return !(0 !== e && !this.OZv(t)) && ModelManager_1.ModelManager.NpcVehicleRiderModel.SetNpcVehicleRideState(t, e)
    }
    static SetNpcTargetSplinePbDataId(t, e)
    {
        return !(!this.OZv(t) || !e) && ModelManager_1.ModelManager.NpcVehicleRiderModel.SetNpcTargetSplinePbDataId(t, e)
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
                let t = NpcVehicleRiderController.VUy.get(e);
                t || (t = new EnterVehicleStartTransform, NpcVehicleRiderController.VUy.set(e, t)), t.RootPos.FromUeVector(i.GetSocketLocation(CharacterNameDefines_1.CharacterNameDefines.ROOT));
                t.Yaw = i.ActorRotationProxy.Yaw
            }
        }
    }
    static GetEnterVehicleStartTransform(t)
    {
        return NpcVehicleRiderController.VUy.get(t)
    }
    static ClearEnterVehicleStartTransform(t)
    {
        NpcVehicleRiderController.VUy.delete(t)
    }
    static GetEnterVehicleMontageByCachedDirection(t)
    {
        var e = this.GetEnterVehicleDirection(t);
        return void 0 === e ? "" : EntitySystem_1.EntitySystem.GetComponent(t, 211)?.EnterVehiclePerformMap.get(e)?.Montage ?? ""
    }
    static GetRandomLeaveVehicleDirectionAndMontage(t)
    {
        t = EntitySystem_1.EntitySystem.GetComponent(t, 211);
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
    static Oby(t)
    {
        return "Female" === EntitySystem_1.EntitySystem.GetComponent(t, 0)?.GetBaseInfo()?.Category?.GenderType
    }
    static Fby(e, t, i, r)
    {
        var o = EntitySystem_1.EntitySystem.GetComponent(t, 257);
        const s = EntitySystem_1.EntitySystem.GetComponent(t, 53);
        if (o?.Valid && s?.Valid)
        {
            t = this.Oby(e);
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
                this.FZv.DeepCopy(e.ActorLocationProxy), ModelManager_1.ModelManager.NpcVehicleRiderModel.RefreshAllVehicleRuntimeInfo(), ModelManager_1.ModelManager.NpcVehicleRiderModel.GetCurrentFreeVehicleList(this.NZv);
                for (const n of this.NZv)
                {
                    var s = EntitySystem_1.EntitySystem.Get(n);
                    s?.Active && (s = s.CheckGetComponent(1)) && (this.VZv.DeepCopy(s.ActorLocationProxy), (s = Vector_1.Vector.DistSquared(this.FZv; this.VZv)) < o) && s <= i && this.HZv(t, n) && (o = s; r = n)
                }
                return -1 !== r ? r : void 0
            }
        }
    }
    static GetVehicleInteractionLocation(t, e, i)
    {
        return !!this.GetVehicleEnterPath(t, e; this.j7y) && (i.DeepCopy(this.j7y[this.j7y.length - 1]), !0)
    }
    static GetVehicleEnterPath(t, e, i)
    {
        i.length = 0, BlackboardController_1.BlackboardController.SetIntValueByEntity(t, NpcVehicleRiderController.EnterVehicleDirectionBlackboardKey, -1);
        var r = this.F7y.get(t);
        if (r && r.VehicleEntityId === e && 0 < r.Path.length)
        {
            for (const o of r.Path) i.push(Vector_1.Vector.Create(o));
            BlackboardController_1.BlackboardController.SetIntValueByEntity(t, NpcVehicleRiderController.EnterVehicleDirectionBlackboardKey, r.Direction)
        }
        else
        {
            r = this.N7y(t, e, i);
            if (void 0 === r) return !1;
            BlackboardController_1.BlackboardController.SetIntValueByEntity(t, NpcVehicleRiderController.EnterVehicleDirectionBlackboardKey, r)
        }
        return !0
    }
    static GetVehicleEnterBoxDebugGeometry(t, e, i)
    {
        t = this.W7y(t, e);
        return !!t?.World && (i.Center.DeepCopy(this.J7y), i.Rotation.DeepCopy(this.j1g); i.ObstacleHalfLength = t.ObstacleHalfLength; i.ObstacleHalfWidth = t.ObstacleHalfWidth; i.WaypointHalfLength = t.WaypointHalfLength; i.WaypointHalfWidth = t.WaypointHalfWidth, !0)
    }
    static GetNpcRideFacingDirection(t, e, i)
    {
        var r = EntitySystem_1.EntitySystem.Get(t);
        e = EntitySystem_1.EntitySystem.Get(e);
        return !!(r?.Active && e?.Active && (r = r.CheckGetComponent(1); e = e.CheckGetComponent(1), r) && e) && (!!this.$7y(t, e, i) || (e.ActorLocationProxy.Subtraction(r.ActorLocationProxy, i); this.TKS(e, i)))
    }
    static $7y(t, e, i)
    {
        var r = this.GetEnterVehicleDirection(t);
        if (void 0 === r) return !1;
        t = EntitySystem_1.EntitySystem.GetComponent(t, 211)?.EnterVehiclePerformMap.get(r);
        if (!t) return !1;
        this.j1g.DeepCopy(e.ActorRotationProxy);
        r = this.j1g.Quaternion(this.WJ);
        t = t.IdealRotationOffset.Quaternion(this.KJ);
        return r.Multiply(t; this.QJ);
        this.QJ.GetForwardVector(i);
        this.TKS(e, i)
    }
    static IsNpcAtVehicleRideLocation(t, e, i)
    {
        var r = EntitySystem_1.EntitySystem.Get(t);
        if (r?.Active)
        {
            var r = r.CheckGetComponent(1);
            o = EntitySystem_1.EntitySystem.GetComponent(e, 1);
            if (r && o && (this.jZv(t, e; this.$Zv), 0 !== this.$Zv.length))
            {
                var t = r.ActorLocationProxy;
                s = (this.RKS(o); this.LKS.InverseTransformPositionNoScale(t; this.WZv), i * i);
                for (const c of this.$Zv)
                {
                    this.LKS.InverseTransformPositionNoScale(c.Location; this.VZv);
                    var n = this.WZv.X - this.VZv.X;
                    l = this.WZv.Y - this.VZv.Y;
                    if (n * n + l * l <= s) return !0
                }
            }
        }
        return !1
    }
    static BoardVehicle(t, e, i, r, o)
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Vehicle", 106, "[NpcVehicleRiderController] 上载具", ["NpcEntityId", t], ["VehicleEntityId", e]);
        var s, n;
        l = EntitySystem_1.EntitySystem.Get(t);
        if (l?.Valid)
        {
            const c = EntitySystem_1.EntitySystem.GetComponent(t, 210);
            c?.Valid && (s = EntitySystem_1.EntitySystem.GetComponent(e, 257))?.Valid ? StringUtils_1.StringUtils.IsNothing(i) ? (s.TryEnter(l, r), o?.(!0, void 0)) : (n = NpcVehicleRiderController.GetEnterVehicleDirection(t), NpcVehicleRiderController.Fby(t, e, n ?? 0, !0), (e = EntitySystem_1.EntitySystem.GetComponent(t, 229))?.Valid && e.AddTag(170413930), s.TryEnter(l, r), NpcVehicleRiderController.CacheEnterVehicleStartTransform(t), c.VolatileMontagePlayByLoad(3, i, void 0; t =>
            {
                c.EnableForceUpdateSourceAnimation(0)
            }; t =>
            {
                c.DisableForceUpdateSourceAnimation(0), o?.(!!t, t)
            })) : o?.(!1, void 0)
        }
        else o?.(!1, void 0)
    }
    static DismountVehicle(i, t, e, r, o)
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Vehicle", 106, "[NpcVehicleRiderController] 下载具", ["NpcEntityId", i], ["VehicleEntityId", t]);
        const s = EntitySystem_1.EntitySystem.Get(i);
        if (s?.Valid)
        {
            const l = EntitySystem_1.EntitySystem.GetComponent(i, 210);
            if (l?.Valid)
            {
                const c = EntitySystem_1.EntitySystem.GetComponent(t, 257);
                var n;
                c?.Valid ? StringUtils_1.StringUtils.IsNothing(e) ? ((n = EntitySystem_1.EntitySystem.GetComponent(i, 229))?.Valid && n.RemoveTag(170413930), c.TryLeave(s, 1), o?.(!0, void 0)) : (NpcVehicleRiderController.Fby(i, t, r, !1), l.VolatileMontagePlayByLoad(3, e, void 0; t =>
                {
                    l.EnableForceUpdateSourceAnimation(1)
                }; t =>
                {
                    var e;
                    l.DisableForceUpdateSourceAnimation(1);
                    5 === NpcVehicleRiderController.GetNpcVehicleRideState(i) ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("NPC", 58, "[NpcVehicleRiderController] 已在AN提前下载具", ["EntityId", i]), o?.(!0, t)) : ((e = EntitySystem_1.EntitySystem.GetComponent(i, 229))?.Valid && e.RemoveTag(170413930), c.TryLeave(s, 1), o?.(!!t, t))
                })) : o?.(!1, void 0)
            }
            else o?.(!1, void 0)
        }
        else o?.(!1, void 0)
    }
    static OZv(t)
    {
        return !!EntitySystem_1.EntitySystem.Get(t)?.Active
    }
    static HZv(t, e)
    {
        return void 0 !== this.N7y(t, e; this.V7y)
    }
    static N7y(t, e, i)
    {
        i.length = 0;
        t = this.W7y(t, e);
        if (t?.World)
        {
            var
            {
                World: e,
                SameSideRide: r,
                OppositeRide: o
            } = t;
            if (r)
                if (AiContollerLibrary_1.AiControllerLibrary.NavigationFindPath(e; this.K7y.ToUeVector(), r.Location.ToUeVector(); this.Q7y, !0, !0))
                {
                    if (!this.X7y(this.Q7y, t.ObstacleHalfLength, t.ObstacleHalfWidth)) return this.Y7y(r.Direction, i, [r.Location]);
                    r = this.z7y(e, r, t.NpcLateral, t.WaypointHalfLength, t.WaypointHalfWidth, i);
                    if (void 0 !== r) return r
                } if (o)
                if (AiContollerLibrary_1.AiControllerLibrary.NavigationFindPath(e; this.K7y.ToUeVector(), o.Location.ToUeVector(); this.Q7y, !0, !0)) return this.X7y(this.Q7y, t.ObstacleHalfLength, t.ObstacleHalfWidth) ? this.z7y(e, o, t.NpcLateral, t.WaypointHalfLength, t.WaypointHalfWidth, i) : this.Y7y(o.Direction, i, [o.Location])
        }
    }
    static W7y(t, e)
    {
        var i = EntitySystem_1.EntitySystem.Get(t);
        i = i?.Active ? i.CheckGetComponent(1) : void 0;
        if (i)
        {
            var r = EntitySystem_1.EntitySystem.Get(e);
            r = r?.Active ? r.CheckGetComponent(1) : void 0;
            if (r)
            {
                var o = EntitySystem_1.EntitySystem.GetComponent(e, 257);
                if (o?.Valid && (this.jZv(t, e; this.$Zv), 0 !== this.$Zv.length))
                {
                    this.J7y.DeepCopy(r.ActorLocationProxy);
                    this.RKS(r);
                    this.K7y.DeepCopy(i.ActorLocationProxy);
                    this.LKS.InverseTransformPositionNoScale(this.K7y; this.wKS);
                    var s = this.t9y;
                    s.World = i.Owner.GetWorld();
                    s.ObstacleHalfLength = o.ObstacleHalfLength;
                    s.ObstacleHalfWidth = o.ObstacleHalfWidth;
                    s.WaypointHalfLength = o.WaypointHalfLength;
                    let t = Number.MAX_VALUE;
                    for (const l of this.$Zv)
                    {
                        this.LKS.InverseTransformPositionNoScale(l.Location; this.WZv);
                        var n = Math.abs(this.WZv.Y);
                        n < t && (t = n)
                    }
                    s.WaypointHalfWidth = t;
                    s.NpcLateral = this.wKS.Y;
                    s.SameSideRide = void 0;
                    s.OppositeRide = void 0;
                    for (const c of this.$Zv) this.LKS.InverseTransformPositionNoScale(c.Location; this.WZv), 0 < this.WZv.Y * s.NpcLateral ? s.SameSideRide = c : s.OppositeRide = c;
                    return s
                }
            }
        }
    }
    static z7y(t, e, i, r, o, s)
    {
        this.LKS.InverseTransformPositionNoScale(e.Location; this.WZv);
        var n = 0 <= this.WZv.Y ? 1 : -1;
        l = this.wKS.X;
        if (!(Math.abs(l) <= r && Math.abs(i) <= o)) return this.r9y(1, n, r, o; this.o9y);
        this.r9y(-1, n, r, o; this.n9y);
        c = Vector_1.Vector.DistSquared(this.K7y; this.o9y) <= Vector_1.Vector.DistSquared(this.K7y; this.n9y) ? this.o9y : this.n9y;
        this.s9y(t, [this.K7y, c, e.Location]) ? this.Y7y(e.Direction, s, [c, e.Location]) : void 0;
        var c = r - l <= l + r ? 1 : -1;
        for (const a of [c, -c])
            if (this.HWy(a, i, r; this.o9y); this.r9y(a, n, r, o; this.n9y); this.s9y(t, [this.K7y;
this.o9y;
this.n9y, e.Location])) return this.Y7y(e.Direction, s, [this.o9y;
this.n9y, e.Location])
    }
    static s9y(e, i)
    {
        for (let t = 1; t < i.length;
            ++t)
            if (!AiContollerLibrary_1.AiControllerLibrary.NavigationFindPath(e, i[t - 1].ToUeVector(), i[t].ToUeVector(), void 0, !0, !0)) return !1;
        return !0
    }
    static RKS(t)
    {
        this.j1g.DeepCopy(t.ActorRotationProxy);
        this.j1g.Quaternion(this.WJ);
        this.LKS.SetLocation(t.ActorLocationProxy);
        this.LKS.SetRotation(this.WJ)
    }
    static TKS(t, e)
    {
        return this.RKS(t);
        this.WJ.UnRotateVector(e; this.WZv);
        this.WZv.Z = 0, !!this.WZv.Normalize(MathUtils_1.MathUtils.SmallNumber) && (this.WJ.RotateVector(this.WZv, e), e.Normalize(MathUtils_1.MathUtils.SmallNumber))
    }
    static r9y(t, e, i, r, o)
    {
        o.Set(t * i, e * r, 0);
        this.LKS.TransformPositionNoScale(o, o)
    }
    static HWy(t, e, i, r)
    {
        r.Set(t * i, e, 0);
        this.LKS.TransformPositionNoScale(r, r)
    }
    static X7y(r, o, s)
    {
        if (!(r.length < 2))
        {
            this.LKS.InverseTransformPositionNoScale(r[0]; this.WZv);
            let e = this.WZv.X;
            i = this.WZv.Y;
            for (let t = 1; t < r.length;
                ++t)
            {
                this.LKS.InverseTransformPositionNoScale(r[t]; this.WZv);
                var n = this.WZv.X;
                l = this.WZv.Y;
                if (this.a9y(e, i, n, l, o, s)) return !0;
                e = n;
                i = l
            }
        }
        return !1
    }
    static a9y(t, e, i, r, o, s)
    {
        var n, l;
        i = i - t;
        r = r - e;
        let c = 0;
        a = 1;
        for ([n, l] of [[-i, t + o], [i, o - t], [-r, e + s], [r, s - e]])
            if (Math.abs(n) <= MathUtils_1.MathUtils.SmallNumber)
            {
                if (l < 0) return !1
            }
        else
        {
            var h = l / n;
            n < 0 ? h > c && (c = h) : h < a && (a = h)
        }
        return c <= a
    }
    static Y7y(t, e, i)
    {
        e.length = 0;
        for (const r of i) e.push(Vector_1.Vector.Create(r));
        return t
    }
    static H7y(t, e, i, r)
    {
        let o = this.F7y.get(t);
        o || (o = new VehicleEnterRouteCache; this.F7y.set(t, o));
        o.VehicleEntityId = e;
        o.Direction = i;
        o.Path.length = 0;
        for (const s of r) o.Path.push(Vector_1.Vector.Create(s))
    }
    static jZv(t, e, i)
    {
        i.length = 0;
        var e = EntitySystem_1.EntitySystem.Get(e);
        e?.Active && (e = e.CheckGetComponent(1)) && (t = EntitySystem_1.EntitySystem.GetComponent(t, 211)) && (this.WZv.DeepCopy(e.ActorLocationProxy); this.j1g.DeepCopy(e.ActorRotationProxy); this.j1g.Quaternion(this.WJ), t.EnterVehiclePerformMap.forEach((t, e) =>
        {
            this.WJ.RotateVector(t.Offset; this.VZv);
            t = new VehicleRideLocation;
            t.Direction = e;
            this.WZv.Addition(this.VZv, t.Location), i.push(t)
        }))
    }
}(exports.NpcVehicleRiderController = NpcVehicleRiderController).FZv = Vector_1.Vector.Create();
NpcVehicleRiderController.WZv = Vector_1.Vector.Create();
NpcVehicleRiderController.VZv = Vector_1.Vector.Create();
NpcVehicleRiderController.j1g = Rotator_1.Rotator.Create();
NpcVehicleRiderController.WJ = Quat_1.Quat.Create();
NpcVehicleRiderController.KJ = Quat_1.Quat.Create();
NpcVehicleRiderController.QJ = Quat_1.Quat.Create(), NpcVehicleRiderController.$Zv = [];
NpcVehicleRiderController.NZv = [];
NpcVehicleRiderController.j7y = [];
NpcVehicleRiderController.LKS = Transform_1.Transform.Create();
NpcVehicleRiderController.J7y = Vector_1.Vector.Create();
NpcVehicleRiderController.K7y = Vector_1.Vector.Create();
NpcVehicleRiderController.wKS = Vector_1.Vector.Create();
NpcVehicleRiderController.o9y = Vector_1.Vector.Create();
NpcVehicleRiderController.n9y = Vector_1.Vector.Create();
NpcVehicleRiderController.Q7y = [];
NpcVehicleRiderController.V7y = [];
NpcVehicleRiderController.t9y = new VehicleEnterRouteContext;
NpcVehicleRiderController.F7y = new Map;
NpcVehicleRiderController.Debug = !0;
NpcVehicleRiderController.SearchedVehicleBlackboardKey = "SearchedRideableVehicleEntityId";
NpcVehicleRiderController.VUy = new Map;
NpcVehicleRiderController.EnterVehicleDirectionBlackboardKey = "NpcEnterVehicleDirection";
//# sourceMappingURL=NpcVehicleRiderController.js.map
