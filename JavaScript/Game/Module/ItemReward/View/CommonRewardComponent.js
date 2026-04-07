"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CommonRewardComponent = void 0;
const StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ButtonItem_1 = require("../../Common/Button/ButtonItem"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    RewardItemList_1 = require("./RewardItemList"),
    RewardItemLoopList_1 = require("./RewardItemLoopList"),
    MAXROWCNT = 2;
class CommonRewardComponent {
    constructor(t, i, s) {
        this.$Tt = void 0, this.sOe = void 0, this.q9a = void 0, this.s$a = void 0, this.Dwf = void 0, this.KpC = void 0, this.QpC = void 0, this.Dto = void 0, this.WDe = void 0, this.XpC = !1, this.BYt = t => {
            this.bYt() && this.qYt()
        }, this.OnRefreshRewardView = t => {
            var i = t.GetRewardInfo();
            1 !== i.Type || this.WDe && i.ViewName !== this.WDe || (this.Dto.OnRefreshView && this.Dto.OnRefreshView(), this.Refresh(t))
        }, this.YpC = () => {
            this.OnClickMaskButton()
        }, this.OnClickMaskButton = () => {
            this.HasButtons() || this.Dto.OnCloseView && this.Dto.OnCloseView()
        }, this.tNe = () => {
            (this.$Tt?.GetRewardInfo())?.LeftAction?.(), this.Dto.OnCloseView && this.Dto.OnCloseView()
        }, this.iNe = () => {
            (this.$Tt?.GetRewardInfo())?.RightAction?.(), this.Dto.OnCloseView && this.Dto.OnCloseView()
        }, this.KpC = t, this.QpC = i, this.Dto = s ?? {}
    }
    async InitializeAsync(t) {
        this.WDe = t;
        t = this.KpC.GetItemForComponent(this.QpC.RewardItemListItem), this.sOe = new RewardItemList_1.RewardItemList, await this.sOe.CreateThenShowByActorAsync(t.GetOwner(), t), this.q9a = new ButtonItem_1.ButtonItem(this.KpC.GetItemForComponent(this.QpC.LeftButton)), this.s$a = new ButtonItem_1.ButtonItem(this.KpC.GetItemForComponent(this.QpC.RightButton)), this.q9a?.SetFunction(this.tNe), this.s$a?.SetFunction(this.iNe), t = this.KpC.GetItemForComponent(this.QpC.RewardItemLoopListItem);
        this.Dwf = new RewardItemLoopList_1.RewardItemLoopList, await this.Dwf.CreateByActorAsync(t.GetOwner(), t)
    }
    AddEventListener() {
        this.XpC = !0, EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRefreshRewardViewItemList, this.BYt), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ChangeChildView, this.YpC)
    }
    RemoveEventListener() {
        this.XpC && (this.XpC = !1, EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRefreshRewardViewItemList, this.BYt), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ChangeChildView, this.YpC))
    }
    Refresh(t) {
        this.$Tt = t, this.GYt() && this.mGe(), this.NYt() && this.OYt(), this.bYt() && this.qYt(), this.ZGe(t)
    }
    GetRewardData() {
        return this.$Tt
    }
    GetRewardInfo() {
        return this.$Tt?.GetRewardInfo()
    }
    HasButtons() {
        var t = this.$Tt?.GetRewardInfo();
        return !(!t?.LeftBtnTextId || !t?.RightBtnTextId)
    }
    HandleCloseCallback() {
        var t = (this.$Tt?.GetRewardInfo())?.OnCloseCallback;
        t && t()
    }
    Destroy() {
        this.RemoveEventListener(), this.Dwf = void 0, this.sOe = void 0, this.q9a = void 0, this.s$a = void 0, this.$Tt = void 0, this.WDe = void 0
    }
    GYt() {
        var t = this.$Tt.GetRewardInfo().Title,
            t = !StringUtils_1.StringUtils.IsEmpty(t);
        return this.KpC.GetItemForComponent(this.QpC.TitlePanelItem).SetUIActive(t), t
    }
    mGe() {
        var t, i = this.$Tt.GetRewardInfo().Title;
        StringUtils_1.StringUtils.IsEmpty(i) || (t = this.KpC.GetTextForComponent(this.QpC.TitleText), LguiUtil_1.LguiUtil.SetLocalTextNew(t, i))
    }
    NYt() {
        var t = this.$Tt.GetRewardInfo(),
            i = t.ContinueText,
            i = !StringUtils_1.StringUtils.IsEmpty(i) && void 0 === t.LeftBtnTextId && void 0 === t.RightBtnTextId;
        return this.KpC.GetItemForComponent(this.QpC.ContinueText).SetUIActive(i), i
    }
    OYt() {
        var t, i = this.$Tt.GetRewardInfo().ContinueText;
        StringUtils_1.StringUtils.IsEmpty(i) || (t = this.KpC.GetTextForComponent(this.QpC.ContinueText), LguiUtil_1.LguiUtil.SetLocalTextNew(t, i))
    }
    bYt() {
        var t = this.$Tt.GetRewardInfo().IsItemVisible,
            i = this.$Tt.GetItemList(),
            t = t && void 0 !== i && 0 < i?.length;
        return this.sOe.GetActive() !== t && this.sOe.SetActive(t), t
    }
    Uwf() {
        var t = this.KpC.GetGridLayoutForComponent(this.QpC.ListContentItem).GetCellSize().X,
            i = this.KpC.GetGridLayoutForComponent(this.QpC.ListContentItem).RootUIComp;
        return Math.floor(i.GetWidth() / t) * MAXROWCNT
    }
    qYt() {
        this.$Tt && this.sOe && this.Dwf && (this.$Tt.GetItemList().length < this.Uwf() ? (this.sOe.Show(), this.Dwf.Hide(), this.sOe) : (this.sOe.Hide(), this.Dwf.Show(), this.Dwf)).Refresh(this.$Tt.GetItemList(), this.$Tt.GetRewardInfo().TipsCanSkip)
    }
    ZGe(t) {
        t = t.GetRewardInfo();
        t?.LeftBtnTextId ? (this.q9a?.SetShowText(t.LeftBtnTextId), this.q9a?.SetUiActive(!0)) : this.q9a?.SetUiActive(!1), t?.RightBtnTextId ? (this.s$a?.SetShowText(t.RightBtnTextId), this.s$a?.SetUiActive(!0)) : this.s$a?.SetUiActive(!1), this.KpC.GetTextForComponent(this.QpC.ContinueText)?.SetUIActive(void 0 !== t.LeftBtnTextId || void 0 !== t.RightBtnTextId)
    }
}
exports.CommonRewardComponent = CommonRewardComponent;
//# sourceMappingURL=CommonRewardComponent.js.map