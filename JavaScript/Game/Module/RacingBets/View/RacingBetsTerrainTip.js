"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RacingBetsTerrainTip = void 0;
const UE = require("ue"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase");
class RacingBetsTerrainTip extends UiViewBase_1.UiViewBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText]
        ]
    }
    OnBeforeShow() {
        var e = this.OpenParam,
            e = ConfigManager_1.ConfigManager.RacingBetsConfig?.GetOrganConfig(e[0]);
        this.SetTextureShowUntilLoaded(e.IconPath, this.GetTexture(0)), this.GetText(1).ShowTextNew(e.Name)
    }
    OnAfterPlayStartSequence() {
        TimerSystem_1.TimerSystem.Next(() => {
            var e = this.OpenParam;
            this.CloseMe(), e[1].SetResult(void 0)
        })
    }
}
exports.RacingBetsTerrainTip = RacingBetsTerrainTip;
//# sourceMappingURL=RacingBetsTerrainTip.js.map