"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.OpponentFunctionArea = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../Core/Common/Log"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    PhantomArenaAreaFunctionalItem_1 = require("../Area/Functional/PhantomArenaAreaFunctionalItem"),
    PhantomArenaAreaMonsterItem_1 = require("../Area/Functional/PhantomArenaAreaMonsterItem"),
    PhantomArenaDefine_1 = require("../PhantomArenaDefine"),
    OpponentFunctionalProxy_1 = require("./OpponentFunctionalProxy"),
    OpponentMonsterProxy_1 = require("./OpponentMonsterProxy");
class OpponentFunctionArea extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.ParentArea = void 0, this.CardProxyMap = new Map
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
        var a = [this.GetItem(0), this.GetItem(1), this.GetItem(2), this.GetItem(3), this.GetItem(4), this
                .GetItem(5), this.GetItem(6)
            ],
            e = a.length,
            r = [];
        for (let t = 0; t < PhantomArenaDefine_1.functionAreaTypeList.length && !(t >= e); t++) {
            var n, o = a[t];
            let e = void 0;
            0 === PhantomArenaDefine_1.functionAreaTypeList[t] ? (n = new PhantomArenaAreaMonsterItem_1
                    .PhantomArenaAreaMonsterItem, r.push(n.CreateThenShowByActorAsync(o.GetOwner())), (e =
                        new OpponentMonsterProxy_1.OpponentMonsterProxy(t, this))
                    .SetAreaItem(n)) : (n = new PhantomArenaAreaFunctionalItem_1.PhantomArenaAreaFunctionalItem,
                    r.push(n.CreateThenShowByActorAsync(o.GetOwner())), (e = new OpponentFunctionalProxy_1
                        .OpponentFunctionalProxy(t, this))
                    .SetAreaItem(n)), this.CardProxyMap.set(t, e), this.ParentArea.ViewProxy.CanvasManager
                .AddAreaCanvas(e)
        }
        await Promise.all(r)
    }
    RegisterBattleArea(e) {
        this.ParentArea = e
    }
    async TrySettingCard(e, t) {
        var a, t = this.CardProxyMap.get(t);
        t && (a = this.ParentArea.HandArea.GetLayoutItem(), await t.SetCard(e, a))
    }
    async TrySettingCardFromLibrary(e, t) {
        var a, t = this.CardProxyMap.get(t);
        t && (a = this.ParentArea.ViewProxy.GetOpponentCardLibraryItem(), await t.SetCard(e, a))
    }
    async TryEvolveCard(e, t) {
        t = this.CardProxyMap.get(t);
        t && await t.EvolveCard(e)
    }
    async TryUseCardSkill(e) {
        let t = void 0;
        for (const a of this.CardProxyMap.values())
            if (!a.IsMonster) {
                t = a;
                break
            } t && await t.UseCardSkill(e)
    }
    async TryChangeCard(e, t) {
        var a, r; - 1 === e || -1 === t ? Log_1.Log.CheckError() && Log_1.Log.Error("PhantomArena", 10,
            "Npc交换卡牌索引不能为-1") : e === t ? Log_1.Log.CheckError() && Log_1.Log.Error("PhantomArena", 10,
            "Npc交换卡牌索引不能一样") : (e = this.CardProxyMap.get(e), t = this.CardProxyMap.get(t), a = e.Card, r =
            t.Card, a || r ? await Promise.all([e.ChangeCard(r), t.ChangeCard(a)]) : Log_1.Log
        .CheckError() && Log_1.Log.Error("PhantomArena", 10, "Npc交换卡牌不能都为空"))
    }
    async BackToRecycle(e) {
        e = this.CardProxyMap.get(e);
        e && await e.PlayBackToRecycleTween()
    }
    ShowAddBuffEffect(e, t) {
        for (const r of this.CardProxyMap.values()) {
            var a;
            r.Card && t.includes(r.Card.Data.FightId) && (a = r, 1 === e ? a.AreaItem.SetBuffUpActive(!0) :
                2 === e && a.AreaItem.SetBuffDownActive(!0))
        }
    }
    async DestroyCardByIndex(e) {
        e = this.CardProxyMap.get(e);
        e && await e.DissolveCard()
    }
    RefreshBattleCard(e) {
        for (const t of this.CardProxyMap.values())
            if (t.Card && t.Card.Data.CardId === e) {
                t.Card.RefreshSelfAsync();
                break
            }
    }
    RefreshAllBattleCard() {
        for (const e of this.CardProxyMap.values()) e.Card && e.Card.RefreshSelfAsync()
    }
    GetCardProxyByCardId(e) {
        for (const t of this.CardProxyMap.values())
            if (t.Card && t.Card.Data.CardId === e) return t
    }
    GetCardProxyByIndex(e) {
        return this.CardProxyMap.get(e)
    }
    async CopyCardListToFight(e) {
        var t = [];
        for (const r of e) {
            var a = ModelManager_1.ModelManager.PhantomArenaBattleModel.OpponentData.GetBattleCardByCardId(r
                    .kg1),
                a = this.CardProxyMap.get(a.Index);
            t.push(a.CopyCard(r.kg1))
        }
        await Promise.all(t)
    }
    async PlayDamageHitEffect(e, t) {
        e = this.GetCardProxyByCardId(e);
        e && await e.Card?.PlayHitEffect(t)
    }
    async ReconstructFightCardToRecycle(e) {
        var t = [];
        for (const r of e) {
            var a = this.GetCardProxyByCardId(r);
            a && t.push(a.PlayBackToRecycleTween())
        }
        await Promise.all(t)
    }
    GetGuideUiItemAndUiItemForShowEx(e) {
        if (e && !(e.length < 3)) {
            var t = e[0];
            if ("BattleCard" === t) return a = parseInt(e[2]), this.CardProxyMap.get(a)
                ?.Card?.GetGuideUiItemAndUiItemForShowEx(e);
            if ("BattleCardById" === t || "BattleCardSkillById" === t) {
                var a = Array.from(this.CardProxyMap.values()),
                    r = parseInt(e[2]);
                for (const n of a)
                    if (n.Card?.Data?.ConfigId === r) return n.Card.GetGuideUiItemAndUiItemForShowEx(e)
            }
        }
    }
}
exports.OpponentFunctionArea = OpponentFunctionArea;
//# sourceMappingURL=OpponentFunctionArea.js.map
