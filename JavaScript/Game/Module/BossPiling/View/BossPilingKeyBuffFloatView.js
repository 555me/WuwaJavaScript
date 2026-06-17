"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BossPilingKeyBuffFloatView = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase");
class BossPilingKeyBuffFloatView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.Dyu = () => {
            this.RefreshBuffInfo() && this.UiViewSequence?.PlayOrReplaySequenceByName("Start")
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText]
        ]
    }
    OnStart() {
        this.UiViewSequence?.AddSequenceFinishEvent("Start", this.Dyu), this.RefreshBuffInfo()
    }
    RefreshBuffInfo() {
        var e;
        return 0 === ModelManager_1.ModelManager.BossPilingModel.InstKeyBuffList.length ? (this.CloseMe(), !1) :
            (e = ModelManager_1.ModelManager.BossPilingModel.InstKeyBuffList.shift(), e = ConfigManager_1
                .ConfigManager.BossPilingConfig.GetBuffInfo(e), this.SetTextureByPath(e.Icon, this.GetTexture(
                    0)), this.GetText(1)
                ?.ShowTextNew(e.Name), !0)
    }
}
exports.BossPilingKeyBuffFloatView = BossPilingKeyBuffFloatView;
//# sourceMappingURL=BossPilingKeyBuffFloatView.js.map
