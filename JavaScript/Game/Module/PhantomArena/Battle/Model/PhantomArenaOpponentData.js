"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PhantomArenaOpponentData = void 0;
const CustomPromise_1 = require("../../../../../Core/Common/CustomPromise");
Log_1 = require("../../../../../Core/Common/Log");
Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
PhantomArenaAiOperationFactory_1 = require("../Ai/PhantomArenaAiOperationFactory");
PhantomArenaCardTaskData_1 = require("./PhantomArenaCardTaskData");
PhantomArenaFieldData_1 = require("./PhantomArenaFieldData");
PhantomArenaRecycleData_1 = require("./PhantomArenaRecycleData");
PhantomCardData_1 = require("./PhantomCardData");
class PhantomArenaOpponentData
{

    constructor()
    {

        this.RoleId = 0;
        this.FightId = 0;
        this.CardLibraryNum = 0;
        this.LastHandCardNum = 0;
        this.HandCardNum = 0;
        this.Xou = new Map;
        this.You = new Map;
        this.CanEvolveNum = 0;
        this.TaskData = void 0;
        this.FieldData = void 0;
        this.RecycleData = void 0;
        this.InitPromise = void 0;
        this.pD1 = new Map;
        this.vD1 = new Map;
        this.yD1 = [];
        this.IsFieldActive = !1;
        this.PrevShowLifeInternal = 0
    }
    CreateInitPromise()
    {

        this.InitPromise = new CustomPromise_1.CustomPromise
    }
    InitPlayerData(t)
    {

        this.Xou.clear();
        this.You.clear();
        this.RoleId = t.Ng1;
        this.HandCardNum = t.Hg1;
        this.RefreshCardLibraryNum(t.jg1);
        this.RefreshCanEvolveNum(t.eC1);
        this.Vvu(t.Vg1)
    }
    InitNpcAiOperationData(t)
    {

        this.yD1 = [];
        for (const a of t) this.SD1(a.vC1);
        this.MD1(a.yC1);
        this.ED1(a.eE1);
        this.ID1(a.pC1);
        this.TD1(a.tE1);
        this.bD1(a.iE1);
        this.RD1(a.rE1);
        this.LD1(a.oE1);
        this.wD1(a.nE1);
        this.AD1(a.sE1);
        this.hG1(a.J21);
        this.lG1(a.Z21);
        this.V81(a.N81);
        this.Wou(a.$ou);
        this.phu(a.Xau);
        this.Quu(a.xuu);
        this.X$m(a.B$m);
        this.InitPromise?.SetResult(void 0);
        this.InitPromise = void 0
    }
    GetNpcAiOperationList()
    {

        return this.yD1
    }
    RefreshHandCardNum(t; a = !0)
    {

        this.LastHandCardNum = this.HandCardNum;
        this.HandCardNum = t, a && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OpponentHandCardChange)
    }
    RefreshCardLibraryNum(t)
    {

        this.CardLibraryNum = t, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OpponentCardLibraryChange)
    }
    RefreshCanEvolveNum(t)
    {

        this.CanEvolveNum = t
    }
    Vvu(t)
    {

        var a = [];
        for (const r of Object.keys(t))
        {

            var e = Number(r);
            this.Xou.set(e, t[r]), a.push(e)
        }
    }
    RefreshBattleStatus(t)
    {

        var a = [];
        for (const r of Object.keys(t))
        {

            var e = Number(r);
            this.Xou.set(e, t[r]), a.push(e)
        }
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OpponentBattleStatusChange, a)
    }
    RefreshBattleHpStatus(t, a)
    {

        this.Xou.set(Protocol_1.Aki.Protocol.qC1.Proto_PhantomBattleLife, t), a && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OpponentBattleStatusChange, [Protocol_1.Aki.Protocol.qC1.Proto_PhantomBattleLife])
    }
    RefreshBattleAttr(t)
    {

        var a = [];
        for (const r of Object.keys(t))
        {

            var e = Number(r);
            this.You.set(e, t[r]), a.push(e)
        }
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OpponentBattleAttrChange, a)
    }
    GetBattleStatusValue(t)
    {

        return this.Xou.get(t) ?? 0
    }
    GetBattleBattleAttr(t)
    {

        return this.You.get(t) ?? 0
    }
    RefreshCardAttr(t, a)
    {

        for (const e of this.pD1.values()) e.FightId === t && e.RefreshFightAttr(a);
        t === this.FieldData?.CardData?.FightId && this.FieldData?.CardData.RefreshFightAttr(a)
    }
    RemoveBattleCardDataByIndex(t)
    {

        t = this.vD1.get(t);
        return !!t && this.UD1(t)
    }
    UD1(t)
    {

        var a = this.pD1.delete(t.CardId);
        t = this.vD1.delete(t.Index);
        return a && t
    }
    SetBattleCardData(t)
    {

        var a = new PhantomCardData_1.PhantomCardData(!0);
        a.RefreshFightData(t);
        this.RemoveBattleCardDataByIndex(a.Index);
        this.pD1.set(a.CardId, a);
        this.vD1.set(a.Index, a)
    }
    SetBattleCardDataList(t)
    {

        for (const a of t) this.SetBattleCardData(a)
    }
    NotifyExchangeBattleCard(t)
    {

        var a;
        e = this.GetCardDataByFightId(t[0].dX1);
        e && (e && e.Index !== t[1]?.mX1 ? Log_1.Log.CheckError() && Log_1.Log.Error("PhantomArena", 10, "卡牌A位置不正确,不满足交换条件", ["AfterPos", t[0].mX1], ["Index", e.Index]) : (a = this.vD1.get(t[0].mX1)) && a.FightId !== t[1]?.dX1 ? Log_1.Log.CheckError() && Log_1.Log.Error("PhantomArena", 10, "卡牌B位置不正确,不满足交换条件", ["AfterPos", t[1].mX1], ["Index", a.Index]) : (this.ExchangeBattleCard(e.Index, t[0].mX1), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.NotifyBattleCardChange, !1, e.Index, t[1].mX1)))
    }
    ExchangeBattleCard(t, a)
    {

        var e = this.vD1.get(t);
        r = this.vD1.get(a);
        this.vD1.delete(t);
        this.vD1.delete(a), e && (e.Index = a; this.vD1.set(e.Index, e)), r && (r.Index = t; this.vD1.set(r.Index, r))
    }
    BackToLibrary(t)
    {

        this.RefreshCardLibraryNum(t.aE1);
        this.RefreshHandCardNum(t.Hg1, !1)
    }
    BackSlotCardToLibrary(t, a)
    {

        this.RemoveBattleCardDataByIndex(t);
        this.RefreshCardLibraryNum(a)
    }
    ReverseCard(t)
    {

        this.RefreshCardLibraryNum(t.aE1);
        this.RefreshHandCardNum(t.Hg1)
    }
    GetBattleCardIndexByCardId(t)
    {

        t = this.pD1.get(t);
        return t ? t.Index : -1
    }
    GetBattleCardIndexList(t)
    {

        var a = [];
        for (const e of this.pD1.values()) t.includes(e.FightId) && a.push(e.Index);
        return a
    }
    GetBattleCardByCardId(t)
    {

        return this.pD1.get(t)
    }
    GetFightIdList(t)
    {

        var a = [];
        for (const r of t)
        {

            var e = this.pD1.get(r);
            e && a.push(e.FightId)
        }
        return a
    }
    GetCardDataByFightId(t)
    {

        for (const a of this.pD1.values())
            if (a.FightId === t) return a
    }
    GetCardDataByIndex(t)
    {

        return this.vD1.get(t)
    }
    GetCardDataList()
    {

        return Array.from(this.pD1.values())
    }
    ClearHandData()
    {

        this.HandCardNum = 0
    }
    InitTaskData(t)
    {

        this.TaskData = new PhantomArenaCardTaskData_1.PhantomArenaCardTaskData(!1);
        this.TaskData.SetTaskData(t)
    }
    RefreshTaskData(t)
    {

        this.TaskData ? this.TaskData.SetTaskData(t) : Log_1.Log.CheckError() && Log_1.Log.Error("PhantomArena", 10, "任务数据为空")
    }
    InitFieldData()
    {

        this.FieldData = new PhantomArenaFieldData_1.PhantomArenaFieldData
    }
    RefreshFieldLockData(t; a = !0)
    {

        this.FieldData && (this.FieldData.SetSealRemainRound(t), a) && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OpponentSealFieldChange, t)
    }
    InitRecycleData()
    {

        this.RecycleData = new PhantomArenaRecycleData_1.PhantomArenaRecycleData
    }
    RefreshRecycleLockData(t)
    {

        this.RecycleData && (this.RecycleData.SealRemainRound = t)
    }
    CreatePhantomCardData(t, a)
    {

        var e = new PhantomCardData_1.PhantomCardData(!0);
        return e.InitDataByNpc(t, a), e
    }
    HasFourCostInHand()
    {

        if (!this.TaskData || !this.TaskData.IsAllFinish || !this.TaskData.IsExecuteFourCostLogic) return !1;
        for (const t of this.pD1.values())
            if (t.IsFourCost) return !1;
        return !0
    }
    RemoveFightCardListToRecycle(t)
    {

        for (const e of t)
        {

            var a = this.pD1.get(e);
            this.UD1(a)
        }
    }
    SD1(t)
    {

        t && (t = PhantomArenaAiOperationFactory_1.PhantomArenaAiOperationFactory.GetAiOperation(1, t); this.yD1.push(t))
    }
    MD1(t)
    {

        t && (t = PhantomArenaAiOperationFactory_1.PhantomArenaAiOperationFactory.GetAiOperation(2, t); this.yD1.push(t))
    }
    ED1(t)
    {

        t && (t = PhantomArenaAiOperationFactory_1.PhantomArenaAiOperationFactory.GetAiOperation(7, t); this.yD1.push(t))
    }
    ID1(t)
    {

        t && (t = PhantomArenaAiOperationFactory_1.PhantomArenaAiOperationFactory.GetAiOperation(5, t); this.yD1.push(t))
    }
    TD1(t)
    {

        t && (t = PhantomArenaAiOperationFactory_1.PhantomArenaAiOperationFactory.GetAiOperation(4, t); this.yD1.push(t))
    }
    bD1(t)
    {

        t && (t = PhantomArenaAiOperationFactory_1.PhantomArenaAiOperationFactory.GetAiOperation(3, t); this.yD1.push(t))
    }
    RD1(t)
    {

        t && (t = PhantomArenaAiOperationFactory_1.PhantomArenaAiOperationFactory.GetAiOperation(8, t); this.yD1.push(t))
    }
    LD1(t)
    {

        t && (t = PhantomArenaAiOperationFactory_1.PhantomArenaAiOperationFactory.GetAiOperation(9, t); this.yD1.push(t))
    }
    wD1(t)
    {

        t && (t = PhantomArenaAiOperationFactory_1.PhantomArenaAiOperationFactory.GetAiOperation(0, t); this.yD1.push(t))
    }
    AD1(t)
    {

        t && (t = PhantomArenaAiOperationFactory_1.PhantomArenaAiOperationFactory.GetAiOperation(6, t); this.yD1.push(t))
    }
    hG1(t)
    {

        t && (t = PhantomArenaAiOperationFactory_1.PhantomArenaAiOperationFactory.GetAiOperation(10, t); this.yD1.push(t))
    }
    lG1(t)
    {

        t && (t = PhantomArenaAiOperationFactory_1.PhantomArenaAiOperationFactory.GetAiOperation(11, t); this.yD1.push(t))
    }
    V81(t)
    {

        t && (t = PhantomArenaAiOperationFactory_1.PhantomArenaAiOperationFactory.GetAiOperation(12, t); this.yD1.push(t))
    }
    Wou(t)
    {

        t && (t = PhantomArenaAiOperationFactory_1.PhantomArenaAiOperationFactory.GetAiOperation(13, t); this.yD1.push(t))
    }
    phu(t)
    {

        t && (t = PhantomArenaAiOperationFactory_1.PhantomArenaAiOperationFactory.GetAiOperation(14, t); this.yD1.push(t))
    }
    Quu(t)
    {

        t && (t = PhantomArenaAiOperationFactory_1.PhantomArenaAiOperationFactory.GetAiOperation(15, t); this.yD1.push(t))
    }
    X$m(t)
    {

        t && (t = PhantomArenaAiOperationFactory_1.PhantomArenaAiOperationFactory.GetAiOperation(16, t); this.yD1.push(t))
    }
    SetPrevShowLife(t)
    {

        this.PrevShowLifeInternal = t
    }
    get PrevShowLife()
    {

        return this.PrevShowLifeInternal
    }
}
exports.PhantomArenaOpponentData = PhantomArenaOpponentData;
//# sourceMappingURL=PhantomArenaOpponentData.js.map
