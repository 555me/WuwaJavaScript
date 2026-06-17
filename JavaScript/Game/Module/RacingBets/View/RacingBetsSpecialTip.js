"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RacingBetsSpecialTip = void 0;
const UE = require("ue"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    DangoManager_1 = require("../../Dango/DangoLogic/DangoManager");
class RacingBetsSpecialTip extends UiViewBase_1.UiViewBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText]
        ]
    }
    OnBeforeShow() {
        var e = this.OpenParam,
            a = DangoManager_1.DangoManager.GetDangoData(e[0]),
            a = (this.SetTextureShowUntilLoaded(a.Icon, this.GetTexture(0)), e[1]),
            e = ConfigManager_1.ConfigManager.DangoConfig.GetDangoSkillById(a),
            a = ConfigManager_1.ConfigManager.TextConfig.GetMultiTextByKey(e.Name),
            e = ConfigManager_1.ConfigManager.TextConfig.GetMultiTextByKey(e.ActivateDesc),
            a = ConfigManager_1.ConfigManager.TextConfig.GetMultiText("Dango_InGame_SkillActivated", a, e);
        this.GetText(1)
            .SetText(a)
    }
    OnAfterPlayStartSequence() {
        TimerSystem_1.TimerSystem.Next(() => {
            var e = this.OpenParam;
            this.CloseMe(), e[2].SetResult(void 0)
        })
    }
}
exports.RacingBetsSpecialTip = RacingBetsSpecialTip;
//# sourceMappingURL=RacingBetsSpecialTip.js.map
