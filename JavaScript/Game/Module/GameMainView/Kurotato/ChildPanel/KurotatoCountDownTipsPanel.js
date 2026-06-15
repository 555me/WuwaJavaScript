"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.KurotatoCountDownTipsPanel = void 0;
const UE = require("ue"),
    TickSystem_1 = require("../../../../../Core/Tick/TickSystem"),
    TimeUtil_1 = require("../../../../Common/TimeUtil"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LOW_TIME_RATIO = .1;
class KurotatoCountDownTipsPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.oUe = 0, this.mNe = 0, this._fe = !1, this.tHd = !1
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UITexture],
            [2, UE.UITexture],
            [3, UE.UIText]
        ]
    }
    OnBeforeShow() {
        this.tHd = !0
    }
    OnBeforeHide() {
        this.tHd = !1
    }
    ShowTips() {
        this.Show()
    }
    HideTips() {
        this.Hide()
    }
    InitCountDown(t) {
        this.oUe = t, this.mNe = t, this._fe = !0, this.ZAp(!1), this.GetText(3).SetText(Math.ceil(this.mNe).toString())
    }
    OnTick(t) {
        this.tHd && this._fe && (TickSystem_1.TickSystem.IsPaused || (t = Math.max(this.mNe - t * TimeUtil_1.TimeUtil.Millisecond, 0), (this.mNe = t) <= 0 ? (this.GetText(3).SetText(Math.ceil(this.mNe).toString()), this.ZAp(t <= this.oUe * LOW_TIME_RATIO), this._fe = !1, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.KurotatoOnWaveCountDownFinish)) : (this.GetText(3).SetText(Math.ceil(this.mNe).toString()), this.ZAp(t <= this.oUe * LOW_TIME_RATIO))))
    }
    ZAp(t) {
        this.GetItem(0).SetUIActive(t), this.GetTexture(1).SetChangeColor(!t, this.GetTexture(1).changeColor), this.GetTexture(2).SetChangeColor(!t, this.GetTexture(2).changeColor)
    }
}
exports.KurotatoCountDownTipsPanel = KurotatoCountDownTipsPanel;
//# sourceMappingURL=KurotatoCountDownTipsPanel.js.map