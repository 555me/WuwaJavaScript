"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DeadEyeTargetItem = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../../Core/Common/Log"),
    Rotator_1 = require("../../../../Core/Utils/Math/Rotator"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    CommonMarkItem_1 = require("../../../LevelGamePlay/Common/CommonMarkItem"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer"),
    TrackDefine_1 = require("../../Track/TrackDefine");
class DeadEyeTargetItem extends CommonMarkItem_1.CommonMarkItem {
    constructor(e, t, i) {
        super(e), this.AimRange = t, this.TargetEntity = i, this.cie = Rotator_1.Rotator.Create(), this.OKm = !1, this.Ocm = !1, this.D5f = void 0, this.U5f = void 0, this.NKm = void 0
    }
    get IsLocked() {
        return this.Ocm
    }
    set IsLocked(e) {
        this.Ocm = e, this.Esf(e)
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem]
        ]
    }
    OnStart() {
        var e = this.GetItem(1),
            e = (this.U5f = new LevelSequencePlayer_1.LevelSequencePlayer(e), this.GetItem(2)),
            e = (this.D5f = new LevelSequencePlayer_1.LevelSequencePlayer(e), this.GetItem(4));
        this.NKm = new LevelSequencePlayer_1.LevelSequencePlayer(e), this.UpdatePositionAndRotation(), this.IsLocked = !1
    }
    OnAfterShow() {
        this.InRangeStateChanged(this.IsInRange(), !0)
    }
    async OnBeforeHideAsync() {
        var e = new CustomPromise_1.CustomPromise;
        this.IsLocked ? await this.D5f?.PlaySequenceAsync("Close", e) : await this.U5f?.PlaySequenceAsync("Close", e)
    }
    OnBeforeDestroy() {}
    OnTick(e) {
        this.RootItem && this.GetActive() && ModelManager_1.ModelManager.DeadEyeModeModel.ViewStartSequenceFinish && (super.OnTick(e), e = this.RootItem.GetAnchorOffset(), (e = this.KKm(e)) !== this.OKm) && this.XKm(e)
    }
    async PlayClickSequence() {
        var e = new CustomPromise_1.CustomPromise;
        await this.D5f?.PlaySequenceAsync("Click", e)
    }
    OnScreenPositionChanged(e) {
        var t = this.GetItem(4);
        e || (this.cie.Reset(), this.cie.Yaw = Math.atan2(this.ScreenPosition.Y, this.ScreenPosition.X) * TrackDefine_1.RAD_2_DEG, t?.SetUIRelativeRotation(this.cie.ToUeRotator()))
    }
    InRangeStateChanged(e, t = !1) {
        var i = this.GetItem(3),
            s = this.GetItem(4);
        i?.SetUIActive(e), s?.SetUIActive(!e && !this.IsLocked), this.GetActive() && !this.IsHideOrHiding && (e ? (this.IsLocked ? this.D5f?.PlayLevelSequenceByName(t ? "Start" : "ShowView") : this.U5f?.PlayLevelSequenceByName("Start"), this.NKm?.PlayLevelSequenceByName("Close")) : ((this.IsLocked ? this.D5f : this.U5f)?.PlayLevelSequenceByName("Close"), this.NKm?.PlayLevelSequenceByName("Start")))
    }
    XKm(e) {
        this.OKm = e, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.DeadEyeModeTargetPointCanLockStateChange, this.OKm), this.m7c()
    }
    KKm(e) {
        var t = .5 * this.AimRange.X,
            i = .5 * this.AimRange.Y;
        return e.X >= -t && e.X <= t && e.Y >= -i && e.Y <= i
    }
    m7c() {
        this.IsLocked || (ModelManager_1.ModelManager.DeadEyeModeModel.CheckEnergyEnoughLockTarget() ? (this.IsLocked = !0, this.TargetEntity && ModelManager_1.ModelManager.DeadEyeModeModel.RecordLockedTarget(this.TargetEntity), Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiCommon", 18, "死眼跳台目标被锁定"), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.DeadEyeModeTargetPointLocked), this.D5f?.PlayLevelSequenceByName("Start")) : Log_1.Log.CheckInfo() && Log_1.Log.Info("UiCommon", 18, "当前能量不足以再射一发子弹"))
    }
    Esf(e) {
        this.GetItem(1)?.SetUIActive(!e), this.GetItem(2)?.SetUIActive(e), this.GetItem(6)?.SetUIActive(e), this.GetItem(5)?.SetUIActive(!e), e && this.TargetEntity && ControllerHolder_1.ControllerHolder.DeadEyeModeController.EnableSingleEntityHighlight(this.TargetEntity, 2)
    }
}
exports.DeadEyeTargetItem = DeadEyeTargetItem;
//# sourceMappingURL=DeadEyeTargetItem.js.map