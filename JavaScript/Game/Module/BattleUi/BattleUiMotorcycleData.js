"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BattleUiMotorcycleData = void 0;
const Info_1 = require("../../../Core/Common/Info"),
    Log_1 = require("../../../Core/Common/Log"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    ActivityControllerHolder_1 = require("../Activity/ActivityControllerHolder"),
    padHideChildren = [9, 12],
    padHideChildrenInRoundJoystick = [9, 39],
    nitrogenTagIds = [735065266, -105723823],
    parkourTagId = -1954349972,
    firstPersonTagId = -1636232993,
    hideHudTag = -433141728;
class BattleUiMotorcycleData {
    constructor() {
        this.yx_ = !1, this.yEl = 0, this.Vef = !0, this.AXe = !1, this.g8g = !1, this.IsPressJoyStick = !1, this.MotorcycleEntityId = 0, this.MotorcycleEntityHandle = void 0, this.MotorcycleTagComponent = void 0, this.G6f = [], this.F6f = !1, this.N6f = !1, this.J7f = !1, this.w_g = !1, this.V6f = !1, this.HFf = !1, this.jFf = !1, this.e5f = !1, this.H6f = new Set, this.HudColorState = 0, this.IsNeedCacheUi = !1, this.DebugLog = !1, this.j6f = (t, e) => {
            this.F6f = e, this.$6f()
        }, this.W6f = (t, e) => {
            this.N6f = e, this.$6f()
        }, this.Z7f = (t, e) => {
            this.J7f = e
        }, this.P_g = (t, e) => {
            this.w_g = e, this.SetHudVisible(!this.w_g, "HideHudTag")
        }
    }
    Init() {
        this.yEl = Info_1.Info.OperationType
    }
    Clear() {
        this.IsDriving && this.LeaveVehicle(), this.H6f.clear()
    }
    get IsDriving() {
        return this.yx_
    }
    set IsDriving(t) {
        this.yx_ !== t && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "战斗Ui切换摩托车驾驶状态", ["是否驾驶中", t]), this.yx_ = t, this.Hef(!t), ModelManager_1.ModelManager.SkillButtonUiModel.ChangeGamepadData(t ? 1 : 0), ModelManager_1.ModelManager.SkillButtonUiModel.RefreshVisibleByBehaviorType(101), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.BattleUiMotorcycleStateChanged, this.yx_), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshInputData, "驾驶摩托车状态改变"))
    }
    EnterVehicle(t) {
        if (this.MotorcycleEntityId = t.VehicleEntity?.Id ?? 0, this.MotorcycleEntityHandle = ModelManager_1.ModelManager.CreatureModel.GetEntityById(this.MotorcycleEntityId), this.MotorcycleEntityHandle?.Valid && (this.MotorcycleTagComponent = this.MotorcycleEntityHandle.Entity.GetComponent(217)), this.V6f = ActivityControllerHolder_1.ActivityControllerHolder.MotorParkourController?.CheckInMotorParkourDungeon() ?? !1, this.MotorcycleTagComponent) {
            for (const e of nitrogenTagIds) this.mdt(this.MotorcycleTagComponent, e, this.j6f);
            this.V6f && this.mdt(this.MotorcycleTagComponent, parkourTagId, this.W6f), this.mdt(this.MotorcycleTagComponent, firstPersonTagId, this.Z7f), this.mdt(this.MotorcycleTagComponent, hideHudTag, this.P_g)
        }
        this.IsDriving = !0
    }
    LeaveVehicle(t) {
        this.MotorcycleEntityId = 0, this.MotorcycleEntityHandle = void 0, this.MotorcycleTagComponent = void 0;
        for (const e of this.G6f) e.EndTask();
        this.G6f.length = 0, this.F6f = !1, this.N6f = !1, this.J7f = !1, this.w_g = !1, this.IsDriving = !1
    }
    mdt(t, e, i) {
        var s = t.ListenForTagAddOrRemove(e, i);
        s && this.G6f.push(s), i(e, t.HasTag(e))
    }
    $6f() {
        var t = this.HudColorState;
        this.N6f && this.V6f ? this.HudColorState = 2 : this.F6f ? this.HudColorState = 1 : this.HudColorState = 0, t !== this.HudColorState && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.BattleUiMotorcycleHudColorStateChanged, this.HudColorState)
    }
    ShowTypeChange(t, e) {
        0 !== e && this.yEl !== e && (this.IsDriving ? (this.Hef(!0), this.yEl = e, this.Hef(!1)) : this.yEl = e)
    }
    Hef(t) {
        1 === this.yEl && ModelManager_1.ModelManager.BattleUiModel?.ChildViewData?.SetChildrenVisible(16, this.g8g ? padHideChildrenInRoundJoystick : padHideChildren, t)
    }
    get IsShowBulletJumpLeftClick() {
        return this.Vef
    }
    set IsShowBulletJumpLeftClick(t) {
        this.Vef !== t && (this.Vef = t, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.BattleUiMotorcycleBulletJumpChanged))
    }
    SetIsDynamicJoystick(t) {
        this.AXe = t, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSetMotorcycleJoystickMode, t)
    }
    GetIsDynamicJoystick() {
        return this.AXe
    }
    SetIsRoundJoystick(t) {
        this.g8g !== t && (this.IsDriving ? (this.Hef(!0), this.g8g = t, this.Hef(!1)) : this.g8g = t, ModelManager_1.ModelManager.SkillButtonUiModel.RefreshMotorPadSkillButtonIndexOnJoystickChange(t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnMotorcycleRoundJoystickChanged, t))
    }
    GetIsRoundJoystick() {
        return this.g8g
    }
    get AutoAcceleratorSettingEnable() {
        return this.HFf
    }
    set AutoAcceleratorSettingEnable(t) {
        this.HFf !== t && (this.HFf = t, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MotorcycleAutoAcceleratorSettingChanged, t))
    }
    get AutoNitrogenSettingEnable() {
        return this.jFf
    }
    set AutoNitrogenSettingEnable(t) {
        this.jFf !== t && (this.jFf = t, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MotorcycleAutoNitrogenSettingChanged, t))
    }
    get DriftAcceleratorSettingEnable() {
        return this.e5f
    }
    set DriftAcceleratorSettingEnable(t) {
        this.e5f !== t && (this.e5f = t, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MotorcycleDriftAcceleratorSettingChanged, t))
    }
    SetHudVisible(t, e) {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "设置摩托车hud显隐", ["visible", t], ["reason", e]);
        var i = this.H6f.size <= 0,
            t = (t ? this.H6f.delete(e) : this.H6f.add(e), this.H6f.size <= 0);
        i != t && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.BattleUiMotorcycleHudVisibleChanged, t)
    }
    GetHudVisible() {
        return this.H6f.size <= 0
    }
    IsInFirstPersonMode() {
        return this.J7f
    }
    SetNeedCacheUi(t) {
        this.IsNeedCacheUi !== t && (this.IsNeedCacheUi = t, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSetBattleUiChildCacheState, 0, t))
    }
}
exports.BattleUiMotorcycleData = BattleUiMotorcycleData;
//# sourceMappingURL=BattleUiMotorcycleData.js.map