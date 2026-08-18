"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CommonRewardComponent = void 0;
const StringUtils_1 = require("../../../../Core/Utils/StringUtils");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ButtonItem_1 = require("../../Common/Button/ButtonItem");
LguiUtil_1 = require("../../Util/LguiUtil");
RewardItemList_1 = require("./RewardItemList");
RewardItemLoopList_1 = require("./RewardItemLoopList");
MAXROWCNT = 2;
class CommonRewardComponent
{
    constructor(t, i, s)
    {
        this.$Tt = void 0;
        this.sOe = void 0;
        this.q9a = void 0;
        this.s$a = void 0;
        this.lLt = void 0;
        this.Dwf = void 0;
        this.wMC = void 0;
        this.PMC = void 0;
        this.Dto = void 0;
        this.WDe = void 0;
        this.AMC = !1;
        this.BYt = t =>
        {
            this.bYt() && this.qYt()
        };
        this.OnRefreshRewardView = t =>
        {
            var i = t.GetRewardInfo();
            1 !== i.Type || this.WDe && i.ViewName !== this.WDe || (this.Dto.OnRefreshView && this.Dto.OnRefreshView(); this.Refresh(t))
        };
        this.DMC = () =>
        {
            this.OnClickMaskButton()
        };
        this.OnClickMaskButton = () =>
        {
            (this.$Tt?.GetRewardInfo())?.DisableMaskClose || this.HasButtons() || this.Dto.OnCloseView && this.Dto.OnCloseView()
        };
        this.tNe = () =>
        {
            (this.$Tt?.GetRewardInfo())?.LeftAction?.();
            this.Dto.OnCloseView && this.Dto.OnCloseView()
        };
        this.iNe = () =>
        {
            (this.$Tt?.GetRewardInfo())?.RightAction?.();
            this.Dto.OnCloseView && this.Dto.OnCloseView()
        };
        this.wMC = t;
        this.PMC = i;
        this.Dto = s ??
        {}
    }
    async InitializeAsync(t)
    {
        this.WDe = t;
        t = this.wMC.GetItemForComponent(this.PMC.RewardItemListItem);
        this.sOe = new RewardItemList_1.RewardItemList, await this.sOe.CreateThenShowByActorAsync(t.GetOwner(), t);
        this.q9a = new ButtonItem_1.ButtonItem(this.wMC.GetItemForComponent(this.PMC.LeftButton));
        this.s$a = new ButtonItem_1.ButtonItem(this.wMC.GetItemForComponent(this.PMC.RightButton));
        this.q9a?.SetFunction(this.tNe);
        this.s$a?.SetFunction(this.iNe);
        this.lLt = this.wMC.GetButtonForComponent(this.PMC.MaskButton);
        t = this.wMC.GetItemForComponent(this.PMC.RewardItemLoopListItem);
        this.Dwf = new RewardItemLoopList_1.RewardItemLoopList, await this.Dwf.CreateByActorAsync(t.GetOwner(), t)
    }
    AddEventListener()
    {
        this.AMC = !0, EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRefreshRewardViewItemList; this.BYt), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ChangeChildView; this.DMC)
    }
    RemoveEventListener()
    {
        this.AMC && (this.AMC = !1, EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRefreshRewardViewItemList; this.BYt), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ChangeChildView; this.DMC))
    }
    Refresh(t)
    {
        this.$Tt = t;
        this.GYt() && this.mGe();
        this.NYt() && this.OYt();
        this.bYt() && this.qYt();
        this.ZGe(t)
    }
    GetRewardData()
    {
        return this.$Tt
    }
    GetRewardInfo()
    {
        return this.$Tt?.GetRewardInfo()
    }
    HasButtons()
    {
        var t = this.$Tt?.GetRewardInfo();
        return !(!t?.LeftBtnTextId || !t?.RightBtnTextId)
    }
    HandleCloseCallback()
    {
        var t = (this.$Tt?.GetRewardInfo())?.OnCloseCallback;
        t && t()
    }
    Destroy()
    {
        this.RemoveEventListener();
        this.Dwf = void 0;
        this.sOe = void 0;
        this.q9a = void 0;
        this.s$a = void 0;
        this.$Tt = void 0;
        this.WDe = void 0
    }
    GYt()
    {
        var t = this.$Tt.GetRewardInfo().Title;
        t = !StringUtils_1.StringUtils.IsEmpty(t);
        return this.wMC.GetItemForComponent(this.PMC.TitlePanelItem).SetUIActive(t), t
    }
    mGe()
    {
        var t;
        i = this.$Tt.GetRewardInfo().Title;
        StringUtils_1.StringUtils.IsEmpty(i) || (t = this.wMC.GetTextForComponent(this.PMC.TitleText), LguiUtil_1.LguiUtil.SetLocalTextNew(t, i))
    }
    NYt()
    {
        var t = this.$Tt.GetRewardInfo();
        i = t.ContinueText;
        i = !StringUtils_1.StringUtils.IsEmpty(i) && void 0 === t.LeftBtnTextId && void 0 === t.RightBtnTextId;
        return this.wMC.GetItemForComponent(this.PMC.ContinueText).SetUIActive(i), i
    }
    OYt()
    {
        var t;
        i = this.$Tt.GetRewardInfo().ContinueText;
        StringUtils_1.StringUtils.IsEmpty(i) || (t = this.wMC.GetTextForComponent(this.PMC.ContinueText), LguiUtil_1.LguiUtil.SetLocalTextNew(t, i))
    }
    bYt()
    {
        var t = this.$Tt.GetRewardInfo().IsItemVisible;
        i = this.$Tt.GetItemList();
        t = t && void 0 !== i && 0 < i?.length;
        return this.sOe.GetActive() !== t && this.sOe.SetActive(t), t
    }
    Uwf()
    {
        var t = this.wMC.GetGridLayoutForComponent(this.PMC.ListContentItem).GetCellSize().X;
        i = this.wMC.GetGridLayoutForComponent(this.PMC.ListContentItem).RootUIComp;
        return Math.floor(i.GetWidth() / t) * MAXROWCNT
    }
    qYt()
    {
        this.$Tt && this.sOe && this.Dwf && (this.$Tt.GetItemList().length < this.Uwf() ? (this.sOe.Show(); this.Dwf.Hide(); this.sOe) : (this.sOe.Hide(); this.Dwf.Show(); this.Dwf)).Refresh(this.$Tt.GetItemList(); this.$Tt.GetRewardInfo().TipsCanSkip)
    }
    ZGe(t)
    {
        t = t.GetRewardInfo();
        t?.LeftBtnTextId ? (this.q9a?.SetShowText(t.LeftBtnTextId); this.q9a?.SetUiActive(!0)) : this.q9a?.SetUiActive(!1), t?.RightBtnTextId ? (this.s$a?.SetShowText(t.RightBtnTextId); this.s$a?.SetUiActive(!0)) : this.s$a?.SetUiActive(!1), t?.DisableMaskClose ? this.lLt?.RootUIComp?.SetUIActive(!1) : this.lLt?.RootUIComp?.SetUIActive(!0)
    }
}
exports.CommonRewardComponent = CommonRewardComponent;
//# sourceMappingURL=CommonRewardComponent.js.map
