"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomArenaHandArea = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../../Core/Common/Log"),
    TimerSystem_1 = require("../../../../../../Core/Timer/TimerSystem"),
    Transform_1 = require("../../../../../../Core/Utils/Math/Transform"),
    Vector_1 = require("../../../../../../Core/Utils/Math/Vector"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    UiSequencePlayer_1 = require("../../../../../Ui/Base/UiSequencePlayer"),
    PhantomArenaLogicFactory_1 = require("../../Card/Logic/PhantomArenaLogicFactory"),
    PhantomArenaCard_1 = require("../../Card/PhantomArenaCard"),
    PhantomArenaDefine_1 = require("../../PhantomArenaDefine"),
    PhantomArenaHandAreaItem_1 = require("./PhantomArenaHandAreaItem"),
    PhantomArenaHandCardProxy_1 = require("./PhantomArenaHandCardProxy");
class PhantomArenaHandArea extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.CardMap = new Map, this.Area = void 0, this.Layout = void 0, this
            .ItemWorldTrans = Transform_1.Transform.Create(), this.TempCardPos = Vector_1.Vector.Create(), this
            .TotalWidth = 0, this.TotalHeight = 0, this.GridWidth = 0, this.OriginalSpace = 0, this
            .OriginalOffset = 0, this.Sequence = void 0, this.IsLayoutHoist = !1, this.IsFirstTimeDrawCard = !0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIHorizontalLayout]
        ]
    }
    OnStart() {
        this.Sequence = new UiSequencePlayer_1.UiSequencePlayer(this.RootItem), this.Layout = this
            .GetHorizontalLayout(0), this.Layout.bUseOriginalChildrenOrder = !0, this.OriginalSpace = this
            .Layout.GetSpacing(), this.ItemWorldTrans.FromUeTransform(this.RootItem.K2_GetComponentToWorld()),
            this.OriginalOffset = this.RootItem.GetAnchorOffsetY(), this.TotalWidth = this.Layout.RootUIComp
            .GetWidth(), this.TotalHeight = this.Layout.RootUIComp.GetHeight()
    }
    OnBeforeDestroy() {
        this.Sequence.Clear()
    }
    async UA_() {
        var a = new PhantomArenaHandAreaItem_1.PhantomArenaHandAreaItem;
        return await a.CreateThenShowByResourceIdAsync("UiItem_HeadAreaItem", this.RootItem), a
    }
    iu1() {
        let a = this.OriginalSpace;
        var t = PhantomArenaDefine_1.HANDCARD_LIMIT * this.GridWidth + (PhantomArenaDefine_1.HANDCARD_LIMIT -
            1) * this.OriginalSpace;
        this.CardMap.size > PhantomArenaDefine_1.HANDCARD_LIMIT && (t = t - this.CardMap.size * this.GridWidth,
                a = t / (this.CardMap.size - 1)), this.Layout.SetSpacing(a), Log_1.Log.CheckInfo() && Log_1.Log
            .Info("PhantomArena", 10, "[CalculateLayoutSpace]", ["Space", a])
    }
    async ru1(a) {
        var t = new PhantomArenaHandCardProxy_1.PhantomArenaHandCardProxy,
            e = (this.CardMap.set(a, t), await this.UA_()),
            a = (await e.PlayMoveInSequence(), this.GridWidth = e.GetRootItem()
                .GetWidth(), ModelManager_1.ModelManager.PhantomArenaBattleModel.OwnData
                .GetHandCardDataByCardId(a)),
            i = new PhantomArenaCard_1.PhantomArenaCard;
        return i.RegisterCardLogic(PhantomArenaLogicFactory_1.PhantomArenaLogicFactory.CreateLogic(i, a
                .GetCardType(), this.Area.ViewProxy)), t.Init(i, e, this.Area), await i
            .InitializePhantomArenaCard(a, e.GetRootItem()), i
    }
    async ou1(a) {
        var t = new PhantomArenaHandCardProxy_1.PhantomArenaHandCardProxy,
            e = (this.CardMap.set(a.Data.CardId, t), await this.UA_());
        t.Init(a, e, this.Area), await e.PlayMoveInSequence()
    }
    async yiu() {
        var a, t, e, i = ModelManager_1.ModelManager.PhantomArenaBattleModel.OwnData.GetHandCardIdList(),
            r = (Log_1.Log.CheckInfo() && Log_1.Log.Info("PhantomArena", 10, "初始化手牌", ["Id", i]), []);
        for ([a, t] of this.CardMap) {
            const n = i.indexOf(a);
            0 <= n ? (i.splice(n, 1), e = ModelManager_1.ModelManager.PhantomArenaBattleModel.OwnData
                .GetHandCardDataByCardId(a), r.push(t.RefreshCardData(e))) : (this.CardMap.delete(a), r
                .push(t.Clear()))
        }
        await Promise.all(r);
        var s = [];
        for (const o of i) s.push(this.ru1(o));
        await Promise.all(s);
        let n = 0;
        for (const h of this.CardMap.values()) h.SetHierarchyIndex(n), n++;
        this.iu1()
    }
    async chu(a) {
        var t = [];
        for (const e of a) t.push(this.ru1(e));
        await Promise.all(t), this.iu1()
    }
    async IRf(a) {
        let t = 1;
        var e = [],
            i = [];
        for (const s of this.CardMap.values()) s.GetCard()
            .Data.IsField || (e.push(s.PlayStartTimeLocationTween(a, t * PhantomArenaDefine_1
                .PLAY_STARTTIME_CARD_TWEEN_DELAY)), t++);
        await Promise.all(e);
        let r = 1;
        for (const n of this.CardMap.values()) n.GetCard()
            .Data.IsField && (i.push(n.PlayStartTimeLocationTween(a, r * PhantomArenaDefine_1
                .PLAY_STARTTIME_CARD_TWEEN_DELAY)), r++);
        await Promise.all(i)
    }
    async TRf(a) {
        var t = [];
        let e = 1;
        for (const i of this.CardMap.values()) i.IsNoAllowDiscard() || (t.push(i.PlayStartTimeLocationTween(a,
            e * PhantomArenaDefine_1.PLAY_STARTTIME_CARD_TWEEN_DELAY)), e++);
        await Promise.all(t)
    }
    async knu(a) {
        this.IsFirstTimeDrawCard ? (this.IsFirstTimeDrawCard = !1, await this.IRf(a)) : await this.TRf(a)
    }
    async Onu(a) {
        var t = [];
        let e = 1;
        for (const i of this.CardMap.values()) i.IsNoAllowDiscard() || (t.push(i.PlayEndTimeLocationTween(a, e *
            PhantomArenaDefine_1.PLAY_STARTTIME_CARD_TWEEN_DELAY)), e++);
        await Promise.all(t)
    }
    async dhu(a, t) {
        var e = [];
        let i = 1;
        var r = [];
        for (const o of t) {
            var s = this.CardMap.get(o);
            s && (r.push(s), this.CardMap.delete(o), e.push(s.PlayDiscardCardTween(a, i * PhantomArenaDefine_1
                .PLAY_STARTTIME_CARD_TWEEN_DELAY))), i++
        }
        await Promise.all(e);
        var n = [];
        for (const h of r) n.push(h.RemoveBySequence());
        await Promise.all(n), this.iu1()
    }
    async mhu(a, t) {
        var e = [];
        let i = 1;
        for (const s of t) {
            var r = this.CardMap.get(s);
            r && e.push(r.PlayStartTimeLocationTween(a, i * PhantomArenaDefine_1
                .PLAY_STARTTIME_CARD_TWEEN_DELAY)), i++
        }
        await Promise.all(e)
    }
    async fhu(a) {
        var t = [];
        let e = 1;
        for (const r of a) {
            var i = this.CardMap.get(r);
            i && t.push(i.PlayHandRecycleCardTween(e * PhantomArenaDefine_1.PLAY_STARTTIME_CARD_TWEEN_DELAY)),
                this.CardMap.delete(r), e++
        }
        await Promise.all(t), this.iu1()
    }
    async ghu(a) {
        a = this.CardMap.get(a);
        a && await a.PlayResetPositionTween()
    }
    async v7c(a, t, e) {
        a = this.CardMap.get(a);
        a && await a.PlayHandToFunctionalTopTween(t, e)
    }
    CheckCardOutHandArea(a) {
        return this.TempCardPos.FromUeVector(a.GetWorldLocation()), this.ItemWorldTrans
            .InverseTransformPosition(this.TempCardPos, this.TempCardPos), this.TempCardPos.Y - a.HalfHeight >
            this.TotalHeight || this.TempCardPos.Y + a.HalfHeight < 0 || this.TempCardPos.X + a.HalfWidth < -
            this.TotalWidth / 2 || this.TempCardPos.X - a.HalfWidth > this.TotalWidth / 2
    }
    RegisterBattleArea(a) {
        this.Area = a
    }
    async DestroyCardByLibrary(a) {
        var t = this.CardMap.get(a);
        t && (this.CardMap.delete(a), await t.DissolveByLibrary(), this.iu1())
    }
    HoistLayout() {
        this.IsLayoutHoist || (this.IsLayoutHoist = !0, this.Sequence.StopPrevSequence(!1, !0), this.Sequence
            .PlaySequencePurely("Up"), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .OnPhantomArenaHandCardsShowHideChange, !0))
    }
    LowerLayout() {
        this.IsLayoutHoist && (this.IsLayoutHoist = !1, this.Sequence.StopPrevSequence(!1, !0), this.Sequence
            .PlaySequencePurely("Down"), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .OnPhantomArenaHandCardsShowHideChange, !1))
    }
    SwitchLayoutHoist() {
        this.IsLayoutHoist ? this.LowerLayout() : this.HoistLayout()
    }
    GetCardProxy(a) {
        return this.CardMap.get(a)
    }
    GetCardProxyByIndex(t) {
        if (!(t < 0 || t >= this.CardMap.size)) {
            let a = 0;
            for (const e of this.CardMap.values()) {
                if (a === t) return e;
                a++
            }
        }
    }
    RefreshHandCardSequence() {
        for (const a of this.CardMap.values()) !a.IsInit || a.CheckCardOutHandArea() || a.PlayInHandSequence()
    }
    async StartTimeDrawCard(a) {
        await this.yiu(), ControllerHolder_1.ControllerHolder.UiNavigationNewController
            .MarkViewHandleRefreshNavigationDirty(), await TimerSystem_1.GameplayTimerSystem.Wait(TimerSystem_1
                .MIN_TIME), await this.knu(a)
    }
    async EndTimeDiscardCard(a) {
        await this.Onu(a);
        for (var [t, e] of this.CardMap) e.IsNoAllowDiscard() || (e.Remove(), this.CardMap.delete(t))
    }
    async DiscardCard(a, t) {
        await this.dhu(a, t)
    }
    async AddCard(a) {
        var t = this.Area.ViewProxy.GetOwnCardLibraryItem();
        await this.chu(a), await TimerSystem_1.GameplayTimerSystem.Wait(TimerSystem_1.MIN_TIME), await this.mhu(
            t, a), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnHandAreaAddCard, a)
    }
    async RecycleCard(a) {
        await this.fhu(a)
    }
    async ResetCardPosition(a) {
        await this.ghu(a.Data.CardId)
    }
    async RemoveCard(a) {
        var t = this.CardMap.get(a.Data.CardId);
        t && (this.CardMap.delete(a.Data.CardId), await t.RemoveBySequence(), this.iu1())
    }
    async FunctionalToHand(a) {
        await this.ou1(a), this.iu1(), await TimerSystem_1.GameplayTimerSystem.Wait(TimerSystem_1.MIN_TIME),
            await this.ghu(a.Data.CardId)
    }
    async HandToRecycle(a) {
        await this.fhu([a.Data.CardId])
    }
    async HandCardToFunctionalTop(a, t, e) {
        await this.v7c(a.Data.CardId, t, e)
    }
    async ReconstructHandCardToRecycle(a) {
        await this.fhu(a)
    }
    GetGuideUiItemAndUiItemForShowEx(a) {
        if (a && !(a.length < 1)) {
            var t = a[0];
            if ("HandCard" !== t) return "HandArea" === t ? Array.from(this.CardMap.values())[0]
                ?.GetGuideUiItemAndUiItemForShowEx(a) : void 0;
            if (!(a.length < 2)) {
                var t = a[1],
                    e = Array.from(this.CardMap.values());
                if ("ConfigId" === t) {
                    var i = Number(a[2]);
                    for (const r of e)
                        if (r.GetCard()
                            .Data.ConfigId === i) return r.GetGuideUiItemAndUiItemForShowEx(a)
                }
                return e[parseInt(a[1])]?.GetGuideUiItemAndUiItemForShowEx(a)
            }
        }
    }
}
exports.PhantomArenaHandArea = PhantomArenaHandArea;
//# sourceMappingURL=PhantomArenaHandArea.js.map
