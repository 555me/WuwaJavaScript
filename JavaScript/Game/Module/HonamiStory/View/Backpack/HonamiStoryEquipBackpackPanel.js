"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HonamiStoryEquipBackpackPanel = void 0;
const UE = require("ue"),
    Info_1 = require("../../../../../Core/Common/Info"),
    Time_1 = require("../../../../../Core/Common/Time"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    ButtonItem_1 = require("../../../Common/Button/ButtonItem"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    HonamiStoryDefine_1 = require("../../HonamiStoryDefine"),
    HonamiStoryUtil_1 = require("../../HonamiStoryUtil"),
    HonamiStoryBackpackPanelBase_1 = require("./HonamiStoryBackpackPanelBase"),
    HonamiStoryBackpackLevelItem_1 = require("./Item/HonamiStoryBackpackLevelItem"),
    HonamiStoryBackpackValueCountItem_1 = require("./Item/HonamiStoryBackpackValueCountItem"),
    HonamiStoryRoleEquipItem_1 = require("./Item/HonamiStoryRoleEquipItem"),
    HonamiStoryRoleTipItem_1 = require("./Item/HonamiStoryRoleTipItem");
class HonamiStoryEquipBackpackPanel extends HonamiStoryBackpackPanelBase_1.HonamiStoryBackpackPanelBase {
    constructor() {
        super(...arguments), this.SPe = void 0, this.TeamDataItem = void 0, this.RXl = void 0, this.fgd = [],
            this.zgm = void 0, this.f_a = void 0, this.InsteadValueItem = void 0, this.Jgm = void 0, this.Gdm =
            void 0, this.Fdm = void 0, this.L6e = 0, this.ViewPanelHeight = 0, this.SelfHeight = 0, this
            .SelfOldHeight = 0, this.ContentHeight = 0, this.TQd = i => {
                i.Qmd === this.RXl.BackpackId && (this.RefreshEquipItem()
                    .then(() => {
                        for (const t of this.GetUpdateContextEffectGridItems(i)) t
                            .PlayPosChangeSweepAnimation();
                        Info_1.Info.IsInGamepad() && ModelManager_1.ModelManager.HonamiStoryModel
                            .GetGamepadLogic()
                            .Reset()
                    }), this.RefreshRoleTipItem())
            }, this.F2m = () => {
                this.RefreshEquipItem(), this.RefreshRoleTipItem()
            }, this.lem = (t, i) => {
                this.RefreshNeedQuickAll(), this.TeamDataItem.RefreshPowerLevel(t !== i, t < i, t, i)
            }, this.Ndm = () => {
                var t = Time_1.Time.Now;
                t - this.L6e < HonamiStoryDefine_1.HONAMI_BAKCPACK_CLICK_CD || (this.L6e = t, ModelManager_1
                    .ModelManager.HonamiStoryModel.ApplyQuickAll())
            }, this.Vdm = () => {
                var t = Time_1.Time.Now;
                t - this.L6e < HonamiStoryDefine_1.HONAMI_BAKCPACK_CLICK_CD || (this.L6e = t, 0 ===
                    ModelManager_1.ModelManager.HonamiStoryModel.GetBackpackLogicState() && ModelManager_1
                    .ModelManager.HonamiStoryModel.QuickUnloadAllSlot())
            }, this.Zgm = () => {
                this.e0m()
            }, this.t0m = t => {
                if (this.zgm === t) this.e0m();
                else {
                    this.zgm = t;
                    for (const e of this.fgd) e.SetActive(e === t);
                    var i = ModelManager_1.ModelManager.HonamiStoryModel.GetBackpackLogic()
                        .GetLogicState();
                    this.RefreshBottomPanel(i), this.RefreshRoleTipItem()
                }
            }, this.ppm = () => {
                this.TeamDataItem?.CheckCanUpgrade();
                for (const t of this.fgd)
                    for (const i of t.GetPluginItemList()) i.RefreshLockState()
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
            [18, UE.UIItem]
        ]
    }
    OnStart() {
        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem)
    }
    OnBeforeShow() {
        this.GetSprite(3)
            .SetUIActive(!0), this.GetSprite(4)
            .SetUIActive(!0), this.GetButton(5)
            ?.RootUIComp.SetUIActive(!1), this.RefreshNeedQuickAll(), this.dde()
    }
    OnAfterShow() {
        this.GetSprite(3)
            .SetUIActive(!1), this.GetSprite(4)
            .SetUIActive(!1)
    }
    OnBeforeHide() {
        this.Cde()
    }
    OnBeforeDestroy() {
        this.zgm = void 0, this.TeamDataItem = void 0
    }
    dde() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnHonamiStoryBackpackUpdate, this.TQd),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnHonamiStoryPowerLevelUpdate, this.lem),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnHonamiStoryRoleEquipChanged, this.F2m),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnAddCommonItemList, this.ppm), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.OnRemoveCommonItem, this.ppm)
    }
    Cde() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnHonamiStoryBackpackUpdate, this.TQd),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnHonamiStoryPowerLevelUpdate, this.lem),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnHonamiStoryRoleEquipChanged, this.F2m),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnAddCommonItemList, this.ppm),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRemoveCommonItem, this.ppm)
    }
    async Init(t) {
        this.RXl = t;
        var t = [],
            i = (t.push(this.Cgd()), HonamiStoryUtil_1.HonamiStoryUtil.CheckInHonamiStoryDungeon());
        this.TeamDataItem = new HonamiStoryBackpackLevelItem_1.HonamiStoryBackpackLevelItem(i), t.push(this
                .TeamDataItem.CreateThenShowByActorAsync(this.GetItem(0)
                    .GetOwner())), this.InsteadValueItem = new HonamiStoryBackpackValueCountItem_1
            .HonamiStoryBackpackInsteadItem, t.push(this.InsteadValueItem.CreateThenShowByActorAsync(this
                .GetItem(6)
                .GetOwner())), this.Gdm = new ButtonItem_1.ButtonItem, this.Gdm.SetFunction(this.Ndm), t.push(
                this.Gdm.CreateThenShowByActorAsync(this.GetItem(7)
                    .GetOwner())), this.Fdm = new ButtonItem_1.ButtonItem, this.Fdm.SetFunction(this.Vdm), t
            .push(this.Fdm.CreateThenShowByActorAsync(this.GetItem(8)
                .GetOwner())), this.Jgm = new HonamiStoryRoleTipItem_1.HonamiStoryRoleTipItem, this.Jgm
            .RegisterCloseCallback(this.Zgm), t.push(this.Jgm.CreateByResourceIdAsync("PnlBackpackEquipTip",
                this.GetItem(11))), this.Jgm.SetActive(!1), await Promise.all(t), this.ContentHeight = this
            .GetItem(13)
            .GetHeight(), this.Gdm.SetLocalTextNew("HonamiStory_QuickEquippedAll"), this.Fdm.SetLocalTextNew(
                "HonamiStory_QuickUnloadAll"), this.InsteadValueItem.SetVisible(!1), this.RefreshSelfPanel()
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
                .OnDownItem, t.OnClickedGridCb = this.OnClickItem, t.OnMoreClickedCb = this.t0m, this.fgd.push(
                    t), t.RegisterPanel(this), LguiUtil_1.LguiUtil.CopyItem(this.GetItem(2), this.GetItem(1)));
        await t.CreateThenShowByActorAsync(i.GetOwner())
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
    vgd(t, i) {
        var e = this.GetSprite(4);
        void 0 !== t && (i = i.OperateData) !== t.GetData() && i ? (i = this.ygd(t, i), e.SetUIActive(!0), e
                .SetWidth(t.GetRootItem()
                    .GetWidth()), e.SetHeight(t.GetRootItem()
                    .GetHeight()), t = t.GetRootItem()
                .K2_GetComponentLocation(), e.SetUIWorldLocation(t), e.SetChangeColor(i, e.changeColor)) : e
            .SetUIActive(!1)
    }
    async RefreshEquipItem() {
        await this.Mgd()
    }
    RefreshRoleTipItem() {
        var t, i, e, s;
        this.Jgm && this.zgm && (this.Jgm.Refresh(this.zgm.GetRoleEquipData()), i = this.RootItem
            .GetStretchBottom(), t = this.RootItem.GetHeight(), this.RootItem?.SetHeight(t + i), t = t + i -
            this.GetScrollViewWithScrollbar(14)
            .RootUIComp.GetStretchTop(), i = this.GetItem(2)
            .GetHeight(), e = this.GetItem(11)
            .GetAnchorOffsetY(), s = this.GetScrollViewWithScrollbar(14)
            .RootUIComp.GetStretchBottom(), this.Jgm.GetRootItem()
            .SetHeight(t - i - 2 * Math.abs(e) - s))
    }
    async Mgd() {
        var i = this.RXl.GetRoleEquipDataList(),
            e = [];
        for (let t = 0; t < i.length; t++) e.push(this.fgd[t].RefreshUiAsync(i[t]));
        await Promise.all(e)
    }
    GetBackpackType() {
        return this.RXl.GetBackpackType()
    }
    OnDragBegin(t, i) {
        return this.uGu(i), super.OnDragBegin(t, i)
    }
    OnDrag(t, i) {
        return this.uGu(i), super.OnDrag(t, i)
    }
    OnDragEnd(t, i) {
        this.uGu(void 0), super.OnDragEnd(t, i)
    }
    OnHover(t, i) {
        t = this.Egd(t);
        this.f_a !== t && (this.f_a = t, this.vgd(t, i), this.OnCheckAttrItem(t, i))
    }
    OnHoverEnd() {
        this.f_a = void 0, this.vgd(void 0, void 0), this.OnCheckAttrItem(void 0, void 0)
    }
    Egd(t) {
        for (const i of this.fgd)
            if (i.GetRootItem()
                .IsUIActiveSelf() && HonamiStoryUtil_1.HonamiStoryUtil.CheckEventDataInItemViewport(t, i
                    .GetRootItem(), !0)) return i.GetEquipItemByEventData(t)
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
            o = i + this.GetRootItem()
            .GetHeight();
        return !(t.X < e || t.X > s || t.Z < i || t.Z > o)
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
            for (const o of e) {
                t = o;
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
                const o = HonamiStoryUtil_1.HonamiStoryUtil.GetHonamiStoryItemAddInfo(i, t.GetPosition());
                s.G$d.push(o);
                for (const r of e)
                    if (r) {
                        const o = HonamiStoryUtil_1.HonamiStoryUtil.GetHonamiStoryItemRemoveInfo(r);
                        s.G$d.push(o)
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
            this.SetPanelAlpha(t), this.RefreshBottomPanel(t), this.Jgm?.RefreshItemTipsOpen();
            for (const i of this.fgd) i.RefreshState(t)
        } else if (4 === t) this.SetPanelAlpha(t);
        else if (1 === t || 2 === t) {
            this.Jgm?.RefreshItemTipsOpen();
            for (const e of this.fgd) e.RefreshState(t)
        } else if (6 === t || 5 === t) {
            this.SetPanelAlpha(t);
            for (const s of this.fgd) s.RefreshState(t)
        } else if (3 === t) {
            this.SetPanelAlpha(t), this.RefreshBottomPanel(t);
            for (const o of this.fgd) o.RefreshState(t)
        }
    }
    RefreshUnlockSlot() {
        this.RefreshEquipItem()
    }
    ygd(t, i) {
        return 1 === i.GetItemType() && t.GetIsUnlock()
    }
    RefreshNeedQuickAll() {
        var t = this.GetUiNiagara(12)
            .IsUIActiveSelf(),
            i = ModelManager_1.ModelManager.HonamiStoryModel.QuickAllCheck();
        i !== t ? i ? this.SPe.PlayLevelSequenceByName("Tips_Rect") : (this.SPe.StopSequenceByKey("Tips_Rect"),
            this.GetUiNiagara(12)
            .SetUIActive(!1)) : i || (this.SPe.StopSequenceByKey("Tips_Rect"), this.GetUiNiagara(12)
            .SetUIActive(!1))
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
    RefreshSingleItem(t) {
        var t = t.GetPosition(),
            i = ModelManager_1.ModelManager.HonamiStoryModel.GetRoleItemDataByPosition(t),
            t = i.GetHonamiStoryPluginIndex(t),
            i = this.fgd[i.GetPosition()].GetPluginItemList()[t];
        i.Refresh(i.GetData(), -1)
    }
    SetPanelAlpha(t) {
        var i = 0 === t,
            e = 5 === t || 6 === t;
        this.Gdm?.SetEnableClick(i), this.Fdm?.SetEnableClick(i), this.TeamDataItem?.SetIsEnable(i || e);
        for (const o of this.fgd) o.SetEnableState(t);
        var s = 0 === t || 3 === t ? HonamiStoryDefine_1.HONAMI_ENABLE_ALPHA : HonamiStoryDefine_1
            .HONAMI_DISABLE_ALPHA;
        this.GetItem(9)
            ?.SetAlpha(s), this.GetItem(10)
            ?.SetAlpha(i || e ? HonamiStoryDefine_1.HONAMI_ENABLE_ALPHA : HonamiStoryDefine_1
                .HONAMI_DISABLE_ALPHA)
    }
    RefreshBottomPanel(t) {
        var i = void 0 !== this.zgm,
            e = 0 === t;
        this.InsteadValueItem?.SetVisible(3 === t), this.Gdm?.SetUiActive(e && !i), this.Fdm?.SetUiActive(e && !
            i)
    }
    RefreshSelfPanel() {
        var t = this.GetItem(2)
            .GetHeight(),
            i = this.GetItem(1)
            .GetOwner()
            .GetComponentByClass(UE.UIVerticalLayout.StaticClass())
            .GetSpacing(),
            e = this.fgd.length,
            t = e * t + Math.max(0, i * (e - 1)),
            i = Math.abs(this.GetItem(11)
                .GetAnchorOffsetY()),
            e = (this.ContentHeight = t + 2 * i, this.GetItem(13)
                ?.SetHeight(this.ContentHeight), this.GetScrollViewWithScrollbar(14)
                .RootUIComp.GetHeight()),
            t = e - this.ContentHeight;
        this.SelfOldHeight = this.RootItem.GetHeight(), this.SelfHeight = this.SelfOldHeight - t, this.RootItem
            ?.SetHeight(this.SelfHeight)
    }
    e0m() {
        for (const i of this.fgd) i.SetActive(!0);
        this.Jgm?.ShowTips(!1), this.RootItem?.SetHeight(this.SelfHeight), this.GetItem(13)
            ?.SetHeight(this.ContentHeight), this.zgm?.SetRoleTipOpenState(!1), this.zgm = void 0;
        var t = ModelManager_1.ModelManager.HonamiStoryModel.GetBackpackLogicState();
        this.RefreshBottomPanel(t)
    }
    GetCurrentGridListGamepad() {
        var t = [];
        for (const i of this.fgd)
            for (const e of i.GetPluginItemList()) t.push(e);
        return t
    }
    OnHoverGamepad(t, i, e) {
        var s = t;
        this.f_a !== s && (this.f_a = s, this.vgd(s, e), this.OnCheckAttrItem(s, e), (s = UiManager_1.UiManager
                .GetViewByName("HonamiStoryBackpackView")) && s.ShowTipsHotKeyOnly(t), e = UiManager_1
            .UiManager.GetViewByName("HonamiStoryPickUpBackpackView")) && e.ShowTipsHotKeyOnly(t)
    }
    GetUpdateInfoInSameBackpackGamepad(t, i) {
        var e, s;
        if (void 0 !== t && t.GetData() !== i && this.ygd(t, i)) return (e = new Protocol_1.Aki.Protocol.V$d)
            .Qmd = this.RXl.BackpackId, s = HonamiStoryUtil_1.HonamiStoryUtil.GetHonamiStoryItemSwapInfo(i,
                t.GetPosition()), e.G$d.push(s), (s = t.GetData()) && (t = HonamiStoryUtil_1.HonamiStoryUtil
                .GetHonamiStoryItemSwapInfo(s, i.GetPosition()), e.G$d.push(t)), e
    }
    GetUpdateInfoInSendBackpackGamepad(t, i, e) {
        if (void 0 !== i && !(1 < e.size)) {
            let t = void 0;
            for (const o of e) {
                t = o;
                break
            }
            var e = new Protocol_1.Aki.Protocol.V$d,
                s = (e.Qmd = this.RXl.BackpackId, HonamiStoryUtil_1.HonamiStoryUtil
                    .GetHonamiStoryItemRemoveInfo(i));
            return e.G$d.push(s), void 0 !== t && (s = HonamiStoryUtil_1.HonamiStoryUtil
                .GetHonamiStoryItemAddInfo(t, i.GetPosition()), e.G$d.push(s)), e
        }
    }
    GetUpdateInfoInReceiveBackpackGamepad(t, i, e) {
        if (void 0 !== i)
            if (void 0 !== t) {
                var s = new Protocol_1.Aki.Protocol.V$d;
                s.Qmd = this.RXl.BackpackId;
                const o = HonamiStoryUtil_1.HonamiStoryUtil.GetHonamiStoryItemAddInfo(i, t.GetPosition());
                s.G$d.push(o);
                for (const r of e)
                    if (r) {
                        const o = HonamiStoryUtil_1.HonamiStoryUtil.GetHonamiStoryItemRemoveInfo(r);
                        s.G$d.push(o)
                    } return s
            }
    }
    GetExchangeItemSetGamepad(t, i) {
        if (void 0 !== t && this.ygd(t, i)) return i = new Set, (t = t.GetData()) && i.add(t), i
    }
    GetGuideUiItemAndUiItemForShowEx(t) {
        if (0 !== t.length) {
            var i, e = t[0];
            if ("RolePanel" === e) return (i = this.GetGuideUiItem("3")) ? [i, i] : void 0;
            if ("Equips" === e) return (i = this.fgd[0]?.GetGuideUiItem("0")) ? [i, i] : void 0;
            if ("AddBtn" === e) return this.fgd[0]?.GetGuideUiItemAndUiItemForShowEx(t);
            if ("Plugin" === e)
                for (const o of this.fgd) {
                    var s = Number(t[1]),
                        s = o.GuideFindPluginItemWithId(s);
                    if (s) return s
                }
            return "UpdateBtn" === e ? (i = this.GetGuideUiItem("5")) ? [i, i] : void 0 : "Capybara" === e ? (
                    i = Number(t[1]), (i = this.fgd[i]?.GetGuideUiItem("1")) ? [i, i] : void 0) : "SuitDesc" ===
                e ? this.Jgm?.GetGuideUiItemAndUiItemForShowEx(t) : void 0
        }
    }
}
exports.HonamiStoryEquipBackpackPanel = HonamiStoryEquipBackpackPanel;
//# sourceMappingURL=HonamiStoryEquipBackpackPanel.js.map
