"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleDiyModel = void 0;
const ModelBase_1 = require("../../../../Core/Framework/ModelBase"),
    LocalStorage_1 = require("../../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../../Common/LocalStorageDefine"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager");
class MotorcycleDiyModel extends ModelBase_1.ModelBase {
    constructor() {
        super(...arguments), this.CurCanUseStickerIds = [], this.OwnedSkinIds = [], this.OwnedFrameIds = [], this.OwnedStickerIds = [], this.CurSkinId = 0, this.CurFrameId = 0, this.vHf = new Map, this.yHf = new Map, this.kCf = 0
    }
    OnInit() {
        return this.vHf.set(1, 0), this.vHf.set(2, 0), this.vHf.set(3, 0), !0
    }
    pJf(t) {
        var e, r, o = [];
        for ([e, r] of t) {
            var i = {
                s5n: e,
                m9n: r,
                b9n: 0
            };
            o.push(i)
        }
        ModelManager_1.ModelManager.ItemHintModel.MainInterfaceInsertItemRewardInfo(o)
    }
    UpdateMotorCanUseSkinInfo(t) {
        if (t && t.b0f) {
            t = t.b0f;
            if (this.CurCanUseStickerIds = [], t.P0f)
                for (const e of t.P0f) this.CurCanUseStickerIds.push(e)
        }
    }
    UpdateMotorOutlookInfo(t) {
        if (t && t.y0f) {
            var t = t.y0f,
                e = t?.M0f,
                t = t?.E0f;
            if (e && (e.R0f && (this.OwnedSkinIds = [...e.R0f]), e.L0f) && (this.OwnedStickerIds = [...e.L0f]), t) {
                this.CurSkinId = t.w0f;
                var r = t.S0f;
                if (r)
                    for (let t = 0; t < r.length; t++) {
                        var o = r[t],
                            i = t + 1;
                        this.vHf.set(i, o)
                    }
            }
        }
    }
    AddMotorOutlookInfo(t) {
        if (t) {
            var e = new Map;
            if (t.I0f)
                for (const r of t.I0f) this.OwnedSkinIds.includes(r) || this.OwnedSkinIds.push(r), e.set(r, 1);
            if (t.T0f)
                for (const o of t.T0f) this.OwnedStickerIds.includes(o) || this.OwnedStickerIds.push(o), e.set(o, 1);
            this.pJf(e)
        }
    }
    UpdateMotorOutlookOwnedChange(t) {
        t = t.M0f;
        t && (t.R0f && (this.OwnedSkinIds = [...t.R0f]), t.L0f) && (this.OwnedStickerIds = [...t.L0f], t.L0f.forEach((t, e) => {
            this.UpdateItemNewUnlocked(t, !0)
        }))
    }
    UpdateMotorOutlookEquippedChange(t) {
        t = t.E0f;
        if (t) {
            this.CurSkinId = t.w0f;
            var e = t.S0f;
            if (e)
                for (let t = 0; t < e.length; t++) {
                    var r = e[t],
                        o = t + 1;
                    this.vHf.set(o, r), this.UpdateItemNewUnlocked(r, !1)
                }
        }
    }
    UpdateItemNewUnlocked(t, e) {
        let r = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.MotorDiyNewUnlockId);
        var o;
        let i = void 0;
        !1 === (r = r || new Map).get(t) || (i = !(0 < t) || (o = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorStickerConfig(t)) && o.FreeFlag) || r.set(t, e), LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.MotorDiyNewUnlockId, r)
    }
    RedDotHasAnyNewItem() {
        return this.RedDotHasNewStickerByAnyPart()
    }
    RedDotHasNewStickerByAnyPart() {
        for (const t of [1, 2, 3])
            if (this.RedDotHasNewStickerByPart(t)) return !0;
        return !1
    }
    RedDotHasNewStickerByPart(t) {
        for (const o of this.CurCanUseStickerIds) {
            var e = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorStickerConfig(o),
                r = this.GetStickerState(o);
            if (e && e.PartId === t && this.HasSticker(o) && (2 === r || 1 === r))
                if (this.RedDotHasNewItem(o)) return !0
        }
        return !1
    }
    RedDotHasNewItem(t) {
        var e = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.MotorDiyNewUnlockId);
        return !!e && (e.get(t) ?? !1)
    }
    GetStickerState(t) {
        return this.CurCanUseStickerIds.includes(t) ? this.IsBanSticker(t) ? 4 : Array.from(this.vHf.values()).includes(t) ? 1 : this.OwnedStickerIds.includes(t) ? 2 : 3 : 0
    }
    GetMotorDiyTabList() {
        var e = ConfigManager_1.ConfigManager.DynamicTabConfig.GetViewTabList("MotorcycleDiyRootView"),
            r = e.length,
            o = [];
        for (let t = 0; t < r; t++) {
            var i = e[t];
            ModelManager_1.ModelManager.FunctionModel.IsOpen(i.FunctionId) && o.push(i)
        }
        return o
    }
    GetSelectedStickerIdList(t = !1) {
        var e = [];
        for (const o of [1, 2, 3]) {
            var r = this.yHf.get(o) ?? 0;
            !t || this.HasSticker(r) ? e.push(r) : e.push(this.vHf.get(o) ?? 0)
        }
        return e
    }
    GetEquippedStickerIdList() {
        var t = [];
        for (const r of [1, 2, 3]) {
            var e = this.vHf.get(r) ?? 0;
            t.push(e)
        }
        return t
    }
    GetSelectedStickerId(t) {
        return this.yHf.get(t)
    }
    GetEquippedStickerId(t) {
        t = this.vHf.get(t);
        return t || 0
    }
    GetJumpStickerIndex() {
        return this.kCf
    }
    IsEquipDefaultSticker(t) {
        return 0 === this.vHf.get(t)
    }
    HasSkin(t) {
        return this.OwnedSkinIds.includes(t)
    }
    HasSticker(t) {
        return t <= 0 || this.OwnedStickerIds.includes(t)
    }
    HasFrame(t) {
        return this.OwnedFrameIds.includes(t)
    }
    IsChangeSticker() {
        for (var [t, e] of this.vHf) {
            t = this.yHf.get(t) ?? 0;
            if (e !== t && this.HasSticker(t)) return !0
        }
        return !1
    }
    IsBanSticker(t) {
        if (0 !== t) {
            t = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorStickerConfig(t);
            if (t) {
                var e = t.PartId,
                    t = t.GroupId,
                    t = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorComponentGroupConfig(t);
                if (t) {
                    var r, o, i = t.ConflictGroup;
                    for ([r, o] of this.yHf)
                        if (r !== e && 0 !== o) {
                            var a = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorStickerConfig(o).GroupId;
                            if (void 0 !== a && i.includes(a)) return !0
                        }
                }
            }
        }
        return !1
    }
    ResetSelectStickerInfo() {
        this.yHf.clear();
        for (var [t, e] of this.vHf) this.yHf.set(t, e)
    }
    SetSelectStickerInfo(t, e) {
        this.yHf.set(t, e)
    }
    SetJumpStickerIndex(t) {
        this.kCf = t
    }
}
exports.MotorcycleDiyModel = MotorcycleDiyModel;
//# sourceMappingURL=MotorcycleDiyModel.js.map