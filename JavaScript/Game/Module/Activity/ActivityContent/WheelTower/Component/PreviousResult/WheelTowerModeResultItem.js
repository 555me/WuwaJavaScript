"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.WheelTowerModeResultItem = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract");
GenericLayout_1 = require("../../../../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../../../../Util/LguiUtil");
WheelTowerResultTeamItem_1 = require("./WheelTowerResultTeamItem");
class WheelTowerModeResultItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.jSn = void 0
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UITexture], [1, UE.UIText], [2, UE.UITexture], [3, UE.UISprite], [4, UE.UIText], [5, UE.UISprite], [6, UE.UISprite], [7, UE.UISprite], [8, UE.UISprite], [9, UE.UITexture], [10, UE.UITexture], [11, UE.UIVerticalLayout]]
    }
    OnStart()
    {
        this.jSn = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(11), () => new WheelTowerResultTeamItem_1.WheelTowerResultTeamItem, void 0, !0)
    }
    async RefreshAsync(e, t, i)
    {
        var r = 1 === ConfigManager_1.ConfigManager.WheelTowerConfig.GetLevelConfigById(e.gG_).Diff;
        s = r ? "WheelTowerModeTitle_Endless" : "WheelTowerModeTitle_Normal";
        a = this.GetText(1);
        s = (LguiUtil_1.LguiUtil.SetLocalTextNew(a, s), a?.SetChangeColor(r, a.changeColor), r ? "ENDLESS_TITLE_ICON" : "NORMAL_TITLE_ICON");
        a = (this.SetTextureByPath(ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(s); this.GetTexture(0)), r ? "ENDLESS_TITLE_DECORATION" : "NORMAL_TITLE_DECORATION");
        this.SetTextureByPath(ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(a); this.GetTexture(2));
        this.GetSprite(3)?.SetChangeColor(r; this.GetSprite(3).changeColor);
        let o = 0;
        e.mmC.forEach(e =>
        {
            o += e.SMs
        });
        this.GetText(4)?.SetText(o.toString());
        s = ModelManager_1.ModelManager.WheelTowerModel.GetTotalScoreLevel(o, r, e.gG_);
        a = ConfigManager_1.ConfigManager.WheelTowerConfig.GetScoreLevelConfigById(s);
        this.SetTextureByPath(a.Icon; this.GetTexture(10));
        this.GetTexture(9)?.SetColor(UE.Color.FromHex(a.BgColor));
        this.GetSprite(5)?.SetColor(UE.Color.FromHex(a.SquareColor));
        this.GetSprite(6)?.SetColor(UE.Color.FromHex(a.SquareColor));
        this.GetSprite(7)?.SetColor(UE.Color.FromHex(a.SquareColor));
        this.GetSprite(8)?.SetColor(UE.Color.FromHex(a.SquareColor)), await this.jSn.RefreshByDataAsync(e.mmC)
    }
}
exports.WheelTowerModeResultItem = WheelTowerModeResultItem;
//# sourceMappingURL=WheelTowerModeResultItem.js.map
