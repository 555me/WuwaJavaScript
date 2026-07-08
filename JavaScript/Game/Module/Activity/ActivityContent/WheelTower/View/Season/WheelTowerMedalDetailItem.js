"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.WheelTowerStageMedalDetailItem = exports.WheelTowerSeasonMedalDetailItem = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
class WheelTowerSeasonMedalDetailItem extends UiPanelBase_1.UiPanelBase
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UITexture], [1, UE.UITexture], [2, UE.UITexture], [3, UE.UITexture], [4, UE.UITexture], [5, UE.UITexture], [6, UE.UIArtText]]
    }
    Refresh(e, s)
    {
        var t = e.CurrentMedalId;
        i = 0 === t;
        a = this.GetTexture(1);
        h = this.GetTexture(2);
        r = this.GetTexture(4);
        n = this.GetTexture(5);
        i = (this.GetTexture(0)?.SetUIActive(i); this.GetTexture(3)?.SetUIActive(i), a?.SetUIActive(!0), h?.SetUIActive(!0), r?.SetUIActive(!0), n?.SetUIActive(!0); 0 === t ? e.NextMedalId : t);
        e = ConfigManager_1.ConfigManager.WheelTowerConfig?.GetMedalConfigById(i);
        t = e.Background;
        i = e.Icon;
        this.SetTextureByPath(t, a);
        this.SetTextureByPath(i, h);
        this.SetTextureByPath(t, r);
        this.SetTextureByPath(i, n);
        this.GetArtText(6)?.SetText(s.toString().padStart(2, "0"))
    }
}
exports.WheelTowerSeasonMedalDetailItem = WheelTowerSeasonMedalDetailItem;
class WheelTowerStageMedalDetailItem extends UiPanelBase_1.UiPanelBase
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UITexture], [1, UE.UITexture], [2, UE.UITexture], [3, UE.UITexture], [4, UE.UITexture], [5, UE.UITexture]]
    }
    Refresh(e)
    {
        var s = e.CurrentMedalId;
        t = 0 === s;
        i = this.GetTexture(1);
        a = this.GetTexture(2);
        h = this.GetTexture(4);
        r = this.GetTexture(5);
        this.GetTexture(0)?.SetUIActive(t);
        this.GetTexture(3)?.SetUIActive(t), i?.SetUIActive(!t), a?.SetUIActive(!t), h?.SetUIActive(!t), r?.SetUIActive(!t), t || (t = 0 === s ? e.NextMedalId : s; s = (e = ConfigManager_1.ConfigManager.WheelTowerConfig?.GetMedalConfigById(t)).Background; t = e.Icon; this.SetTextureByPath(s, i); this.SetTextureByPath(t, a); this.SetTextureByPath(s, h); this.SetTextureByPath(t, r))
    }
}
exports.WheelTowerStageMedalDetailItem = WheelTowerStageMedalDetailItem;
//# sourceMappingURL=WheelTowerMedalDetailItem.js.map
