"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BossPilingBuffTipsPanel = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    qualityTexMap = new Map([
        [3, "T_BossPilingCollectionQualityBlue"],
        [4, "T_BossPilingCollectionQualityPurple"],
        [5, "T_BossPilingCollectionQualityGold"]
    ]),
    qualitySpriteMap = new Map([
        [3, "SP_QualityBlueA"],
        [4, "SP_QualityPurpleA"],
        [5, "SP_QualityGlodA"]
    ]);
class BossPilingBuffTipsPanel extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UITexture],
            [4, UE.UISprite],
            [5, UE.UINiagara],
            [6, UE.UINiagara],
            [7, UE.UIItem],
            [8, UE.UIText],
            [9, UE.UINiagara]
        ]
    }
    Refresh(i) {
        this.GetSprite(4)
            ?.SetUIActive(!0);
        var e = ConfigManager_1.ConfigManager.BossPilingConfig.GetBuffInfo(i.BuffId),
            t = (this.GetText(1)
                ?.ShowTextNew(e.Name), this.SetTextureByPath(e.Icon, this.GetTexture(3)), this.GetUiNiagara(5)
                ?.SetUIActive(3 === e.Quality), this.GetUiNiagara(5)
                ?.SetUIActive(4 === e.Quality), this.GetUiNiagara(6)
                ?.SetUIActive(5 === e.Quality), qualityTexMap.get(e.Quality) ?? ""),
            t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(t),
            t = (this.SetTextureByPath(t, this.GetTexture(0)), qualitySpriteMap.get(e.Quality) ?? ""),
            t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(t);
        this.SetSpriteByPath(t, this.GetSprite(4), !1), this.GetItem(7)
            ?.SetUIActive(1 < i.Count), 1 < i.Count && this.GetText(8)
            ?.SetText("x" + i.Count), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), e.Desc, ...e
                .DescArgs)
    }
}
exports.BossPilingBuffTipsPanel = BossPilingBuffTipsPanel;
//# sourceMappingURL=BossPilingBuffTipsPanel.js.map
