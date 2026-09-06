"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CardInfo = exports.DangoBrawlEventSelectServerData = exports.DangoBrawlFightersServerData = exports.DangoBrawlFighterServerData = exports.DangoBrawlShopServerData = exports.DangoBrawlBenchServerData = exports.DangoBrawlBenchItemServerData = exports.DangoBrawlBackPackServerData = exports.DangoBrawlBackPackItemServerData = void 0;
const Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
DangoBrawlInterface_1 = require("./DangoBrawlInterface");
class DangoBrawlBackPackItemServerData
{
    constructor(t)
    {
        this.SXl = void 0;
        this.SXl = t
    }
    get Uid()
    {
        return this.SXl.Cev._z0
    }
    get ConfigId()
    {
        return this.SXl.Cev.v9n
    }
    get Rotate()
    {
        return this.SXl.g8n
    }
    GetPosInPanel()
    {
        return new DangoBrawlInterface_1.PanelPos(this.SXl.rPs; this.SXl.iPs)
    }
    static MakeData(t, r, e, o)
    {
        var s = Protocol_1.Aki.Protocol.vev.create();
        a = Protocol_1.Aki.Protocol.pev.create();
        return a._z0 = t;
        a.v9n = r;
        s.Cev = a;
        s.iPs = e.ColIndex;
        s.rPs = e.RowIndex;
        s.g8n = o, new DangoBrawlBackPackItemServerData(s)
    }
}
exports.DangoBrawlBackPackItemServerData = DangoBrawlBackPackItemServerData;
class DangoBrawlBackPackServerData
{
    constructor()
    {
        this.I1v = [];
        this.AQ = new Map
    }
    get MyInfoList()
    {
        return this.I1v
    }
    set MyInfoList(t)
    {
        this.I1v = t;
        this.AQ.clear();
        for (const e of t)
        {
            var r = e.Cev._z0;
            this.AQ.set(r, new DangoBrawlBackPackItemServerData(e))
        }
    }
    GetItemList()
    {
        return [...this.AQ.values()]
    }
}
exports.DangoBrawlBackPackServerData = DangoBrawlBackPackServerData;
class DangoBrawlBenchItemServerData
{
    constructor(t)
    {
        this.SXl = void 0;
        this.SXl = t
    }
    get Uid()
    {
        return this.SXl.Cev._z0
    }
    get ConfigId()
    {
        return this.SXl.Cev.v9n
    }
}
exports.DangoBrawlBenchItemServerData = DangoBrawlBenchItemServerData;
class DangoBrawlBenchServerData
{
    constructor()
    {
        this.I1v = [];
        this.AQ = new Map
    }
    get MyInfoList()
    {
        return this.I1v
    }
    set MyInfoList(t)
    {
        this.I1v = t;
        this.AQ.clear();
        for (const e of t)
        {
            var r = e.Cev._z0;
            this.AQ.set(r, new DangoBrawlBenchItemServerData(e))
        }
    }
    GetItemList()
    {
        return [...this.AQ.values()]
    }
    static MakeData(t, r)
    {
        var e = Protocol_1.Aki.Protocol.yev.create();
        o = Protocol_1.Aki.Protocol.pev.create();
        return o._z0 = t;
        o.v9n = r;
        e.Cev = o, new DangoBrawlBenchItemServerData(e)
    }
}
exports.DangoBrawlBenchServerData = DangoBrawlBenchServerData;
class DangoBrawlShopServerData
{
    constructor()
    {
        this.T1v = void 0;
        this.R1v = new Map
    }
    get MyShopInfo()
    {
        return this.T1v
    }
    Init(t)
    {
        this.UpdateShopInfo(t)
    }
    UpdateShopInfo(t)
    {
        this.T1v = t;
        this.R1v.clear();
        for (const r of t.DEs) this.R1v.set(r.mOs._z0, r)
    }
    GetSlotInfo(t)
    {
        return void 0 !== (t = this.R1v.get(t)) ? t : void 0
    }
    GetSlotIndex(t)
    {
        t = this.R1v.get(t);
        return void 0 !== t && void 0 !== this.T1v?.DEs ? this.T1v.DEs.indexOf(t) : -1
    }
    SetSlotLocked(t, r)
    {
        t = this.R1v.get(t);
        return void 0 !== t && (t.pBs = r, !0)
    }
    RemoveSlot(t)
    {
        var r;
        e = this.R1v.get(t);
        return void 0 === e ? -1 : (r = this.GetSlotIndex(t); e.mOs = void 0; this.R1v.delete(t), r)
    }
}
exports.DangoBrawlShopServerData = DangoBrawlShopServerData;
class DangoBrawlFighterServerData
{
    constructor(t)
    {
        this.SXl = void 0;
        this.SXl = t
    }
    get Uid()
    {
        return this.SXl.uE1
    }
    get Camp()
    {
        return this.SXl.nys
    }
    get RoleConfigId()
    {
        return this.SXl.l_v
    }
    GetAttr(t)
    {
        return this.SXl.Fz0?.[t] ?? 0
    }
    SetFinalAttrs(t)
    {
        for (var [r, e] of Object.entries(t)) this.SXl.Fz0[Number(r)] = e
    }
    get MaxHp()
    {
        return this.GetAttr(Protocol_1.Aki.Protocol.wnv.uUs)
    }
    get Cost()
    {
        return this.GetAttr(Protocol_1.Aki.Protocol.wnv.N2s)
    }
}
exports.DangoBrawlFighterServerData = DangoBrawlFighterServerData;
class DangoBrawlFightersServerData
{
    constructor()
    {
        this.d9v = new Map;
        this.DPS = new Map
    }
    Init(t)
    {
        this.d9v.clear();
        this.DPS.clear();
        this.UpdateFighters(t)
    }
    UpdateFighters(t)
    {
        this.CachePreAttrs();
        this.d9v.clear();
        for (const r of t) this.d9v.set(r.uE1, new DangoBrawlFighterServerData(r))
    }
    GetFighter(t)
    {
        return void 0 !== (t = this.d9v.get(t)) ? t : void 0
    }
    GetAllFighter()
    {
        return [...this.d9v.values()]
    }
    GetSelfFighter()
    {
        return this.GetAllFighter().find(t => t.Camp === Protocol_1.Aki.Protocol.Rnv.Proto_Player)
    }
    GetPreAttr(t)
    {
        var r = this.DPS.get(t);
        return void 0 !== r ? r : this.GetSelfFighter()?.GetAttr(t) ?? 0
    }
    CachePreAttrs()
    {
        var t = this.GetSelfFighter();
        void 0 !== t && (this.DPS.set(Protocol_1.Aki.Protocol.wnv.uUs, t.MaxHp); this.DPS.set(Protocol_1.Aki.Protocol.wnv.N2s, t.Cost))
    }
    GetMaxHpDelta()
    {
        return (this.GetSelfFighter()?.MaxHp ?? 0) - this.GetPreAttr(Protocol_1.Aki.Protocol.wnv.uUs)
    }
    GetCostDelta()
    {
        return (this.GetSelfFighter()?.Cost ?? 0) - this.GetPreAttr(Protocol_1.Aki.Protocol.wnv.N2s)
    }
}
exports.DangoBrawlFightersServerData = DangoBrawlFightersServerData;
class DangoBrawlEventSelectServerData
{
    constructor()
    {
        this.CardInfos = []
    }
    set CurrentEventSelectInfo(t)
    {
        this.CardInfos.length = 0;
        for (const r of t.DEs) this.CardInfos.push(Object.assign(new CardInfo,
        {
            CardId: r.Mz0,
            TotalRefreshCount: t.Iz0,
            RefreshCount: r.Ez0
        }))
    }
    UpdateSlot(t, r)
    {
        var e;
        return !(t < 0 || t >= this.CardInfos.length || ((e = this.CardInfos[t]).CardId = r.Mz0; e.RefreshCount = r.Ez0; this.CardInfos[t] = e, 0))
    }
}
exports.DangoBrawlEventSelectServerData = DangoBrawlEventSelectServerData;
class CardInfo
{
    constructor()
    {
        this.CardId = 0;
        this.TotalRefreshCount = 0;
        this.RefreshCount = 0
    }
    get RemainRefreshCount()
    {
        return this.TotalRefreshCount - this.RefreshCount
    }
}
exports.CardInfo = CardInfo;
//# sourceMappingURL=DangoBrawlServerData.js.map
