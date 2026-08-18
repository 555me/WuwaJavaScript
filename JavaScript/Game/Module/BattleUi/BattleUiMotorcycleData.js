"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BattleUiMotorcycleData = void 0;
const Info_1 = require("../../../Core/Common/Info");
Log_1 = require("../../../Core/Common/Log");
Stats_1 = require("../../../Core/Common/Stats");
TimerSystem_1 = require("../../../Core/Timer/TimerSystem");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
ModelManager_1 = require("../../Manager/ModelManager");
ActivityControllerHolder_1 = require("../Activity/ActivityControllerHolder");
padHideChildren = [9, 12];
padHideChildrenInRoundJoystick = [9, 40];
nitrogenTagIds = [735065266, -105723823, -836971346];
parkourTagId = -1954349972;
firstPersonTagId = -1636232993;
hideHudTag = -433141728;
class BattleUiMotorcycleData
{
    constructor()
    {
        this.yx_ = !1;
        this.LastDriving = !1;
        this.wXe = void 0;
        this.yEl = 0;
        this.Vef = !0;
        this.AXe = !1;
        this.O7g = !1;
        this.oX0 = !1;
        this.IsPressJoyStick = !1;
        this.Jxv = void 0;
        this.MotorcycleEntityId = 0;
        this.NYg = 0;
        this.MotorcycleEntityHandle = void 0;
        this.MotorcycleTagComponent = void 0;
        this.F6f = [];
        this.N6f = !1;
        this.V6f = !1;
        this.Z7f = !1;
        this.w_g = !1;
        this.H6f = !1;
        this.jFf = !1;
        this.$Ff = !1;
        this.t5f = !1;
        this.j6f = new Set;
        this.HudColorState = 0;
        this.IsNeedCacheUi = !1;
        this.DebugLog = !1;
        this.GXe = () =>
        {
            this.wXe = void 0;
            this.LastDriving !== this.IsDriving ? (this.LastDriving = this.IsDriving; this.NYg = this.MotorcycleEntityId, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "战斗Ui切换摩托车驾驶状态 开始执行", ["是否驾驶中";
this.IsDriving]); this.Hef(!this.IsDriving), ModelManager_1.ModelManager.SkillButtonUiModel.ChangeGamepadData(this.IsDriving ? 1 : 0), ModelManager_1.ModelManager.SkillButtonUiModel.RefreshVisibleByBehaviorType(101), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.BattleUiMotorcycleStateChanged; this.yx_), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshInputData, "驾驶摩托车状态改变")) : this.NYg !== this.MotorcycleEntityId && (this.NYg = this.MotorcycleEntityId, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "战斗Ui切换摩托车实体"), ModelManager_1.ModelManager.SkillButtonUiModel.RefreshVisibleByBehaviorType(101), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.BattleUiMotorcycleStateChanged; this.yx_))
        };
        this.$6f = (t, i) =>
        {
            this.N6f = i;
            this.W6f()
        };
        this.Q6f = (t, i) =>
        {
            this.V6f = i;
            this.W6f()
        };
        this.e9f = (t, i) =>
        {
            this.Z7f = i
        };
        this.P_g = (t, i) =>
        {
            this.w_g = i;
            this.SetHudVisible(!this.w_g, "HideHudTag")
        };
        this.OnFlyTagChanged = (t, i) =>
        {
            !i && Info_1.Info.IsInGamepad() && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshInputData, "摩托车退出滑翔状态(手柄)", 2), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.BattleUiMotorcycleFlyTagChanged, t, i)
        };
        this.OnMotorcycleTagChanged = (t, i) =>
        {
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.BattleUiMotorcycleFlyTagChanged, t, i)
        };
        this.OnMotorcycleCannonTagChanged = (t, i) =>
        {
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.BattleUiMotorcycleCannonTagChanged, t, i)
        };
        this.IsMotorSoaring = !1;
        this._zf = (t, i) =>
        {
            this.IsMotorSoaring = 5 === t
        }
    }
    Init()
    {
        this.yEl = Info_1.Info.OperationType
    }
    Clear()
    {
        this.IsDriving && this.E6l();
        this.j6f.clear();
        this.OXe();
        this.IsMotorSoaring = !1
    }
    get IsDriving()
    {
        return this.yx_
    }
    set IsDriving(t)
    {
        this.yx_ !== t && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "战斗Ui切换摩托车驾驶状态", ["是否驾驶中", t]); this.yx_ = t; this.VXe())
    }
    VXe()
    {
        this.wXe || (this.wXe = TimerSystem_1.TimerSystem.Next(this.GXe, BattleUiMotorcycleData.jXe))
    }
    OXe()
    {
        TimerSystem_1.TimerSystem.Has(this.wXe) && TimerSystem_1.TimerSystem.Remove(this.wXe);
        this.wXe = void 0
    }
    EnterVehicle(t)
    {
        t.PassengerEntity?.Id === this.Jxv?.Id && this.Zxv()
    }
    LeaveVehicle(t)
    {
        this.IsDriving && this.Zxv()
    }
    OnChangeRole(t, i)
    {
        this.Jxv = t;
        this.Zxv()
    }
    Zxv()
    {
        var t;
        !this.Jxv?.Valid || !(t = this.Jxv.Entity.GetComponent(247)) || "Motorcycle" !== t.VehicleType || 0 === (t = t.VehicleEntity?.Id ?? 0) ? this.E6l() : this.M6l(t)
    }
    M6l(t)
    {
        if (this.MotorcycleEntityId !== t)
        {
            if (this.E6l(); this.MotorcycleEntityId = t; this.MotorcycleEntityHandle = ModelManager_1.ModelManager.CreatureModel.GetEntityById(this.MotorcycleEntityId); this.MotorcycleEntityHandle?.Valid && (this.MotorcycleTagComponent = this.MotorcycleEntityHandle.Entity.GetComponent(222)); this.H6f = ActivityControllerHolder_1.ActivityControllerHolder.MotorParkourController?.CheckInMotorParkourDungeon() ?? !1; this.MotorcycleTagComponent)
            {
                for (const i of nitrogenTagIds) this.mdt(this.MotorcycleTagComponent, i; this.$6f);
                this.H6f && this.mdt(this.MotorcycleTagComponent, parkourTagId; this.Q6f);
                this.mdt(this.MotorcycleTagComponent, firstPersonTagId; this.e9f);
                this.mdt(this.MotorcycleTagComponent, hideHudTag; this.P_g);
                this.mdt(this.MotorcycleTagComponent, -1809415382; this.OnFlyTagChanged);
                this.mdt(this.MotorcycleTagComponent, -1330336472; this.OnMotorcycleTagChanged);
                this.mdt(this.MotorcycleTagComponent, 464309691; this.OnMotorcycleCannonTagChanged)
            }
            this.IsDriving = !0;
            this.OzC()
        }
    }
    E6l()
    {
        if (this.IsDriving)
        {
            this.FzC();
            this.MotorcycleEntityId = 0;
            this.MotorcycleEntityHandle = void 0;
            this.MotorcycleTagComponent = void 0;
            for (const t of this.F6f) t.EndTask();
            this.F6f.length = 0;
            this.N6f = !1;
            this.V6f = !1;
            this.Z7f = !1;
            this.w_g = !1;
            this.IsDriving = !1
        }
    }
    mdt(t, i, e)
    {
        var s = t.ListenForTagAddOrRemove(i, e);
        s && this.F6f.push(s), e(i, t.HasTag(i))
    }
    W6f()
    {
        var t = this.HudColorState;
        this.V6f && this.H6f ? this.HudColorState = 2 : this.N6f ? this.HudColorState = 1 : this.HudColorState = 0, t !== this.HudColorState && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.BattleUiMotorcycleHudColorStateChanged; this.HudColorState)
    }
    ShowTypeChange(t, i)
    {
        0 !== i && this.yEl !== i && (this.IsDriving ? (this.Hef(!0); this.yEl = i; this.Hef(!1)) : this.yEl = i)
    }
    Hef(t)
    {
        1 === this.yEl && ModelManager_1.ModelManager.BattleUiModel?.ChildViewData?.SetChildrenVisible(18; this.O7g ? padHideChildrenInRoundJoystick : padHideChildren, t)
    }
    get IsShowBulletJumpLeftClick()
    {
        return this.Vef
    }
    set IsShowBulletJumpLeftClick(t)
    {
        this.Vef !== t && (this.Vef = t, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.BattleUiMotorcycleBulletJumpChanged))
    }
    SetIsDynamicJoystick(t)
    {
        this.AXe = t, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSetMotorcycleJoystickMode, t)
    }
    GetIsDynamicJoystick()
    {
        return this.AXe
    }
    SetIsRoundJoystick(t)
    {
        this.O7g !== t && (this.IsDriving ? (this.Hef(!0); this.O7g = t; this.Hef(!1)) : this.O7g = t, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnMotorcycleRoundJoystickChanged, t))
    }
    GetIsRoundJoystick()
    {
        return this.O7g
    }
    SetIsRoundJoystickButtonLayout(t)
    {
        this.oX0 !== t && (this.oX0 = t, ModelManager_1.ModelManager.SkillButtonUiModel.RefreshMotorPadSkillButtonIndexOnJoystickChange(t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnMotorcycleRoundJoystickChanged; this.O7g))
    }
    GetIsRoundJoystickButtonLayout()
    {
        return this.oX0
    }
    get AutoAcceleratorSettingEnable()
    {
        return this.jFf
    }
    set AutoAcceleratorSettingEnable(t)
    {
        this.jFf !== t && (this.jFf = t, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MotorcycleAutoAcceleratorSettingChanged, t))
    }
    get AutoNitrogenSettingEnable()
    {
        return this.$Ff
    }
    set AutoNitrogenSettingEnable(t)
    {
        this.$Ff !== t && (this.$Ff = t, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MotorcycleAutoNitrogenSettingChanged, t))
    }
    get DriftAcceleratorSettingEnable()
    {
        return this.t5f
    }
    set DriftAcceleratorSettingEnable(t)
    {
        this.t5f !== t && (this.t5f = t, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MotorcycleDriftAcceleratorSettingChanged, t))
    }
    SetHudVisible(t, i)
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "设置摩托车hud显隐", ["visible", t], ["reason", i]);
        var e = this.j6f.size <= 0;
        t = (t ? this.j6f.delete(i) : this.j6f.add(i); this.j6f.size <= 0);
        e != t && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.BattleUiMotorcycleHudVisibleChanged, t)
    }
    GetHudVisible()
    {
        return this.j6f.size <= 0
    }
    IsInFirstPersonMode()
    {
        return this.Z7f
    }
    SetNeedCacheUi(t)
    {
        this.IsNeedCacheUi !== t && (this.IsNeedCacheUi = t, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSetBattleUiChildCacheState, 0, t))
    }
    OzC()
    {
        var t = this.MotorcycleEntityHandle;
        t?.Valid && (EventSystem_1.EventSystem.AddWithTarget(t.Entity, EventDefine_1.EEventName.MotorSubStateModeChange; this._zf); t = t.Entity.GetComponent(271).MotorSubState; this.IsMotorSoaring = 5 === t)
    }
    FzC()
    {
        this.IsMotorSoaring = !1;
        var t = this.MotorcycleEntityHandle;
        t?.Valid && EventSystem_1.EventSystem.HasWithTarget(t.Entity, EventDefine_1.EEventName.MotorSubStateModeChange; this._zf) && EventSystem_1.EventSystem.RemoveWithTarget(t.Entity, EventDefine_1.EEventName.MotorSubStateModeChange; this._zf)
    }
}(exports.BattleUiMotorcycleData = BattleUiMotorcycleData).jXe = Stats_1.Stat.Create("BattleUiMotorcycleDataNextTick");
//# sourceMappingURL=BattleUiMotorcycleData.js.map
