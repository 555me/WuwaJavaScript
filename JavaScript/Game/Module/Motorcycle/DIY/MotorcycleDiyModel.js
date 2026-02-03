"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleDiyModel = void 0;
const MultiTextLang_1 = require("../../../../Core/Define/ConfigQuery/MultiTextLang"),
    ModelBase_1 = require("../../../../Core/Framework/ModelBase"),
    StringBuilder_1 = require("../../../../Core/Utils/StringBuilder"),
    LocalStorage_1 = require("../../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../../Common/LocalStorageDefine"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    MotorcycleDiyDefine_1 = require("./MotorcycleDiyDefine");
class MotorcycleDiyModel extends ModelBase_1.ModelBase {
    constructor() {
        super(...arguments), this.nEg = [], this.sEg = [], this.aEg = [], this.hEg = [], this._Eg = [], this.uEg = [], this.cEg = [], this.dEg = 0, this.mEg = 0, this.Atg = new Map, this.fEg = new Map, this.gEg = 0, this.Dtg = new Map, this.CEg = new Map, this.pEg = 0, this.vEg = new Set, this.yEg = new Map, this.SEg = !1
    }
    OnInit() {
        return this.Atg.set(1, 0), this.Atg.set(2, 0), this.Atg.set(3, 0), this.fEg.set(1, 0), !0
    }
    cCg(t) {
        var e, i, r = [];
        for ([e, i] of t) {
            var s = {
                s5n: e,
                m9n: i,
                b9n: 0
            };
            r.push(s)
        }
        ModelManager_1.ModelManager.ItemHintModel.MainInterfaceInsertItemRewardInfo(r)
    }
    S3g() {
        var t;
        0 < this.yEg.size || (t = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.MotorDiyNewUnlockId)) && (this.yEg = t)
    }
    MEg(t, e) {
        let i = void 0,
            r = void 0,
            s = !1;
        for (const a of e) {
            var o;
            this.vEg.has(a) || 0 === a || (1 === t ? (i = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorFrameConfig(a), r = i && i.DefaultFlag) : 2 === t ? (i = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorStickerConfig(a), r = i && i.FreeFlag) : 3 === t && (i = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorDecorationConfig(a), r = i && i.FreeFlag), i && (this.vEg.add(a), o = this.yEg.get(a), r ? !1 !== o && (this.yEg.set(a, !1), s = !0) : void 0 === o && (this.yEg.set(a, !0), s = !0)))
        }
        s && LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.MotorDiyNewUnlockId, this.yEg)
    }
    EEg(t) {
        this.S3g(), t.Apf && (this.hEg = [...t.Apf]), t.Dpf && (this._Eg = [...t.Dpf], this.MEg(2, this._Eg)), t.Lvg && (this.uEg = [...t.Lvg], this.MEg(1, this.uEg)), t.Rvg && (this.cEg = [...t.Rvg], this.MEg(3, this.cEg))
    }
    IEg(t) {
        this.dEg = t.Ppf;
        var e = t.Ipf;
        if (e)
            for (let t = 0; t < e.length; t++) {
                var i = e[t],
                    r = t + 1;
                this.Atg.set(r, i)
            }
        this.mEg = t.Ivg;
        var s = t.Evg;
        if (s)
            for (let t = 0; t < s.length; t++) {
                var o = s[t],
                    a = t + 1;
                this.fEg.set(a, o)
            }
        this.SEg || (this.ResetSelectedItemInfo(), this.SEg = !0)
    }
    UpdateMotorCanUseOutlookInfo(t) {
        if (t && t.Lpf) {
            t = t.Lpf;
            if (this.sEg = [], this.nEg = [], this.aEg = [], t.Pvg)
                for (const e of t.Pvg) this.sEg.push(e);
            if (t.Upf)
                for (const i of t.Upf) this.nEg.push(i);
            if (t.wvg)
                for (const r of t.wvg) this.aEg.push(r)
        }
    }
    UpdateMotorOutlookInfo(t) {
        var e;
        t && t.Epf && (e = (t = t.Epf)?.Tpf, t = t?.bpf, e && this.EEg(e), t) && this.IEg(t)
    }
    AddMotorOutlookInfo(t) {
        if (t) {
            var e = new Map;
            if (t.wpf)
                for (const i of t.wpf) e.set(i, 1);
            if (t.Rpf)
                for (const r of t.Rpf) e.set(r, 1);
            if (t.bvg)
                for (const s of t.bvg) e.set(s, 1);
            if (t.Tvg)
                for (const o of t.Tvg) e.set(o, 1);
            this.cCg(e)
        }
    }
    UpdateMotorOutlookOwnedChange(t) {
        t = t.Tpf;
        t && this.EEg(t)
    }
    UpdateMotorOutlookEquippedChange(t) {
        t = t.bpf;
        t && this.IEg(t)
    }
    GetMotorDiyTabList() {
        var e = ConfigManager_1.ConfigManager.DynamicTabConfig.GetViewTabList("MotorcycleDiyRootView"),
            i = e.length,
            r = [];
        for (let t = 0; t < i; t++) {
            var s = e[t];
            ModelManager_1.ModelManager.FunctionModel.IsOpen(s.FunctionId) && r.push(s)
        }
        return r
    }
    GetDefaultFrameId() {
        if (0 === this.pEg)
            for (const e of this.uEg) {
                var t = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorFrameConfig(e);
                if (t && t.DefaultFlag) {
                    this.pEg = e;
                    break
                }
            }
        return this.pEg
    }
    GetDefaultDecorationIdList() {
        const i = [];
        return MotorcycleDiyDefine_1.MOTORCYCLE_DIY_DECORATION_PART.forEach((t, e) => {
            i.push(0)
        }), i
    }
    GetItemState(t, e) {
        let i = [],
            r = 0,
            s = new Map,
            o = [],
            a = t => !1;
        switch (t) {
            case 2:
                i = this.nEg, s = this.Atg, o = this._Eg, a = () => this.IsBanSticker(e);
                break;
            case 3:
                i = this.aEg, s = this.fEg, o = this.cEg, a = () => this.IsBanDecoration(e);
                break;
            case 1:
                i = this.sEg, r = this.mEg, o = this.uEg, a = () => this.IsBanFrame(e)
        }
        return i.includes(e) ? a(e) ? 4 : Array.from(s.values()).includes(e) || r === e ? 1 : o.includes(e) ? 2 : 3 : 0
    }
    TEg(t, e) {
        var i = {};
        if (0 !== e) switch (t) {
            case 2:
                var r = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorStickerConfig(e);
                i.GroupId = r?.GroupId, i.PartId = r?.PartId;
                break;
            case 3:
                r = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorDecorationConfig(e);
                i.GroupId = r?.GroupId, i.PartId = r?.PartId;
                break;
            case 1:
                r = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorFrameConfig(e);
                i.GroupId = r?.GroupId
        }
        return i
    }
    bEg(r, t) {
        var t = this.TEg(r, t),
            e = t.GroupId;
        const s = t.PartId;
        if (void 0 === e) return !1;
        t = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorComponentGroupConfig(e);
        if (!t || !t.ConflictGroup) return !1;
        const o = t.ConflictGroup;
        var i, a, n, h, c = (t, e, i) => {
            return 0 !== e && (t !== r || i !== s) && void 0 !== (i = this.TEg(t, e).GroupId) && o.includes(i)
        };
        for ([i, a] of this.Dtg)
            if (c(2, a, i)) return !0;
        for ([n, h] of this.CEg)
            if (c(3, h, n)) return !0;
        return !!c(1, this.gEg)
    }
    GetBanTips(r, t) {
        var e = this.TEg(r, t),
            i = e.GroupId;
        const s = e.PartId;
        if (void 0 !== i) {
            e = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorComponentGroupConfig(i);
            if (e && e.ConflictGroup) {
                const f = e.ConflictGroup,
                    u = (t, e) => {
                        let i = "";
                        switch (t) {
                            case 2:
                                i = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorStickerConfig(e)?.Title ?? "";
                                break;
                            case 3:
                                i = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorDecorationConfig(e)?.Title ?? "";
                                break;
                            case 1:
                                i = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorFrameConfig(e)?.Title ?? ""
                        }
                        return MultiTextLang_1.configMultiTextLang.GetLocalTextNew(i) ?? ""
                    };
                e = new StringBuilder_1.StringBuilder;
                const d = new StringBuilder_1.StringBuilder;
                t = u(r, t);
                e.Append('"'), e.Append(t), e.Append('"');
                const l = [i];
                var o, a, n, h, c = (t, e, i) => {
                    0 === e || t === r && i === s || void 0 !== (i = this.TEg(t, e)).GroupId && f.includes(i.GroupId) && !l.includes(i.GroupId) && (l.push(i.GroupId), i = u(t, e)) && (d.Append('"'), d.Append(i), d.Append('"'))
                };
                for ([o, a] of this.Dtg) c(2, a, o);
                for ([n, h] of this.CEg) c(3, h, n);
                return c(1, this.gEg), [e.ToString(), d.ToString()]
            }
        }
    }
    GetSelectedItemIdList(t, e = !1) {
        var i = [];
        let r = [],
            s = new Map,
            o = new Map,
            a = t => !1;
        switch (t) {
            case 2:
                r = MotorcycleDiyDefine_1.MOTORCYCLE_DIY_STICKER_PART, s = this.Dtg, o = this.Atg, a = t => this.HasSticker(t);
                break;
            case 3:
                r = MotorcycleDiyDefine_1.MOTORCYCLE_DIY_DECORATION_PART, s = this.CEg, o = this.fEg, a = t => this.HasDecoration(t)
        }
        for (const h of r) {
            var n = s.get(h) ?? 0;
            !e || a(n) ? i.push(n) : i.push(o.get(h) ?? 0)
        }
        return i
    }
    LEg(t) {
        var e = [];
        let i = [],
            r = new Map;
        switch (t) {
            case 2:
                i = MotorcycleDiyDefine_1.MOTORCYCLE_DIY_STICKER_PART, r = this.Atg;
                break;
            case 3:
                i = MotorcycleDiyDefine_1.MOTORCYCLE_DIY_DECORATION_PART, r = this.fEg
        }
        for (const o of i) {
            var s = r.get(o) ?? 0;
            e.push(s)
        }
        return e
    }
    GetSelectedItemId(t, e) {
        let i = 0;
        switch (t) {
            case 2:
                i = e ? this.Dtg.get(e) ?? 0 : 0;
                break;
            case 3:
                i = e ? this.CEg.get(e) ?? 0 : 0;
                break;
            case 1:
                i = this.gEg
        }
        return i
    }
    GetEquippedItemId(t, e) {
        let i = 0;
        switch (t) {
            case 2:
                i = this.Atg.get(e) ?? 0;
                break;
            case 3:
                i = this.fEg.get(e) ?? 0
        }
        return i
    }
    ResetSelectedItemInfo() {
        this.Dtg.clear(), this.CEg.clear();
        for (var [t, e] of this.Atg) this.Dtg.set(t, e);
        for (var [i, r] of this.fEg) this.CEg.set(i, r);
        this.gEg = this.mEg
    }
    RedDotHasNewItemByAnyPart(t) {
        let e = [];
        switch (t) {
            case 2:
                e = MotorcycleDiyDefine_1.MOTORCYCLE_DIY_STICKER_PART;
                break;
            case 3:
                e = MotorcycleDiyDefine_1.MOTORCYCLE_DIY_DECORATION_PART
        }
        for (const i of e)
            if (this.RedDotHasNewItemByPart(t, i)) return !0;
        return !1
    }
    RedDotHasNewItemByPart(e, i) {
        let t = [],
            r = t => !1;
        switch (e) {
            case 2:
                t = this.nEg, r = t => this.HasSticker(t);
                break;
            case 3:
                t = this.aEg, r = t => this.HasDecoration(t)
        }
        for (const n of t) {
            let t = void 0;
            2 === e ? t = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorStickerConfig(n) : 3 === e && (t = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorDecorationConfig(n));
            var s = this.GetItemState(e, n),
                o = t && t.PartId === i,
                a = r(n),
                s = 2 === s || 1 === s;
            if (o && a && s)
                if (this.RedDotHasNewItem(n)) return !0
        }
        return !1
    }
    GetCanUseStickerIdsInRegion() {
        return this.nEg
    }
    GetCanUseFrameIdsInRegion() {
        return this.sEg
    }
    GetCanUseDecorationsIdsInRegion() {
        return this.aEg
    }
    GetEquippedSkinId() {
        return this.dEg
    }
    IsEquipDefaultSkin() {
        let t = !1;
        var e = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorSkinConfig(this.dEg);
        return t = e && e.DefaultFlag ? !0 : t
    }
    HasSkin(t) {
        return this.hEg.includes(t)
    }
    GetFrameState(t) {
        return this.GetItemState(1, t)
    }
    GetSelectedFrameId() {
        return this.gEg
    }
    GetEquippedFrameId() {
        return this.mEg
    }
    SetSelectFrame(t) {
        this.gEg = t
    }
    HasFrame(t) {
        return this.uEg.includes(t)
    }
    IsBanFrame(t) {
        return this.bEg(1, t)
    }
    IsEquipFrameLockedByPlayer() {
        var t = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity.Entity.GetComponent(217),
            e = t.HasTag(346080557),
            t = t.HasTag(229891237) || t.HasTag(959024484);
        return e || t
    }
    GetStickerState(t) {
        return this.GetItemState(2, t)
    }
    GetSelectedStickerIdList(t = !1) {
        return this.GetSelectedItemIdList(2, t)
    }
    GetSelectedStickerId(t) {
        return this.Dtg.get(t) ?? 0
    }
    GetEquippedStickerIdList() {
        return this.LEg(2)
    }
    GetEquippedStickerId(t) {
        return this.Atg.get(t) ?? 0
    }
    SetSelectStickerInfo(t, e) {
        this.Dtg.set(t, e)
    }
    IsEquipDefaultSticker(t) {
        return 0 === this.Atg.get(t)
    }
    IsBanSticker(t) {
        return this.bEg(2, t)
    }
    HasSticker(t) {
        return t <= 0 || this._Eg.includes(t)
    }
    GetDecorationState(t) {
        return this.GetItemState(3, t)
    }
    GetSelectedDecorationIdList(t = !1) {
        return this.GetSelectedItemIdList(3, t)
    }
    GetSelectedDecorationId(t) {
        return this.CEg.get(t) ?? 0
    }
    GetEquippedDecorationIdList() {
        return this.LEg(3)
    }
    GetEquippedDecorationId(t) {
        return this.fEg.get(t) ?? 0
    }
    SetSelectDecorationInfo(t, e) {
        this.CEg.set(t, e)
    }
    IsEquipDefaultDecoration(t) {
        return 0 === this.fEg.get(t)
    }
    IsBanDecoration(t) {
        return this.bEg(3, t)
    }
    HasDecoration(t) {
        return t <= 0 || this.cEg.includes(t)
    }
    UpdateItemNewUnlocked(t, e) {
        !1 !== this.yEg.get(t) && (this.yEg.set(t, e), LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.MotorDiyNewUnlockId, this.yEg))
    }
    RedDotHasAnyNewItem() {
        return this.RedDotHasNewFrame() || this.RedDotHasNewStickerByAnyPart() || this.RedDotHasNewDecorationByAnyPart()
    }
    RedDotHasNewFrame() {
        for (const t of this.uEg)
            if (this.RedDotHasNewItem(t)) return !0;
        return !1
    }
    RedDotHasNewStickerByAnyPart() {
        return this.RedDotHasNewItemByAnyPart(2)
    }
    RedDotHasNewStickerByPart(t) {
        return this.RedDotHasNewItemByPart(2, t)
    }
    RedDotHasNewDecorationByAnyPart() {
        return this.RedDotHasNewItemByAnyPart(3)
    }
    RedDotHasNewDecorationByPart(t) {
        return this.RedDotHasNewItemByPart(3, t)
    }
    RedDotHasNewItem(t) {
        return this.yEg.get(t) ?? !1
    }
    RedDotIsPreviewInAnyPart(t) {
        let e = [];
        2 === t ? e = MotorcycleDiyDefine_1.MOTORCYCLE_DIY_STICKER_PART : 3 === t && (e = MotorcycleDiyDefine_1.MOTORCYCLE_DIY_DECORATION_PART);
        for (const i of e)
            if (this.RedDotIsPreview(t, i)) return !0;
        return !1
    }
    RedDotIsPreview(t, e) {
        e = this.GetSelectedItemId(t, e);
        return 3 === this.GetItemState(t, e)
    }
}
exports.MotorcycleDiyModel = MotorcycleDiyModel;
//# sourceMappingURL=MotorcycleDiyModel.js.map