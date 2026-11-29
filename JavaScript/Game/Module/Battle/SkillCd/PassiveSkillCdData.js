"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.WorldPassiveSkillCdData = exports.PassiveSkillCdData = void 0;
const Time_1 = require("../../../../Core/Common/Time");
CommonParamById_1 = require("../../../../Core/Define/ConfigCommon/CommonParamById");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
ModelManager_1 = require("../../../Manager/ModelManager");
PassiveSkillCdInfo_1 = require("./PassiveSkillCdInfo");
class PassiveSkillCdData
{
    constructor()
    {
        this.SkillCdInfoMap = new Map;
        this.ServerSkillCd = new Map
    }
    Clear()
    {
        this.SkillCdInfoMap.clear()
    }
}
exports.PassiveSkillCdData = PassiveSkillCdData;
class WorldPassiveSkillCdData
{
    constructor()
    {
        this.EntitySkillCdMap = new Map;
        this.AllShareSkillCdData = new PassiveSkillCdData;
        this.OffRoleSkillCdMap = new Map
    }
    Clear()
    {
        this.EntitySkillCdMap.clear();
        this.AllShareSkillCdData.Clear();
        this.OffRoleSkillCdMap.clear()
    }
    InitPassiveSkillCd(i, e)
    {
        let s = e.CdThreshold;
        return s < 0 && (s = CommonParamById_1.configCommonParamById.GetFloatConfig("PassiveSkillCdThreshold") ?? 0);
        this.InitSkillCdCommon(i, e.Id, e.CDTime, e.IsShareAllCdSkill, s, e.MaxCount)
    }
    InitSkillCdCommon(i, e, s, t, a; o = 1)
    {
        let r = void 0;
        var l, n;
        d = i.Id;
        t ? r = this.AllShareSkillCdData : (n = void 0, (r = this.EntitySkillCdMap.get(d)) || (r = i.GetComponent(0).IsRole() && (l = i.GetComponent(0).GetPbDataId(); n = this.OffRoleSkillCdMap.get(l)) ? (this.OffRoleSkillCdMap.delete(l), n) : new PassiveSkillCdData; this.EntitySkillCdMap.set(d, r)));
        let h = r.SkillCdInfoMap.get(e);
        return h || ((h = new PassiveSkillCdInfo_1.PassiveSkillCdInfo).SkillId = e; h.SkillCd = s, void 0 !== a && (h.Threshold = a); h.IsShareAllCdSkill = t; h.MaxUseCount = o; h.CurMaxCd = 0, (l = r.ServerSkillCd.get(e)) && ((n = Time_1.Time.ServerTimeStamp) < l && h.SkillCdFinishStampMap.set(d, Time_1.Time.FlowTime + (l - n)), r.ServerSkillCd.delete(e)), r.SkillCdInfoMap.set(e, h)), h.EntityIds.add(i.Id), h
    }
    RemoveEntity(i)
    {
        var e = i.Id;
        s = this.EntitySkillCdMap.get(e);
        if (s && (this.EntitySkillCdMap.delete(e); i.GetComponent(0).IsRole()))
        {
            i = i.GetComponent(0).GetPbDataId();
            for (const t of s.SkillCdInfoMap.values()) t.EntityIds.clear();
            this.OffRoleSkillCdMap.set(i, s)
        }
        for (const a of this.AllShareSkillCdData.SkillCdInfoMap.values()) a.EntityIds.delete(e)
    }
    HandlePassiveSkillNotify(i)
    {
        var s = Time_1.Time.ServerTimeStamp;
        for (const r of i.jBs)
        {
            let [i, e] = this.nQe(r.Q6n);
            e || (e = new PassiveSkillCdData; this.OffRoleSkillCdMap.set(r.Q6n, e));
            for (const l of r.HBs)
            {
                var t, a;
                o = MathUtils_1.MathUtils.LongToNumber(l.$Bs);
                o <= s || (t = MathUtils_1.MathUtils.LongToNumber(l.r5n), (a = e.SkillCdInfoMap.get(t)) && i ? (a.SkillCdFinishStampMap.delete(i), a.SkillCdFinishStampMap.set(i, Time_1.Time.FlowTime + (o - s)), a.UsedCountMap?.delete(i)) : e.ServerSkillCd.set(t, o))
            }
        }
    }
    nQe(i)
    {
        const e = this.OffRoleSkillCdMap.get(i);
        if (e) return [void 0, e];
        for (const [t, e] of this.EntitySkillCdMap)
        {
            var s = ModelManager_1.ModelManager.CharacterModel?.GetHandle(t);
            if (s?.Valid)
            {
                s = s.Entity;
                if (!e)
                    if (s.GetComponent(0).IsRole())
                        if (s.GetComponent(0).GetPbDataId() === i) return [t, e]
            }
        }
        return [void 0, void 0]
    }
}
exports.WorldPassiveSkillCdData = WorldPassiveSkillCdData;
//# sourceMappingURL=PassiveSkillCdData.js.map
