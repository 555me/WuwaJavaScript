"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SlowTimeHandle = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    SlowTimeUnit_1 = require("../HudUnit/SlowTimeUnit"),
    HudUnitHandleBase_1 = require("./HudUnitHandleBase");
class SlowTimeHandle extends HudUnitHandleBase_1.HudUnitHandleBase {
    constructor() {
        super(...arguments), this.qTu = void 0, this.KHu = !1, this.XHu = !1, this.GTu = !1, this.DP_ = !1, this
            .MEu = (e, t) => {
                this.KHu = 5 === e, this.YHu()
            }, this.zHu = (e, t) => {
                1 === e && (this.XHu = t, this.YHu())
            }, this.Pni = (e, t, i) => {
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "UpdateTimeScaleStrength", ["value", t],
                    ["id", e]), this.VTu()
            }
    }
    OnInitialize() {
        super.OnInitialize(), this.XHu = ModelManager_1.ModelManager.BattleUiModel.GetRoleSpecialState(1)
    }
    OnDestroyed() {
        this.jTu()
    }
    OnAddEvents() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSwitchSelfCenteredMode, this.MEu),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.BattleUiRoleSpecialStateChanged, this.zHu),
            ControllerHolder_1.ControllerHolder.FormationAttributeController.AddValueListener(12, this.Pni),
            ControllerHolder_1.ControllerHolder.FormationAttributeController.AddMaxListener(12, this.Pni)
    }
    OnRemoveEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSwitchSelfCenteredMode, this.MEu),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.BattleUiRoleSpecialStateChanged, this
            .zHu), ControllerHolder_1.ControllerHolder.FormationAttributeController.RemoveValueListener(12, this
                .Pni), ControllerHolder_1.ControllerHolder.FormationAttributeController.RemoveMaxListener(12,
                this.Pni)
    }
    YHu() {
        this.GTu = this.KHu || this.XHu, this.GTu ? (this.FTu(), this.qTu?.SetTranslucence(!1)) : (this.NTu(),
            this.qTu?.SetTranslucence(!0))
    }
    VTu() {
        var e = ControllerHolder_1.ControllerHolder.FormationAttributeController.GetMax(12),
            t = ControllerHolder_1.ControllerHolder.FormationAttributeController.GetValue(12);
        this.DP_ = e <= t, this.qTu?.UpdateProgress(t, e), this.NTu()
    }
    FTu() {
        this.qTu || (this.qTu = this.NewHudUnitWithReturn(SlowTimeUnit_1.SlowTimeUnit,
            "UiView_SlowMotionProgress", !0, () => {
                this.VTu(), this.GTu || this.qTu?.SetTranslucence(!0)
            }), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.BattleUiSlowTimeVisibleChanged,
            !0))
    }
    NTu() {
        !this.GTu && this.DP_ && this.jTu()
    }
    jTu() {
        this.qTu && (this.DestroyHudUnit(this.qTu), this.qTu = void 0, EventSystem_1.EventSystem.Emit(
            EventDefine_1.EEventName.BattleUiSlowTimeVisibleChanged, !1))
    }
}
exports.SlowTimeHandle = SlowTimeHandle;
//# sourceMappingURL=SlowTimeHandle.js.map
