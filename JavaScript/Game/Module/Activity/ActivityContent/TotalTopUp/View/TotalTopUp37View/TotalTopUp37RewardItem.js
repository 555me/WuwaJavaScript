"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TotalTopUp37RewardItem = void 0;
const UE = require("ue");
UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
CLAIMED_BG_COLOR = "C3C3C3";
NORMAL_BG_COLOR = "FFFFFF";
class TotalTopUp37RewardItem extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.yil = void 0;
        this.jbe = () =>
        {
            this.yil && (1 === this.yil.State ? this.yil.Claim() : this.yil.PreviewReward())
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIText], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UIText], [7, UE.UIItem], [8, UE.UIItem], [9, UE.UIText]];
        this.BtnBindInfo = [[0;
this.jbe]]
    }
    OnStart()
    {
        this.GetItem(7)?.SetUIActive(!1)
    }
    Refresh(t)
    {
        var e = "" + (this.yil = t).Score;
        e = (this.GetText(3)?.SetText(e); this.GetText(6)?.SetText(e), 0 !== t.ShowRewardCount);
        e = (this.GetText(9)?.SetUIActive(e), e && this.GetText(9)?.SetText("x" + t.ShowRewardCount); 1 === t.State);
        t = 2 === t.State;
        this.GetItem(4)?.SetUIActive(t);
        this.GetItem(7)?.SetUIActive(e);
        this.GetItem(8)?.SetUIActive(e);
        this.GetItem(1)?.SetColor(UE.Color.FromHex(t ? CLAIMED_BG_COLOR : NORMAL_BG_COLOR));
        this.Oei(!1)
    }
    get RewardConfigId()
    {
        return this.yil?.RewardConfigId ?? 0
    }
    SetPreviewMark(t)
    {
        this.Oei(t)
    }
    Oei(t)
    {
        this.GetItem(5)?.SetUIActive(t);
        this.GetItem(2)?.SetUIActive(!t)
    }
}
exports.TotalTopUp37RewardItem = TotalTopUp37RewardItem;
//# sourceMappingURL=TotalTopUp37RewardItem.js.map
