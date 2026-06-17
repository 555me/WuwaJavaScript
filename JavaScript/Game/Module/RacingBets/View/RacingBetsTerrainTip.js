"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RacingBetsTerrainTip = void 0;
const UE = require("ue"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    DangoManager_1 = require("../../Dango/DangoLogic/DangoManager");
class RacingBetsTerrainTip extends UiViewBase_1.UiViewBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText]
        ]
    }
    OnBeforeShow() {
        var e = this.OpenParam,
            i = ConfigManager_1.ConfigManager.RacingBetsConfig.GetOrganConfig(e[0]),
            e = DangoManager_1.DangoManager.GetDangoData(e[1]),
            e = (this.SetTextureShowUntilLoaded(e.IconAttack, this.GetTexture(0), () => {
                this.GetTexture(0)
                    ?.SetSizeFromTexture()
            }), ConfigManager_1.ConfigManager.TextConfig.GetMultiTextByKey(i.Name)),
            i = ConfigManager_1.ConfigManager.TextConfig.GetMultiTextByKey(i.ActivateDesc),
            e = ConfigManager_1.ConfigManager.TextConfig.GetMultiText("Dango_InGame_SkillActivated", e, i);
        this.GetText(1)
            .SetText(e)
    }
    OnAfterPlayStartSequence() {
        TimerSystem_1.TimerSystem.Next(() => {
            var e = this.OpenParam;
            this.CloseMe(), e[2].SetResult(void 0)
        })
    }
}
exports.RacingBetsTerrainTip = RacingBetsTerrainTip;
//# sourceMappingURL=RacingBetsTerrainTip.js.map
