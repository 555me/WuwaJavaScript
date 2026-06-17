"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.HonamiStoryRoleEquipData = void 0;
const ModelManager_1 = require("../../../Manager/ModelManager");
HonamiStoryDefine_1 = require("../HonamiStoryDefine");
HonamiStoryUtil_1 = require("../HonamiStoryUtil");
HonamiStoryRoleEquipSlotData_1 = require("./HonamiStoryRoleEquipSlotData");
class HonamiStoryRoleEquipData
{

    constructor(t)
    {

        this.dFe = 0;
        this.L6d = -1;
        this.VYc = [];
        this.IRr = 0;
        this.dgt = new Map;
        this.IRr = t
    }
    GetEquipItemDataList()
    {

        var t = [];
        for (const o of this.VYc)
        {

            var e = o.GetItemData();
            void 0 !== e && t.push(e)
        }
        return t
    }
    GetCurPowerLevel(t = !0)
    {

        var e = this.GetEquipItemDataList();
        return this.GetPowerLevelByItemList(e, t)
    }
    GetPowerLevelByItemList(e, t)
    {

        if (this.dFe <= 0) return 0;
        let o = 0;
        var r, i;
        n = ModelManager_1.ModelManager.HonamiStoryModel.GetWeaponData(this.L6d);
        s = new Map;
        a = t ? 0 : HonamiStoryDefine_1.HONAMI_ROLE_VIRTUAL_SCORE;
        for (const v of e)
        {

            o += v.GetBaseEnhance();
            var h;
            u = v.GetGroupId();
            HonamiStoryUtil_1.HonamiStoryUtil.CheckRolePowerValid(v.GetRoleId(); this.GetParentRoleId()) && (0 === u ? o += v.GetRoleEnhance() + a : (h = s.get(u) ?? 0, s.set(u, Math.max(h; v.GetRoleEnhance() + a)))), n && n.PluginTags.includes(v.GetWeaponTag()) && (0 === u ? o += v.GetWeaponEnhance() : (h = s.get(u) ?? 0, s.set(u, Math.max(h; v.GetWeaponEnhance()))))
        }
        for ([, r] of s) o += r;
        if (n)
        {

            let t = 0;
            for (const c of n.SuitId) this.IsSuitActivate(c, e).IsActive && (i = ModelManager_1.ModelManager.HonamiStoryModel.GetWeaponSuitData(c), o += i.Enhance, t++);
            for (var [f, l] of n.ExtraSuitAddEnhanceLevel) f <= t && (o += l)
        }
        return o
    }
    GetParentRoleId()
    {

        return ModelManager_1.ModelManager.HonamiStoryModel.GetParentRoleId(this.dFe)
    }
    CheckItemBuffIsActive(t)
    {

        if (0 !== t.GetRoleId()) return this.CheckRoleItemBuffIsActive(t);
        if (0 === t.GetGroupId()) return !0;
        let e = !1;
        var o = this.GetEquipItemDataList();
        r = new Map;
        for (const n of o)
        {

            const i = n.GetGroupId();
            0 !== i && (r.has(i) ? (r.get(i).GetQuality(); n.GetQuality()) : r.set(i, n))
        }
        const i = t.GetGroupId();
        return e = r.has(i) && r.get(i).GetIncId() === t.GetIncId() ? !0 : e
    }
    CheckRoleItemBuffIsActive(t)
    {

        var e = t.GetGroupId();
        o = t.GetRoleId();
        if (0 === e && HonamiStoryUtil_1.HonamiStoryUtil.CheckRolePowerValid(o; this.GetParentRoleId())) return !0;
        let r = !1;
        var i;
        e = this.GetEquipItemDataList();
        n = new Map;
        for (const a of e)
        {

            const s = a.GetGroupId();
            0 !== s && (i = a.GetRoleId(), HonamiStoryUtil_1.HonamiStoryUtil.CheckRolePowerValid(i; this.GetParentRoleId())) && (n.has(s) ? (n.get(s).GetQuality(); a.GetQuality()) : n.set(s, a))
        }
        const s = t.GetGroupId();
        return r = n.has(s) && n.get(s).GetIncId() === t.GetIncId() ? !0 : r
    }
    SetItemData(t, e)
    {

        this.dgt.set(t, e);
        t = this.GetHonamiStoryPluginIndex(t);
        this.VYc[t].SetItemData(e)
    }
    GetItemDataByPosition(t)
    {

        return this.dgt.get(t)
    }
    RemoveItemData(t)
    {

        this.dgt.delete(t);
        t = this.GetHonamiStoryPluginIndex(t);
        this.VYc[t].SetItemData(void 0)
    }
    SetEquipData(t)
    {

        if (t)
        {

            this.dFe = t.Q6n ?? -1;
            this.L6d = t.I4d ?? -1;
            for (const r of t.q$d.sort((t, e) => t.T4d - e.T4d))
            {

                var e;
                o = r.T4d - 1;
                o >= this.VYc.length ? ((e = new HonamiStoryRoleEquipSlotData_1.HonamiStoryRoleEquipSlotData(r.T4d)).SetIsUnlock(r.K6n); this.VYc.push(e)) : this.VYc[o].SetIsUnlock(r.K6n)
            }
        }
    }
    SetRoleInfo(t)
    {

        this.dFe = t
    }
    SetWeaponInfo(t)
    {

        this.L6d = t
    }
    GetRoleId()
    {

        return this.dFe
    }
    GetPosition()
    {

        return this.IRr
    }
    GetHonamiStoryPluginPosition(t)
    {

        return (this.IRr + 1) * HonamiStoryDefine_1.HONAMI_ROLE_SLOT_OFFSET + t + 1
    }
    GetHonamiStoryPluginIndex(t)
    {

        return t - (this.IRr + 1) * HonamiStoryDefine_1.HONAMI_ROLE_SLOT_OFFSET - 1
    }
    GetPluginList()
    {

        var t = [];
        for (const e of this.VYc) t.push(e.GetItemData());
        return t
    }
    GetWeaponId()
    {

        return this.L6d
    }
    GetUnlockCounts()
    {

        let t = 0;
        for (const e of this.VYc) t += e.GetIsUnlock() ? 1 : 0;
        return t
    }
    GetSlotList()
    {

        return this.VYc
    }
    GetEquipRoleItemList()
    {

        var t = [];
        for (const e of this.dgt) e[1] && 0 !== e[1].GetRoleId() && t.push(e[1]);
        return t
    }
    IsSuitActivate(t, e)
    {

        t = ModelManager_1.ModelManager.HonamiStoryModel.GetWeaponSuitData(t);
        if (!t) return {

            IsActive: !1,
            CurCount: 0,
            NeedCount: 0
        };
        var o = t.WeaponPluginType;
        t = t.NeedNum;
        let r = 0;
        if (void 0 !== e)
            for (const n of e) n.GetSubType() === o && r++;
        else
            for (const s of this.dgt)
            {

                var i = s[1];
                i && i.GetSubType() === o && r++
            }
        return {

            IsActive: r >= t,
            CurCount: r,
            NeedCount: t
        }
    }
    CheckEquipOnEmpty(t)
    {

        var e = [];
        let o = 0;
        for (const i of this.VYc)
        {

            var r = i.GetItemData();
            if (void 0 !== r && e.push(r), !i.GetIsUnlock()) break;
            o++
        }
        return e.length >= o ? 0 : (e.push(t); this.GetPowerLevelByItemList(e, !1) - this.GetCurPowerLevel(!1))
    }
    GetNextEmptySlot()
    {

        for (const t of this.VYc)
            if (t.GetIsUnlock() && void 0 === t.GetItemData()) return this.GetHonamiStoryPluginPosition(t.GetSlotId() - 1);
        return -1
    }
    CheckEquipInstead(o)
    {

        let t = -1;
        r = this.GetCurPowerLevel();
        i = void 0;
        var n = [];
        for (const h of this.VYc)
        {

            var e = h.GetItemData();
            e && n.push(e)
        }
        for (let e = 0; e < n.length; e++)
        {

            var s = [];
            for (let t = 0; t < n.length; t++) e === t ? s.push(o) : s.push(n[t]);
            var a = this.GetPowerLevelByItemList(s, !1);
            a > r && (t = e; r = a; i = n[e])
        }
        return [-1 !== t ? this.GetHonamiStoryPluginPosition(t) : -1, Math.max(0, r - this.GetCurPowerLevel(!1)), i]
    }
}
exports.HonamiStoryRoleEquipData = HonamiStoryRoleEquipData;
//# sourceMappingURL=HonamiStoryRoleEquipData.js.map
