"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HonamiStoryQuickEquipAllManager = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../Core/Define/Net/Protocol"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    HonamiStoryController_1 = require("../HonamiStoryController"),
    HonamiStoryDefine_1 = require("../HonamiStoryDefine"),
    HonamiStoryUtil_1 = require("../HonamiStoryUtil");
class HonamiStoryQuickRoleData {
    constructor() {
        this.RoleId = 0, this.RoleData = void 0, this.SuitNeedList = [], this.SuitNeedMap = new Map, this
            .SlotUnlockCount = 0, this.eem = [], this.tem = new Map, this.BestResult = [], this.BestPower = 0, this
            .RealBestPower = 0, this.GYm = new HonamiSortOrderListClass, this.iem = (t, i) => {
                var r = this.GetPower(i),
                    o = this.GetPower(t);
                return r === o ? (t = t, HonamiStoryUtil_1.HonamiStoryUtil.CheckRolePowerValid(this.RoleId, t
                    .GetRoleId()) ? -1 : (t = i, HonamiStoryUtil_1.HonamiStoryUtil.CheckRolePowerValid(this
                    .RoleId, t.GetRoleId()) ? 1 : 0)) : r - o
            }, this.xTm = (t, i) => {
                return this.GetPower(i, !1) - this.GetPower(t, !1)
            }
    }
    Init(t) {
        this.Clear(), this.RoleData = t, this.RoleId = this.RoleData.GetParentRoleId(), this.oem(), this
            .SlotUnlockCount = this.RoleData.GetUnlockCounts();
        t = ModelManager_1.ModelManager.HonamiStoryModel.GetWeaponData(this.RoleData.GetWeaponId());
        t && (this.eem = t.PluginTags)
    }
    Clear() {
        this.tem.clear(), this.eem.length = 0, this.SuitNeedList.length = 0, this.SuitNeedMap.clear()
    }
    oem() {
        if (!(this.RoleData.GetParentRoleId() <= 0)) {
            var t = this.RoleData.GetWeaponId();
            if (!(t <= 0)) {
                t = ModelManager_1.ModelManager.HonamiStoryModel.GetWeaponData(t);
                if (t) {
                    this.SuitNeedList = [...t.SuitId];
                    for (const o of this.SuitNeedList) {
                        var i = ModelManager_1.ModelManager.HonamiStoryModel.GetWeaponSuitData(o),
                            r = i.WeaponPluginType;
                        this.SuitNeedMap.has(r) || this.SuitNeedMap.set(r, []), this.SuitNeedMap.get(r)
                            .push(i.NeedNum)
                    }
                }
            }
        }
    }
    GetMaxPower(t, i) {
        this.BestResult.length = 0;
        var r = [];
        for (let t = this.BestPower = 0; t < 3; t++) r.push({
            SubType: t + 1,
            ItemList: []
        });
        for (const h of t) {
            var o = h[0],
                s = (this.tem.has(o) || ((s = [...h[1]])
                    .sort(this.iem), this.tem.set(o, s)), {
                    SubType: o,
                    ItemList: []
                }),
                e = this.tem.get(o);
            s.ItemList = this.BTm(e, 2 * this.SlotUnlockCount, i ?? new Set), r[o - 1] = s
        }
        return this.BestPower = this.nem(r), this.RealBestPower = this.RoleData.GetPowerLevelByItemList(this
            .BestResult, !0), this.BestPower
    }
    GetPower(t, i = !0) {
        let r = t.GetBaseEnhance();
        return i && (this.eem.includes(t.GetWeaponTag()) && (r += t.GetWeaponEnhance()), HonamiStoryUtil_1
            .HonamiStoryUtil.CheckRolePowerValid(this.RoleId, t.GetRoleId())) && (r += t.GetRoleEnhance() +
            HonamiStoryDefine_1.HONAMI_ROLE_VIRTUAL_SCORE), r
    }
    nem(r) {
        let o = 0;
        for (const i of this.GYm.GetSortOrderList(3)) {
            var t = i[0],
                s = i[1],
                e = i[2];
            for (let i = 0; i <= this.SlotUnlockCount; i++) {
                var h = new Set,
                    a = [];
                [h, a] = this.FYm(r[t].ItemList, h, i);
                for (let t = 0; t <= this.SlotUnlockCount - i; t++) {
                    var n = new Set(h),
                        l = [],
                        f = ([n, l] = this.FYm(r[s].ItemList, n, t), []),
                        n = ([n, f] = this.FYm(r[e].ItemList, n, this.SlotUnlockCount - i - t), a.concat(l)
                            .concat(f)),
                        l = this.RoleData.GetPowerLevelByItemList(n, !1);
                    l > o && (this.BestResult = n, o = l)
                }
            }
        }
        return o
    }
    BTm(t, i, r) {
        let o = 0;
        for (var s = new Set, e = [], h = []; o < t.length && e.length < i;) {
            var a, n = t[o];
            r.has(n) ? o++ : (0 !== (a = n.GetGroupId()) && !s.has(a) ? (e.push(n), s.add(a)) : h.push(n), o++)
        }
        return h.sort(this.xTm), this.kTm(e, h, i)
    }
    kTm(t, i, r) {
        var o, s = [];
        let e = 0,
            h = 0;
        for (;
            (e < t.length || h < i.length) && s.length < r;) e < t.length && h < i.length ? (o = this.GetPower(t[
                e]) >= this.GetPower(i[h], !1), s.push(o ? t[e] : i[h]), e += o ? 1 : 0, h += o ? 0 : 1) : e >= t
            .length ? (s.push(i[h]), h++) : h >= i.length && (s.push(t[e]), e++);
        return s
    }
    FYm(t, i, r) {
        var o = new Set(i),
            s = [],
            e = [];
        for (const h of t)(h.GetRoleId() === this.RoleId && 0 !== this.RoleId ? o.has(h.GetGroupId()) ? e : (o.add(h
                .GetGroupId()), s) : s)
            .push(h);
        t = this.kTm(s, e, r);
        for (const a of t) 0 !== a.GetGroupId() && i.add(a.GetGroupId());
        return [i, t]
    }
    ApplyQuickEquip(i, r, o, s) {
        var e = this.RoleData.GetHonamiStoryPluginPosition(0),
            h = [],
            a = HonamiStoryUtil_1.HonamiStoryUtil.CheckInHonamiStoryDungeon() ? ModelManager_1.ModelManager
            .HonamiStoryModel.GetBackPackData(2) : void 0;
        for (let t = 0; t < this.BestResult.length; t++) {
            var n, l = e + t,
                f = this.BestResult[t];
            i.has(f) && l === f.GetPosition() ? i.delete(f) : i.has(f) ? (i.delete(f), n = HonamiStoryUtil_1
                .HonamiStoryUtil.GetHonamiStoryItemSwapInfo(f, l), r.G$d.push(n)) : (n = HonamiStoryUtil_1
                .HonamiStoryUtil.GetHonamiStoryItemRemoveInfo(f), (void 0 === a || void 0 !== a
                    .GetItemDataByInstanceId(f.GetIncId(), !1) ? (h.push(f.GetPosition()), o) : s)
                .G$d.push(n), f = HonamiStoryUtil_1.HonamiStoryUtil.GetHonamiStoryItemAddInfo(f, l), r.G$d.push(
                    f))
        }
        return h
    }
}
class HonamiSortOrderListClass {
    constructor() {
        this.tOm = [], this.iOm = [], this.rOm = [], this.oOm = 0
    }
    GetSortOrderList(i) {
        if (i !== this.oOm) {
            this.rOm.length = 0, this.tOm.length = 0;
            for (let t = this.iOm.length = 0; t < i; t++) this.iOm.push(!1);
            this.nOm(), this.oOm = i
        }
        return this.rOm
    }
    nOm() {
        if (this.tOm.length === this.iOm.length) this.rOm.push(this.tOm.slice());
        else
            for (let t = 0; t < this.iOm.length; t++) this.iOm[t] || (this.iOm[t] = !0, this.tOm.push(t), this
            .nOm(), this.tOm.pop(), this.iOm[t] = !1)
    }
}
class HonamiStoryQuickEquipAllManager {
    constructor() {
        this.CurPowerLevel = 0, this.CurRealPowerLevel = 0, this.sem = 0, this.IsDirty = !0, this.aem = new Set,
            this.pXe = new Map, this.sOm = new HonamiSortOrderListClass
    }
    Refresh(t) {
        if (!this.IsDirty && !t) return !1;
        this.IsDirty = !1, this.sem = this.CurPowerLevel, this.CurPowerLevel = 0, this.CurRealPowerLevel = 0, this
            .aem.clear();
        var i = ModelManager_1.ModelManager.HonamiStoryModel.GetPlayerBackpackData()
            .GetRoleEquipDataList();
        this.pXe.clear();
        for (let t = 0; t < i.length; t++) {
            var r = i[t],
                o = new HonamiStoryQuickRoleData;
            o.Init(r), this.pXe.set(t, o)
        }
        var s = this.hem(i);
        let e = 0,
            h = [];
        var a, t = this.sOm.GetSortOrderList(i.length),
            n = new Map;
        for (let t = 0; t < this.pXe.size; t++) {
            var l = this.pXe.get(t);
            0 === l.RoleId ? n.set(t, []) : (l = this.NYm(l.RoleId, s), n.set(t, l))
        }
        for (const u of t) {
            var f, _ = new Set;
            for ([, f] of n)
                for (const m of f) _.add(m);
            var v = [];
            for (const y of u) {
                for (const M of n.get(y)) _.delete(M);
                var c = this.pXe.get(y)
                    .GetMaxPower(s, _);
                v.push([y, c]);
                for (const H of this.pXe.get(y)
                        .BestResult) _.add(H)
            }
            let t = 0;
            for (const p of v) t += p[1];
            t > e && (e = t, h = u)
        }
        if (0 < e) {
            for (var [, S] of n)
                for (const d of S) this.aem.add(d);
            for (const w of h) {
                for (const g of n.get(w)) this.aem.delete(g);
                this.pXe.get(w)
                    .GetMaxPower(s, this.aem);
                for (const L of this.pXe.get(w)
                        .BestResult) this.aem.add(L)
            }
        }
        for ([, a] of this.pXe) this.CurPowerLevel += a.BestPower, this.CurRealPowerLevel += a.RealBestPower;
        t = ModelManager_1.ModelManager.HonamiStoryModel.GetPlayerData()
            .PowerLevel;
        return this.CurPowerLevel > this.sem && this.CurPowerLevel > t
    }
    GetCurPowerLevel() {
        return this.CurPowerLevel
    }
    GetRealPowerLevel() {
        return this.CurRealPowerLevel
    }
    ApplyQuickAll() {
        var t = ModelManager_1.ModelManager.HonamiStoryModel.GetPlayerBackpackData()
            .GetRoleEquipDataList(),
            i = HonamiStoryUtil_1.HonamiStoryUtil.CheckInHonamiStoryDungeon(),
            r = i ? 2 : 1,
            o = new Set;
        for (const u of t)
            for (const m of u.GetSlotList()) {
                var s = m.GetItemData();
                s && o.add(s)
            }
        var e, t = [],
            h = new Protocol_1.Aki.Protocol.V$d,
            a = (h.Qmd = 4, new Protocol_1.Aki.Protocol.V$d),
            n = (a.Qmd = r, new Protocol_1.Aki.Protocol.V$d);
        n.Qmd = 3;
        let l = [];
        for ([, e] of this.pXe) {
            var f = e.ApplyQuickEquip(o, h, a, n);
            l = l.concat(f)
        }
        l.sort((t, i) => t - i);
        var _ = new Set;
        if (0 < o.size) {
            !i && o.size > l.length && Log_1.Log.CheckError() && Log_1.Log.Error("HonamiStory", 77,
                "QuickAll Apply Error");
            var v = ModelManager_1.ModelManager.HonamiStoryModel.GetBackPackData(r);
            for (const y of o) {
                var c = l.shift();
                if (void 0 !== c && c < v.GetCapacity()) {
                    var S = HonamiStoryUtil_1.HonamiStoryUtil.GetHonamiStoryItemRemoveInfo(y),
                        S = (h.G$d.push(S), HonamiStoryUtil_1.HonamiStoryUtil.GetHonamiStoryItemAddInfo(y, c));
                    a.G$d.push(S), _.add(c)
                } else {
                    S = HonamiStoryUtil_1.HonamiStoryUtil.FindFirstAvailablePosition(v.GetEmptyGridSet(), y, v
                        .GetWidthCount(), _);
                    if (-1 === S.Position || S.Position >= v.GetCapacity()) return void ControllerHolder_1
                        .ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
                            "HonamiStory_NoSpaceForQuickAll");
                    c = HonamiStoryUtil_1.HonamiStoryUtil.GetHonamiStoryItemRemoveInfo(y), c = (h.G$d.push(c),
                        HonamiStoryUtil_1.HonamiStoryUtil.GetHonamiStoryItemAddInfo(y, S.Position));
                    a.G$d.push(c), _.add(S.Position)
                }
            }
        }
        0 < h.G$d.length && t.push(h), 0 < a.G$d.length && t.push(a), 0 < n.G$d.length && t.push(n), 0 < t.length &&
            HonamiStoryController_1.HonamiStoryController.SendHonamiStoryBagOperateRequest(t)
    }
    hem(t) {
        var i, r = new Map;
        for (const h of t)
            for (const a of h.GetPluginList()) a && (i = a.GetSubType(), r.has(i) || r.set(i, []), r.get(i)
                .push(a));
        var o, s, t = HonamiStoryUtil_1.HonamiStoryUtil.CheckInHonamiStoryDungeon(),
            e = t ? 2 : 1,
            e = ModelManager_1.ModelManager.HonamiStoryModel.GetBackPackData(e);
        if (e) {
            for (const n of e.GetItemDataList()) 1 === n.GetItemType() && (o = n.GetSubType(), r.has(o) || r.set(o,
                    []), r.get(o)
                .push(n));
            if (t)
                for (const l of ModelManager_1.ModelManager.HonamiStoryModel.GetBackPackData(3)
                        .GetItemDataList()) 1 === l.GetItemType() && (s = l.GetSubType(), r.has(s) || r.set(s, []),
                    r.get(s)
                    .push(l))
        }
        return r
    }
    SetDirty() {
        this.aem.clear(), this.pXe.clear(), this.IsDirty = !0
    }
    GetDirty() {
        return this.IsDirty
    }
    NYm(t, i) {
        var r = [];
        if (!(t <= 0)) {
            var o, s, e = new Map;
            for ([, o] of i)
                for (const n of o) {
                    var h, a = n;
                    HonamiStoryUtil_1.HonamiStoryUtil.CheckRolePowerValid(t, a.GetRoleId()) && (h = a.GetGroupId(),
                        a = a.GetBaseEnhance() + a.GetRoleEnhance(), !e.has(h) || e.get(h)[0] < a) && e.set(h, [
                        a, n
                    ])
                }
            for ([, [, s]] of e) r.push(s)
        }
        return r
    }
}
exports.HonamiStoryQuickEquipAllManager = HonamiStoryQuickEquipAllManager;
//# sourceMappingURL=HonamiStoryQuickEquipAllManager.js.map
