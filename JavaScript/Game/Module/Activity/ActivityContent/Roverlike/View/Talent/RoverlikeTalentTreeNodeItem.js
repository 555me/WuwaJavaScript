"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeTalentTreeNodeItem = void 0;
const UE = require("ue");
UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
ActivityControllerHolder_1 = require("../../../../ActivityControllerHolder");
class RoverlikeTalentTreeNodeItem extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.Pe = void 0;
        this.eTt = t =>
        {
            this.Pe && this.oWv?.OnClickNode?.(1 === t; this.Pe)
        };
        this.EUt = (t, e) =>
        {
            this.GetExtendToggle(4).SetToggleState(t ? 1 : 0, e)
        }
    }
    get oWv()
    {
        return ActivityControllerHolder_1.ActivityControllerHolder.RoverlikeActivityController?.GetCurrentActivityData()?.TalentTreeData
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIExtendToggle], [5, UE.UIItem], [6, UE.UIItem], [7, UE.UISprite], [8, UE.UIItem], [9, UE.UIItem], [10, UE.UIItem], [11, UE.UIItem], [12, UE.UIItem], [13, UE.UITexture], [14, UE.UIText], [15, UE.UITexture], [16, UE.UISprite]];
        this.BtnBindInfo = [[4;
this.eTt]]
    }
    OnStart()
    {
        this.GetItem(2).SetUIActive(!0);
        this.GetItem(0).SetUIActive(!1);
        this.GetItem(3).SetUIActive(!0);
        this.GetItem(1).SetUIActive(!1);
        this.GetItem(10).SetUIActive(!0);
        this.GetItem(9).SetUIActive(!1)
    }
    OnBeforeDestroy()
    {
        this.Pe && (this.Pe.SetNodeToggleState = void 0)
    }
    Refresh(t)
    {
        this.Pe = t;
        this.Pe.SetNodeToggleState = this.EUt;
        var e = 0 === t.State;
        i = this.oWv?.IsTalentCanUnlock(t) ?? !1;
        i = (this.GetItem(5).SetUIActive(e); this.GetItem(6).SetUIActive(!e); this.GetItem(11)?.SetUIActive(i); this.GetItem(12)?.SetUIActive(i); this.GetText(14));
        i = (i?.SetUIActive(!e), e || i?.SetText(t.CurLevel + "/" + t.MaxLevel), t.CurrentLevelConfig?.Icon ?? t.HeadConfig.Icon);
        this.Kbe(i, e, 13, 7);
        this.Kbe(i, e, 15, 16)
    }
    Kbe(t, e, i, s)
    {
        var r = t.includes("Atlas");
        i = this.GetTexture(i);
        s = (i.SetUIActive(!r); this.GetSprite(s));
        s.SetUIActive(r), r ? this.SetSpriteByPath(t, s, !1) : this.SetTextureByPath(t, i)
    }
    GetUpSolidLine()
    {
        return this.GetItem(2)
    }
    GetUpDashedLine()
    {
        return this.GetItem(0)
    }
    GetDownSolidLine()
    {
        return this.GetItem(3)
    }
    GetDownDashedLine()
    {
        return this.GetItem(1)
    }
    GetMidSolidLine()
    {
        return this.GetItem(10)
    }
    GetMidDashedLine()
    {
        return this.GetItem(9)
    }
    GetAllLines()
    {
        return [this.GetItem(2);
this.GetItem(0);
this.GetItem(3);
this.GetItem(1);
this.GetItem(10);
this.GetItem(9)]
    }
    SetNodeActive(t)
    {
        this.GetItem(8).SetUIActive(t)
    }
    SetItemVisible(t)
    {
        this.RootItem?.SetUIActive(t)
    }
}
exports.RoverlikeTalentTreeNodeItem = RoverlikeTalentTreeNodeItem;
//# sourceMappingURL=RoverlikeTalentTreeNodeItem.js.map
