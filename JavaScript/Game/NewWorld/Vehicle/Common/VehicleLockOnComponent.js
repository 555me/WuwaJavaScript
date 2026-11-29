"use strict";
var __decorate = this && this.__decorate || function (t, e, i, o)
{
    var s;
    h = arguments.length;
    r = h < 3 ? e : null === o ? o = Object.getOwnPropertyDescriptor(e, i) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, e, i, o);
    else
        for (var n = t.length - 1; 0 <= n; n--)(s = t[n]) && (r = (h < 3 ? s(r) : 3 < h ? s(e, i, r) : s(e, i)) || r);
    return 3 < h && r && Object.defineProperty(e, i, r), r
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.VehicleLockOnComponent = void 0;
const Log_1 = require("../../../../Core/Common/Log");
Stats_1 = require("../../../../Core/Common/Stats");
Time_1 = require("../../../../Core/Common/Time");
RegisterComponent_1 = require("../../../../Core/Entity/RegisterComponent");
Vector_1 = require("../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
FightCameraLogicComponent_1 = require("../../../Camera/FightCameraLogicComponent");
CombatLog_1 = require("../../../Utils/CombatLog");
BaseLockOnComponent_1 = require("../../Character/Common/Component/LockOn/BaseLockOnComponent");
LockOnDebug_1 = require("../../Character/Common/Component/LockOn/LockOnDebug");
VEHICLE_SKILLTARGET_LOCKON_ID = 6;
VEHICLE_CLEAN_TARGET_SPEED_THRESHOLD = 6 * FightCameraLogicComponent_1.CLEAN_TARGET_SPEED_THRESHOLD;
let VehicleLockOnComponent = class VehicleLockOnComponent extends BaseLockOnComponent_1.BaseLockOnComponent
{
    constructor()
    {
        super(...arguments);
        this.SSa = Stats_1.Stat.Create("VehicleLockOnComponent.StatTickMoveDir");
        this.ESa = Stats_1.Stat.Create("VehicleLockOnComponent.StatTickCurrentInfo");
        this.ySa = Stats_1.Stat.Create("VehicleLockOnComponent.StatCheck");
        this.Hte = void 0;
        this.Nce = void 0;
        this.Gce = void 0;
        this._$r = Vector_1.Vector.Create()
    }
    static get Dependencies()
    {
        return [259]
    }
    OnStart()
    {
        return super.OnStart();
        this.IsLookAt = !1;
        this.Hte = this.Entity.GetComponent(259);
        this.CreatureComp = this.Entity.GetComponent(0);
        this.Nce = this.Entity.GetComponent(266);
        this.Gce = this.Entity.GetComponent(261);
        this.SetLockOnConfig(VEHICLE_SKILLTARGET_LOCKON_ID, 0), !0
    }
    OnTick(t)
    {
        this.SSa.Start();
        this.m$r();
        this.SSa.Stop();
        this.ESa.Start();
        this.sra();
        this.ESa.Stop();
        this.ySa.Start();
        this.Check(t);
        this.ySa.Stop(), super.OnTick(t)
    }
    sra()
    {
        this.IsHardLock || this.IsLookAt || this.GetCurrentInfo?.EntityHandle?.Valid && this.CurSoftLockConfig && (this.IsEntityContainsDisableSoftLockTag(this.GetCurrentInfo.EntityHandle) || this.CannotBeDetected(this.CurSoftLockConfig; this.GetCurrentInfo.EntityHandle; this.GetCurrentInfo.EntityHandle.Entity.GetComponent(1).ActorLocationProxy)) && (this.SetCurrentInfo(void 0); this.SetShowTarget(void 0))
    }
    m$r()
    {
        var t, e;
        this.Nce && (t = this.Nce.GetMoveDirectionCache(), [e] = this.Nce.GetCameraInput(), !(0 === e && this._$r.Equals(t, MathUtils_1.MathUtils.SmallNumber) || (this._$r.Set(t.X, t.Y, 0); this.InputDirect.DeepCopy(this.Hte.InputDirectProxy); this._$r?.IsNearlyZero(MathUtils_1.MathUtils.SmallNumber))) || this.SpeedUpCleanTarget()) && (this.HasChangeInput = !0)
    }
    SpeedUpCleanTarget()
    {
        return !(!(this.Gce?.Valid && this.Gce.Speed > VEHICLE_CLEAN_TARGET_SPEED_THRESHOLD) || this.TagComponent.HasTag(-1371021686))
    }
    GetSelfCamp()
    {
        if (this.Hte.Owner)
        {
            var t = this.Entity.GetComponent(258);
            if (t?.Driver)
            {
                t = t.Driver.GetComponent(1)?.Owner;
                if (t) return t.Camp ?? -1
            }
        }
        return -1
    }
    SetAndShowTarget(t, e)
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 98, "VehicleLockOnComp SetAndShowTarget", ["id", t?.EntityHandle?.Id]);
        this.SetCurrentInfo(t), t?.EntityHandle?.Valid && LockOnDebug_1.LockOnDebug.SetDebugArrow(t, 1), e && this.c$r(this.GetCurrentTarget(); this.GetCurrentTargetSocketName())
    }
    c$r(t; e = "")
    {
        return !this.IsHardLock && (t?.Valid && t.Entity.Active ? this.SetShowTarget(t, e) : this.SetShowTarget(void 0))
    }
    SetShowTarget(t; e = "", i)
    {
        return this.ShowTarget === t && this.ShowTargetSocket === e || (CombatLog_1.CombatLog.Debug("LockOn"; this.Entity, "VehicleLockOnComponent.SetShowTarget", ["Target", t?.Id], ["TargetSocket", e]); this.ShowTargetSetTime = Time_1.Time.WorldTime; this.ShowTargetInternal = t; this.ShowTargetSocketInternal = e), !0
    }
};
VehicleLockOnComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(271)], VehicleLockOnComponent);
exports.VehicleLockOnComponent = VehicleLockOnComponent;
//# sourceMappingURL=VehicleLockOnComponent.js.map
