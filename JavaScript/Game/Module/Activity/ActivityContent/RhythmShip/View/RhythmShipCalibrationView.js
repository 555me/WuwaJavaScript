"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RhythmShipCalibrationView = void 0;
const UE = require("ue"),
    StringUtils_1 = require("../../../../../../Core/Utils/StringUtils"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiTickViewBase_1 = require("../../../../../Ui/Base/UiTickViewBase"),
    PopupCaptionItem_1 = require("../../../../../Ui/Common/PopupCaptionItem"),
    LongPressButtonItem_1 = require("../../../../Common/Button/LongPressButtonItem"),
    LevelSequencePlayer_1 = require("../../../../Common/LevelSequencePlayer"),
    ConfirmBoxDefine_1 = require("../../../../ConfirmBox/ConfirmBoxDefine"),
    RhythmShipController_1 = require("../RhythmShipController"),
    RhythmShipDefine_1 = require("../RhythmShipDefine");
class RhythmShipCalibrationView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.lqe = void 0, this.gtC = 0, this.CtC = !0, this.rgC = 0, this.ogC = void 0,
            this.Vwt = void 0, this.Fwt = void 0, this.Jvt = () => {
                var i;
                ModelManager_1.ModelManager.RhythmShipModel.LocalCalibrationValue === this.gtC ? this
                .CloseMe() : ((i = new ConfirmBoxDefine_1.ConfirmBoxDataNew(480))
                        .FunctionMap.set(1, () => {
                            this.CloseMe()
                        }), i.FunctionMap.set(2, () => {
                            this.L3e()
                        }), i.IsEscViewTriggerCallBack = !1, ControllerHolder_1.ControllerHolder
                        .ConfirmBoxController.ShowConfirmBoxNew(i))
            }, this.PGC = "", this.ytC = !1, this.J7o = 0, this.ngC = 0, this.StC = i => {
                1 === i ? (this.CtC = !0, this.GetItem(11)
                    .SetAlpha(1)) : (this.CtC = !1, this.GetItem(11)
                    .SetAlpha(0))
            }, this.MtC = () => {
                this.gtC <= -RhythmShipDefine_1.RHYTHMSHIP_CAILBRATION_MAX_VALUE || (this.gtC--, this.Og())
            }, this.L8t = () => {
                this.gtC >= RhythmShipDefine_1.RHYTHMSHIP_CAILBRATION_MAX_VALUE || (this.gtC++, this.Og())
            }, this.EtC = () => {
                this.ytC ? this.ItC() : this.TtC()
            }, this.L3e = () => {
                ModelManager_1.ModelManager.RhythmShipModel.SetLocalCalibrationValue(this.gtC), this.CloseMe()
            }, this.sgC = !1, this.agC = () => {
                this.sgC = !0
            }, this.hgC = () => {
                this.sgC = !1, this.ngC = 0
            }, this.lgC = !1, this._gC = () => {
                this.lgC = !0
            }, this.ugC = () => {
                this.lgC = !1, this.ngC = 0
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIExtendToggle],
            [2, UE.UIText],
            [3, UE.UIItem],
            [4, UE.UIText],
            [5, UE.UIButtonComponent],
            [6, UE.UIButtonComponent],
            [7, UE.UIButtonComponent],
            [8, UE.UIItem],
            [9, UE.UIButtonComponent],
            [10, UE.UIItem],
            [11, UE.UIItem],
            [12, UE.UIItem]
        ], this.BtnBindInfo = [
            [1, this.StC],
            [5, this.MtC],
            [6, this.L8t],
            [7, this.EtC],
            [9, this.L3e]
        ]
    }
    async OnBeforeStartAsync() {
        var i = this.GetItem(0);
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem, await this.lqe.CreateThenShowByActorAsync(i
                .GetOwner()), this.lqe.SetCloseCallBack(this.Jvt), this.Vwt = new LongPressButtonItem_1
            .LongPressButtonItem(void 0, 1, void 0), this.Vwt.Initialize(this.GetButton(6), void 0, this.agC,
                this.hgC, this.hgC), this.Fwt = new LongPressButtonItem_1.LongPressButtonItem(void 0, 1,
            void 0), this.Fwt.Initialize(this.GetButton(5), void 0, this._gC, this.ugC, this.ugC)
    }
    OnStart() {
        this.PGC = RhythmShipController_1.RhythmShipController.LastLoopAudio, this.gtC = ModelManager_1
            .ModelManager.RhythmShipModel.LocalCalibrationValue ?? 0, this.GetExtendToggle(1)
            .SetToggleState(1, !1), this.GetItem(12)
            .SetAlpha(0), this.GetItem(12)
            .SetUIActive(!0), this.rgC = this.GetItem(3)
            .GetWidth(), this.ogC = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetItem(12)), this.ogC
            .BindSequenceCloseEvent(i => {
                "Click" === i && this.GetItem(12)
                    .SetAlpha(0)
            }), this.Og()
    }
    OnBeforeDestroy() {
        StringUtils_1.StringUtils.IsEmpty(this.PGC) ? RhythmShipController_1.RhythmShipController
            .StopLoopAudioEvent() : RhythmShipController_1.RhythmShipController.PlayLoopAudioEvent(this.PGC)
    }
    Og() {
        this.GetText(4)
            .SetText(this.gtC.toString()), this.GetItem(10)
            .SetAnchorOffsetX(this.gtC / RhythmShipDefine_1.RHYTHMSHIP_CAILBRATION_MAX_VALUE * (this.rgC / 2)),
            this.GetButton(5)
            .SetSelfInteractive(this.gtC > -RhythmShipDefine_1.RHYTHMSHIP_CAILBRATION_MAX_VALUE), this
            .GetButton(6)
            .SetSelfInteractive(this.gtC < RhythmShipDefine_1.RHYTHMSHIP_CAILBRATION_MAX_VALUE)
    }
    TtC() {
        this.GetItem(11)
            .SetAnchorOffsetX(0), RhythmShipController_1.RhythmShipController.PlayLoopAudioEvent(
                "play_ui_rhythmship_rhythm_set"), this.ytC = !0
    }
    ItC() {
        this.GetItem(11)
            .SetAlpha(0), this.RtC()
    }
    RtC() {
        this.GetItem(12)
            .SetAlpha(1), this.GetItem(12)
            .SetAnchorOffsetX(this.GetItem(11)
                .GetAnchorOffsetX()), this.ogC?.IsPlayingSequence("Click") ? this.ogC?.ReplaySequenceByKey(
                "Click") : this.ogC?.PlayLevelSequenceByName("Click")
    }
    OnTick(t) {
        if (this.sgC ? (this.ngC > RhythmShipDefine_1.RHYTHMSHIP_CAILBRATION_LONG_CLICK_CHANGE_TIME && (this
                .L8t(), this.ngC = 0), this.ngC += t) : this.lgC && (this.ngC > RhythmShipDefine_1
                .RHYTHMSHIP_CAILBRATION_LONG_CLICK_CHANGE_TIME && (this.MtC(), this.ngC = 0), this.ngC += t),
            this.ytC) {
            this.J7o += t;
            let i = this.J7o / RhythmShipDefine_1.RHYTHMSHIP_CAILBRATION_MOVE_TIME * this.rgC;
            i > this.rgC && (i = 0), this.GetItem(11)
                .SetAlpha(this.CtC ? 1 : 0), this.GetItem(11)
                .SetAnchorOffsetX(i), this.J7o >= RhythmShipDefine_1.RHYTHMSHIP_CAILBRATION_MOVE_TIME && (this
                    .J7o -= RhythmShipDefine_1.RHYTHMSHIP_CAILBRATION_MOVE_TIME)
        }
    }
}
exports.RhythmShipCalibrationView = RhythmShipCalibrationView;
//# sourceMappingURL=RhythmShipCalibrationView.js.map
