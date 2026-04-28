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
        super(...arguments), this.lqe = void 0, this.seC = 0, this.aeC = !0, this.xcC = 0, this.BcC = void 0, this.Vwt = void 0, this.Fwt = void 0, this.Jvt = () => {
            var i;
            ModelManager_1.ModelManager.RhythmShipModel.LocalCalibrationValue === this.seC ? this.CloseMe() : ((i = new ConfirmBoxDefine_1.ConfirmBoxDataNew(480)).FunctionMap.set(1, () => {
                this.CloseMe()
            }), i.FunctionMap.set(2, () => {
                this.L3e()
            }), i.IsEscViewTriggerCallBack = !1, ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(i))
        }, this.bBC = "", this._eC = !1, this.J7o = 0, this.kcC = 0, this.ueC = i => {
            1 === i ? (this.aeC = !0, this.GetItem(11).SetAlpha(1)) : (this.aeC = !1, this.GetItem(11).SetAlpha(0))
        }, this.ceC = () => {
            this.seC <= -RhythmShipDefine_1.RHYTHMSHIP_CAILBRATION_MAX_VALUE || (this.seC--, this.Og())
        }, this.L8t = () => {
            this.seC >= RhythmShipDefine_1.RHYTHMSHIP_CAILBRATION_MAX_VALUE || (this.seC++, this.Og())
        }, this.deC = () => {
            this._eC ? this.meC() : this.feC()
        }, this.L3e = () => {
            ModelManager_1.ModelManager.RhythmShipModel.SetLocalCalibrationValue(this.seC), this.CloseMe()
        }, this.qcC = !1, this.OcC = () => {
            this.qcC = !0
        }, this.GcC = () => {
            this.qcC = !1, this.kcC = 0
        }, this.FcC = !1, this.NcC = () => {
            this.FcC = !0
        }, this.VcC = () => {
            this.FcC = !1, this.kcC = 0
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
            [1, this.ueC],
            [5, this.ceC],
            [6, this.L8t],
            [7, this.deC],
            [9, this.L3e]
        ]
    }
    async OnBeforeStartAsync() {
        var i = this.GetItem(0);
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem, await this.lqe.CreateThenShowByActorAsync(i.GetOwner()), this.lqe.SetCloseCallBack(this.Jvt), this.Vwt = new LongPressButtonItem_1.LongPressButtonItem(void 0, 1, void 0), this.Vwt.Initialize(this.GetButton(6), void 0, this.OcC, this.GcC, this.GcC), this.Fwt = new LongPressButtonItem_1.LongPressButtonItem(void 0, 1, void 0), this.Fwt.Initialize(this.GetButton(5), void 0, this.NcC, this.VcC, this.VcC)
    }
    OnStart() {
        this.bBC = RhythmShipController_1.RhythmShipController.LastLoopAudio, this.seC = ModelManager_1.ModelManager.RhythmShipModel.LocalCalibrationValue ?? 0, this.GetExtendToggle(1).SetToggleState(1, !1), this.GetItem(12).SetAlpha(0), this.GetItem(12).SetUIActive(!0), this.xcC = this.GetItem(3).GetWidth(), this.BcC = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetItem(12)), this.BcC.BindSequenceCloseEvent(i => {
            "Click" === i && this.GetItem(12).SetAlpha(0)
        }), this.Og()
    }
    OnBeforeDestroy() {
        StringUtils_1.StringUtils.IsEmpty(this.bBC) ? RhythmShipController_1.RhythmShipController.StopLoopAudioEvent() : RhythmShipController_1.RhythmShipController.PlayLoopAudioEvent(this.bBC)
    }
    Og() {
        this.GetText(4).SetText(this.seC.toString()), this.GetItem(10).SetAnchorOffsetX(this.seC / RhythmShipDefine_1.RHYTHMSHIP_CAILBRATION_MAX_VALUE * (this.xcC / 2)), this.GetButton(5).SetSelfInteractive(this.seC > -RhythmShipDefine_1.RHYTHMSHIP_CAILBRATION_MAX_VALUE), this.GetButton(6).SetSelfInteractive(this.seC < RhythmShipDefine_1.RHYTHMSHIP_CAILBRATION_MAX_VALUE)
    }
    feC() {
        this.GetItem(11).SetAnchorOffsetX(0), RhythmShipController_1.RhythmShipController.PlayLoopAudioEvent("play_ui_rhythmship_rhythm_set"), this._eC = !0
    }
    meC() {
        this.GetItem(11).SetAlpha(0), this.geC()
    }
    geC() {
        this.GetItem(12).SetAlpha(1), this.GetItem(12).SetAnchorOffsetX(this.GetItem(11).GetAnchorOffsetX()), this.BcC?.IsPlayingSequence("Click") ? this.BcC?.ReplaySequenceByKey("Click") : this.BcC?.PlayLevelSequenceByName("Click")
    }
    OnTick(t) {
        if (this.qcC ? (this.kcC > RhythmShipDefine_1.RHYTHMSHIP_CAILBRATION_LONG_CLICK_CHANGE_TIME && (this.L8t(), this.kcC = 0), this.kcC += t) : this.FcC && (this.kcC > RhythmShipDefine_1.RHYTHMSHIP_CAILBRATION_LONG_CLICK_CHANGE_TIME && (this.ceC(), this.kcC = 0), this.kcC += t), this._eC) {
            this.J7o += t;
            let i = this.J7o / RhythmShipDefine_1.RHYTHMSHIP_CAILBRATION_MOVE_TIME * this.xcC;
            i > this.xcC && (i = 0), this.GetItem(11).SetAlpha(this.aeC ? 1 : 0), this.GetItem(11).SetAnchorOffsetX(i), this.J7o >= RhythmShipDefine_1.RHYTHMSHIP_CAILBRATION_MOVE_TIME && (this.J7o -= RhythmShipDefine_1.RHYTHMSHIP_CAILBRATION_MOVE_TIME)
        }
    }
}
exports.RhythmShipCalibrationView = RhythmShipCalibrationView;
//# sourceMappingURL=RhythmShipCalibrationView.js.map