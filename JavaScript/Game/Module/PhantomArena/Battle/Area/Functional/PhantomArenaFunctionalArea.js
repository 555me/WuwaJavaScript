"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomArenaFunctionalArea = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../../Core/Common/Log"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    PhantomArenaDefine_1 = require("../../PhantomArenaDefine"),
    PhantomArenaAreaFunctionalItem_1 = require("./PhantomArenaAreaFunctionalItem"),
    PhantomArenaAreaFunctionalProxy_1 = require("./PhantomArenaAreaFunctionalProxy"),
    PhantomArenaAreaMonsterItem_1 = require("./PhantomArenaAreaMonsterItem"),
    PhantomArenaAreaMonsterProxy_1 = require("./PhantomArenaAreaMonsterProxy");
class PhantomArenaFunctionalArea extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.ParentArea = void 0, this.CardProxyMap = new Map, this.Zo1 = -1
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        await this.Ri1()
    }
    async Ri1() {
        var e = [this.GetItem(0), this.GetItem(1), this.GetItem(2), this.GetItem(3), this.GetItem(4), this
                .GetItem(5), this.GetItem(6)
            ],
            a = e.length,
            r = [];
        for (let t = 0; t < PhantomArenaDefine_1.functionAreaTypeList.length && !(t >= a); t++) {
            var i, n, s = e[t],
                o = PhantomArenaDefine_1.functionAreaTypeList[t];
            1 === o ? (i = new PhantomArenaAreaFunctionalItem_1.PhantomArenaAreaFunctionalItem, r.push(i
                    .CreateThenShowByActorAsync(s.GetOwner())), (n = new PhantomArenaAreaFunctionalProxy_1
                    .PhantomArenaAreaFunctionalProxy(t, this))
                .SetAreaItem(i), this.CardProxyMap.set(t, n), this.ParentArea.ViewProxy.CanvasManager
                .AddAreaCanvas(n)) : 0 === o && (i = new PhantomArenaAreaMonsterItem_1
                .PhantomArenaAreaMonsterItem, r.push(i.CreateThenShowByActorAsync(s.GetOwner())), (n =
                    new PhantomArenaAreaMonsterProxy_1.PhantomArenaAreaMonsterProxy(t, this))
                .SetAreaItem(i), this.CardProxyMap.set(t, n), this.ParentArea.ViewProxy.CanvasManager
                .AddAreaCanvas(n))
        }
        await Promise.all(r)
    }
    SetAllCardProxyUseActiveState(t, e) {
        for (const a of this.CardProxyMap.values()) t && a.CheckSettingCardCondition(e) ? a
            .SetCanUseStateActive(t) : a.SetCanUseStateActive(!1)
    }
    CheckSettingCardPosition(t) {
        for (const e of this.CardProxyMap.values())
            if (e.CheckSettingCardCondition(t)) return !0;
        return !1
    }
    RegisterBattleArea(t) {
        this.ParentArea = t
    }
    RefreshStateByDragCard(t) {
        let e = -1,
            a = PhantomArenaDefine_1.DISTANCE_MAX;
        for (var [r, i] of this.CardProxyMap) i.IsCanSettingCard(t) && i.Distance < a && (a = i.Distance, e =
        r);
        var n;
        this.Zo1 !== e && (-1 === this.Zo1 && -1 !== e ? this.SetAllCardProxyUseActiveState(!0, t) : -1 !== this
            .Zo1 && -1 === e && this.SetAllCardProxyUseActiveState(!1, t), -1 !== this.Zo1 && (n = this
                .CardProxyMap.get(this.Zo1)) && n.SetHoverStateActive(!1), -1 !== e && (n = this
                .CardProxyMap.get(e)) && n.SetHoverStateActive(!0), Log_1.Log.CheckInfo() && Log_1.Log.Info(
                "PhantomArena", 10, "找到放置区的位置", ["LastProxyIndex", this.Zo1], ["CurrentProxyIndex", e]),
            this.Zo1 = e)
    }
    RefreshStateByGamepad(t, e) {
        let a = -1;
        const r = this.CardProxyMap.get(e);
        if (r && r.CheckSettingCardCondition(t) && (a = e), this.Zo1 !== a) {
            if (-1 === this.Zo1 && -1 !== a ? this.SetAllCardProxyUseActiveState(!0, t) : -1 !== this.Zo1 && -
                1 === a && this.SetAllCardProxyUseActiveState(!1, t), -1 !== this.Zo1 && (e = this.CardProxyMap
                    .get(this.Zo1)) && e.SetHoverStateActive(!1), -1 !== a) {
                const r = this.CardProxyMap.get(a);
                r && r.SetHoverStateActive(!0)
            }
            Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "找到放置区的位置", ["LastProxyIndex", this
                .Zo1], ["CurrentProxyIndex", a]), this.Zo1 = a
        }
    }
    ResetLastProxyIndexByGamepad() {
        this.Zo1 = -1
    }
    CheckGuideCondition(t) {
        var e;
        return !this.ParentArea.ViewProxy.GuideManager.InGuiding || !(e = this.GetNearlyAreaItemProxyByCard(
            t)) || e.CheckGuideCondition(t)
    }
    async TrySettingCard(t, e, a) {
        if (this.SetAllCardProxyUseActiveState(!1, t), -1 === this.Zo1) return !1;
        var r = this.CardProxyMap.get(this.Zo1);
        if (a) {
            if (!await r.HandleCardSetting(t)) return r.SetHoverStateActive(!1), !1
        } else await r.SetCard(t);
        return r.SetHoverStateActive(!1), t.PlaySequenceWithoutStop("PutDownHandtoTable"), e !== this.Zo1 && t
            .PlaySpineAnimAndEffect("start", !1), this.Zo1 = -1, !0
    }
    GetNearlyAreaItemProxyByCard(t) {
        let e = PhantomArenaDefine_1.DISTANCE_MAX,
            a = void 0;
        for (const r of this.CardProxyMap.values()) r.IsCardNearlyAreaItem(t) && r.Distance < e && (e = r
            .Distance, a = r);
        return a
    }
    async TryChangeCard(t, e) {
        if (-1 === this.Zo1 || -1 === e) return !1;
        if (this.Zo1 === e) return await this.TrySettingCard(t, e, !1), !0;
        var a = this.CardProxyMap.get(this.Zo1);
        if (this.ParentArea.ViewProxy.GuideManager.InGuiding) return this.ParentArea.ViewProxy.GuideManager
            .ShowGuideTips(), a?.SetHoverStateActive(!1), this.SetAllCardProxyUseActiveState(!1, t), !1;
        if (1 === PhantomArenaDefine_1.functionAreaTypeList[this.Zo1]) {
            const r = await this.TrySettingCard(t, e, !0);
            if (r) {
                const i = this.CardProxyMap.get(e);
                await i.SetCard(void 0)
            }
            return r
        }
        if (!ModelManager_1.ModelManager.PhantomArenaBattleModel.CanSetSlotIndex(this.Zo1)) return !1;
        const r = await ControllerHolder_1.ControllerHolder.PhantomArenaBattleController
            .RequestPhantomBattleSlotInstead(e, this.Zo1);
        if (!r) return this.SetAllCardProxyUseActiveState(!1, t), a?.SetHoverStateActive(!1), !1;
        const i = this.CardProxyMap.get(e);
        var n, a = a?.Card;
        return a ? ((n = await this.TrySettingCard(t, e, !1)) && await i.ChangeCard(a), n) : (await i.SetCard(
            void 0), this.TrySettingCard(t, e, !1))
    }
    RemoveCard(t) {
        t = this.CardProxyMap.get(t);
        t && t.SetCard(void 0)
    }
    ResetCardSelectState(t) {
        t = this.CardProxyMap.get(t);
        t && t.ResetCardSelectState()
    }
    FinishBuffEffect(t) {
        t = this.CardProxyMap.get(t);
        t && t.SetCard(void 0)
    }
    ShowAddBuffEffect(t, e) {
        for (const r of this.CardProxyMap.values()) {
            var a;
            r.Card && e.includes(r.Card.Data.FightId) && (a = r, 1 === t ? a.AreaItem.SetBuffUpActive(!0) :
                2 === t && a.AreaItem.SetBuffDownActive(!0))
        }
    }
    RefreshBattleCard(t) {
        for (const e of this.CardProxyMap.values())
            if (e.Card && e.Card.Data.CardId === t) {
                e.Card.RefreshSelfAsync();
                break
            }
    }
    RefreshAllBattleCard() {
        for (const t of this.CardProxyMap.values()) t.Card && (Log_1.Log.CheckInfo() && Log_1.Log.Info(
                "PhantomArena", 10, "RefreshAllBattleCard", ["CardId", t.Card.Data.CardId]), t.Card
            .RefreshSelfAsync())
    }
    GetCardProxyByCardId(t) {
        for (const e of this.CardProxyMap.values())
            if (e.Card && e.Card.Data.CardId === t) return e
    }
    async DestroyCardByLibrary(t) {
        t = this.CardProxyMap.get(t);
        t && await t.DissolveByLibrary()
    }
    async ResetCardPosition(t) {
        t = this.CardProxyMap.get(t);
        t && await t.PlayResetPositionTween()
    }
    async RemoveCardToLibrary(t) {
        t = this.CardProxyMap.get(t);
        t && await t.PlayCardToLibraryTween()
    }
    async ResetFunctionalToMonster(t, e, a) {
        a = this.CardProxyMap.get(a), a && await a.SetCard(void 0), a = this.CardProxyMap.get(e);
        a && await a.ChangeCard(t)
    }
    async FunctionalCardToFunctionalTop(t, e, a) {
        t = this.CardProxyMap.get(t.Data.Index);
        t && (e = this.CardProxyMap.get(e)
            .AreaItem.GetRootItem(), await t.PlayFunctionalCardToFunctionalTopTween(e, a))
    }
    async CopyCardListToFight(t) {
        var e = [];
        for (const i of t) {
            var a = ModelManager_1.ModelManager.PhantomArenaBattleModel.OwnData.GetBattleCardByCardId(i.kg1),
                r = this.CardProxyMap.get(a.Index);
            e.push(r.CopyCard(a))
        }
        await Promise.all(e)
    }
    async PlayDamageHitEffect(t, e) {
        t = this.GetCardProxyByCardId(t);
        t && await t.Card?.PlayHitEffect(e)
    }
    async FunctionalToRecycle(t) {
        t = this.CardProxyMap.get(t.Data.Index);
        t && await t.PlayFunctionalCardToRecycleTween()
    }
    GetCardProxyByIndex(t) {
        return this.CardProxyMap.get(t)
    }
    async RefreshEffect(t, e) {
        t = this.GetCardProxyByCardId(t);
        t && await t.Card?.RefreshEffect(e)
    }
    async ReconstructFightCardToRecycle(t) {
        var e = [];
        for (const r of t) {
            var a = this.GetCardProxyByCardId(r);
            a && (this.ParentArea.ViewProxy.CancelSelectedCard(), e.push(a.PlayFunctionalCardToRecycleTween()))
        }
        await Promise.all(e)
    }
    GetGuideUiItemAndUiItemForShowEx(t) {
        if (t && !(t.length < 3)) {
            var e = t[0];
            if ("BattleCard" === e) return a = parseInt(t[2]), this.CardProxyMap.get(a)
                ?.Card?.GetGuideUiItemAndUiItemForShowEx(t);
            if ("BattleCardById" === e || "BattleCardSkillById" === e) {
                var a = Array.from(this.CardProxyMap.values()),
                    r = parseInt(t[2]);
                for (const i of a)
                    if (i.Card?.Data?.ConfigId === r) return i.Card.GetGuideUiItemAndUiItemForShowEx(t)
            }
        }
    }
}
exports.PhantomArenaFunctionalArea = PhantomArenaFunctionalArea;
//# sourceMappingURL=PhantomArenaFunctionalArea.js.map
