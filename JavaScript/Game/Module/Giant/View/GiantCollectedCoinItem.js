"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GiantCollectedCoinItem = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../Manager/ConfigManager");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
GiantConfig_1 = require("../GiantConfig");
GiantDefine_1 = require("../GiantDefine");
class GiantCollectedCoinItem extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.ScrollViewDelegate = void 0;
        this.GridIndex = 0;
        this.DisplayIndex = 0;
        this.ETt = 0
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UITexture], [1, UE.UIText], [2, UE.UISprite]];
        this.BtnBindInfo = []
    }
    Refresh(e, i, t)
    {
        this.ETt = e.ItemId;
        var n = ConfigManager_1.ConfigManager.ItemConfig.GetConfig(this.ETt)?.Icon;
        void 0 !== n && this.SetTextureShowUntilLoaded(n; this.GetTexture(0));
        this.GetText(1)?.SetText("" + e.Count);
        this.C2S()
    }
    C2S()
    {
        var e = GiantDefine_1.GiantDefine.CollectedCoinQualityColorHex;
        e = e[GiantConfig_1.GiantConfig.GetItemQuality(this.ETt)] ?? e[e.length - 1];
        this.GetSprite(2)?.SetColor(UE.Color.FromHex(e))
    }
    Clear()
    {}
    OnSelected(e)
    {}
    OnDeselected(e)
    {}
    GetKey(e, i)
    {
        return e.ItemId
    }
}
exports.GiantCollectedCoinItem = GiantCollectedCoinItem;
//# sourceMappingURL=GiantCollectedCoinItem.js.map
