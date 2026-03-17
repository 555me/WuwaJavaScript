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
        super(...arguments), this.lqe = void 0, this.DZg = 0, this.UZg = !0, this.CuC = 0, this.puC = void 0, this.Vwt = void 0, this.Fwt = void 0, this.Jvt = () => {
            var i;
            ModelManager_1.ModelManager.RhythmShipModel.LocalCalibrationValue === this.DZg ? this.CloseMe() : ((i = new ConfirmBoxDefine_1.ConfirmBoxDataNew(480)).FunctionMap.set(1, () => {
                this.CloseMe()
            }), i.FunctionMap.set(2, () => {
                this.L3e()
            }), i.IsEscViewTriggerCallBack = !1, ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(i))
        }, this.VMC = "", this.kZg = !1, this.J7o = 0, this.vuC = 0, this.qZg = i => {
            1 === i ? (this.UZg = !0, this.GetItem(11).SetAlpha(1)) : (this.UZg = !1, this.GetItem(11).SetAlpha(0))
        }, this.OZg = () => {
            this.DZg <= -RhythmShipDefine_1.RHYTHMSHIP_CAILBRATION_MAX_VALUE || (this.DZg--, this.Og())
        }, this.L8t = () => {
            this.DZg >= RhythmShipDefine_1.RHYTHMSHIP_CAILBRATION_MAX_VALUE || (this.DZg++, this.Og())
        }, this.GZg = () => {
            this.kZg ? this.FZg() : this.NZg()
        }, this.L3e = () => {
            ModelManager_1.ModelManager.RhythmShipModel.SetLocalCalibrationValue(this.DZg), this.CloseMe()
        }, this.yuC = !1, this.SuC = () => {
            this.yuC = !0
        }, this.MuC = () => {
            this.yuC = !1, this.vuC = 0
        }, this.EuC = !1, this.IuC = () => {
            this.EuC = !0
        }, this.TuC = () => {
            this.EuC = !1, this.vuC = 0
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
            [1, this.qZg],
            [5, this.OZg],
            [6, this.L8t],
            [7, this.GZg],
            [9, this.L3e]
        ]
    }
    async OnBeforeStartAsync() {
        var i = this.GetItem(0);
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem, await this.lqe.CreateThenShowByActorAsync(i.GetOwner()), this.lqe.SetCloseCallBack(this.Jvt), this.Vwt = new LongPressButtonItem_1.LongPressButtonItem(void 0, 1, void 0), this.Vwt.Initialize(this.GetButton(6), void 0, this.SuC, this.MuC, this.MuC), this.Fwt = new LongPressButtonItem_1.LongPressButtonItem(void 0, 1, void 0), this.Fwt.Initialize(this.GetButton(5), void 0, this.IuC, this.TuC, this.TuC)
    }
    OnStart() {
        this.VMC = RhythmShipController_1.RhythmShipController.LastLoopAudio, this.DZg = ModelManager_1.ModelManager.RhythmShipModel.LocalCalibrationValue ?? 0, this.GetExtendToggle(1).SetToggleState(1, !1), this.GetItem(12).SetAlpha(0), this.GetItem(12).SetUIActive(!0), this.CuC = this.GetItem(3).GetWidth(), this.puC = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetItem(12)), this.puC.BindSequenceCloseEvent(i => {
            "Click" === i && this.GetItem(12).SetAlpha(0)
        }), this.Og()
    }
    OnBeforeDestroy() {
        StringUtils_1.StringUtils.IsEmpty(this.VMC) ? RhythmShipController_1.RhythmShipController.StopLoopAudioEvent() : RhythmShipController_1.RhythmShipController.PlayLoopAudioEvent(this.VMC)
    }
    Og() {
        this.GetText(4).SetText(this.DZg.toString()), this.GetItem(10).SetAnchorOffsetX(this.DZg / RhythmShipDefine_1.RHYTHMSHIP_CAILBRATION_MAX_VALUE * (this.CuC / 2)), this.GetButton(5).SetSelfInteractive(this.DZg > -RhythmShipDefine_1.RHYTHMSHIP_CAILBRATION_MAX_VALUE), this.GetButton(6).SetSelfInteractive(this.DZg < RhythmShipDefine_1.RHYTHMSHIP_CAILBRATION_MAX_VALUE)
    }
    NZg() {
        this.GetItem(11).SetAnchorOffsetX(0), RhythmShipController_1.RhythmShipController.PlayLoopAudioEvent("play_ui_rhythmship_rhythm_set"), this.kZg = !0
    }
    FZg() {
        this.GetItem(11).SetAlpha(0), this.VZg()
    }
    VZg() {
        this.GetItem(12).SetAlpha(1), this.GetItem(12).SetAnchorOffsetX(this.GetItem(11).GetAnchorOffsetX()), this.puC?.IsPlayingSequence("Click") ? this.puC?.ReplaySequenceByKey("Click") : this.puC?.PlayLevelSequenceByName("Click")
    }
    OnTick(t) {
        if (this.yuC ? (this.vuC > RhythmShipDefine_1.RHYTHMSHIP_CAILBRATION_LONG_CLICK_CHANGE_TIME && (this.L8t(), this.vuC = 0), this.vuC += t) : this.EuC && (this.vuC > RhythmShipDefine_1.RHYTHMSHIP_CAILBRATION_LONG_CLICK_CHANGE_TIME && (this.OZg(), this.vuC = 0), this.vuC += t), this.kZg) {
            this.J7o += t;
            let i = this.J7o / RhythmShipDefine_1.RHYTHMSHIP_CAILBRATION_MOVE_TIME * this.CuC;
            i > this.CuC && (i = 0), this.GetItem(11).SetAlpha(this.UZg ? 1 : 0), this.GetItem(11).SetAnchorOffsetX(i), this.J7o >= RhythmShipDefine_1.RHYTHMSHIP_CAILBRATION_MOVE_TIME && (this.J7o -= RhythmShipDefine_1.RHYTHMSHIP_CAILBRATION_MOVE_TIME)
        }
    }
}
exports.RhythmShipCalibrationView = RhythmShipCalibrationView;
//# sourceMappingURL=RhythmShipCalibrationView.js.map