"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeLevelItem = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../../../../Manager/ConfigManager");
GridProxyAbstract_1 = require("../../../../../../Util/Grid/GridProxyAbstract");
difficultySpriteNames = ["SP_SeleLevelTabNorLineEasy", "SP_SeleLevelTabNorLineMedium", "SP_SeleLevelTabNorLineHard"];
difficultySeleSpriteNames = ["SP_SeleLevelTabSleLightEasy", "SP_SeleLevelTabSleLightMedium", "SP_SeleLevelTabSleLightHard"];
difficultyLightColors = [UE.Color.FromHex("#80B3FFFF"), UE.Color.FromHex("#5046D2FF"), UE.Color.FromHex("#B0233AFF")];
difficultyLineColors = [UE.Color.FromHex("#4D9EF2FF"), UE.Color.FromHex("#AD9CFFFF"), UE.Color.FromHex("#FF7484FF")];
class RoverlikeLevelItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.OnSelectCallback = void 0;
        this.kwl = 0;
        this.aui = !1;
        this.Yai = e =>
        {
            1 === e && this.OnSelectCallback?.(this.kwl)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UIText], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UISprite], [5, UE.UISprite], [6, UE.UISprite], [7, UE.UISprite]];
        this.BtnBindInfo = [[0;
this.Yai]]
    }
    Refresh(e, i, t)
    {
        this.kwl = e.InstId;
        var s = ConfigManager_1.ConfigManager.RoverlikeConfig?.GetInsConfig(this.kwl);
        r = s.SortId < 10 ? "0" + s.SortId : String(s.SortId);
        r = (this.GetText(1)?.SetText(r); this.GetItem(2)?.SetUIActive(!e.Unlocked); this.GetItem(3)?.SetUIActive(e.Passed), Math.min(Math.max((s.Difficulty || 1) - 1, 0), 2));
        this.TrySetSpriteByPath(ConfigManager_1.ConfigManager.UiResourceConfig?.GetResourcePath(difficultySpriteNames[r]); this.GetSprite(4), !1);
        this.TrySetSpriteByPath(ConfigManager_1.ConfigManager.UiResourceConfig?.GetResourcePath(difficultySeleSpriteNames[r]); this.GetSprite(7), !1);
        this.GetSprite(5)?.SetColor(difficultyLightColors[r]);
        this.GetSprite(6)?.SetColor(difficultyLineColors[r]);
        this.SetToggleChecked(i, !1)
    }
    OnSelected(e)
    {
        this.SetToggleChecked(!0, !1)
    }
    OnDeselected(e)
    {
        this.SetToggleChecked(!1, !1)
    }
    OnStart()
    {
        this.GetExtendToggle(0)?.CanExecuteChange.Bind(() => !this.aui)
    }
    GetKey(e, i)
    {
        return e.InstId
    }
    SetToggleChecked(e, i)
    {
        this.aui = e;
        this.GetExtendToggle(0)?.SetToggleStateForce(e ? 1 : 0, i)
    }
    GetInstId()
    {
        return this.kwl
    }
}
exports.RoverlikeLevelItem = RoverlikeLevelItem;
//# sourceMappingURL=RoverlikeLevelItem.js.map
