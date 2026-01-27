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
    nitrogenTagIds = [735065266, -105723823],
    parkourTagId = -1954349972,
    firstPersonTagId = -1636232993,
    hideHudTag = -433141728;
class BattleUiMotorcycleData {
    constructor() {
        this.yx_ = !1, this.yEl = 0, this.iJm = !0, this.AXe = !1, this.IsPressJoyStick = !1, this.MotorcycleEntityId = 0, this.MotorcycleEntityHandle = void 0, this.MotorcycleTagComponent = void 0, this.TGf = [], this.bGf = !1, this.RGf = !1, this.IFf = !1, this.vXf = !1, this.LGf = !1, this.Zxf = !1, this.eBf = !1, this.T2f = !1, this.wGf = new Set, this.HudColorState = 0, this.IsNeedCacheUi = !1, this.DebugLog = !1, this.PGf = (t, e) => {
            this.bGf = e, this.AGf()
        }, this.DGf = (t, e) => {
            this.RGf = e, this.AGf()
        }, this.TFf = (t, e) => {
            this.IFf = e, this.SetHudVisible(!this.IFf, "firstPersonTag")
        }, this.yXf = (t, e) => {
            this.vXf = e, this.SetHudVisible(!this.vXf, "HideHudTag")
        }
    }
    Init() {
        this.yEl = Info_1.Info.OperationType
    }
    Clear() {
        this.IsDriving && this.LeaveVehicle(), this.wGf.clear()
    }
    get IsDriving() {
        return this.yx_
    }
    set IsDriving(t) {
        this.yx_ !== t && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "战斗Ui切换摩托车驾驶状态", ["是否驾驶中", t]), this.yx_ = t, this.rJm(!t), ModelManager_1.ModelManager.SkillButtonUiModel.ChangeGamepadData(t ? 1 : 0), ModelManager_1.ModelManager.SkillButtonUiModel.RefreshVisibleByBehaviorType(101), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.BattleUiMotorcycleStateChanged, this.yx_), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshInputData, "驾驶摩托车状态改变"))
    }
    EnterVehicle(t) {
        if (this.MotorcycleEntityId = t.VehicleEntity?.Id ?? 0, this.MotorcycleEntityHandle = ModelManager_1.ModelManager.CreatureModel.GetEntityById(this.MotorcycleEntityId), this.MotorcycleEntityHandle?.Valid && (this.MotorcycleTagComponent = this.MotorcycleEntityHandle.Entity.GetComponent(215)), this.LGf = ActivityControllerHolder_1.ActivityControllerHolder.MotorParkourController?.CheckInMotorParkourDungeon() ?? !1, this.MotorcycleTagComponent) {
            for (const e of nitrogenTagIds) this.mdt(this.MotorcycleTagComponent, e, this.PGf);
            this.LGf && this.mdt(this.MotorcycleTagComponent, parkourTagId, this.DGf), this.mdt(this.MotorcycleTagComponent, firstPersonTagId, this.TFf), this.mdt(this.MotorcycleTagComponent, hideHudTag, this.yXf)
        }
        this.IsDriving = !0
    }
    LeaveVehicle(t) {
        this.MotorcycleEntityId = 0, this.MotorcycleEntityHandle = void 0, this.MotorcycleTagComponent = void 0;
        for (const e of this.TGf) e.EndTask();
        this.TGf.length = 0, this.bGf = !1, this.RGf = !1, this.IFf = !1, this.vXf = !1, this.IsDriving = !1
    }
    mdt(t, e, i) {
        var s = t.ListenForTagAddOrRemove(e, i);
        s && this.TGf.push(s), i(e, t.HasTag(e))
    }
    AGf() {
        var t = this.HudColorState;
        this.RGf && this.LGf ? this.HudColorState = 2 : this.bGf ? this.HudColorState = 1 : this.HudColorState = 0, t !== this.HudColorState && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.BattleUiMotorcycleHudColorStateChanged, this.HudColorState)
    }
    ShowTypeChange(t, e) {
        0 !== e && this.yEl !== e && (this.IsDriving ? (this.rJm(!0), this.yEl = e, this.rJm(!1)) : this.yEl = e)
    }
    rJm(t) {
        1 === this.yEl && ModelManager_1.ModelManager.BattleUiModel?.ChildViewData?.SetChildrenVisible(16, padHideChildren, t)
    }
    get IsShowBulletJumpLeftClick() {
        return this.iJm
    }
    set IsShowBulletJumpLeftClick(t) {
        this.iJm !== t && (this.iJm = t, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.BattleUiMotorcycleBulletJumpChanged))
    }
    SetIsDynamicJoystick(t) {
        this.AXe = t, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSetMotorcycleJoystickMode, t)
    }
    GetIsDynamicJoystick() {
        return this.AXe
    }
    get AutoAcceleratorSettingEnable() {
        return this.Zxf
    }
    set AutoAcceleratorSettingEnable(t) {
        this.Zxf !== t && (this.Zxf = t, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MotorcycleAutoAcceleratorSettingChanged, t))
    }
    get AutoNitrogenSettingEnable() {
        return this.eBf
    }
    set AutoNitrogenSettingEnable(t) {
        this.eBf !== t && (this.eBf = t, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MotorcycleAutoNitrogenSettingChanged, t))
    }
    get DriftAcceleratorSettingEnable() {
        return this.T2f
    }
    set DriftAcceleratorSettingEnable(t) {
        this.T2f !== t && (this.T2f = t, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MotorcycleDriftAcceleratorSettingChanged, t))
    }
    SetHudVisible(t, e) {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "设置摩托车hud显隐", ["visible", t], ["reason", e]);
        var i = this.wGf.size <= 0,
            t = (t ? this.wGf.delete(e) : this.wGf.add(e), this.wGf.size <= 0);
        i != t && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.BattleUiMotorcycleHudVisibleChanged, t)
    }
    GetHudVisible() {
        return this.wGf.size <= 0
    }
    IsInFirstPersonMode() {
        return this.IFf
    }
    SetNeedCacheUi(t) {
        this.IsNeedCacheUi !== t && (this.IsNeedCacheUi = t, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSetBattleUiChildCacheState, 0, t))
    }
}
exports.BattleUiMotorcycleData = BattleUiMotorcycleData;
//# sourceMappingURL=BattleUiMotorcycleData.js.map