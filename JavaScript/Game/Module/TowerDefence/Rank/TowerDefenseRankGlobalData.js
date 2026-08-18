"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TowerDefenseRankGlobalData = void 0;
const Protocol_1 = require("../../../../Core/Define/Net/Protocol");
TimeUtil_1 = require("../../../Common/TimeUtil");
ConfigManager_1 = require("../../../Manager/ConfigManager");
TowerDefenceDefine_1 = require("../TowerDefenceDefine");
TowerDefenseRankItemData_1 = require("./TowerDefenseRankItemData");
class TowerDefenseRankGlobalData
{
    constructor()
    {
        this.Gnc = !1;
        this.Fnc = new Map;
        this.Nnc = [];
        this.Vnc = new Map;
        this.jnc = [];
        this.Hnc = new Map;
        this.$nc = new Map;
        this.Wnc = void 0;
        this.Qnc = void 0;
        this.alc = (e, t) => t.PassScore - e.PassScore;
        this.hlc = (e, t) => e.PassScore - t.PassScore
    }
    get IsOpenAnonymousName()
    {
        return this.Gnc
    }
    SetIsOpenAnonymousName(e)
    {
        this.Gnc = e
    }
    Xnc(e, t, s)
    {
        var i = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetTowerDefenseInstanceByInstance(e);
        e = i.IsDifficult ? this.hlc : this.alc;
        a = (s.length = 0, ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetTowerDefenseRankListSize());
        t.sort(e);
        let r = 0;
        n = 0;
        for (let e = 0; e < t.length && !(e >= a); e++)
        {
            var h = t[e];
            h.IsEmpty || (0 !== e && !(i.IsDifficult ? h.PassScore > n : h.PassScore < n) || (r++; n = h.PassScore); h.Rank = r, s.push(h))
        }
    }
    llc(e)
    {
        var t = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetTowerDefenseInstanceByInstance(e);
        t = new TowerDefenseRankItemData_1.TowerDefenseRankItemData(!1, t.IsDifficult, Protocol_1.Aki.Protocol.Mnc.create());
        return this.znc(t, e), t
    }
    _lc(e)
    {
        var t = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetTowerDefenseInstanceByInstance(e);
        t = new TowerDefenseRankItemData_1.TowerDefenseRankItemData(!0, t.IsDifficult, Protocol_1.Aki.Protocol.Mnc.create());
        return this.Jnc(t, e), t
    }
    Ync(e)
    {
        let t = this.Hnc.get(e);
        s = (t = t || this.llc(e); this.Wnc = t; this.Wnc.IsInRank = this.Nnc.includes(t); this.$nc.get(e));
        s = s || this._lc(e);
        this.Qnc = s;
        this.Qnc.IsInRank = this.jnc.includes(s)
    }
    Znc(e)
    {
        let t = this.Fnc.get(e);
        return t || (t = []; this.Fnc.set(e, t)), t
    }
    esc(e)
    {
        let t = this.Vnc.get(e);
        return t || (t = []; this.Vnc.set(e, t)), t
    }
    RefreshAllPassDataRank(e)
    {
        this.Xnc(e; this.Znc(e); this.Nnc);
        this.Xnc(e; this.esc(e); this.jnc);
        this.Ync(e);
        this.RefreshSelfRankItemDataName(e)
    }
    SetFriendServerData(e)
    {
        if (this.Fnc.clear(); this.Vnc.clear(), 0 < e.length)
            for (const i of e)
            {
                var t = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetTowerDefenseConfigById(i.e8n);
                s = new TowerDefenseRankItemData_1.TowerDefenseRankItemData(!i.Cnc, t.IsDifficult, i.pnc);
                s.IsSelfInData || (s.IsOnline ? this.esc(t.InstanceId) : this.Znc(t.InstanceId)).push(s)
            }
    }
    clc(e)
    {
        for (const s of e.values())
            for (const i of s)
                if (i.IsSelfInData)
                {
                    var t = s.indexOf(i);
                    if (0 <= t)
                    {
                        s.splice(t, 1);
                        break
                    }
                }
    }
    znc(e, t)
    {
        e.IsSelf = !0;
        this.Hnc.set(t, e)
    }
    Jnc(e, t)
    {
        e.IsSelf = !0;
        this.$nc.set(t, e)
    }
    SetSelfServerData(e)
    {
        if (this.clc(this.Fnc); this.clc(this.Vnc), 0 < e.length)
            for (const i of e)
            {
                var t = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetTowerDefenseConfigById(i.e8n);
                s = new TowerDefenseRankItemData_1.TowerDefenseRankItemData(!i.Cnc, t.IsDifficult, i.pnc);
                (s.IsOnline ? (this.Jnc(s, t.InstanceId); this.esc(t.InstanceId)) : (this.znc(s, t.InstanceId); this.Znc(t.InstanceId)))?.push(s)
            }
    }
    RefreshSelfRankItemDataName(e)
    {
        var t = this.Fnc.get(e);
        if (t)
            for (const s of t) s.IsSelfInData && s.RefreshPlayerName(this.IsOpenAnonymousName);
        t = this.Vnc.get(e);
        if (t)
            for (const i of t) i.IsSelfInData && i.RefreshPlayerName(this.IsOpenAnonymousName)
    }
    GetRankDataListByTabType(e)
    {
        return e === TowerDefenceDefine_1.ETabType.Single ? this.Nnc : this.jnc
    }
    GetSelfRankDataByTabType(e)
    {
        return e === TowerDefenceDefine_1.ETabType.Single ? this.Wnc : this.Qnc
    }
    GetBestRecordText(e)
    {
        this.Ync(e);
        var e = this.Wnc.IsEmpty;
        t = this.Qnc.IsEmpty;
        s = this.Wnc.PassTime;
        i = this.Qnc.PassTime;
        let a = 0;
        return e || t ? e ? t || (a = i) : a = s : a = Math.min(s, i), TimeUtil_1.TimeUtil.GetTimeDataFormat(a)
    }
    HasOwnRecord(e)
    {
        return this.Ync(e), !this.Wnc.IsEmpty || !this.Qnc.IsEmpty
    }
    IsOwnSingleBestScore(e)
    {
        var t = this.Wnc.IsEmpty;
        s = this.Qnc.IsEmpty;
        return !(t !== s || !t) || (t !== s ? s : (t = this.Wnc.PassScore; s = this.Qnc.PassScore, ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetTowerDefenseInstanceByInstance(e).IsDifficult ? t <= s : s <= t))
    }
    IsOwnSingleBestRecord(e)
    {
        var t = this.Wnc.IsEmpty;
        s = this.Qnc.IsEmpty;
        return !(t !== s || !t) || (t !== s ? s : this.Wnc.PassTime <= this.Qnc.PassTime)
    }
}
exports.TowerDefenseRankGlobalData = TowerDefenseRankGlobalData;
//# sourceMappingURL=TowerDefenseRankGlobalData.js.map
