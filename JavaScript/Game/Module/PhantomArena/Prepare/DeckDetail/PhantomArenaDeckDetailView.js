"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomArenaDeckDetailView = void 0;
const UE = require("ue"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    ButtonItem_1 = require("../../../Common/Button/ButtonItem"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    ConfirmBoxDefine_1 = require("../../../ConfirmBox/ConfirmBoxDefine"),
    CardDetailEntryDescLayoutItem_1 = require("../../Common/CardDetail/CardDetailEntryDescLayoutItem"),
    CardDetailItem_1 = require("../../Common/CardDetail/CardDetailItem"),
    DetailViewCardItem_1 = require("../../Common/CardItem/Item/DetailViewCardItem"),
    PhantomArenaController_1 = require("../../PhantomArenaController"),
    DeckBuilderDeckSlotsPanel_1 = require("../DeckBuilder/DeckBuilderDeckSlotsPanel");
class PhantomArenaDeckDetailView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.Pe = void 0, this.lqe = void 0, this.eVi = void 0, this.Ept = void 0, this
            .DA1 = void 0, this.rY1 = void 0, this.oY1 = void 0, this.ucc = void 0, this.G7c = void 0, this
            .fgu = !1, this.NA1 = () => {
                PhantomArenaController_1.PhantomArenaController.CardUnlockRequest(this.Pe.CurCardId)
            }, this.sOu = (t, e) => {
                1 === e && this.SelectCoreCardSlot()
            }, this.KTu = t => !0, this.bYm = (t, e) => {
                1 === e && this.SelectFieldCardSlot()
            }, this.gYm = t => !0, this.aOu = (t, e) => {
                1 === e && this.SelectNormalCardSlotByIndex(t.GridIndex)
            }, this.i61 = t => !0, this.AMo = () => {
                this.CloseMe()
            }, this.tWt = () => {
                let t = !1;
                const e = this.Pe.DeckInfo.DeepCopy();
                e.RemoveAllCard();
                for (const o of this.Pe.DeckInfo.GetCardSlotList()) {
                    var i;
                    ModelManager_1.ModelManager.PhantomArenaModel.IsCardUnlock(o.CardId) ? (i = {
                        CardId: o.CardId,
                        Cost: o.Cost,
                        Element: o.Element,
                        MaxCount: o.Count,
                        AddCount: o.Count,
                        CardType: o.CardType
                    }, e.AddCard(i)) : t = !0
                }
                var s = t ? 413 : 412,
                    s = new ConfirmBoxDefine_1.ConfirmBoxDataNew(s),
                    h = (s.FunctionMap.set(2, () => {
                        this.Pe.SaveRecommendDeckCallback(e), this.CloseMe()
                    }), ModelManager_1.ModelManager.PhantomArenaModel.IsNewPhantomArenaActivity(this.Pe
                        .ActivityId));
                PhantomArenaController_1.PhantomArenaController.OpenPhantomArenaConfirmBoxView(s, h)
            }, this.PV1 = t => {
                this.RefreshLockState()
            }, this.Dlu = t => {
                "TipsHide" === t && this.RefreshEntryShowState()
            }, this.cgu = () => {
                this.ShowEntry(), this.MLt()
            }, this.XTt = () => {
                this.HideEntry(), this.TLt()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UILayoutBase],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIText],
            [10, UE.UIItem],
            [11, UE.UIItem],
            [12, UE.UIButtonComponent],
            [13, UE.UIItem],
            [14, UE.UIItem],
            [15, UE.UIText],
            [16, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [12, this.cgu],
            [16, this.XTt]
        ]
    }
    async OnBeforeStartAsync() {
        this.Pe = this.OpenParam, this.lqe = new PopupCaptionItem_1.PopupCaptionItem, this.eVi =
            new DetailViewCardItem_1.DetailViewCardItem, this.eVi.IsNewPhantomArenaActivity = ModelManager_1
            .ModelManager.PhantomArenaModel.IsNewPhantomArenaActivity(this.Pe.ActivityId), this.Ept =
            new CardDetailItem_1.CardDetailItem, this.DA1 = new CardDetailEntryDescLayoutItem_1
            .CardDetailEntryDescLayoutItem(this.GetLayoutBase(5)), this.oY1 = new ButtonItem_1.ButtonItem, this
            .ucc = new ButtonItem_1.ButtonItem, this.rY1 = new DeckBuilderDeckSlotsPanel_1
            .DeckBuilderDeckSlotsPanel, this.G7c = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetItem(
                13)), this.G7c.BindSequenceCloseEvent(this.Dlu), await Promise.all([this.eVi
                .CreateThenShowByActorAsync(this.GetItem(2)
                    .GetOwner()), this.Ept.CreateThenShowByActorAsync(this.GetItem(3)
                    .GetOwner()), this.oY1.CreateThenShowByActorAsync(this.GetItem(7)
                    .GetOwner()), this.rY1.CreateThenShowByActorAsync(this.GetItem(1)
                    .GetOwner()), this.lqe.CreateThenShowByActorAsync(this.GetItem(0)
                    .GetOwner()), this.ucc.CreateThenShowByActorAsync(this.GetItem(8)
                    .GetOwner())
            ]), this.Pe.ShowLocked && (this.Pe.CurrencyId = ModelManager_1.ModelManager.PhantomArenaModel
                .GetDustItemId(this.Pe.ActivityId), await this.lqe.SetCurrencyItemList([this.Pe.CurrencyId])),
            this.oY1.SetFunction(this.NA1), this.Pe.IsRecommend ? (this.ucc.SetLocalTextNew(
                "PhantomBattle_1136"), this.ucc.SetFunction(this.tWt)) : (this.ucc.SetLocalTextNew(
                "PrefabTextItem_1418254434_Text"), this.ucc.SetFunction(this.AMo)), this.lqe.SetCloseCallBack(
                this.AMo), this.lqe.SetHelpBtnActive(!1), this.rY1.SetMaskAreaEnabled(1, !1), this.rY1
            .SetMaskAreaEnabled(2, !1), this.RefreshDeckSlotsPanel(), this.SelectFirstCardSlot(), this.fgu = !1,
            this.RefreshEntryShowState()
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPhantomArenaCardUnlock, this.PV1)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPhantomArenaCardUnlock, this.PV1)
    }
    RefreshDeckSlotsPanel() {
        var t = ModelManager_1.ModelManager.PhantomArenaModel.IsNewPhantomArenaActivity(this.Pe.ActivityId),
            t = {
                DeckInfo: this.Pe.DeckInfo,
                OnCoreSlotItemToggleStateChange: this.sOu,
                CanCoreSlotItemToggleChange: this.KTu,
                OnNormalSlotItemToggleStateChange: this.aOu,
                CanNormalSlotItemToggleChange: this.i61,
                OnFieldSlotItemToggleStateChange: this.bYm,
                CanFieldSlotItemToggleChange: this.gYm,
                SortContext: {
                    SortType: 1,
                    IsAscending: !0
                },
                ShowLocked: this.Pe.ShowLocked,
                ShowOutlook: this.Pe.ShowLocked,
                IsNeedFieldCard: t,
                IsNeedRequestCheckCardSkillUnlock: !0
            };
        this.rY1?.RefreshByData(t)
    }
    SelectFirstCardSlot() {
        this.SelectCoreCardSlot() || this.SelectNormalCardSlotByIndex(0)
    }
    SelectFieldCardSlot() {
        return !!this.rY1.SelectFieldCardSlot() && (this.Pe.CurCardId = this.rY1.GetSelectedCardId(), this
            .RefreshCardDetail(), !0)
    }
    SelectCoreCardSlot() {
        return !!this.rY1.SelectCoreCardSlot() && (this.Pe.CurCardId = this.rY1.GetSelectedCardId(), this
            .RefreshCardDetail(), !0)
    }
    SelectNormalCardSlotByIndex(t) {
        this.rY1.SelectNormalCardSlotByIndex(t), this.Pe.CurCardId = this.rY1.GetSelectedCardId(), this
            .RefreshCardDetail()
    }
    RefreshCardDetail() {
        var t = this.Pe.CurCardId,
            e = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleCardConfig(t),
            i = e.InitAttack,
            s = i.get(Protocol_1.Aki.Protocol.GC1.Proto_AttackAbility) ?? 0,
            i = i.get(Protocol_1.Aki.Protocol.GC1.Proto_LifeAbility) ?? 0,
            h = e.Cost,
            o = (this.Pe.IsUnlock = this.IsCardUnlock(t), this.RefreshDetailLockState(), this.Pe.ShowLocked &&
                ModelManager_1.ModelManager.PhantomArenaModel.IsCardOutlookUnlock(t)),
            r = o && ModelManager_1.ModelManager.PhantomArenaModel.CheckCardSpineConfigValid(t) ? 1 : 0,
            h = {
                IsLock: !this.Pe.IsUnlock,
                CardId: t,
                Cost: h,
                Attack: s,
                Life: i,
                Element: e.Element,
                CardFaceTexturePath: e.CardFaceTexture,
                CardSpineData: ModelManager_1.ModelManager.PhantomArenaModel.CreateCardSpineData(t),
                OutlookUnlocked: o,
                CardFaceType: r,
                CardType: e.Type
            },
            s = (this.Pe.CardItemData = h, this.eVi.Refresh(h), e.CardFactorId),
            i = ModelManager_1.ModelManager.PhantomArenaModel.GetDetailViewDetailItemData(t, this.Pe.DeckInfo),
            a = (this.Pe.DetailItemData = i, this.Ept.Refresh(i), []);
        a.push(...e.EntryIdList);
        for (const l of s) {
            var n = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleFactorConfig(l)
                .EntryId;
            0 < n && !a.includes(n) && a.push(n)
        }
        this.Pe.EntryList = a, this.DA1.Refresh(a)
    }
    IsCardUnlock(t) {
        return !this.Pe?.ShowLocked || ModelManager_1.ModelManager.PhantomArenaModel.IsCardUnlock(t)
    }
    RefreshDetailLockState() {
        var t = {
            CardId: this.Pe.CurCardId,
            LockTipItem: this.GetItem(14),
            LockTipText: this.GetText(15),
            TipText: this.GetText(9),
            UnlockBtnItem: this.oY1,
            IsUnLocked: this.IsCardUnlock(this.Pe.CurCardId),
            ShowUnlockRedDotWhenCanUnlock: !0
        };
        PhantomArenaController_1.PhantomArenaController.UpdateCardDetailLockState(t)
    }
    RefreshCardItemLockState() {
        this.eVi.RefreshIsLocked()
    }
    RefreshLockState() {
        var t = this.Pe.CurCardId;
        void 0 !== t && (this.Pe.IsUnlock = this.IsCardUnlock(t), this.Pe.CardItemData.IsLock = !this.Pe
            .IsUnlock, this.RefreshDetailLockState(), this.RefreshCardItemLockState(), this
            .RefreshDeckSlotsPanel())
    }
    ShowEntry() {
        this.fgu || (this.fgu = !0, this.G7c?.PlayOrReplaySequenceByName("TipsShow"), this
            .RefreshEntryShowState())
    }
    HideEntry() {
        this.fgu && (this.fgu = !1, this.G7c?.PlayOrReplaySequenceByName("TipsHide"))
    }
    RefreshEntryShowState() {
        this.GetItem(4)
            .SetUIActive(this.fgu), this.GetItem(10)
            .SetUIActive(this.fgu), this.GetItem(11)
            .SetUIActive(this.fgu)
    }
    MLt() {
        this.GetButton(16)
            .RootUIComp.SetUIActive(!0)
    }
    TLt() {
        this.GetButton(16)
            .RootUIComp.SetUIActive(!1)
    }
}
exports.PhantomArenaDeckDetailView = PhantomArenaDeckDetailView;
//# sourceMappingURL=PhantomArenaDeckDetailView.js.map
