"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DeadEyeProgressItem = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../../Core/Common/Log"),
    MathCommon_1 = require("../../../../Core/Utils/Math/MathCommon"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../Common/TimeUtil"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer"),
    LERP_TIME = 1e3;
class DeadEyeProgressItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.LKm = void 0, this.PKm = void 0, this.l0u = void 0, this.CT1 = 1001, this.DKm = 0, this._Xf = !1, this.Ucm = () => {
            var e = ModelManager_1.ModelManager.DeadEyeModeModel,
                t = e.CurrentEnergy;
            e.CurrentEnergy -= ModelManager_1.ModelManager.DeadEyeModeModel.BulletConsumption, this.UKm(e.CurrentEnergy), this.CT1 = t === e.CurrentEnergy ? LERP_TIME : 0, this.DKm = this.PKm.GetValue(), this.Msf(!0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("DeadEye", 18, "Progress:OnLockedTarget", ["oldEnergy", t], ["ReduceSliderLerpStartValue", this.DKm], ["curEnergy", e.CurrentEnergy])
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIText],
            [2, UE.UISliderComponent],
            [3, UE.UISliderComponent],
            [4, UE.UIItem]
        ]
    }
    OnStart() {
        this.l0u = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.LKm = this.GetSlider(3), this.PKm = this.GetSlider(2), this.UKm(ModelManager_1.ModelManager.DeadEyeModeModel.CurrentEnergy), this.xKm(ModelManager_1.ModelManager.DeadEyeModeModel.CurrentEnergy), this.Msf(!1), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.DeadEyeModeTargetPointLocked, this.Ucm)
    }
    OnAfterShow() {
        var e = new CustomPromise_1.CustomPromise;
        this.l0u?.PlaySequenceAsync("Start", e).then(() => {
            this._Xf = !0
        })
    }
    async OnBeforeHideAsync() {
        var e = new CustomPromise_1.CustomPromise;
        await this.l0u?.PlaySequenceAsync("Close", e)
    }
    OnBeforeDestroy() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.DeadEyeModeTargetPointLocked, this.Ucm)
    }
    OnTick(e) {
        var t, s;
        this._Xf && (s = ModelManager_1.ModelManager.DeadEyeModeModel, t = e * TimeUtil_1.TimeUtil.Millisecond, t = s.TimeConsumption * t, s.CurrentEnergy = Math.max(0, s.CurrentEnergy - t), this.UKm(s.CurrentEnergy), this.CT1 <= LERP_TIME ? (this.CT1 += e, t = this.CT1 / LERP_TIME, s = MathCommon_1.MathCommon.Lerp(this.DKm, this.LKm.GetValue(), t), this.BKm(s)) : this.PKm?.RootUIComp.IsUIActiveSelf() && this.Msf(!1))
    }
    Msf(e) {
        this.PKm?.RootUIComp.SetUIActive(e), this.GetItem(4)?.SetUIActive(e)
    }
    UKm(e) {
        this.kKm(e / ModelManager_1.ModelManager.DeadEyeModeModel.MaxEnergy)
    }
    xKm(e) {
        this.BKm(e / ModelManager_1.ModelManager.DeadEyeModeModel.MaxEnergy)
    }
    kKm(e) {
        this.qKm(this.LKm, e)
    }
    BKm(e) {
        this.qKm(this.PKm, e)
    }
    qKm(e, t) {
        e?.SetValue(t)
    }
}
exports.DeadEyeProgressItem = DeadEyeProgressItem;
//# sourceMappingURL=DeadEyeProgressItem.js.map