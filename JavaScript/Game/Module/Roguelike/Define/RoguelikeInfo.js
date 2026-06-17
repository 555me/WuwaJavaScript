"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RoguelikeInfo = void 0;
const Protocol_1 = require("../../../../Core/Define/Net/Protocol");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ModelManager_1 = require("../../../Manager/ModelManager");
RoleAttrListScrollData_1 = require("../../RoleUi/View/ViewData/RoleAttrListScrollData");
RogueGainEntry_1 = require("./RogueGainEntry");
class RoguelikeInfo
{

    constructor(e)
    {

        this.RoleEntry = void 0;
        this.PhantomEntry = void 0;
        this.BuffEntryList = [];
        this.ElementDict = new Map;
        this.SpecialEntryList = [];
        this.AttributeDict = new Map;
        this.RoleEntry = new RogueGainEntry_1.RogueGainEntry(e.H2s), e.j2s && (this.PhantomEntry = new RogueGainEntry_1.RogueGainEntry(e.j2s));
        this.BuffEntryList = new Array;
        for (const o of e.W2s) this.BuffEntryList.push(new RogueGainEntry_1.RogueGainEntry(o));
        this.ElementDict = new Map;
        for (const r of Object.keys(e.x2s ??
            {}))
        {

            var t = e.x2s[r] ?? 0;
            t && this.ElementDict.set(Number(r), t)
        }
        this.SpecialEntryList = [];
        for (const i of e.K2s) this.SpecialEntryList.push(new RogueGainEntry_1.RogueGainEntry(i))
    }
    Update(t)
    {

        if (t.Tqs === Protocol_1.Aki.Protocol.Tqs.Proto_GainDataUpdate) switch (t.Lqs?.h5n)
        {

            case Protocol_1.Aki.Protocol.a8s.RUs:
                this.RoleEntry = new RogueGainEntry_1.RogueGainEntry(t.Lqs);
                break;
            case Protocol_1.Aki.Protocol.a8s.hxs:
                this.PhantomEntry = new RogueGainEntry_1.RogueGainEntry(t.Lqs);
                break;
            case Protocol_1.Aki.Protocol.a8s.Proto_CommonBuff:
                var e = this.BuffEntryList.findIndex(e => e.IncId === t.Lqs?.w5n); -
                1 !== e && (this.BuffEntryList[e] = new RogueGainEntry_1.RogueGainEntry(t.Lqs));
                break;
            case Protocol_1.Aki.Protocol.a8s.Proto_Miraclecreation:
                e = this.SpecialEntryList.findIndex(e => e.IncId === t.Lqs?.w5n); -
                1 !== e && (this.SpecialEntryList[e] = new RogueGainEntry_1.RogueGainEntry(t.Lqs))
        }
        else if (t.Tqs === Protocol_1.Aki.Protocol.Tqs.Proto_GainDataAdd) switch (t.Lqs?.h5n)
        {

            case Protocol_1.Aki.Protocol.a8s.hxs:
                this.PhantomEntry = new RogueGainEntry_1.RogueGainEntry(t.Lqs);
                break;
            case Protocol_1.Aki.Protocol.a8s.Proto_CommonBuff:
                this.BuffEntryList.push(new RogueGainEntry_1.RogueGainEntry(t.Lqs));
                break;
            case Protocol_1.Aki.Protocol.a8s.Proto_Miraclecreation:
                this.SpecialEntryList.push(new RogueGainEntry_1.RogueGainEntry(t.Lqs))
        }
        else if (t.Tqs === Protocol_1.Aki.Protocol.Tqs.Proto_GainDataDelete) switch (t.Lqs?.h5n)
        {

            case Protocol_1.Aki.Protocol.a8s.hxs:
                this.PhantomEntry = void 0;
                break;
            case Protocol_1.Aki.Protocol.a8s.Proto_CommonBuff:
                var o = this.BuffEntryList.findIndex(e => e.IncId === t.Lqs?.w5n); -
                1 !== o && this.BuffEntryList.splice(o, 1);
                break;
            case Protocol_1.Aki.Protocol.a8s.Proto_Miraclecreation:
                o = this.SpecialEntryList.findIndex(e => e.IncId === t.Lqs?.w5n); -
                1 !== o && this.SpecialEntryList.splice(o, 1)
        }
        this.ElementDict = new Map;
        for (const i of Object.keys(t.x2s))
        {

            var r = t.x2s[i] ?? 0;
            r && this.ElementDict.set(Number(i), r)
        }
    }
    GetIsUnlock(e)
    {

        for (var [t, o] of e.ElementDict)
            if ((this.ElementDict.get(t) ?? 0) < o) return !1;
        return !0
    }
    GetAttributeValue(e)
    {

        var t;
        return 0 < this.AttributeDict.size ? this.AttributeDict.get(e) ?? 0 : !((t = ModelManager_1.ModelManager.SceneTeamModel.GetTeamItems()).length <= 0) && (t = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(t[0].GetConfigId)) ? t.GetShowAttributeValueById(e) : 0
    }
    GetShowAttrList()
    {

        if (0 < this.AttributeDict.size)
        {

            var e;
            t = [];
            o = ConfigManager_1.ConfigManager.PropertyIndexConfig.GetPropertyIndexList();
            if (o)
            {

                for (const r of o) r.IsShow && (e = this.AttributeDict.get(r.Id) ?? 0, t.push(new RoleAttrListScrollData_1.RoleAttrListScrollData(r.Id, e, 0, r.Priority, !1, 0)));
                t.sort((e, t) => e.Priority - t.Priority)
            }
            return t
        }
        var o = ModelManager_1.ModelManager.SceneTeamModel.GetTeamItems();
        return !(o.length <= 0) && (o = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(o[0].GetConfigId)) ? o.GetShowAttrList() : []
    }
}
exports.RoguelikeInfo = RoguelikeInfo;
//# sourceMappingURL=RoguelikeInfo.js.map
