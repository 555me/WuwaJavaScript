"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RhythmShipGameEndTipView = void 0;
const UE = require("ue"),
    AudioSystem_1 = require("../../../../Core/Audio/AudioSystem"),
    Log_1 = require("../../../../Core/Common/Log"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    RhythmShipDefine_1 = require("../../Activity/ActivityContent/RhythmShip/RhythmShipDefine"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    RhythmGameModel_1 = require("./RhythmGameModel"),
    FC_TEXT_KEY = "RhythmStageClear_02",
    FP_TEXT_KEY = "RhythmStageClear_03",
    FINISH_TEXT_KEY = "RhythmStageClear_01",
    ACCURACY_TEXT_KEY = "PrefabTextItem_1492520868_Text";
class RhythmShipGameEndTipView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.OpenParam = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UITexture],
            [4, UE.UITexture],
            [5, UE.UIText]
        ]
    }
    OnBeforeShow() {
        var e, i;
        void 0 === this.OpenParam ? Log_1.Log.CheckError() && Log_1.Log.Error("RhythmGame", 31,
                "RhythmShipGameEndTipView OpenParam is undefined") : this.OpenParam.Level < 1 ? Log_1.Log
            .CheckError() && Log_1.Log.Error("RhythmGame", 31,
            "RhythmShipGameEndTipView Level is less than 1") : (e = ConfigManager_1.ConfigManager
                .UiResourceConfig.GetResourcePath(RhythmShipDefine_1.rhythmShipLevelRatingBgTexture[this
                    .OpenParam.Level]), i = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(
                    RhythmShipDefine_1.rhythmShipLevelRatingSettlementTexture[this.OpenParam.Level]), this
                .SetTextureByPath(e, this.GetTexture(3)), this.SetTextureByPath(i, this.GetTexture(4)), this
                .OpenParam.IsFp ? LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), FP_TEXT_KEY) : this
                .OpenParam.IsFc ? LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), FC_TEXT_KEY) : LguiUtil_1
                .LguiUtil.SetLocalTextNew(this.GetText(1), FINISH_TEXT_KEY), LguiUtil_1.LguiUtil
                .SetLocalTextNew(this.GetText(2), ACCURACY_TEXT_KEY, this.OpenParam.Accuracy.toString()))
    }
    OnAfterPlayStartSequence() {
        TimerSystem_1.TimerSystem.Delay(() => {
            this.CloseMe()
        }, 500)
    }
    OnBeforePlayCloseSequence() {
        this.OpenParam?.Callback && this.OpenParam.Callback()
    }
    async OnPlayingStartSequenceAsync() {
        var e;
        await super.OnPlayingStartSequenceAsync(), void 0 === this.OpenParam ? Log_1.Log.CheckError() && Log_1
            .Log.Error("RhythmGame", 31, "RhythmShipGameEndTipView OpenParam is undefined") : this.OpenParam
            .Level < 1 ? Log_1.Log.CheckError() && Log_1.Log.Error("RhythmGame", 31,
                "RhythmShipGameEndTipView Level is less than 1") : (e = 1 === this.OpenParam.Level ?
                RhythmGameModel_1.RHYTHM_GAME_END_TIP_SSS_EVENT_NAME : RhythmGameModel_1
                .RHYTHM_GAME_END_TIP_NORMAL_EVENT_NAME, AudioSystem_1.AudioSystem.PostEvent(e))
    }
}
exports.RhythmShipGameEndTipView = RhythmShipGameEndTipView;
//# sourceMappingURL=RhythmShipGameEndTipView.js.map
