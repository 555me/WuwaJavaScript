"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HonamiStoryLoadingView = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    LoadingViewBase_1 = require("../../Loading/View/LoadingViewBase"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    AudioSystem_1 = require("../../../../Core/Audio/AudioSystem"),
    StringUtils_1 = require("../../../../Core/Utils/StringUtils");
class HonamiStoryLoadingView extends LoadingViewBase_1.LoadingViewBase {
    constructor() {
        super(...arguments), this.BGc = void 0, this.$jm = () => {
            this.BGc && "" !== this.BGc.StartAudioEvent && AudioSystem_1.AudioSystem.PostEvent(this.BGc
                .StartAudioEvent)
        }, this.Wjm = () => {
            this.BGc && "" !== this.BGc.EndAudioEvent && AudioSystem_1.AudioSystem.PostEvent(this.BGc
                .EndAudioEvent)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UIText],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem]
        ]
    }
    OnStart() {
        super.OnStart();
        var i, e = ModelManager_1.ModelManager.HonamiStoryModel.GetCurLoadingData();
        e && ((e = e)
            .LoadingId && 0 < e.LoadingId ? this.BGc = ConfigManager_1.ConfigManager.HonamiStoryConfig
            .GetLoadingPerformConfigById(e.LoadingId) : e.Timing && 0 < e.Timing && (e.BtId && 0 < e.BtId ?
                this.BGc = ConfigManager_1.ConfigManager.HonamiStoryConfig
                .GetLoadingPerformConfigByBtAndTime(e.BtId, e.Timing) : (i = (e = ConfigManager_1
                        .ConfigManager.HonamiStoryConfig.GetLoadingPerformConfigListByTiming(e.Timing))
                    .length, i = Math.floor(Math.random() * i), this.BGc = e[i])), this.UiViewSequence
            .AddSequenceStartEvent("Start", this.$jm), this.UiViewSequence.AddSequenceStartEvent("Close",
                this.Wjm), this.upm())
    }
    UpdateProgressRate(i) {}
    UpdateProgressValue(i) {
        this.SetTextProgressValue(1, i)
    }
    upm() {
        if (this.BGc) {
            var i = this.BGc,
                e = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), i.Title), !StringUtils_1.StringUtils
                    .IsBlank(i.Tips));
            switch (e && LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), i.Tips), this.GetText(3)
                .SetUIActive(e), this.GetItem(4)
                .SetUIActive(!1), this.GetItem(5)
                .SetUIActive(!1), this.GetItem(6)
                .SetUIActive(!1), this.GetItem(7)
                .SetUIActive(!1), i.PerformType) {
                case 1:
                    this.GetItem(4)
                        .SetUIActive(!0);
                    break;
                case 2:
                    this.GetItem(5)
                        .SetUIActive(!0);
                    break;
                case 3:
                    this.GetItem(7)
                        .SetUIActive(!0);
                    break;
                case 4:
                    this.GetItem(6)
                        .SetUIActive(!0)
            }
            ModelManager_1.ModelManager.HonamiStoryModel.ClearCurLoadingData()
        }
    }
    OnLevelSequencePlayerBandStateChange(i) {
        this.PlaySequence("Start")
    }
}
exports.HonamiStoryLoadingView = HonamiStoryLoadingView;
//# sourceMappingURL=HonamiStoryLoadingView.js.map
