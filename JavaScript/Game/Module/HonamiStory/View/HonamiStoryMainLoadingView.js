"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HonamiStoryMainLoadingView = void 0;
const UE = require("ue"),
    LoadingViewBase_1 = require("../../Loading/View/LoadingViewBase"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager");
class HonamiStoryMainLoadingView extends LoadingViewBase_1.LoadingViewBase {
    constructor() {
        super(...arguments), this.BGc = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UIText]
        ]
    }
    OnStart() {
        super.OnStart(), this.GetText(2)
            ?.SetUIActive(!1);
        var e = ModelManager_1.ModelManager.HonamiStoryModel.GetCurLoadingData();
        e && ((e = e)
            .LoadingId && 0 < e.LoadingId && (this.BGc = ConfigManager_1.ConfigManager.HonamiStoryConfig
                .GetLoadingPerformConfigById(e.LoadingId)), this.upm())
    }
    UpdateProgressRate(e) {}
    UpdateProgressValue(e) {
        this.SetTextProgressValue(0, e)
    }
    upm() {
        var e;
        this.BGc && (e = this.BGc, LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), e.Title), ModelManager_1
            .ModelManager.HonamiStoryModel.ClearCurLoadingData())
    }
    OnLevelSequencePlayerBandStateChange(e) {
        this.PlaySequence("Start")
    }
}
exports.HonamiStoryMainLoadingView = HonamiStoryMainLoadingView;
//# sourceMappingURL=HonamiStoryMainLoadingView.js.map
