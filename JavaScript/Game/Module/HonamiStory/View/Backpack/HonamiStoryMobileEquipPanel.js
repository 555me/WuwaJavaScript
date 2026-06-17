"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HonamiStoryMobileEquipPanel = void 0;
const UE = require("ue"),
    Time_1 = require("../../../../../Core/Common/Time"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    ButtonItem_1 = require("../../../Common/Button/ButtonItem"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    HonamiStoryDefine_1 = require("../../HonamiStoryDefine"),
    HonamiStoryUtil_1 = require("../../HonamiStoryUtil"),
    HonamiStoryBackpackPanelBase_1 = require("./HonamiStoryBackpackPanelBase"),
    HonamiStoryMobileBagInfoPanel_1 = require("./HonamiStoryMobileBagInfoPanel"),
    HonamiStoryBackpackLevelItem_1 = require("./Item/HonamiStoryBackpackLevelItem"),
    HonamiStoryBackpackValueCountItem_1 = require("./Item/HonamiStoryBackpackValueCountItem"),
    HonamiStoryRoleEquipItem_1 = require("./Item/HonamiStoryRoleEquipItem");
class HonamiStoryMobileEquipPanel extends HonamiStoryBackpackPanelBase_1.HonamiStoryBackpackPanelBase {
    constructor() {
        super(...arguments), this.SPe = void 0, this.d0m = !1, this.L6e = 0, this.xqe = void 0, this
            .ViewportItem = void 0, this.ViewportHeight = 0, this.ContentItem = void 0, this.TeamDataItem =
            void 0, this.RXl = void 0, this.fgd = [], this.f_a = void 0, this.CIm = void 0, this
            .InsteadValueItem = void 0, this.CurrentValueItem = void 0, this.Fmi = void 0, this.Vmi = void 0,
            this.hkm = !0, this.HXl = void 0, this.ToggleA = void 0, this.ToggleB = void 0, this.MoveUpItem =
            void 0, this.MoveDownItem = void 0, this.kdm = !1, this.qdm = 10, this.vIm = 0, this.yIm = 0, this
            .lem = (t, i) => {
                this.RefreshNeedQuickAll(), this.TeamDataItem.RefreshPowerLevel(t !== i, t < i, t, i)
            }, this.Y$m = () => {
                this.xqe.StopMovement(), this.xqe.ScrollToTop(void 0, this.HXl.GetRootItem(), !0)
            }, this.TQd = i => {
                i.Qmd === this.RXl.BackpackId && this.RefreshEquipItem()
                    .then(() => {
                        for (const t of this.GetUpdateContextEffectGridItems(i)) t
                            .PlayPosChangeSweepAnimation()
                    })
            }, this.Ga_ = t => {
                this.SIm(t), ModelManager_1.ModelManager.HonamiStoryModel.GetInteractController()
                    .RefreshSelectedUiItem(), this.HXl.UpdateViewportItems(), this.f_a && this.vgd(this.f_a,
                        this.CIm)
            }, this.qLn = () => {
                var t, i = Time_1.Time.Now;
                i - this.L6e < HonamiStoryDefine_1.HONAMI_BAKCPACK_CLICK_CD || (this.L6e = i, 0 === (t = (i =
                            ModelManager_1.ModelManager.HonamiStoryModel.GetBackpackLogic())
                        .GetLogicState()) ? ModelManager_1.ModelManager.HonamiStoryModel.ApplyQuickAll() :
                    2 !== t && 1 !== t || i?.CloseTips())
            }, this.GLn = () => {
                var t, i = Time_1.Time.Now;
                i - this.L6e < HonamiStoryDefine_1.HONAMI_BAKCPACK_CLICK_CD || (this.L6e = i, 0 === (t = (i =
                            ModelManager_1.ModelManager.HonamiStoryModel.GetBackpackLogic())
                        .GetLogicState()) ? this.hkm ? ModelManager_1.ModelManager.HonamiStoryModel
                    .QuickUnloadAllSlot() : ModelManager_1.ModelManager.HonamiStoryModel.SortBackpack() :
                    2 !== t && 1 !== t || i?.CloseTips())
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UISprite],
            [4, UE.UISprite],
            [5, UE.UIButtonComponent],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UIItem],
            [12, UE.UINiagara],
            [13, UE.UIItem],
            [14, UE.UIScrollViewWithScrollbarComponent],
            [15, UE.UIItem],
            [16, UE.UIItem],
            [17, UE.UISprite]
        ]
    }
    OnStart() {
        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.qdm = ConfigManager_1
            .ConfigManager.HonamiStoryConfig.GetScrollingSpeed(), this.xqe = this.GetScrollViewWithScrollbar(
            14), this.ViewportItem = this.GetItem(15), this.ContentItem = this.GetItem(13), this
            .ViewportHeight = this.ViewportItem.GetHeight(), this.d0m = ModelManager_1.ModelManager
            .HonamiStoryModel.GetActivityData(!1)
            ?.GetPreGuideQuestFinishState() ?? !1
    }
    OnBeforeShow() {
        this.RefreshNeedQuickAll(), this.dde()
    }
    OnAfterShow() {
        0 < this.fgd.length && this.ScrollAfterInit()
    }
    dde() {
        this.xqe.OnScrollValueChange.Bind(this.Ga_), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
            .OnHonamiStoryBackpackUpdate, this.TQd), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
            .OnHonamiStoryPowerLevelUpdate, this.lem), EventSystem_1.EventSystem.Add(EventDefine_1
            .EEventName.OnHonamiStorySortSuccess, this.Y$m)
    }
    OnBeforeHide() {
        this.Cde()
    }
    Cde() {
        this.xqe.OnScrollValueChange.Unbind(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
            .OnHonamiStoryBackpackUpdate, this.TQd), EventSystem_1.EventSystem.Remove(EventDefine_1
            .EEventName.OnHonamiStoryPowerLevelUpdate, this.lem), EventSystem_1.EventSystem.Remove(
            EventDefine_1.EEventName.OnHonamiStorySortSuccess, this.Y$m)
    }
    async Init() {
        this.RXl = ModelManager_1.ModelManager.HonamiStoryModel.GetPlayerBackpackData();
        var t = [];
        t.push(this.Cgd()), this.TeamDataItem = new HonamiStoryBackpackLevelItem_1.HonamiStoryBackpackLevelItem(
                !0), t.push(this.TeamDataItem.CreateThenShowByActorAsync(this.GetItem(0)
                .GetOwner())), this.InsteadValueItem = new HonamiStoryBackpackValueCountItem_1
            .HonamiStoryBackpackInsteadItem, t.push(this.InsteadValueItem.CreateThenShowByActorAsync(this
                .GetItem(6)
                .GetOwner())), this.CurrentValueItem = new HonamiStoryBackpackValueCountItem_1
            .HonamiStoryBackpackValueCountItem, t.push(this.CurrentValueItem.CreateThenShowByActorAsync(this
                .GetItem(16)
                .GetOwner())), this.Fmi = new ButtonItem_1.ButtonItem, this.Fmi.SetFunction(this.qLn), t.push(
                this.Fmi.CreateThenShowByActorAsync(this.GetItem(7)
                    .GetOwner())), this.Vmi = new ButtonItem_1.ButtonItem, this.Vmi.SetFunction(this.GLn), t
            .push(this.Vmi.CreateThenShowByActorAsync(this.GetItem(8)
                .GetOwner())), await Promise.all(t), this.Fmi.SetLocalTextNew("HonamiStory_QuickEquippedAll"),
            this.RefreshBottomPanel(), await this.$Xl(), this.InsteadValueItem.SetVisible(!1), this
            .CurrentValueItem.SetVisible(this.d0m), this.IsShow && this.ScrollAfterInit(), this
            .RefreshSelfPanel()
    }
    async Cgd() {
        this.GetItem(2)
            .SetUIActive(!1);
        var t = this.RXl.GetRoleEquipDataList();
        if (0 !== t.length) {
            var i = [];
            for (const e of t) i.push(this.pgd(e));
            await Promise.all(i)
        }
    }
    async pgd(t) {
        var t = new HonamiStoryRoleEquipItem_1.HonamiStoryRoleEquipItem(t),
            i = (t.OnEnterGridCb = this.OnEnterItem, t.OnExitGridCb = this.OnExitItem, t.OnDownGridCb = this
                .OnDownItem, t.OnClickedGridCb = this.OnClickItem, t.OnMoreClickedCb = void 0, this.fgd.push(t),
                t.RegisterPanel(this), LguiUtil_1.LguiUtil.CopyItem(this.GetItem(2), this.GetItem(1)));
        await t.CreateThenShowByActorAsync(i.GetOwner())
    }
    async $Xl() {
        this.HXl = new HonamiStoryMobileBagInfoPanel_1.HonamiStoryMobileBagInfoPanel, this.HXl.OnEnterGridCb =
            this.OnEnterItem, this.HXl.OnExitGridCb = this.OnExitItem, this.HXl.OnDownGridCb = this.OnExitItem,
            this.HXl.OnClickedGridCb = this.OnClickedGridCb, this.InteractController.RegisterPanel(this.HXl),
            ModelManager_1.ModelManager.HonamiStoryModel.GetBackpackLogic()
            .RegisterPanel(this.HXl), this.HXl.RegisterDragController(this.InteractController), this.HXl
            .ScrollView = this.xqe, this.HXl.ContentItem = this.ContentItem, this.HXl.ViewportItem = this
            .ViewportItem, this.HXl.ViewportHeight = this.ViewportHeight, this.HXl.MoveUpItem = this.MoveUpItem,
            this.HXl.MoveDownItem = this.MoveDownItem, this.HXl.EquipCount = this.fgd.length, this.HXl
            .CurrentValueItem = this.CurrentValueItem, await this.HXl.CreateThenShowByResourceIdAsync(
                "PnlBackpackEquipGridList", this.GetItem(13)), await this.HXl.Init()
    }
    OnDragBegin(t, i) {
        return this.uGu(i), this.RefreshScrollMoveState(void 0), super.OnDragBegin(t, i)
    }
    OnDrag(t, i) {
        return this.uGu(i), super.OnDrag(t, i)
    }
    OnDragEnd(t, i) {
        this.uGu(void 0), this.RefreshScrollMoveState(void 0), super.OnDragEnd(t, i)
    }
    OnHover(t, i) {
        var e = this.Egd(t);
        this.RefreshScrollMoveState(t), this.f_a !== e && (this.f_a = e, this.CIm = i, this.vgd(e, i), this
            .OnCheckAttrItem(e, i))
    }
    OnHoverEnd() {
        this.f_a = void 0, this.CIm = void 0, this.RefreshScrollMoveState(void 0), this.vgd(void 0, void 0),
            this.OnCheckAttrItem(void 0, void 0)
    }
    GetBackpackType() {
        return this.RXl.GetBackpackType()
    }
    CheckDragItemInViewport(t) {
        var t = HonamiStoryUtil_1.HonamiStoryUtil.GetOffsetVector(t.GetWorldPointInPlane()),
            i = this.GetRootItem()
            .GetUIWorldPosition(),
            e = i.X - this.GetRootItem()
            .GetWidth() / 2,
            s = e + this.GetRootItem()
            .GetWidth(),
            i = i.Z - this.GetRootItem()
            .GetHeight() / 2,
            h = i + this.GetRootItem()
            .GetHeight();
        return !(t.X < e || t.X > s || t.Z < i || t.Z > h)
    }
    GetUpdateInfoInSameBackpack(t, i) {
        var e, s, t = this.Egd(t);
        if (void 0 !== t && t.GetData() !== i && this.ygd(t, i)) return (e = new Protocol_1.Aki.Protocol.V$d)
            .Qmd = this.RXl.BackpackId, s = HonamiStoryUtil_1.HonamiStoryUtil.GetHonamiStoryItemSwapInfo(i,
                t.GetPosition()), e.G$d.push(s), (s = t.GetData()) && (t = HonamiStoryUtil_1.HonamiStoryUtil
                .GetHonamiStoryItemSwapInfo(s, i.GetPosition()), e.G$d.push(t)), e
    }
    GetUpdateInfoInSendBackpack(t, i, e) {
        if (void 0 !== i && !(1 < e.size)) {
            let t = void 0;
            for (const h of e) {
                t = h;
                break
            }
            var e = new Protocol_1.Aki.Protocol.V$d,
                s = (e.Qmd = this.RXl.BackpackId, HonamiStoryUtil_1.HonamiStoryUtil
                    .GetHonamiStoryItemRemoveInfo(i));
            return e.G$d.push(s), void 0 !== t && (s = HonamiStoryUtil_1.HonamiStoryUtil
                .GetHonamiStoryItemAddInfo(t, i.GetPosition()), e.G$d.push(s)), e
        }
    }
    GetUpdateInfoInReceiveBackpack(t, i, e) {
        if (void 0 !== i) {
            t = this.Egd(t);
            if (void 0 !== t) {
                var s = new Protocol_1.Aki.Protocol.V$d;
                s.Qmd = this.RXl.BackpackId;
                const h = HonamiStoryUtil_1.HonamiStoryUtil.GetHonamiStoryItemAddInfo(i, t.GetPosition());
                s.G$d.push(h);
                for (const o of e)
                    if (o) {
                        const h = HonamiStoryUtil_1.HonamiStoryUtil.GetHonamiStoryItemRemoveInfo(o);
                        s.G$d.push(h)
                    } return s
            }
        }
    }
    GetExchangeItemSet(t, i) {
        var t = this.Egd(t);
        if (void 0 !== t && this.ygd(t, i)) return i = new Set, (t = t.GetData()) && i.add(t), i
    }
    OnBackpackLogicStateChange(t) {
        if (0 === t) {
            this.SetPanelAlpha(t), this.RefreshBottomPanel();
            for (const i of this.fgd) i.RefreshState(t)
        } else if (2 === t || 1 === t)
            for (const e of this.fgd) e.RefreshState(t);
        else if (5 === t || 6 === t) {
            this.SetPanelAlpha(t), this.RefreshBottomPanel();
            for (const s of this.fgd) s.RefreshState(t)
        } else if (3 === t) {
            this.SetPanelAlpha(t), this.RefreshBottomPanel();
            for (const h of this.fgd) h.RefreshState(t)
        }
    }
    GetUpdateContextEffectGridItems(t) {
        var i = [];
        for (const s of t.G$d) {
            var e = ModelManager_1.ModelManager.HonamiStoryModel.GetItemData(s.Xmd);
            e && (0 === s.h5n || 1 === s.h5n) && (e = e.GetPosition(), e = this.JTm(e)) && i.push(e)
        }
        return i
    }
    JTm(t) {
        for (const i of this.fgd)
            for (const e of i.GetPluginItemList())
                if (e.GetPosition() === t) return e
    }
    RefreshSelfPanel() {
        var t = this.GetItem(2)
            .GetHeight(),
            i = this.GetItem(1)
            .GetOwner()
            .GetComponentByClass(UE.UIVerticalLayout.StaticClass())
            .GetSpacing(),
            e = this.fgd.length,
            t = e * t + Math.max(0, i * (e - 1)) + 2 * Math.abs(this.GetItem(11)
                .GetAnchorOffsetY()),
            i = ModelManager_1.ModelManager.HonamiStoryModel.GetBackPackData(2),
            e = i.GetCellHeight() * i.GetHeightCount(!1),
            i = Math.min(this.RootItem.GetHeight(), t + e);
        this.RootItem?.SetHeight(i)
    }
    ScrollAfterInit() {
        TimerSystem_1.TimerSystem.Next(() => {
            var t = this.GetItem(11)
                .GetHeight(),
                i = this.ContentItem.GetHeight(),
                e = this.ViewportItem.GetHeight(),
                t = (this.yIm = t / (i - e), this.fgd[this.fgd.length - 1]);
            this.xqe.ScrollToTop(void 0, t.GetRootItem(), !0)
        })
    }
    uGu(t) {
        var i;
        t ? ((i = this.GetSprite(3))
                .SetUIActive(!0), i.SetWidth(t.GetRootItem()
                    .GetWidth()), i.SetHeight(t.GetRootItem()
                    .GetHeight()), i.SetUIWorldLocation(t.GetRootItem()
                    .K2_GetComponentLocation())) : this.GetSprite(3)
            .SetUIActive(!1)
    }
    async RefreshEquipItem() {
        await this.Mgd()
    }
    async Mgd() {
        var i = this.RXl.GetRoleEquipDataList(),
            e = [];
        for (let t = 0; t < i.length; t++) e.push(this.fgd[t].RefreshUiAsync(i[t]));
        await Promise.all(e)
    }
    Egd(t) {
        for (const i of this.fgd)
            if (HonamiStoryUtil_1.HonamiStoryUtil.CheckEventDataInItemViewport(t, i.GetRootItem(), !0)) return i
                .GetEquipItemByEventData(t)
    }
    ygd(t, i) {
        return 1 === i.GetItemType() && t.GetIsUnlock()
    }
    vgd(t, i) {
        var e = this.GetSprite(4);
        void 0 !== t && (i = i.OperateData) !== t.GetData() && i ? (i = this.ygd(t, i), e.SetUIActive(!0), e
                .SetWidth(t.GetRootItem()
                    .GetWidth()), e.SetHeight(t.GetRootItem()
                    .GetHeight()), t = t.GetRootItem()
                .K2_GetComponentLocation(), e.SetUIWorldLocation(t), e.SetChangeColor(i, e.changeColor)) : e
            .SetUIActive(!1)
    }
    SetPanelAlpha(t) {
        var i = 0 === t,
            e = 5 === t || 6 === t;
        this.TeamDataItem?.SetIsEnable(i || e);
        for (const s of this.fgd) s.SetEnableState(t);
        this.ToggleA.RootUIComp.SetAlpha(e ? HonamiStoryDefine_1.HONAMI_DISABLE_ALPHA : HonamiStoryDefine_1
                .HONAMI_ENABLE_ALPHA), this.ToggleB.RootUIComp.SetAlpha(e ? HonamiStoryDefine_1
                .HONAMI_DISABLE_ALPHA : HonamiStoryDefine_1.HONAMI_ENABLE_ALPHA), this.GetSprite(17)
            ?.SetAlpha(i || e ? HonamiStoryDefine_1.HONAMI_ENABLE_ALPHA : HonamiStoryDefine_1
                .HONAMI_DISABLE_ALPHA)
    }
    RefreshBottomPanel() {
        var t = ModelManager_1.ModelManager.HonamiStoryModel.GetBackpackLogicState(),
            i = 3 === t,
            t = 5 === t || 6 === t,
            e = (this.InsteadValueItem?.SetVisible(i), this.CurrentValueItem?.SetVisible(!i && this.d0m && !this
                    .hkm), i || (e = this.hkm ? "HonamiStory_QuickUnloadAll" : "HonamiStory_BackpackSort", this
                    .Vmi?.SetLocalTextNew(e)), this.Vmi?.SetUiActive(!i), this.Fmi?.SetUiActive(this.hkm && !i),
                this.Vmi?.SetEnableClick(!t), this.Fmi?.SetEnableClick(!t), t ? HonamiStoryDefine_1
                .HONAMI_DISABLE_ALPHA : HonamiStoryDefine_1.HONAMI_ENABLE_ALPHA);
        this.Vmi?.GetRootItem()
            .SetAlpha(e), this.Fmi?.GetRootItem()
            .SetAlpha(e)
    }
    RefreshScrollMoveState(t) {
        var i, e;
        t ? (i = this.ContentItem.GetStretchTop(), i = HonamiStoryUtil_1.HonamiStoryUtil
            .CheckEventDataInItemViewport(t, this.MoveUpItem, !0) && i < 0, e = this.ContentItem
            .GetStretchBottom(), e = HonamiStoryUtil_1.HonamiStoryUtil.CheckEventDataInItemViewport(t, this
                .MoveDownItem, !0) && e < 0, this.MoveUpItem.SetUIActive(i), this.MoveDownItem.SetUIActive(
                e), (i || e) && (e = this.YCm(i, t), this.kdm = i, this.Odm(e))) : (this.MoveUpItem
            .SetUIActive(!1), this.MoveDownItem.SetUIActive(!1))
    }
    Odm(t) {
        var i = this.ContentItem.GetRelativeTransform()
            .GetLocation(),
            t = (this.kdm ? -this.qdm : this.qdm) * t,
            i = (this.xqe.SetScrollValue(new UE.Vector2D(0, Math.max(0, i.Y + t))), this.ContentItem
                .GetStretchTop()),
            t = this.ContentItem.GetStretchBottom();
        this.kdm && 0 <= i ? this.MoveUpItem.SetUIActive(!1) : !this.kdm && 0 <= t && this.MoveDownItem
            .SetUIActive(!1)
    }
    YCm(t, i) {
        var e = t ? this.MoveUpItem : this.MoveDownItem,
            i = HonamiStoryUtil_1.HonamiStoryUtil.GetOffsetVector(i.GetWorldPointInPlane()),
            e = e.GetUIWorldPosition();
        return t ? i.Z > e.Z ? 2 : 1 : i.Z > e.Z ? 1 : 2
    }
    SIm(t) {
        var i, e, s;
        t && (e = this.GetItem(11)
            .GetHeight(), s = this.ContentItem.GetHeight(), i = this.ViewportItem.GetHeight(), this.yIm =
            e / (s - i), this.vIm = t.Y, e = this.vIm <= this.yIm ? 1 : 0, s = this.vIm <= this.yIm ? 0 : 1,
            this.hkm = this.vIm <= this.yIm, this.RefreshBottomPanel(), this.ToggleA.SetToggleState(e), this
            .ToggleB.SetToggleState(s))
    }
    RefreshNeedQuickAll() {
        var t, i;
        this.GetUiNiagara(12) && (t = this.GetUiNiagara(12)
            .IsUIActiveSelf(), (i = ModelManager_1.ModelManager.HonamiStoryModel.QuickAllCheck()) !== t ?
            i ? this.SPe.PlayLevelSequenceByName("Tips_Rect") : (this.SPe.StopSequenceByKey("Tips_Rect"),
                this.GetUiNiagara(12)
                .SetUIActive(!1)) : i || (this.SPe.StopSequenceByKey("Tips_Rect"), this.GetUiNiagara(12)
                .SetUIActive(!1)))
    }
    OnClickedEquipToggle() {
        var t = this.vIm <= this.yIm ? 1 : 0;
        this.ToggleA.SetToggleState(t), this.xqe.ScrollToTop(void 0, this.GetItem(11), !0)
    }
    OnClickedBackpackToggle() {
        var t = this.vIm <= this.yIm ? 0 : 1;
        this.ToggleB.SetToggleState(t), this.xqe.ScrollToTop(void 0, this.HXl.GetRootItem(), !0)
    }
}
exports.HonamiStoryMobileEquipPanel = HonamiStoryMobileEquipPanel;
//# sourceMappingURL=HonamiStoryMobileEquipPanel.js.map
