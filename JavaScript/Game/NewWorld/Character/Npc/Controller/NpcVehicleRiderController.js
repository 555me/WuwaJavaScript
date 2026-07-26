"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.NpcVehicleRiderController = exports.VehicleRideLocation = void 0;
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
class VehicleRideLocation
{
    constructor()
    {
        this.Direction = 0;
        this.Location = Vector_1.Vector.Create()
    }
}
exports.VehicleRideLocation = VehicleRideLocation;
class NpcVehicleRiderController extends ControllerBase_1.ControllerBase
{
    static TryRegisterNpcVehicle(e)
    {
        var t = ModelManager_1.ModelManager.CreatureModel.GetCreaturePbDataId(e.Id);
        t = ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(t);
        this.k4v(t) && (t = this.G4v(t), ModelManager_1.ModelManager.NpcVehicleRiderModel.AddFreeVehicle(e.Id, t), NpcVehicleRiderController.Debug) && Log_1.Log.CheckInfo() && Log_1.Log.Info("Vehicle", 105, "[NpcVehicleRiderController] 登记通用NPC载具", ["VehicleEntityId", e.Id])
    }
    static TryUnregisterNpcVehicle(e)
    {
        var t;
        e && (t = ModelManager_1.ModelManager.CreatureModel.GetCreaturePbDataId(e.Id); t = ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(t); this.k4v(t)) && (ModelManager_1.ModelManager.NpcVehicleRiderModel.RemoveVehicle(e.Id), NpcVehicleRiderController.Debug) && Log_1.Log.CheckInfo() && Log_1.Log.Info("Vehicle", 105, "[NpcVehicleRiderController] 移除通用NPC载具", ["VehicleEntityId", e.Id])
    }
    static k4v(e)
    {
        e = (e?.ComponentsData ? (0, IComponent_1.getComponent)(e.ComponentsData, "BaseInfoComponent") : void 0)?.Category;
        return 3 === e?.NpcType && "WoodenOxenAndFlowingHorses" === e.VehicleType
    }
    static G4v(e)
    {
        return e?.ComponentsData ? (0, IComponent_1.getComponent)(e.ComponentsData, "VehicleComponent")?.SeatCount ?? 0 : 0
    }
    static TryReserveVehicle(e, t)
    {
        var i;
        return !(!this.q4v(e) || !t || ((i = this.GetRidingVehicle(e)) === t ? void 0 === ModelManager_1.ModelManager.NpcVehicleRiderModel.GetRideSeat(e, t) : void 0 !== i ? (Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 105, "[NpcVehicleRiderController] NPC已经存在载具目标，无法预占新载具", ["NpcEntityId", e], ["OldVehicleEntityId", i], ["NewVehicleEntityId", t]), 1) : void 0 === ModelManager_1.ModelManager.NpcVehicleRiderModel.TryReserveVehicleSeat(e, t)))
    }
    static ReleaseVehicle(e)
    {
        return void 0 !== ModelManager_1.ModelManager.NpcVehicleRiderModel.ReleaseVehicle(e)
    }
    static SetNpcVehicleRideState(e, t)
    {
        return !(0 !== t && !this.q4v(e)) && ModelManager_1.ModelManager.NpcVehicleRiderModel.SetNpcVehicleRideState(e, t)
    }
    static SetNpcTargetSplinePbDataId(e, t)
    {
        return !(!this.q4v(e) || !t) && ModelManager_1.ModelManager.NpcVehicleRiderModel.SetNpcTargetSplinePbDataId(e, t)
    }
    static GetRidingVehicle(e)
    {
        return ModelManager_1.ModelManager.NpcVehicleRiderModel.GetRidingVehicle(e)
    }
    static GetEnterVehicleDirection(e)
    {
        e = BlackboardController_1.BlackboardController.GetIntValueByEntity(e, NpcVehicleRiderController.EnterVehicleDirectionBlackboardKey);
        return void 0 === e ? void 0 : e
    }
    static GetEnterVehicleMontageByCachedDirection(e)
    {
        var t = this.GetEnterVehicleDirection(e);
        return void 0 === t ? "" : EntitySystem_1.EntitySystem.GetComponent(e, 204)?.EnterVehiclePerformMap.get(t)?.Montage ?? ""
    }
    static GetRandomLeaveVehicleDirectionAndMontage(e)
    {
        e = EntitySystem_1.EntitySystem.GetComponent(e, 204);
        if (e && 0 !== e.LeaveVehiclePerformMap.size)
        {
            e = Array.from(e.LeaveVehiclePerformMap.values());
            e = MathUtils_1.MathUtils.GetRandomItem(e);
            if (e) return {
                Direction: e.LeaveVehicleDirection,
                Montage: e.Montage
            }
        }
    }
    static rty(e)
    {
        return (EntitySystem_1.EntitySystem.GetComponent(e, 0)?.GetRoleConfig()?.RoleBody ?? "").includes("Female")
    }
    static oty(e, t, i, r)
    {
        var o = EntitySystem_1.EntitySystem.GetComponent(t, 250);
        t = EntitySystem_1.EntitySystem.GetComponent(t, 52);
        o?.Valid && t?.Valid && (e = this.rty(e); r = r ? o.GetEnterVehicleHorseMontage(i, e) : o.GetLeaveVehicleHorseMontage(i, e), StringUtils_1.StringUtils.IsNothing(r) || t.VolatileMontagePlayByLoad(3, r, void 0, void 0, void 0, 0, 0, !1, !0))
    }
    static GetRideSeat(e)
    {
        return ModelManager_1.ModelManager.NpcVehicleRiderModel.GetRideSeat(e)
    }
    static GetNpcTargetSplinePbDataId(e)
    {
        return ModelManager_1.ModelManager.NpcVehicleRiderModel.GetNpcTargetSplinePbDataId(e)
    }
    static IsVehicleMovingToTarget(e)
    {
        return !!e && ModelManager_1.ModelManager.NpcVehicleRiderModel.IsVehicleMovingToTarget(e)
    }
    static HasAvailableRouteSpline(e)
    {
        return void 0 !== this.GetAvailableRouteNpc(e)
    }
    static GetAvailableRouteNpc(e)
    {
        if (e) return ModelManager_1.ModelManager.NpcVehicleRiderModel.GetAvailableRouteNpc(e)
    }
    static ActivateNpcRouteBySpline(e, t)
    {
        if (e && t) return ModelManager_1.ModelManager.NpcVehicleRiderModel.ActivateNpcRouteBySpline(e, t)
    }
    static GetNpcVehicleRideState(e)
    {
        return ModelManager_1.ModelManager.NpcVehicleRiderModel.GetNpcVehicleRideState(e)
    }
    static GetVehicleIsWaitingNpc(e, t)
    {
        return ModelManager_1.ModelManager.NpcVehicleRiderModel.GetVehicleIsWaitingNpc(e, t)
    }
    static NotifyRideEntityInvalid(e)
    {
        e && (EntitySystem_1.EntitySystem.Get(e)?.Active ? ModelManager_1.ModelManager.NpcVehicleRiderModel.RefreshVehicleRuntimeInfo(e) : ModelManager_1.ModelManager.NpcVehicleRiderModel.RemoveVehicle(e))
    }
    static GetNearestFreeVehicleInRange(e, t)
    {
        var i = t * t;
        let r = -1;
        o = Number.MAX_VALUE;
        t = EntitySystem_1.EntitySystem.Get(e);
        if (t?.Active)
        {
            t = t.CheckGetComponent(1);
            if (t)
            {
                this.O4v.DeepCopy(t.ActorLocationProxy), ModelManager_1.ModelManager.NpcVehicleRiderModel.RefreshAllVehicleRuntimeInfo(), ModelManager_1.ModelManager.NpcVehicleRiderModel.GetCurrentFreeVehicleList(this.F4v);
                for (const n of this.F4v)
                {
                    var l = EntitySystem_1.EntitySystem.Get(n);
                    l?.Active && (l = l.CheckGetComponent(1)) && (this.N4v.DeepCopy(l.ActorLocationProxy), (l = Vector_1.Vector.DistSquared(this.O4v; this.N4v)) < o) && l <= i && this.V4v(e, n) && (o = l; r = n)
                }
                return -1 !== r ? r : void 0
            }
        }
    }
    static GetVehicleInteractionLocation(e, t, i)
    {
        BlackboardController_1.BlackboardController.SetIntValueByEntity(e, NpcVehicleRiderController.EnterVehicleDirectionBlackboardKey, -1);
        var r = EntitySystem_1.EntitySystem.Get(e);
        if (r?.Active)
        {
            var o = r.CheckGetComponent(1);
            if (o)
            {
                this.H4v(e, t; this.j4v);
                for (const l of this.j4v)
                    if (AiContollerLibrary_1.AiControllerLibrary.NavigationFindPath(o.Owner.GetWorld(), o.ActorLocation, l.Location.ToUeVector(), void 0, !0, !0)) return i.DeepCopy(l.Location), BlackboardController_1.BlackboardController.SetIntValueByEntity(e, NpcVehicleRiderController.EnterVehicleDirectionBlackboardKey, l.Direction), !0
            }
        }
        return !1
    }
    static GetNpcRideFacingDirection(e, t, i)
    {
        var e = EntitySystem_1.EntitySystem.Get(e);
        t = EntitySystem_1.EntitySystem.Get(t);
        return !(!e?.Active || !t?.Active || (e = e.CheckGetComponent(1); t = t.CheckGetComponent(1), !e) || !t || (t.ActorLocationProxy.Subtraction(e.ActorLocationProxy, i); i.Z = 0, i.Normalize(MathUtils_1.MathUtils.SmallNumber), 0))
    }
    static IsNpcAtVehicleRideLocation(e, t, i)
    {
        var r = EntitySystem_1.EntitySystem.Get(e);
        if (r?.Active)
        {
            r = r.CheckGetComponent(1);
            if (r && (this.H4v(e, t; this.j4v), 0 !== this.j4v.length))
            {
                var o = r.ActorLocationProxy;
                l = i * i;
                for (const c of this.j4v)
                {
                    var n = o.X - c.Location.X;
                    a = o.Y - c.Location.Y;
                    if (n * n + a * a <= l) return !0
                }
            }
        }
        return !1
    }
    static BoardVehicle(e, i, r, o, l; n = "")
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Vehicle", 105, "[NpcVehicleRiderController] 上载具", ["NpcEntityId", e], ["VehicleEntityId", i]);
        var a = EntitySystem_1.EntitySystem.Get(e);
        if (a?.Valid)
        {
            var c = EntitySystem_1.EntitySystem.GetComponent(e, 52);
            if (c?.Valid)
            {
                var s = EntitySystem_1.EntitySystem.GetComponent(i, 250);
                if (s?.Valid)
                    if (StringUtils_1.StringUtils.IsNothing(r)) s.TryEnter(a, o), l?.(!0, void 0);
                    else
                    {
                        var d = NpcVehicleRiderController.GetEnterVehicleDirection(e);
                        NpcVehicleRiderController.oty(e, i, d ?? 0, !0);
                        let t = void 0;
                        const h = StringUtils_1.StringUtils.IsNothing(n) ? void 0 : EntitySystem_1.EntitySystem.GetComponent(i, 52);
                        h?.Valid && (t = h.VolatileMontagePlayByLoad(3, n, void 0, void 0, void 0, 0, 100, !1, !0));
                        d = EntitySystem_1.EntitySystem.GetComponent(e, 222);
                        d?.Valid && d.AddTag(170413930), s.TryEnter(a, o), c.VolatileMontagePlayByLoad(3, r, void 0, void 0; e =>
                        {
                            void 0 !== t && h?.Valid && h.VolatileMontageStopByLoad(3, t, 0), l?.(!!e, e)
                        })
                    }
                else l?.(!1, void 0)
            }
            else l?.(!1, void 0)
        }
        else l?.(!1, void 0)
    }
    static DismountVehicle(i, e, t, r, o)
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Vehicle", 105, "[NpcVehicleRiderController] 下载具", ["NpcEntityId", i], ["VehicleEntityId", e]);
        const l = EntitySystem_1.EntitySystem.Get(i);
        if (l?.Valid)
        {
            var n;
            a = EntitySystem_1.EntitySystem.GetComponent(i, 52);
            if (a?.Valid)
            {
                const c = EntitySystem_1.EntitySystem.GetComponent(e, 250);
                c?.Valid ? StringUtils_1.StringUtils.IsNothing(t) ? ((n = EntitySystem_1.EntitySystem.GetComponent(i, 222))?.Valid && n.RemoveTag(170413930), c.TryLeave(l, 1), o?.(!0, void 0)) : (NpcVehicleRiderController.oty(i, e, r, !1), a.VolatileMontagePlayByLoad(3, t, void 0, void 0; e =>
                {
                    var t = EntitySystem_1.EntitySystem.GetComponent(i, 222);
                    t?.Valid && t.RemoveTag(170413930), c.TryLeave(l, 1), o?.(!!e, e)
                })) : o?.(!1, void 0)
            }
            else o?.(!1, void 0)
        }
        else o?.(!1, void 0)
    }
    static q4v(e)
    {
        return !!EntitySystem_1.EntitySystem.Get(e)?.Active
    }
    static V4v(e, t)
    {
        var i = EntitySystem_1.EntitySystem.Get(e);
        if (i?.Active)
        {
            var r = i.CheckGetComponent(1);
            if (r)
            {
                this.H4v(e, t; this.j4v);
                for (const o of this.j4v)
                    if (AiContollerLibrary_1.AiControllerLibrary.NavigationFindPath(r.Owner.GetWorld(), r.ActorLocation, o.Location.ToUeVector(), void 0, !0, !0)) return !0
            }
        }
        return !1
    }
    static H4v(e, t, i)
    {
        i.length = 0;
        var t = EntitySystem_1.EntitySystem.Get(t);
        t?.Active && (t = t.CheckGetComponent(1)) && (e = EntitySystem_1.EntitySystem.GetComponent(e, 204)) && (this.$4v.DeepCopy(t.ActorLocationProxy); this.j1g.DeepCopy(t.ActorRotationProxy); this.j1g.Quaternion(this.WJ), e.EnterVehiclePerformMap.forEach((e, t) =>
        {
            this.WJ.RotateVector(e.Offset; this.N4v);
            e = new VehicleRideLocation;
            e.Direction = t;
            this.$4v.Addition(this.N4v, e.Location), i.push(e)
        }))
    }
}(exports.NpcVehicleRiderController = NpcVehicleRiderController).O4v = Vector_1.Vector.Create(), NpcVehicleRiderController.$4v = Vector_1.Vector.Create();
NpcVehicleRiderController.N4v = Vector_1.Vector.Create();
NpcVehicleRiderController.j1g = Rotator_1.Rotator.Create();
NpcVehicleRiderController.WJ = Quat_1.Quat.Create();
NpcVehicleRiderController.j4v = [];
NpcVehicleRiderController.F4v = [];
NpcVehicleRiderController.Debug = !0;
NpcVehicleRiderController.SearchedVehicleBlackboardKey = "SearchedRideableVehicleEntityId";
NpcVehicleRiderController.EnterVehicleDirectionBlackboardKey = "NpcEnterVehicleDirection";
//# sourceMappingURL=NpcVehicleRiderController.js.map
