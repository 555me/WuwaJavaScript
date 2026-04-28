"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoguelikeInfo = void 0;
const Protocol_1 = require("../../../../Core/Define/Net/Protocol"),
    RogueGainEntry_1 = require("./RogueGainEntry");
class RoguelikeInfo {
    constructor(o) {
        this.RoleEntry = void 0, this.PhantomEntry = void 0, this.BuffEntryList = [], this.ElementDict = new Map, this.SpecialEntryList = [], this.RoleEntry = new RogueGainEntry_1.RogueGainEntry(o.H2s), o.j2s && (this.PhantomEntry = new RogueGainEntry_1.RogueGainEntry(o.j2s)), this.BuffEntryList = new Array;
        for (const e of o.W2s) this.BuffEntryList.push(new RogueGainEntry_1.RogueGainEntry(e));
        this.ElementDict = new Map;
        for (const r of Object.keys(o.x2s ?? {})) {
            var t = o.x2s[r] ?? 0;
            t && this.ElementDict.set(Number(r), t)
        }
        this.SpecialEntryList = [];
        for (const i of o.K2s) this.SpecialEntryList.push(new RogueGainEntry_1.RogueGainEntry(i))
    }
    Update(t) {
        if (t.Tqs === Protocol_1.Aki.Protocol.Tqs.Proto_GainDataUpdate) switch (t.Lqs?.h5n) {
            case Protocol_1.Aki.Protocol.a8s.RUs:
                this.RoleEntry = new RogueGainEntry_1.RogueGainEntry(t.Lqs);
                break;
            case Protocol_1.Aki.Protocol.a8s.hxs:
                this.PhantomEntry = new RogueGainEntry_1.RogueGainEntry(t.Lqs);
                break;
            case Protocol_1.Aki.Protocol.a8s.Proto_CommonBuff:
                var o = this.BuffEntryList.findIndex(o => o.IncId === t.Lqs?.w5n); - 1 !== o && (this.BuffEntryList[o] = new RogueGainEntry_1.RogueGainEntry(t.Lqs));
                break;
            case Protocol_1.Aki.Protocol.a8s.Proto_Miraclecreation:
                o = this.SpecialEntryList.findIndex(o => o.IncId === t.Lqs?.w5n); - 1 !== o && (this.SpecialEntryList[o] = new RogueGainEntry_1.RogueGainEntry(t.Lqs))
        } else if (t.Tqs === Protocol_1.Aki.Protocol.Tqs.Proto_GainDataAdd) switch (t.Lqs?.h5n) {
            case Protocol_1.Aki.Protocol.a8s.hxs:
                this.PhantomEntry = new RogueGainEntry_1.RogueGainEntry(t.Lqs);
                break;
            case Protocol_1.Aki.Protocol.a8s.Proto_CommonBuff:
                this.BuffEntryList.push(new RogueGainEntry_1.RogueGainEntry(t.Lqs));
                break;
            case Protocol_1.Aki.Protocol.a8s.Proto_Miraclecreation:
                this.SpecialEntryList.push(new RogueGainEntry_1.RogueGainEntry(t.Lqs))
        } else if (t.Tqs === Protocol_1.Aki.Protocol.Tqs.Proto_GainDataDelete) switch (t.Lqs?.h5n) {
            case Protocol_1.Aki.Protocol.a8s.hxs:
                this.PhantomEntry = void 0;
                break;
            case Protocol_1.Aki.Protocol.a8s.Proto_CommonBuff:
                var e = this.BuffEntryList.findIndex(o => o.IncId === t.Lqs?.w5n); - 1 !== e && this.BuffEntryList.splice(e, 1);
                break;
            case Protocol_1.Aki.Protocol.a8s.Proto_Miraclecreation:
                e = this.SpecialEntryList.findIndex(o => o.IncId === t.Lqs?.w5n); - 1 !== e && this.SpecialEntryList.splice(e, 1)
        }
        this.ElementDict = new Map;
        for (const i of Object.keys(t.x2s)) {
            var r = t.x2s[i] ?? 0;
            r && this.ElementDict.set(Number(i), r)
        }
    }
    GetIsUnlock(o) {
        for (var [t, e] of o.ElementDict)
            if ((this.ElementDict.get(t) ?? 0) < e) return !1;
        return !0
    }
}
exports.RoguelikeInfo = RoguelikeInfo;
//# sourceMappingURL=RoguelikeInfo.js.map