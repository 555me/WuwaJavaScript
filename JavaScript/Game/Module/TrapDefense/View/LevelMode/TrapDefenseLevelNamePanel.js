"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TrapDefenseLevelNamePanel = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
class TrapDefenseLevelNamePanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.LevelData = void 0
    }
    async Init(e) {
        await this.CreateThenShowByActorAsync(e.GetOwner())
    }
    OnBeforeCreate() {}
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UITexture],
            [2, UE.UISprite],
            [3, UE.UIArtText],
            [4, UE.UIText],
            [5, UE.UIArtText],
            [6, UE.UITexture]
        ]
    }
    async OnBeforeStartAsync() {
        await super.OnBeforeStartAsync()
    }
    OnStart() {}
    OnBeforeShow() {}
    OnBeforeDestroy() {}
    UpdateData(e) {
        var a = (this.LevelData = e)
            .GetPositionFormat();
        this.GetArtText(3)
            ?.SetText(a), this.GetArtText(5)
            ?.SetText(a), this.GetText(4)
            ?.ShowTextNew(e.Config.Name), this.QCa()
    }
    QCa() {
        var e = this.LevelData.GetDifficultyUiInfo(),
            a = this.GetTexture(0),
            t = this.GetTexture(1),
            s = this.GetSprite(2),
            i = this.GetArtText(5),
            r = this.GetTexture(6),
            n = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e.BgKey),
            o = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e.BgLightKey),
            h = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e.BgTitleKey);
        i.SetColor(UE.Color.FromHex(e.ArtTextShadowColor)), r.SetColor(UE.Color.FromHex(e.BgFlowerColor)), this
            .SetTextureByPath(n, a), this.SetTextureByPath(o, t), this.SetSpriteByPath(h, s, !1)
    }
}
exports.TrapDefenseLevelNamePanel = TrapDefenseLevelNamePanel;
//# sourceMappingURL=TrapDefenseLevelNamePanel.js.map
