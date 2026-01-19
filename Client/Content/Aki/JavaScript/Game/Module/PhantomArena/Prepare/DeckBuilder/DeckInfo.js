"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DeckInfo = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    PhantomArenaDefine_1 = require("../../PhantomArenaDefine");
class DeckInfo {
    constructor() {
        this.L81 = PhantomArenaDefine_1.DECK_ID_NONE, this.w81 = PhantomArenaDefine_1.DECK_ID_NONE, this.eP1 = "", this.BV1 = !1, this.zTu = 0, this.sGm = void 0, this.tP1 = [], this.iP1 = new Map, this.kV1 = new Map, this.Mbu = new Map, this.rP1 = [], this.JTu = void 0, this.zQm = void 0, this.Sbu = new Map, this.ZTu = 0, this.aGm = 0, this.JQm = 0, this.sP1 = 0, this.aP1 = 0, this.OV1 = 0, this.ebu = 0, this.hGm = 0, this.ZQm = 0, this.GV1 = 0, this.tbu = !1, this.eKm = 0, this.tKm = 0
    }
    DeepCopy() {
        var t, i, s = new DeckInfo;
        s.L81 = this.L81, s.w81 = this.w81, s.eP1 = this.eP1, s.BV1 = this.BV1, s.sGm = this.sGm, s.OV1 = this.OV1, s.ebu = this.ebu, s.hGm = this.hGm, s.ZQm = this.ZQm, s.GV1 = this.GV1, s.tbu = this.tbu, s.zTu = this.zTu;
        for ([t, i] of this.Sbu) s.Sbu.set(t, i);
        for (const r of this.tP1) {
            var e = s.AddCard({
                CardId: r.CardId,
                Cost: r.Cost,
                Element: r.Element,
                MaxCount: r.Count,
                AddCount: r.Count,
                CardType: r.CardType
            });
            0 !== e && Log_1.Log.CheckError() && Log_1.Log.Error("PhantomArena", 43, "卡组信息深拷贝失败", ["Result", e], ["CardId", r.CardId])
        }
        return s
    }
    CheckCanAddCard(t) {
        var i, s, e = t.AddCount;
        return 0 === e ? 11 : (s = t.Cost === this.zTu) && this.tbu ? 1 : s && e + this.ZTu > this.ebu ? 2 : (i = 3 === t.CardType) && e + this.aGm > this.hGm ? 3 : 2 === t.CardType && e + this.JQm > this.ZQm ? 4 : !s && !i && e + this.sP1 > this.OV1 ? 6 : this.CheckCanAddElement(t.Element) ? (i = (i = this.iP1.get(t.CardId)) ? i.Count : 0, t.MaxCount < i + e ? s ? 5 : 7 : (i = this.GetCardMaxLimitByCost(t.Cost), s = this.GetCardCountByCost(t.Cost), 0 < i && i < s + e ? 3 === t.Cost ? 9 : 10 : 0)) : 8
    }
    AddCard(i) {
        var t = this.CheckCanAddCard(i);
        if (0 === t) {
            var s, e = i.AddCount,
                r = i.Cost === this.zTu,
                h = 3 === i.CardType,
                o = 2 === i.CardType;
            let t = this.iP1.get(i.CardId);
            t ? t.Count += e : (s = i.CardId, t = {
                CardId: s,
                Cost: i.Cost,
                Count: e,
                Element: i.Element,
                CardType: i.CardType
            }, this.iP1.set(s, t), this.tP1.push(t), r ? this.JTu = t : h ? this.zQm = t : this.rP1.push(t), 0 !== i.Element && ((s = this.kV1.get(i.Element) ?? []).push(t), this.kV1.set(i.Element, s))), r ? this.ZTu += e : h ? this.aGm += e : (o && (this.JQm += e), this.sP1 += e), this.Mbu.set(i.Cost, (this.Mbu.get(i.Cost) ?? 0) + e), this.aP1 += e
        }
        return t
    }
    RemoveCard(t) {
        var i, s, e, r, h = t.CardId,
            t = t.RemoveCount,
            o = this.iP1.get(h);
        return !(!o || o.Count < t || (i = o.Cost === this.zTu, s = 3 === o.CardType, e = 2 === o.CardType, o.Count -= t, 0 === o.Count && (this.iP1.delete(h), this.tP1.splice(this.tP1.indexOf(o), 1), i ? this.JTu = void 0 : s ? this.zQm = void 0 : this.rP1.splice(this.rP1.indexOf(o), 1), h = o.Element, r = this.kV1.get(h)) && (r.splice(r.indexOf(o), 1), 0 === r.length) && this.kV1.delete(h), i ? this.ZTu -= t : s ? this.aGm -= t : (e && (this.JQm -= t), this.sP1 -= t), this.Mbu.set(o.Cost, this.Mbu.get(o.Cost) - t), this.aP1 -= t, 0))
    }
    RemoveAllCard() {
        return 0 !== this.aP1 && (this.iP1.clear(), this.tP1.length = 0, this.kV1.clear(), this.rP1.length = 0, this.JTu = void 0, this.zQm = void 0, this.ZTu = 0, this.aGm = 0, this.JQm = 0, this.sP1 = 0, this.aP1 = 0, this.Mbu.clear(), !0)
    }
    RemoveCardByElements(t) {
        var i, s = [];
        for (const r of this.tP1) t.has(r.Element) && (i = {
            CardId: r.CardId,
            RemoveCount: r.Count
        }, s.push(i));
        let e = 0 < s.length;
        for (const h of s) e = e && this.RemoveCard(h);
        return e
    }
    GetCardCount(t) {
        t = this.iP1.get(t);
        return t ? t.Count : 0
    }
    GetCoreCardSlot() {
        return this.JTu
    }
    GetFieldCardSlot() {
        return this.zQm
    }
    GetNormalCardSlotList() {
        return this.rP1
    }
    SetName(t) {
        this.eP1 = t
    }
    GetName() {
        return this.eP1
    }
    GetTotalCardCountLimit() {
        return this.OV1 + this.ebu + this.hGm
    }
    SetNormalCardCountLimit(t) {
        t < this.sP1 || (this.OV1 = t)
    }
    GetNormalCardCountLimit() {
        return this.OV1
    }
    SetCoreCardCountLimit(t) {
        t < this.ZTu || (this.ebu = t)
    }
    GetCoreCardCountLimit() {
        return this.ebu
    }
    SetFieldCardCountLimit(t) {
        t < this.aGm || (this.hGm = t)
    }
    GetFieldCardCountLimit() {
        return this.hGm
    }
    SetItemCardCountLimit(t) {
        t < this.JQm || (this.ZQm = t)
    }
    GetItemCardCountLimit() {
        return this.ZQm
    }
    SetElementCountLimit(t) {
        t < this.GV1 || (this.GV1 = t)
    }
    GetElementCountLimit() {
        return this.GV1
    }
    SetIsCoreCardSlotLocked(t) {
        this.tbu = t
    }
    IsCoreCardSlotLocked() {
        return this.tbu
    }
    SetCostToMaxCardLimitMap(t) {
        for (var [i, s] of t) this.Sbu.set(i, s)
    }
    GetCostToMaxCardLimitMap() {
        return this.Sbu
    }
    GetCardMaxLimitByCost(t) {
        return this.Sbu.get(t) ?? 0
    }
    GetCardSlotList() {
        return this.tP1
    }
    GetTotalCardCount() {
        return this.aP1
    }
    GetCoreCardCount() {
        return this.ZTu
    }
    GetFieldCardCount() {
        return this.aGm
    }
    GetNormalCardCount() {
        return this.sP1
    }
    GetElementList() {
        var t, i, s = [];
        for ([t, i] of this.kV1) 0 < i.length && s.push(t);
        return s
    }
    GetElementSetWithPhysical() {
        var t = new Set;
        for (const i of this.tP1) t.add(i.Element);
        return t
    }
    GetCoreElementList() {
        var t = [];
        return this.JTu && 0 !== this.JTu.Element && t.push(this.JTu.Element), t
    }
    CanDeckBeUsed() {
        return this.IsDeckFull() && this.BV1
    }
    IsDeckFull() {
        return this.tbu && this.sP1 === this.OV1 || !this.tbu && this.aP1 === this.GetTotalCardCountLimit()
    }
    GetDeckName() {
        return this.eP1
    }
    SetDeckName(t) {
        this.eP1 = t
    }
    GetCanUse() {
        return this.BV1
    }
    SetCanUse(t) {
        this.BV1 = t
    }
    GetCoreCost() {
        return this.zTu
    }
    SetCoreCost(t) {
        this.zTu = t
    }
    SetDeckServerId(t) {
        this.L81 = t
    }
    GetDeckServerId() {
        return this.L81
    }
    SetDeckConfigId(t) {
        this.w81 = t
    }
    GetDeckConfigId() {
        return this.w81
    }
    SetFieldCardSkillUnlockInfo(t) {
        this.sGm = t
    }
    GetFieldCardSkillUnlockInfo() {
        return this.sGm
    }
    CoverToCardIdList() {
        var i = [];
        for (const s of this.tP1)
            for (let t = 0; t < s.Count; t++) i.push(s.CardId);
        return i
    }
    GetDeckFaceCardId() {
        return this.JTu ? this.JTu.CardId : 0 < this.rP1.length ? (this.rP1.sort(PhantomArenaDefine_1.cardSlotDefaultSortFunc), this.rP1[0].CardId) : 0
    }
    Record() {
        var t = new Map;
        for (const i of this.tP1) t.set(i.CardId, i.Count);
        return {
            CardMap: t
        }
    }
    CheckDeckDifferent(t) {
        if (this.tP1.length !== t.CardMap.size) return !0;
        for (const i of this.tP1)
            if ((t.CardMap.get(i.CardId) ?? 0) !== i.Count) return !0;
        return !1
    }
    CheckCanAddElement(t) {
        return 0 === t || !!this.kV1.has(t) || this.kV1.size < this.GV1
    }
    IsElementFull() {
        return this.kV1.size >= this.GV1
    }
    GetCardCountByCost(t) {
        return this.Mbu.get(t) ?? 0
    }
    GetCardIdList() {
        var i = [];
        for (const s of this.iP1.values())
            for (let t = 0; t < s.Count; t++) i.push(s.CardId);
        return i
    }
    SetFieldCardConditionProgress(t, i) {
        this.eKm = t, this.tKm = i
    }
    GetFieldCardConditionCurNum() {
        return this.eKm
    }
    GetFieldCardConditionTargetNum() {
        return this.tKm
    }
}
exports.DeckInfo = DeckInfo;
//# sourceMappingURL=DeckInfo.js.map