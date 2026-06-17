"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BuffItemContainer = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    Time_1 = require("../../../../Core/Common/Time"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    BuffItemInfo_1 = require("../BuffItemInfo"),
    BuffItemPool_1 = require("./BuffItemPool"),
    MAX_ITEM_COUNT = 6,
    TICK_INTERVAL_FRAME_AT_MORE = 2;
class BuffItemContainer {
    constructor() {
        this.dkn = [], this.Ckn = new Map, this.gkn = new Map, this.fkn = [], this._nt = [], this.so0 =
            new BuffItemPool_1.BuffItemPool, this.pkn = void 0, this.aa = 0, this.rJl = !1, this.YLe = !1, this
            .y4u = !1, this.S4u = void 0, this.m1t = void 0, this.vkn = void 0, this.PGl = 0
    }
    Init(t, i = MAX_ITEM_COUNT, s = !1, h = !1, e = !1, r = void 0) {
        this.pkn = t, this.aa = i, this.rJl = s, this.YLe = h, this.y4u = e, this.S4u = r, this.M4u()
    }
    Tick(i) {
        var t = Time_1.Time.Frame;
        if (!(t < this.PGl)) {
            this.dkn.length > MAX_ITEM_COUNT && (this.PGl = t + TICK_INTERVAL_FRAME_AT_MORE);
            for (const e of this.dkn) {
                var s = e.BuffItem;
                if (!s) break;
                s.Tick(i)
            }
            for (let t = this._nt.length - 1; 0 <= t; t--) {
                var h = this._nt[t];
                h.TickHiding(i) || (this._nt.splice(t, 1), h.GetRootItem()
                    .SetHierarchyIndex(this.dkn.length + this._nt.length), this.so0.RecycleBuffItem(h))
            }
        }
    }
    RefreshBuff(t) {
        this.ClearAll(), t?.IsInit ? (this.m1t = t.Entity.GetComponent(188), this.vkn = t.Entity.GetComponent(206),
            t = t.Entity.GetComponent(23), this.Fah(t), this.YLe && (t = ControllerHolder_1.ControllerHolder
                .FormationDataController.GetPlayerEntity(ModelManager_1.ModelManager.CreatureModel
                .GetPlayerId())
                ?.GetComponent(243)) && this.Fah(t)) : (this.m1t = void 0, this.vkn = void 0)
    }
    Fah(t) {
        for (const s of t.GetAllCurrentCueRef()) {
            var i = s.CueConfig;
            2 !== i.CueType && 14 !== i.CueType && 24 !== i.CueType && 37 !== i.CueType || this.AddBuffByCue(i, s
                .BuffHandleId)
        }
    }
    AddBuffByCue(i, s, h = !1) {
        var t, e, r = i.CueType;
        if (2 !== r || this.y4u) {
            if (14 !== r || this.y4u) 24 === r && this.y4u ? this.oJl(i) && !this.Ckn.has(s) && (t = this.Skn(s)) &&
                ((e = this.Mkn(i))
                    .SingleBuff = t, this.Ckn.set(s, e), this.Ekn(e, h)) : 37 !== r || this.y4u || this.Ckn.has(
                s) || (t = this.Skn(s)) && ((e = this.Mkn(i))
                    .SingleBuff = t, this.Ckn.set(s, e), this.Ekn(e, h));
            else if (this.oJl(i)) {
                r = i.Id;
                let t = this.gkn.get(r);
                if (t) return t.BuffHandleSet.has(s) ? void 0 : (t.BuffHandleSet.add(s), void(t.BuffItem && (t
                        .BuffItem.SetNum(t.BuffHandleSet.size), h) && this.dkn.indexOf(t) < this.aa && t
                    .BuffItem.PlayAddBuffAnim()));
                (t = this.Mkn(i))
                .BuffHandleSet.add(s), this.gkn.set(r, t), this.Ekn(t, h)
            }
        } else this.oJl(i) && !this.Ckn.has(s) && (t = this.Skn(s)) && ((e = this.Mkn(i))
            .SingleBuff = t, this.Ckn.set(s, e), this.Ekn(e, h))
    }
    oJl(t) {
        return !(this.rJl && 4 < t.Parameters.length && "1" === t.Parameters[4])
    }
    RemoveBuffByCue(t, i, s = !1) {
        var h, e = t.CueType;
        2 === e || 24 === e || 37 === e ? (h = this.Ckn.get(i)) && (this.Ckn.delete(i), this.ykn(h, s)) : 14 ===
            e && (h = t.Id, e = this.gkn.get(h)) && e.BuffHandleSet.has(i) && (e.BuffHandleSet.delete(i), e
                .BuffHandleSet.size <= 0 ? (this.gkn.delete(h), this.ykn(e, s)) : e.BuffItem && e.BuffItem.SetNum(e
                    .BuffHandleSet.size))
    }
    Mkn(t) {
        let i = void 0;
        return (i = 0 < this.fkn.length ? this.fkn.pop() : new BuffItemInfo_1.BuffItemInfo)
            .SortId = BuffItemInfo_1.BuffItemInfo.GenSortId(), i.Priority = t.Priority, i.BuffCueConfig = t, i
    }
    Ikn(t) {
        t.Clear(), this.fkn.push(t)
    }
    Ekn(t, i = !1) {
        var s = this.Tkn(t);
        s < this.aa && (this.dkn.length > this.aa && this.DeactivateBuffItem(this.dkn[this.aa], !1), t.BuffItem =
            this.cst(t.BuffCueConfig), this.mst(t, s, i)), this.M4u()
    }
    Tkn(i) {
        var s = this.dkn.length;
        for (let t = 0; t < s; t++) {
            var h = this.dkn[t];
            if (0 <= BuffItemInfo_1.BuffItemInfo.Compare(h, i)) return this.dkn.splice(t, 0, i), t
        }
        return this.dkn.push(i), s
    }
    ykn(t, i = !1) {
        var s = this.dkn.indexOf(t);
        s < 0 || (this.dkn.splice(s, 1), s < this.aa && (this.DeactivateBuffItem(t, i), this.dkn.length >= this
            .aa) && ((s = this.dkn[this.aa - 1])
                .BuffItem && Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 17, "有残留的buffItem引用", ["cueId",
                    s.BuffCueConfig?.Id
                ]), s.BuffItem = this.cst(s.BuffCueConfig), this.mst(s, this.aa - 1, !1)), this.Ikn(t), this
            .M4u())
    }
    Skn(t) {
        let i = this.m1t.GetBuffByHandle(t);
        return i = i || this.vkn?.GetFormationBuffComp()
            ?.GetBuffByHandle(t)
    }
    cst(t) {
        return this.so0.GetBuffItem(this.pkn, t)
    }
    mst(t, i, s = !1) {
        var h = t.BuffItem;
        h.Activate(t.BuffCueConfig, t.SingleBuff, s, t.BuffHandleSet.size), i <= 0 ? h.GetRootItem()
            .SetHierarchyIndex(0) : (s = this.dkn[i - 1].BuffItem) ? h.GetRootItem()
            .SetHierarchyIndex(s.GetRootItem()
                .GetHierarchyIndex() + 1) : Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 17,
                "要插入的buff图标前面的buff没有buffItem")
    }
    DeactivateBuffItem(t, i = !1) {
        var s = t.BuffItem;
        s && (t.BuffItem = void 0, i ? (s.DeactivateWithCloseAnim(), this._nt.push(s)) : (s.Deactivate(), s
            .GetRootItem()
            .SetHierarchyIndex(this.dkn.length + this._nt.length), this.so0.RecycleBuffItem(s)))
    }
    M4u() {
        this.S4u && this.S4u.SetUIActive(this.dkn.length > this.aa)
    }
    ClearAll() {
        for (const t of this.dkn) t.BuffItem?.DestroyCompatible();
        this.dkn.length = 0, this.Ckn.clear(), this.gkn.clear(), this.fkn.length = 0;
        for (const i of this._nt) i.Deactivate(), i.DestroyCompatible();
        this._nt.length = 0, this.so0.Clear(), this.PGl = 0
    }
}
exports.BuffItemContainer = BuffItemContainer;
//# sourceMappingURL=BuffItemContainer.js.map
