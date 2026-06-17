"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomArenaOwnArea = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../../Core/Common/CustomPromise"),
    Info_1 = require("../../../../../Core/Common/Info"),
    Log_1 = require("../../../../../Core/Common/Log"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    ScrollingTipsController_1 = require("../../../ScrollingTips/ScrollingTipsController"),
    LoadAsyncPromise_1 = require("../../../UiComponent/LoadAsyncPromise"),
    PhantomArenaLogicFactory_1 = require("../Card/Logic/PhantomArenaLogicFactory"),
    PhantomArenaCard_1 = require("../Card/PhantomArenaCard"),
    PhantomArenaDefine_1 = require("../PhantomArenaDefine"),
    PhantomArenaFieldArea_1 = require("../View/Field/PhantomArenaFieldArea"),
    PhantomArenaFieldEffectItem_1 = require("../View/Field/PhantomArenaFieldEffectItem"),
    PhantomArenaOwnRolePanel_1 = require("../View/Panel/PhantomArenaOwnRolePanel"),
    PhantomArenaFunctionalArea_1 = require("./Functional/PhantomArenaFunctionalArea"),
    PhantomArenaHandArea_1 = require("./Hand/PhantomArenaHandArea");
class PhantomArenaOwnArea {
    constructor() {
        this.ViewProxy = void 0, this.HandArea = void 0, this.FunctionalArea = void 0, this.RolePanel = void 0, this
            .DrawCardCurveX = void 0, this.DrawCardCurveY = void 0, this.DiscardCardCurveX = void 0, this
            .DiscardCardCurveY = void 0, this.MoveLocationCurve = void 0, this.RecycleCurve = void 0, this.Cfu = !1,
            this.FiledArea = void 0, this.FieldEffect = void 0
    }
    async Ai1(t) {
        this.HandArea = new PhantomArenaHandArea_1.PhantomArenaHandArea, this.HandArea.RegisterBattleArea(this),
            await this.HandArea.CreateThenShowByActorAsync(t.GetOwner())
    }
    async Pi1(t) {
        this.FunctionalArea = new PhantomArenaFunctionalArea_1.PhantomArenaFunctionalArea, this.FunctionalArea
            .RegisterBattleArea(this), await this.FunctionalArea.CreateThenShowByActorAsync(t.GetOwner())
    }
    async nFe(t) {
        this.RolePanel = new PhantomArenaOwnRolePanel_1.PhantomArenaOwnRolePanel, this.RolePanel.RegisterBattleArea(
            this), await this.RolePanel.CreateThenShowByActorAsync(t.GetOwner())
    }
    async Biu() {
        var t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("CardBattleCurveX"),
            t = new LoadAsyncPromise_1.LoadAsyncPromise(t, UE.CurveFloat, 102);
        this.DrawCardCurveX = await t.Promise
    }
    async kiu() {
        var t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("CardBattleCurveY"),
            t = new LoadAsyncPromise_1.LoadAsyncPromise(t, UE.CurveFloat, 102);
        this.DrawCardCurveY = await t.Promise
    }
    async Oiu() {
        var t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("CardBattleCurveX_1"),
            t = new LoadAsyncPromise_1.LoadAsyncPromise(t, UE.CurveFloat, 102);
        this.DiscardCardCurveX = await t.Promise
    }
    async qiu() {
        var t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("CardBattleCurveY_1"),
            t = new LoadAsyncPromise_1.LoadAsyncPromise(t, UE.CurveFloat, 102);
        this.DiscardCardCurveY = await t.Promise
    }
    async hau() {
        var t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("CardBattleNPCPlayCurve"),
            t = new LoadAsyncPromise_1.LoadAsyncPromise(t, UE.CurveFloat, 102);
        this.MoveLocationCurve = await t.Promise
    }
    async Chu() {
        var t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("CardBattleNPCRecycle"),
            t = new LoadAsyncPromise_1.LoadAsyncPromise(t, UE.CurveFloat, 102);
        this.RecycleCurve = await t.Promise
    }
    async Iiu() {
        await Promise.all([this.Biu(), this.kiu(), this.Oiu(), this.qiu(), this.hau(), this.Chu()])
    }
    U41(t) {
        this.HandArea.CheckCardOutHandArea(t) && (this.ViewProxy.HideCardTips(), this.ViewProxy
        .CancelSelectedCard())
    }
    B41(t) {
        t.Distance > PhantomArenaDefine_1.HIDETIPS_BY_FUNCTIONALDRAG_DISTANCE && (this.ViewProxy.HideCardTips(),
            this.ViewProxy.CancelSelectedCard())
    }
    async InitArea(t, a, i, e) {
        await Promise.all([this.Ai1(t), this.Pi1(a), this.nFe(i), this.Iiu(), this.GNm(e)])
    }
    RegisterViewProxy(t) {
        this.ViewProxy = t
    }
    RefreshAll(t) {
        this.RolePanel.RefreshAll(t), this.FunctionalArea.RefreshAllBattleCard(), this.RefreshFiledArea()
    }
    IsCanDragCard(t) {
        return !ModelManager_1.ModelManager.PhantomArenaBattleModel.InWaitCallCardIdList(t) && !this.ViewProxy
            .InCantDragState()
    }
    CardClick(t) {
        var a;
        this.HandArea.IsLayoutHoist ? (a = ModelManager_1.ModelManager.PhantomArenaBattleModel.OwnData
            .GetHandCardDataByCardId(t), this.ViewProxy.ShowCardTips(a, !0), this.ViewProxy.SetSelectedCardId(t,
                1)) : this.HandArea.HoistLayout()
    }
    HideCardList() {
        this.ViewProxy.HideCardTips(), this.ViewProxy.CancelSelectedCard(), this.HandArea.IsLayoutHoist && this
            .HandArea.LowerLayout()
    }
    pfu() {
        this.Cfu = this.HandArea.IsLayoutHoist, this.Cfu && this.HandArea.LowerLayout()
    }
    vfu() {
        this.Cfu && this.HandArea.HoistLayout()
    }
    yfu() {
        this.Cfu && this.HandArea.HoistLayout()
    }
    y2u(t) {
        this.ViewProxy.CardRecycle.RefreshCardRecycleArea(t), this.ViewProxy.CardRecycle.SetEffectActive(0), this
            .ViewProxy.BanButtonClickModule.BanButtonList("Drag")
    }
    CardBeginDragByHand(t) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "从手上拖动卡牌", ["Id", t.Data.CardId]), t
            .SetUiParent(this.ViewProxy.GetDragRootItem()), this.FunctionalArea.RefreshStateByDragCard(t), this.y2u(
                t), this.pfu()
    }
    CardBeginDragByFunctional(t) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "从场上拖动卡牌", ["Id", t.Data.CardId], ["Index", t
                .Data.Index
            ]), t.SetUiParent(this.ViewProxy.GetDragRootItem()), this.FunctionalArea.RefreshStateByDragCard(t), this
            .y2u(t)
    }
    async HandCardBeginDragByGamepad(t, a, i) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "手柄从手上拖动卡牌", ["Id", t.Data.CardId], [
            "SlotIndex", a
        ]), this.FunctionalArea.RefreshStateByGamepad(t, a), this.y2u(t);
        a = this.FunctionalArea.GetCardProxyByIndex(a);
        await this.HandArea.HandCardToFunctionalTop(t, a.AreaItem.GetRootItem(), i)
    }
    async BattleCardBeginDragByGamepad(t, a, i) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "手柄从场上拖动卡牌", ["Id", t.Data.CardId], ["Index", t
                .Data.Index
            ], ["SlotIndex", a]), this.FunctionalArea.RefreshStateByGamepad(t, a), this.y2u(t), await this
            .FunctionalArea.FunctionalCardToFunctionalTop(t, a, i)
    }
    CardDraggingByHand(t) {
        this.FunctionalArea.RefreshStateByDragCard(t), this.ViewProxy.CardRecycle.RefreshCardRecycleArea(t), this
            .U41(t)
    }
    CardDraggingByFunctional(t) {
        this.FunctionalArea.RefreshStateByDragCard(t.Card), this.ViewProxy.CardRecycle.RefreshCardRecycleArea(t
            .Card), this.B41(t)
    }
    async CardEndDragByHand(t) {
        if (this.ViewProxy.BanButtonClickModule.ResumeButtonList("Drag"), this.FunctionalArea
            .RefreshStateByDragCard(t), this.FunctionalArea.CheckGuideCondition(t)) {
            if (await this.FunctionalArea.TrySettingCard(t, PhantomArenaDefine_1.HAND_PHANTOMARENA_INDEX, !0))
                return Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "卡牌从手上放置成功", ["Id", t.Data
                        .CardId], ["Index", t.Data.Index]), this.ViewProxy.RoundOverCheck.RepeatCheck(), this.vfu(),
                    await this.HandArea.RemoveCard(t), this.ViewProxy.CardRecycle.SetEffectActive(1), !0;
            const a = this.FunctionalArea.GetNearlyAreaItemProxyByCard(t);
            if (a) {
                const i = a.GetSettingFailReason();
                StringUtils_1.StringUtils.IsBlank(i) || (ScrollingTipsController_1.ScrollingTipsController
                    .ShowTipsByTextId(i), a.ResetSettingFailReason())
            }
            if (await this.ViewProxy.CardRecycle.TrySettingCardByHand(t)) return Log_1.Log.CheckInfo() && Log_1.Log
                .Info("PhantomArena", 10, "卡牌从手上回收成功", ["Id", t.Data.CardId], ["Index", t.Data.Index]), this
                .ViewProxy.RoundOverCheck.RepeatCheck(), this.vfu(), this.ViewProxy.CardRecycle.SetEffectActive(
                    2), await this.HandArea.DestroyCardByLibrary(t.Data.CardId), !0;
            const i = this.ViewProxy.CardRecycle.GetSettingFailReason();
            StringUtils_1.StringUtils.IsBlank(i) || (ScrollingTipsController_1.ScrollingTipsController
                    .ShowTipsByTextId(i), this.ViewProxy.CardRecycle.ResetSettingFailReason()), this.ViewProxy
                .CardRecycle.SetEffectActive(1), Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10,
                    "卡牌拖拽失败,返回手上", ["Id", t.Data.CardId]), await this.HandArea.ResetCardPosition(t), this.yfu()
        } else {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "引导拦截,卡牌回到手上", ["Id", t.Data.CardId]), this
                .FunctionalArea.SetAllCardProxyUseActiveState(!1, t);
            const a = this.FunctionalArea.GetNearlyAreaItemProxyByCard(t);
            a?.SetHoverStateActive(!1), this.yfu(), await this.HandArea.ResetCardPosition(t), this.ViewProxy
                .CardRecycle.SetEffectActive(1)
        }
        return !1
    }
    async CardEndDragByFunctional(t, a) {
        if (this.ViewProxy.BanButtonClickModule.ResumeButtonList("Drag"), this.FunctionalArea
            .RefreshStateByDragCard(t), await this.FunctionalArea.TryChangeCard(t, a)) return Log_1.Log
        .CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "卡牌从场上交换成功", ["Id", t.Data.CardId], ["OriginalIndex",
                a
            ], ["TargetIndex", t.Data.Index]), t.Data.Index !== a && this.ViewProxy.RoundOverCheck
        .RepeatCheck(), this.ViewProxy.CardRecycle.SetEffectActive(1), !0;
        var i = this.FunctionalArea.GetNearlyAreaItemProxyByCard(t);
        if (i) {
            const e = i.GetSettingFailReason();
            StringUtils_1.StringUtils.IsBlank(e) || (ScrollingTipsController_1.ScrollingTipsController
                .ShowTipsByTextId(e), i.ResetSettingFailReason())
        }
        if (await this.ViewProxy.CardRecycle.TrySettingCardByFunctional(t, a)) return Log_1.Log.CheckInfo() && Log_1
            .Log.Info("PhantomArena", 10, "卡牌从场上回收成功", ["Id", t.Data.CardId], ["Index", a]), this.ViewProxy
            .RoundOverCheck.RepeatCheck(), this.ViewProxy.CardRecycle.SetEffectActive(2), this.FunctionalArea
            .DestroyCardByLibrary(a), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .RefreshHandCardState), !0;
        const e = this.ViewProxy.CardRecycle.GetSettingFailReason();
        return StringUtils_1.StringUtils.IsBlank(e) || (ScrollingTipsController_1.ScrollingTipsController
                .ShowTipsByTextId(e), this.ViewProxy.CardRecycle.ResetSettingFailReason()), this.ViewProxy
            .CardRecycle.SetEffectActive(1), Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10,
                "卡牌拖拽失败,返回场上位置", ["Id", t.Data.CardId], ["Index", a]), await this.FunctionalArea.ResetCardPosition(
                a), !1
    }
    async MoveHandCardToRecycle(t, a) {
        this.ViewProxy.BanButtonClickModule.ResumeButtonList("Drag");
        var i = await this.ViewProxy.CardRecycle.TrySettingCardByHand(t, !0);
        this.FunctionalArea.GetCardProxyByIndex(a)
            ?.SetHoverStateActive(!1), this.FunctionalArea.SetAllCardProxyUseActiveState(!1, t), i ? (Log_1.Log
                .CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "怪物区卡牌通过手柄从场上回收成功", ["Id", t.Data.CardId], [
                    "Index", a
                ]), this.ViewProxy.RoundOverCheck.RepeatCheck(), this.ViewProxy.CardRecycle.SetEffectActive(2),
                await this.HandArea.HandToRecycle(t)) : (i = this.ViewProxy.CardRecycle.GetSettingFailReason(),
                StringUtils_1.StringUtils.IsBlank(i) || (ScrollingTipsController_1.ScrollingTipsController
                    .ShowTipsByTextId(i), this.ViewProxy.CardRecycle.ResetSettingFailReason()), this.ViewProxy
                .CardRecycle.SetEffectActive(1), await this.HandArea.ResetCardPosition(t))
    }
    async MoveFunctionalCardToRecycle(t, a, i) {
        this.ViewProxy.BanButtonClickModule.ResumeButtonList("Drag");
        var e = await this.ViewProxy.CardRecycle.TrySettingCardByFunctional(t, a, !0);
        this.FunctionalArea.GetCardProxyByIndex(i)
            ?.SetHoverStateActive(!1), this.FunctionalArea.SetAllCardProxyUseActiveState(!1, t), e ? (Log_1.Log
                .CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "变化区卡牌通过手柄从场上回收成功", ["Id", t.Data.CardId], [
                    "Index", i
                ]), this.ViewProxy.RoundOverCheck.RepeatCheck(), this.ViewProxy.CardRecycle.SetEffectActive(2),
                await this.FunctionalArea.FunctionalToRecycle(t), EventSystem_1.EventSystem.Emit(EventDefine_1
                    .EEventName.RefreshHandCardState)) : (e = this.ViewProxy.CardRecycle.GetSettingFailReason(),
                StringUtils_1.StringUtils.IsBlank(e) || (ScrollingTipsController_1.ScrollingTipsController
                    .ShowTipsByTextId(e), this.ViewProxy.CardRecycle.ResetSettingFailReason()), this.ViewProxy
                .CardRecycle.SetEffectActive(1), await this.FunctionalArea.ResetCardPosition(a))
    }
    P2u(t, a) {
        this.FunctionalArea.GetCardProxyByIndex(a)
            ?.SetHoverStateActive(!1), this.FunctionalArea.SetAllCardProxyUseActiveState(!1, t), this.ViewProxy
            .CardRecycle.SetEffectActive(1), this.ViewProxy.BanButtonClickModule.ResumeButtonList("Drag")
    }
    async ResetSelectCardToHand(t, a) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "手柄重置卡牌到手上", ["Id", t.Data.CardId], ["Index",
            a]), this.P2u(t, a), await this.HandArea.ResetCardPosition(t)
    }
    async ResetSelectCardToFunctional(t, a) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "手柄重置卡牌到场上", ["Id", t.Data.CardId], ["Index",
            a]), this.P2u(t, a), await this.FunctionalArea.ResetCardPosition(t.Data.Index)
    }
    ResetFunctionalToHand(t, a) {
        this.FunctionalArea.RemoveCard(a), this.HandArea.FunctionalToHand(t)
    }
    async TBm(t, a) {
        var i = new PhantomArenaCard_1.PhantomArenaCard;
        return i.RegisterCardLogic(PhantomArenaLogicFactory_1.PhantomArenaLogicFactory.CreateLogic(i, t
        .GetCardType(), this.ViewProxy)), await i.InitializePhantomArenaCard(t, a), i
    }
    async bBm(t, a, i) {
        const e = await this.TBm(t, i.AreaItem.GetRootItem()),
            n = (await i.SetCard(e), new CustomPromise_1.CustomPromise);
        t = {
            StartCallback: () => {
                e.SetActive(!0)
            },
            CompleteCallback: () => {
                e.StopSequence("DragUpHandtoTable"), e.PlaySequenceAsync("PutDownHandtoTable")
                    .finally(() => {
                        n.SetResult()
                    })
            },
            LocationCurveX: this.RecycleCurve,
            LocationCurveY: this.RecycleCurve,
            DurationTime: PhantomArenaDefine_1.PLAY_MOVE_DURATION
        };
        e.PlayLocationByItem(a, i.AreaItem.GetRootItem(), t), e.PlaySequenceWithoutStop("DragUpHandtoTable"),
            await n.Promise
    }
    async RBm(t, a) {
        var t = this.HandArea.GetCardProxy(t.CardId),
            i = t.GetCard();
        await t.CallHandCardToFight(a.AreaItem.GetRootItem()), await Promise.all([this.HandArea.RemoveCard(i), a
            .SetCard(i)
        ])
    }
    async CallHandCardListToFight(t) {
        var a = [];
        for (const n of t) {
            var i, e = n.kg1,
                e = ModelManager_1.ModelManager.PhantomArenaBattleModel.OwnData.GetBattleCardByCardId(e);
            e && (i = this.FunctionalArea.GetCardProxyByIndex(e.Index), a.push(this.RBm(e, i)))
        }
        await Promise.all(a)
    }
    async CallLibraryCardListToFight(t) {
        var a = [];
        for (const n of t) {
            var i, e = n.kg1,
                e = ModelManager_1.ModelManager.PhantomArenaBattleModel.OwnData.GetBattleCardByCardId(e);
            e && (i = this.FunctionalArea.GetCardProxyByIndex(e.Index), a.push(this.bBm(e, this.ViewProxy
                .GetOwnCardLibraryItem(), i)))
        }
        await Promise.all(a)
    }
    async GNm(t) {
        ModelManager_1.ModelManager.PhantomArenaBattleModel.IsOldBvb || (this.FiledArea =
            new PhantomArenaFieldArea_1.PhantomArenaFieldArea, this.FiledArea.RegisterViewProxy(this.ViewProxy),
            await this.FiledArea.CreateThenShowByActorAsync(t.GetOwner()))
    }
    async tnf() {
        var t;
        this.FieldEffect || (t = ModelManager_1.ModelManager.PhantomArenaBattleModel.OwnData.FieldData, this
                .FieldEffect = new PhantomArenaFieldEffectItem_1.PhantomArenaFieldEffectItem, await this.FieldEffect
                .CreateByPathAsync(t.FieldEffectResource, this.ViewProxy.GetSkillTriggerAttachItem()), this
                .FieldEffect.SetName(t.FieldName)), this.FieldEffect.PlayStart(), await this.ViewProxy
            .PlayShowFieldEffect()
    }
    async RefreshFiledArea() {
        await this.FiledArea?.Refresh(ModelManager_1.ModelManager.PhantomArenaBattleModel.OwnData.FieldData), this
            .RolePanel.RefreshField()
    }
    async ShowField() {
        await this.tnf(), await this.ShowFiledArea()
    }
    async ShowFiledArea() {
        await this.RefreshFiledArea(), this.SwitchFieldState(Info_1.Info.IsInGamepad())
    }
    async UnlockFiledArea() {
        await this.RefreshFiledArea(), this.SwitchFieldState(Info_1.Info.IsInGamepad())
    }
    SwitchFieldState(t) {
        this.FiledArea?.SwitchFieldState(!t), this.RolePanel.SwitchFieldState(t)
    }
}
exports.PhantomArenaOwnArea = PhantomArenaOwnArea;
//# sourceMappingURL=PhantomArenaOwnArea.js.map
