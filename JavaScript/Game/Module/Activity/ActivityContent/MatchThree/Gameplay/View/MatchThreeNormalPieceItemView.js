"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MatchThreeNormalPieceItemView = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
MatchThreeGameplayDefine_1 = require("../MatchThreeGameplayDefine");
MatchThreePieceItemView_1 = require("./MatchThreePieceItemView");
class MatchThreeNormalPieceItemView extends MatchThreePieceItemView_1.MatchThreePieceItemView
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UISprite]]
    }
    async PrepareAppearanceAsync()
    {
        return new Promise(e =>
        {
            this.AMM(e)
        })
    }
    RefreshAppearance()
    {
        this.AMM(() =>
        {})
    }
    AMM(r)
    {
        const a = this.GetSprite(0);
        var e;
        a && (a.SetUIActive(!1); e = (0; MatchThreeGameplayDefine_1.GetPieceRes)(this.Type)[1]) ? this.SetSpriteByPath(ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e), a, !1, void 0; e =>
        {
            a.SetUIActive(e), r()
        }) : r()
    }
}
exports.MatchThreeNormalPieceItemView = MatchThreeNormalPieceItemView;
//# sourceMappingURL=MatchThreeNormalPieceItemView.js.map
