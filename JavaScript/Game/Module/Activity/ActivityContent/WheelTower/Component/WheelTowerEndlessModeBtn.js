"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerEndlessModeBtn = void 0;
const UE = require("ue"),
    LevelGeneralCommons_1 = require("../../../../../LevelGamePlay/LevelGeneralCommons"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    UiManager_1 = require("../../../../../Ui/UiManager"),
    LguiUtil_1 = require("../../../../Util/LguiUtil");
class WheelTowerEndlessModeBtn extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Fr = () => {
            ModelManager_1.ModelManager.WheelTowerModel.SetEndlessMode(!0), UiManager_1.UiManager.OpenView(
                "WheelTowerModeDetailView")
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UITexture],
            [2, UE.UIText],
            [3, UE.UITexture],
            [5, UE.UIItem],
            [4, UE.UIItem],
            [6, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.Fr]
        ]
    }
    Refresh() {
        var e = ModelManager_1.ModelManager.WheelTowerModel,
            r = e.ActivityData,
            i = r.GetTotalScore(!0),
            i = e.GetTotalScoreLevel(i, !0),
            i = ConfigManager_1.ConfigManager.WheelTowerConfig.GetScoreLevelConfigById(i),
            i = (this.SetTextureByPath(i.Icon, this.GetTexture(1)), this.GetTexture(3)
                ?.SetColor(UE.Color.FromHex(i.BgColor)), r.IsLevelUnlocked(!0)),
            e = (this.GetItem(4)
                ?.SetUIActive(i), this.GetItem(5)
                ?.SetUIActive(!i), this.GetButton(0)
                ?.SetSelfInteractive(i), i && ([i, a] = e.GetBossProgress(e.GetMaxChallengeRound(!0), !0), e = e
                    .GetLastBossInfo(!0), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2),
                        "WheelTower_Endless_CurProgress", e.UJ_, i, a)), r.GetLevelRecord(!0)
                .gG_),
            i = ConfigManager_1.ConfigManager.WheelTowerConfig.GetLevelConfigById(e),
            a = LevelGeneralCommons_1.LevelGeneralCommons.GetConditionGroupHintText(i.Cond);
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(6), a)
    }
}
exports.WheelTowerEndlessModeBtn = WheelTowerEndlessModeBtn;
//# sourceMappingURL=WheelTowerEndlessModeBtn.js.map
