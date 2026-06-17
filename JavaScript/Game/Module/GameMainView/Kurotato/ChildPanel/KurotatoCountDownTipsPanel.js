"use strict";
Object.defineProperty(exports, "__esModule", { value: !0 }), exports.KurotatoCountDownTipsPanel = void 0;
const UE = require("ue"),
    TickSystem_1 = require("../../../../../Core/Tick/TickSystem"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../../Common/TimeUtil"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    LOW_TIME_RATIO = .1;
class KurotatoCountDownTipsPanel extends UiPanelBase_1.UiPanelBase { constructor() { super(...arguments), this.oUe = 0,
                    this.mNe = 0, this._fe = !1, this.tHd = !1, this.xhv = !1, this.Hea =
                void 0 } OnRegisterComponent() { this.ComponentRegisterInfos = [
                    [0, UE.UIItem],
                    [1, UE.UITexture],
                    [2, UE.UITexture],
                    [3, UE.UIText]
                ] } OnStart() { this.Hea = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetRootItem()), this.Hea
                    .BindSequenceCloseEvent(e => { "Close" === e && this.Hide() }) } OnBeforeShow() { this.tHd = !
                0 } OnBeforeHide() { this.tHd = !1 } ShowTips() { this.Show(), this.Hea.PlayOrReplaySequenceByName(
                    "Start") } HideTips() { this.RootItem?.IsUIActiveSelf() && this.Hea.PlayOrReplaySequenceByName(
                    "Close") } InitCountDown(e) { this.oUe = e, this.mNe = e, this._fe = !0, this.xhv = !1, this
                    .GetText(3)
                    .SetText(Math.ceil(this.mNe)
                        .toString()) } OnTick(e) { this.tHd && this._fe && (TickSystem_1.TickSystem.IsPaused || (e =
                    Math.max(this.mNe - e * TimeUtil_1.TimeUtil.Millisecond, 0), this.mNe = e, this.GetText(3)
                    .SetText(Math.ceil(this.mNe)
                        .toString()), !this.xhv && e <= this.oUe * LOW_TIME_RATIO && (this.xhv = !0, this.Hea
                        .PlayOrReplaySequenceByName("Switch")), e <= 0 && (this._fe = !1, EventSystem_1
                        .EventSystem.Emit(EventDefine_1.EEventName.KurotatoOnWaveCountDownFinish)))) } } exports
    .KurotatoCountDownTipsPanel = KurotatoCountDownTipsPanel;
//# sourceMappingURL=KurotatoCountDownTipsPanel.js.map
