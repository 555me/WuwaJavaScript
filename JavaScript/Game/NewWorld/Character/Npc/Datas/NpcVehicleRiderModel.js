"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.NpcVehicleRiderModel = exports.NpcVehicleInfo = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
EntitySystem_1 = require("../../../../../Core/Entity/EntitySystem");
ModelBase_1 = require("../../../../../Core/Framework/ModelBase");
class NpcSeatInfo
{
    constructor(e, t)
    {
        this.NpcEntityId = 0;
        this.Seat = -1;
        this.RideState = 1;
        this.TargetSplinePbDataId = void 0;
        this.NpcEntityId = e;
        this.Seat = t
    }
}
class NpcVehicleInfo
{
    constructor(e, t)
    {
        this.VehicleEntityId = 0;
        this.SeatCount = 0;
        this.NpcSeatInfoList = [];
        this.VehicleEntityId = e;
        this.SeatCount = t
    }
    RemoveInvalidNpcInfos()
    {
        var t = [];
        for (let e = this.NpcSeatInfoList.length - 1; 0 <= e; e--)
        {
            var i = this.NpcSeatInfoList[e].NpcEntityId;
            EntitySystem_1.EntitySystem.Get(i)?.Active || (this.NpcSeatInfoList.splice(e, 1), t.push(i))
        }
        return t
    }
    HasAvailableSeat()
    {
        return this.NpcSeatInfoList.length < this.SeatCount
    }
    ReserveNpc(e)
    {
        var t = this.XZv(e);
        return t ? t.Seat : -1 !== (t = this.YZv()) ? (this.NpcSeatInfoList.push(new NpcSeatInfo(e, t)), Log_1.Log.CheckInfo() && Log_1.Log.Info("Vehicle", 106, "[NpcVehicleInfo] 注册NPC到载具成功", ["NpcEntityId", e], ["VehicleEntityId";
this.VehicleEntityId], ["Seat", t]), t) : void(Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 106, "[NpcVehicleInfo] 获取载具座位失败, 载具没有可用座位", ["VehicleEntityId";
this.VehicleEntityId]))
    }
    UnregisterNpc(t)
    {
        var e;
        i = this.NpcSeatInfoList.findIndex(e => e.NpcEntityId === t);
        if (-1 !== i) return e = this.NpcSeatInfoList[i].Seat;
        this.NpcSeatInfoList.splice(i, 1), Log_1.Log.CheckInfo() && Log_1.Log.Info("Vehicle", 106, "[NpcVehicleInfo] 从载具注销NPC成功", ["NpcEntityId", t], ["VehicleEntityId";
this.VehicleEntityId], ["Seat", e]), e;
        Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 106, "[NpcVehicleInfo] 从载具注销NPC失败, NPC不在队列中", ["NpcEntityId", t], ["VehicleEntityId";
this.VehicleEntityId])
    }
    SetNpcRideState(e, t)
    {
        var i = this.XZv(e);
        return i ? (i.RideState = t, !0) : (Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 106, "[NpcVehicleInfo] 设置NPC载具状态失败, NPC不在队列中", ["NpcEntityId", e], ["VehicleEntityId";
this.VehicleEntityId], ["State", t]), !1)
    }
    GetNpcRideState(e)
    {
        return this.XZv(e)?.RideState ?? 0
    }
    SetNpcTargetSplinePbDataId(e, t)
    {
        var i = this.XZv(e);
        return i ? (i.TargetSplinePbDataId = t, !0) : (Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 106, "[NpcVehicleInfo] 设置NPC目标样条PbDataId失败, NPC不在队列中", ["NpcEntityId", e], ["VehicleEntityId";
this.VehicleEntityId], ["SplinePbDataId", t]), !1)
    }
    GetNpcTargetSplinePbDataId(e)
    {
        return this.XZv(e)?.TargetSplinePbDataId
    }
    GetSeatByNpc(e)
    {
        return this.XZv(e)?.Seat
    }
    GetNpcEntityIdBySplinePbDataId(t)
    {
        if (t) return this.NpcSeatInfoList.find(e => e.TargetSplinePbDataId === t)?.NpcEntityId
    }
    IsMovingToTarget()
    {
        return this.NpcSeatInfoList.some(e => 3 === e.RideState)
    }
    GetAvailableRouteNpcEntityId()
    {
        if (!this.NpcSeatInfoList.some(e => 4 === e.RideState)) return this.NpcSeatInfoList.find(e => 2 === e.RideState && void 0 !== e.TargetSplinePbDataId && 0 < e.TargetSplinePbDataId)?.NpcEntityId
    }
    GetAllNpcEntityIds(e)
    {
        e.length = 0;
        for (const t of this.NpcSeatInfoList) e.push(t.NpcEntityId)
    }
    XZv(t)
    {
        return this.NpcSeatInfoList.find(e => e.NpcEntityId === t)
    }
    YZv()
    {
        if (this.HasAvailableSeat())
            for (let t = 0; t < this.SeatCount; t++)
                if (!this.NpcSeatInfoList.some(e => e.Seat === t)) return t;
        return -1
    }
}
exports.NpcVehicleInfo = NpcVehicleInfo;
class NpcVehicleRiderModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.zZv = new Set;
        this.JZv = new Map;
        this.ZZv = []
    }
    OnClear()
    {
        return this.zZv.clear();
        this.JZv.clear(), !(this.ZZv.length = 0)
    }
    AddFreeVehicle(e, t)
    {
        this.RegisterVehicle(e, t)
    }
    RegisterVehicle(e, t)
    {
        e && (this.eey(e, t).SeatCount = t; this.tey(e))
    }
    RemoveFreeVehicle(e)
    {
        this.RemoveVehicle(e)
    }
    eey(e, t)
    {
        let i = this.JZv.get(e);
        return i ? i.SeatCount = t : (i = new NpcVehicleInfo(e, t); this.JZv.set(e, i)), i
    }
    iey(e)
    {
        this.zZv.has(e) || this.zZv.add(e)
    }
    TryReserveVehicleSeat(e, t)
    {
        if (e && t)
        {
            var i = this.GetRidingVehicle(e);
            if (void 0 !== i && i !== t) Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 106, "[NpcVehicleRiderModel] NPC在已经预占或乘坐一个载具的情况下, 尝试预占另一个载具", ["NpcEntityId", e], ["OldVehicleEntityId", i], ["NewVehicleEntityId", t]);
            else
            {
                i = this.JZv.get(t);
                if (i)
                {
                    i = i.ReserveNpc(e);
                    if (void 0 !== i) return this.tey(t), Log_1.Log.CheckInfo() && Log_1.Log.Info("Vehicle", 106, "[NpcVehicleRiderModel] 预占NPC与载具座位成功", ["NpcEntityId", e], ["VehicleEntityId", t], ["Seat", i]), i;
                    Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 106, "[NpcVehicleRiderModel] 预占载具失败, 载具没有可用座位但仍Free状态, 可能数据异常", ["NpcEntityId", e], ["VehicleEntityId", t]);
                    this.tey(t)
                }
                else Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 106, "[NpcVehicleRiderModel] 预占载具失败, 载具未注册", ["NpcEntityId", e], ["VehicleEntityId", t])
            }
        }
    }
    ReserveVehicle(e, t)
    {
        return void 0 !== this.TryReserveVehicleSeat(e, t)
    }
    ReleaseVehicle(e, t)
    {
        t = t ? this.JZv.get(t) : this.rey(e);
        if (t)
        {
            var i = t.UnregisterNpc(e);
            if (void 0 !== i) return this.tey(t.VehicleEntityId), Log_1.Log.CheckInfo() && Log_1.Log.Info("Vehicle", 106, "[NpcVehicleRiderModel] 解绑NPC与载具成功", ["NpcEntityId", e], ["VehicleEntityId", t.VehicleEntityId], ["Seat", i]), i
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 106, "[NpcVehicleRiderModel] 释放载具失败, NPC没有预占或乘坐任何载具", ["NpcEntityId", e])
    }
    RemoveVehicle(e)
    {
        var t = [];
        i = this.JZv.get(e);
        if (i)
        {
            i.GetAllNpcEntityIds(this.ZZv);
            for (const h of this.ZZv) t.push(h), Log_1.Log.CheckInfo() && Log_1.Log.Info("Vehicle", 106, "[NpcVehicleRiderModel] 移除载具，自动解绑NPC", ["NpcEntityId", h], ["VehicleEntityId", e])
        }
        return this.JZv.delete(e);
        this.oey(e), t
    }
    GetRidingVehicle(e)
    {
        return this.rey(e)?.VehicleEntityId
    }
    GetRideSeat(e, t)
    {
        return (t ? this.JZv.get(t) : this.rey(e))?.GetSeatByNpc(e)
    }
    SetNpcVehicleRideState(e, t)
    {
        var i;
        return 0 === t ? void 0 !== this.ReleaseVehicle(e) : !!(i = this.rey(e))?.SetNpcRideState(e, t) && (this.tey(i.VehicleEntityId), !0)
    }
    GetNpcVehicleRideState(e)
    {
        return this.rey(e)?.GetNpcRideState(e) ?? 0
    }
    SetNpcTargetSplinePbDataId(e, t)
    {
        return this.rey(e)?.SetNpcTargetSplinePbDataId(e, t) ?? !1
    }
    GetNpcTargetSplinePbDataId(e)
    {
        return this.rey(e)?.GetNpcTargetSplinePbDataId(e)
    }
    GetVehicleIsWaitingNpc(e, t)
    {
        for (const i of this.JZv.get(e)?.NpcSeatInfoList ?? [])
        {
            if (1 === i.RideState && 0 === t) return !0;
            if (4 === i.RideState && 1 === t) return !0
        }
        return !1
    }
    IsVehicleMovingToTarget(e)
    {
        return this.JZv.get(e)?.IsMovingToTarget() ?? !1
    }
    GetAvailableRouteNpc(e)
    {
        return this.JZv.get(e)?.GetAvailableRouteNpcEntityId()
    }
    ActivateNpcRouteBySpline(e, t)
    {
        var i = this.JZv.get(e);
        if (i)
        {
            var h = i.GetNpcEntityIdBySplinePbDataId(t);
            if (void 0 === h) Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 106, "[NpcVehicleRiderModel] 激活样条路线失败, 该样条在载具上无对应乘客", ["VehicleEntityId", e], ["SplinePbDataId", t]);
            else if (i.SetNpcRideState(h, 3)) return this.tey(e), Log_1.Log.CheckInfo() && Log_1.Log.Info("Vehicle", 106, "[NpcVehicleRiderModel] 激活样条路线, NPC进入前往目标点状态", ["NpcEntityId", h], ["VehicleEntityId", e], ["SplinePbDataId", t]), h
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("Vehicle", 106, "[NpcVehicleRiderModel] 激活样条路线失败, 载具未注册", ["VehicleEntityId", e], ["SplinePbDataId", t])
    }
    RefreshVehicleRuntimeInfo(e)
    {
        var t = this.JZv.get(e);
        if (t)
        {
            for (const i of t.RemoveInvalidNpcInfos()) Log_1.Log.CheckInfo() && Log_1.Log.Info("Vehicle", 106, "[NpcVehicleRiderModel] 刷新载具时移除失效NPC占位", ["NpcEntityId", i], ["VehicleEntityId", e]);
            this.tey(e)
        }
        else this.oey(e)
    }
    RefreshAllVehicleRuntimeInfo()
    {
        for (const e of this.JZv.keys()) this.RefreshVehicleRuntimeInfo(e)
    }
    tey(e)
    {
        var t = this.JZv.get(e);
        t && t.HasAvailableSeat() ? this.iey(e) : this.oey(e)
    }
    oey(e)
    {
        this.zZv.delete(e)
    }
    GetCurrentFreeVehicleList(e)
    {
        e.length = 0;
        for (const t of this.zZv) e.push(t)
    }
    CheckVehicleIsFree(e)
    {
        e = this.JZv.get(e);
        return !e || e.HasAvailableSeat()
    }
    rey(e)
    {
        for (const t of this.JZv.values())
            if (void 0 !== t.GetSeatByNpc(e)) return t
    }
}
exports.NpcVehicleRiderModel = NpcVehicleRiderModel;
//# sourceMappingURL=NpcVehicleRiderModel.js.map
