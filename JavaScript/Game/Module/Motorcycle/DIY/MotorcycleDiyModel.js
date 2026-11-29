"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MotorcycleDiyModel = void 0;
const MultiTextLang_1 = require("../../../../Core/Define/ConfigQuery/MultiTextLang");
Protocol_1 = require("../../../../Core/Define/Net/Protocol");
ModelBase_1 = require("../../../../Core/Framework/ModelBase");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
TimeUtil_1 = require("../../../Common/TimeUtil");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ModelManager_1 = require("../../../Manager/ModelManager");
MotorcycleDiyDefine_1 = require("./MotorcycleDiyDefine");
class MotorcycleDiyModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.sEg = [];
        this.aEg = [];
        this.hEg = [];
        this.k3C = new Map;
        this._Eg = [];
        this.uEg = [];
        this.cEg = [];
        this.dEg = [];
        this.mEg = 0;
        this.fEg = 0;
        this.Dtg = new Map;
        this.gEg = new Map;
        this.EDp = [];
        this.zw0 = new Map;
        this.CEg = 0;
        this.Utg = new Map;
        this.pEg = new Map;
        this.vEg = 0;
        this.yEg = new Set;
        this.toC = void 0;
        this.MEg = !1;
        this.yZg = new Set;
        this.xbv = 0;
        this.Bbv = 0;
        this.kbv = [];
        this.Gbv = new Set;
        this.qbv = void 0
    }
    OnInit()
    {
        return this.Dtg.set(1, 0);
        this.Dtg.set(2, 0);
        this.Dtg.set(3, 0);
        this.gEg.set(1, 0);
        this.Obv(), !0
    }
    Obv()
    {
        for (const t of ConfigManager_1.ConfigManager.MotorDiyConfig.GetAllMotorSceneList()) this.kbv.push(t.Id), t.DefaultFlag ? this.Bbv = t.Id : this.Gbv.add(t.UnlockItem);
        this.xbv = this.Bbv
    }
    dCg(t)
    {
        var e, i;
        r = [];
        for ([e, i] of t)
        {
            var s = {
                s5n: e,
                m9n: i,
                b9n: 0
            };
            r.push(s)
        }
        ModelManager_1.ModelManager.ItemHintModel.MainInterfaceInsertItemRewardInfo(r)
    }
    ioC()
    {
        this.toC || (this.toC = ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_MotorDiyNewUnlockId))
    }
    Fbv()
    {
        this.qbv || (this.qbv = ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_MotorSceneHadCheck))
    }
    EEg(t, e; i = !1)
    {
        let r = void 0;
        s = void 0;
        for (const n of e)
        {
            var o;
            this.yEg.has(n) || 0 === n || (1 === t ? (r = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorFrameConfig(n); s = r && r.DefaultFlag) : 2 === t ? (r = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorStickerConfig(n); s = r && r.FreeFlag) : 3 === t ? (r = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorDecorationConfig(n); s = r && r.FreeFlag) : i && (r = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorSkinConfig(n); s = r && r.DefaultFlag), r && (this.yEg.add(n); o = this.toC.Has(n), s ? o && this.toC.Remove(n) : o || this.toC.Add(n)))
        }
    }
    IEg(t)
    {
        t.Wpf && (this._Eg = [...t.Wpf]), t.Qpf && (this.uEg = [...t.Qpf]), t.Pvg && (this.cEg = [...t.Pvg]), t.wvg && (this.dEg = [...t.wvg])
    }
    Nbv(t)
    {
        void 0 !== t && 0 < t && (this.xbv = t)
    }
    roC(t, e, i, r)
    {
        t && this.EEg(0, t, !0), e && this.EEg(2, e), i && this.EEg(1, i), r && this.EEg(3, r)
    }
    TEg(t)
    {
        var e = this.mEg;
        i = (this.mEg = t.$pf, t.Gpf);
        if (i)
            for (let t = 0; t < i.length; t++)
            {
                var r = i[t];
                s = t + 1;
                this.Dtg.set(s, r)
            }
        this.fEg = t.bvg;
        var o = t.Tvg;
        if (o)
            for (let t = 0; t < o.length; t++)
            {
                var n = o[t];
                a = t + 1;
                this.gEg.set(a, n)
            }
        this.MEg && e === this.mEg || (this.ResetSelectedItemInfo(); this.MEg = !0)
    }
    UpdateSkinSuitInfo(t)
    {
        t.forEach(t =>
        {
            var e, i;
            t && (e = t.$pf, (i = new MotorcycleDiyDefine_1.MotorcycleDiySkinEquipRecord).FrameId = t.bvg; i.StickerIds = t.Gpf; i.DecorateIds = t.Tvg; this.zw0.set(e, i))
        })
    }
    InitCustomPresetInfo(t)
    {
        this.EDp.length = 0;
        this.UpdateCustomPresetInfo(t)
    }
    UpdateCustomPresetInfo(t)
    {
        for (const e of t.Qzg) this.UpdateSingleCustomPresetInfo(e)
    }
    RemoveSingleCustomPresetInfo(e)
    {
        this.EDp = this.EDp.filter(t => t.CustomId !== e)
    }
    UpdateSingleCustomPresetInfo(t)
    {
        const e = t.s5n;
        let i = this.EDp.find(t => t.CustomId === e);
        i || ((i = new MotorcycleDiyDefine_1.MotorcycleDiyPresetData).CustomId = e; this.EDp.push(i));
        i.Name = t.H8n;
        t = t.GPp;
        t && (i.SkinId = t.$pf; i.StickerIds = t.Gpf; i.DecorateIds = t.Tvg; i.FrameId = t.bvg)
    }
    UpdateMotorCanUseOutlookInfo(t)
    {
        if (t && t.jpf)
        {
            t = t.jpf;
            if (this.aEg = []; this.sEg = []; this.hEg = [], t.Lvg)
                for (const e of t.Lvg) this.aEg.push(e.s5n);
            this.k3C.set(e.s5n, MathUtils_1.MathUtils.LongToNumber(e.pDs));
            if (t.Hpf)
                for (const i of t.Hpf) this.sEg.push(i.s5n);
            this.k3C.set(i.s5n, MathUtils_1.MathUtils.LongToNumber(i.pDs));
            if (t.Rvg)
                for (const r of t.Rvg) this.hEg.push(r.s5n);
            this.k3C.set(r.s5n, MathUtils_1.MathUtils.LongToNumber(r.pDs))
        }
    }
    UpdateMotorOutlookInfo(t)
    {
        var e, i, r, s;
        t && t.Opf && (e = (t = t.Opf)?.Fpf; i = t?.Npf; r = t?.OPp; s = t?.B_0, e && (this.ioC(); this.IEg(e)), i && this.TEg(i), r && this.InitCustomPresetInfo(r), s && this.UpdateSkinSuitInfo(s); this.Nbv(t.cwv));
        this.Fbv()
    }
    AddMotorOutlookInfo(t)
    {
        if (t)
        {
            var e = new Map;
            if (t.Vpf)
                for (const i of t.Vpf) this.IsRegionItemInOpenTime(i) && e.set(i, 1);
            if (t.Hpf)
                for (const r of t.Hpf) this.IsRegionItemInOpenTime(r) && e.set(r, 1);
            if (t.Lvg)
                for (const s of t.Lvg) this.IsRegionItemInOpenTime(s) && e.set(s, 1);
            if (t.Rvg)
                for (const o of t.Rvg) this.IsRegionItemInOpenTime(o) && e.set(o, 1);
            this.dCg(e);
            this.ioC();
            this.roC(t.Vpf, t.Hpf, t.Lvg, t.Rvg)
        }
    }
    UpdateMotorOutlookOwnedChange(t)
    {
        t = t.Fpf;
        t && this.IEg(t)
    }
    UpdateMotorOutlookEquippedChange(t)
    {
        var e = t.Npf;
        e = (e && this.TEg(e), t.B_0);
        e && this.UpdateSkinSuitInfo(e)
    }
    UpdateMotorOutlookFullChange(t)
    {
        t = t.Opf;
        t && (t.Npf && this.TEg(t.Npf), t.Fpf && this.IEg(t.Fpf), t.OPp && this.InitCustomPresetInfo(t.OPp), t.B_0 && this.UpdateSkinSuitInfo(t.B_0); this.Nbv(t.cwv))
    }
    GetMotorDiyTabList(t)
    {
        var e = ConfigManager_1.ConfigManager.DynamicTabConfig.GetViewTabList(t);
        i = e.length;
        r = [];
        for (let t = 0; t < i; t++)
        {
            var s = e[t];
            ModelManager_1.ModelManager.FunctionModel.IsOpen(s.FunctionId) && r.push(s)
        }
        return r
    }
    GetDefaultFrameId()
    {
        if (0 === this.vEg)
            for (const e of this.cEg)
            {
                var t = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorFrameConfig(e);
                if (t && t.DefaultFlag)
                {
                    this.vEg = e;
                    break
                }
            }
        return this.vEg
    }
    GetDefaultStickerIdList()
    {
        const i = [];
        return MotorcycleDiyDefine_1.MOTORCYCLE_DIY_STICKER_PART.forEach((t, e) =>
        {
            i.push(0)
        }), i
    }
    GetDefaultDecorationIdList()
    {
        const i = [];
        return MotorcycleDiyDefine_1.MOTORCYCLE_DIY_DECORATION_PART.forEach((t, e) =>
        {
            i.push(0)
        }), i
    }
    GetAllPresetDataList(t = !1)
    {
        var r = [];
        if (t) r.push(...this.EDp);
        else
            for (const n of ConfigManager_1.ConfigManager.MotorDiyConfig.GetAllMotorPresetList())
                if (n.Show)
                {
                    var s;
                    o = n.Frame;
                    let e = n.Sticker;
                    i = n.Decorations;
                    if (0 === e.length && (e = this.GetDefaultStickerIdList()); 0 === i.length && (i = this.GetDefaultDecorationIdList()); this.HasFrame(o))
                    {
                        let t = !0;
                        for (const a of e)
                            if (!this.HasSticker(a))
                            {
                                t = !1;
                                break
                            } if (t)
                        {
                            let t = !0;
                            for (const h of i)
                                if (!this.HasDecoration(h))
                                {
                                    t = !1;
                                    break
                                } t && ((s = new MotorcycleDiyDefine_1.MotorcycleDiyPresetData).OfficialId = n.Id; s.CustomId = 0; s.Name = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(n.Name) ?? ""; s.StickerIds = e; s.DecorateIds = i; s.FrameId = o, r.push(s))
                        }
                    }
                } return r
    }
    GetItemState(t, e)
    {
        let i = [];
        r = 0;
        s = new Map;
        o = [];
        n = t => !1;
        switch (t)
        {
            case 2:
                i = this.sEg;
                s = this.Dtg;
                o = this.uEg;
                n = () => this.IsBanSticker(e);
                break;
            case 3:
                i = this.hEg;
                s = this.gEg;
                o = this.dEg;
                n = () => this.IsBanDecoration(e);
                break;
            case 1:
                i = this.aEg;
                r = this.fEg;
                o = this.cEg;
                n = () => this.IsBanFrame(e)
        }
        if (1 === t)
        {
            t = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorFrameConfig(e);
            if (t && !t.Show) return 0
        }
        return i.includes(e) && this.IsRegionItemInOpenTime(e) ? n(e) ? 4 : Array.from(s.values()).includes(e) || r === e ? 1 : o.includes(e) ? 2 : 3 : 0
    }
    CollectRedDotOnViewOpen(t, e)
    {
        this.yZg.clear();
        let i = [];
        if (1 === t) i = this.cEg;
        else if (2 === t)
            for (const o of this.uEg)
            {
                var r = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorStickerConfig(o);
                r && r.PartId === e && i.push(o)
            }
        else if (3 === t)
            for (const n of this.dEg)
            {
                var s = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorDecorationConfig(n);
                s && s.PartId === e && i.push(n)
            }
        for (const a of i) this.toC.Has(a) && (this.yZg.add(a); this.toC.Remove(a));
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MotorDiyInfoRedDotUpdate)
    }
    CheckRedDotForAnyItem(t)
    {
        this.toC.Has(t) && (this.toC.Remove(t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MotorDiyInfoRedDotUpdate))
    }
    CheckRedDotInViewOpenCache(t)
    {
        return this.yZg.has(t)
    }
    RemoveRedDotInViewOpenCache(t)
    {
        this.yZg.delete(t)
    }
    bEg(t, e)
    {
        var i = {};
        if (0 !== e) switch (t)
        {
            case 2:
                var r = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorStickerConfig(e);
                i.GroupId = r?.GroupId;
                i.PartId = r?.PartId;
                break;
            case 3:
                r = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorDecorationConfig(e);
                i.GroupId = r?.GroupId;
                i.PartId = r?.PartId;
                break;
            case 1:
                r = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorFrameConfig(e);
                i.GroupId = r?.GroupId
        }
        return i
    }
    REg(r, t)
    {
        var t = this.bEg(r, t);
        e = t.GroupId;
        const s = t.PartId;
        if (void 0 === e) return !1;
        t = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorComponentGroupConfig(e);
        if (!t || !t.ConflictGroup) return !1;
        const o = t.ConflictGroup;
        var i, n, a, h;
        f = (t, e, i) =>
        {
            return 0 !== e && (t !== r || i !== s) && void 0 !== (i = this.bEg(t, e).GroupId) && o.includes(i)
        };
        for ([i, n] of this.Utg)
            if (f(2, n, i)) return !0;
        for ([a, h] of this.pEg)
            if (f(3, h, a)) return !0;
        return !!f(1; this.CEg)
    }
    GetBanTips(s, t)
    {
        var e = this.bEg(s, t);
        i = e.GroupId;
        const o = e.PartId;
        if (void 0 !== i)
        {
            e = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorComponentGroupConfig(i);
            if (e && e.ConflictGroup)
            {
                const u = e.ConflictGroup;
                d = (t, e) =>
                {
                    let i = "";
                    switch (t)
                    {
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
                let r = "";
                e = d(s, t);
                const l = [i];
                var n, a, h, f;
                c = (t, e, i) =>
                {
                    0 === e || t === s && i === o || void 0 !== (i = this.bEg(t, e)).GroupId && u.includes(i.GroupId) && !l.includes(i.GroupId) && (l.push(i.GroupId); i = d(t, e)) && (r = i)
                };
                for ([n, a] of this.Utg) c(2, a, n);
                for ([h, f] of this.pEg) c(3, f, h);
                return c(1; this.CEg), [e, r]
            }
        }
    }
    GetSelectedItemIdList(t; e = !1)
    {
        var i = [];
        let r = [];
        s = new Map;
        o = new Map;
        n = t => !1;
        switch (t)
        {
            case 2:
                r = MotorcycleDiyDefine_1.MOTORCYCLE_DIY_STICKER_PART;
                s = this.Utg;
                o = this.Dtg;
                n = t => this.HasSticker(t);
                break;
            case 3:
                r = MotorcycleDiyDefine_1.MOTORCYCLE_DIY_DECORATION_PART;
                s = this.pEg;
                o = this.gEg;
                n = t => this.HasDecoration(t)
        }
        for (const h of r)
        {
            var a = s.get(h) ?? 0;
            !e || n(a) ? i.push(a) : i.push(o.get(h) ?? 0)
        }
        return i
    }
    wEg(t)
    {
        var e = [];
        let i = [];
        r = new Map;
        switch (t)
        {
            case 2:
                i = MotorcycleDiyDefine_1.MOTORCYCLE_DIY_STICKER_PART;
                r = this.Dtg;
                break;
            case 3:
                i = MotorcycleDiyDefine_1.MOTORCYCLE_DIY_DECORATION_PART;
                r = this.gEg
        }
        for (const o of i)
        {
            var s = r.get(o) ?? 0;
            e.push(s)
        }
        return e
    }
    GetSelectedItemId(t, e)
    {
        let i = 0;
        switch (t)
        {
            case 2:
                i = e ? this.Utg.get(e) ?? 0 : 0;
                break;
            case 3:
                i = e ? this.pEg.get(e) ?? 0 : 0;
                break;
            case 1:
                i = this.CEg
        }
        return i
    }
    GetEquippedItemId(t, e)
    {
        let i = 0;
        switch (t)
        {
            case 2:
                i = this.Dtg.get(e) ?? 0;
                break;
            case 3:
                i = this.gEg.get(e) ?? 0
        }
        return i
    }
    ResetSelectedItemInfo()
    {
        this.Utg.clear();
        this.pEg.clear();
        for (var [t, e] of this.Dtg) this.Utg.set(t, e);
        for (var [i, r] of this.gEg) this.pEg.set(i, r);
        this.CEg = this.fEg
    }
    RedDotHasNewItemByAnyPart(t)
    {
        let e = [];
        switch (t)
        {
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
    RedDotHasNewItemByPart(e, i)
    {
        let t = [];
        r = t => !1;
        switch (e)
        {
            case 2:
                t = this.sEg;
                r = t => this.HasSticker(t);
                break;
            case 3:
                t = this.hEg;
                r = t => this.HasDecoration(t)
        }
        for (const a of t)
        {
            let t = void 0;
            2 === e ? t = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorStickerConfig(a) : 3 === e && (t = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorDecorationConfig(a));
            var s = this.GetItemState(e, a);
            o = t && t.PartId === i;
            n = r(a);
            s = 2 === s || 1 === s;
            if (o && n && s)
                if (this.RedDotHasNewItem(a)) return !0
        }
        return !1
    }
    GetCanUseStickerIdsInRegion()
    {
        return this.sEg
    }
    GetCanUseFrameIdsInRegion()
    {
        return this.aEg
    }
    GetCanUseDecorationsIdsInRegion()
    {
        return this.hEg
    }
    IsRegionItemInOpenTime(t)
    {
        return (this.k3C.get(t) ?? 0) <= TimeUtil_1.TimeUtil.GetServerTime()
    }
    GetEquippedSkinId()
    {
        return this.mEg
    }
    GetCurrentSceneId()
    {
        return this.xbv
    }
    SetCurrentSceneId(t)
    {
        this.xbv = t
    }
    GetMotorSceneIdList()
    {
        return this.kbv
    }
    HasScene(t)
    {
        return !(t <= 0) && (t === this.Bbv || !!(t = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorSceneConfig(t)) && 0 < ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(t.UnlockItem))
    }
    IsEquipDefaultSkin()
    {
        if (this.mEg <= 0) return !1;
        let t = !1;
        var e = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorSkinConfig(this.mEg);
        return t = e && e.DefaultFlag ? !0 : t
    }
    GetSkinSuitRecord(t)
    {
        let e = this.zw0.get(t);
        var i;
        return e || (i = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorSkinConfig(t)) && ((e = new MotorcycleDiyDefine_1.MotorcycleDiySkinEquipRecord).FrameId = i.BindFrame; e.StickerIds = i.BindSticker; e.DecorateIds = i.BindDecorations; this.zw0.set(t, e)), e
    }
    HasSkin(t)
    {
        return this._Eg.includes(t)
    }
    GetFrameState(t)
    {
        return this.GetItemState(1, t)
    }
    GetSelectedFrameId()
    {
        return this.CEg
    }
    GetEquippedFrameId()
    {
        return this.fEg
    }
    SetSelectFrame(t)
    {
        this.CEg = t
    }
    HasFrame(t)
    {
        return this.cEg.includes(t)
    }
    IsBanFrame(t)
    {
        return this.REg(1, t)
    }
    IsEquipFrameLockedByPlayer()
    {
        var t = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity.Entity.GetComponent(229);
        e = t.HasTag(346080557);
        t = t.HasTag(229891237) || t.HasTag(959024484);
        return e || t
    }
    GetStickerState(t)
    {
        return this.GetItemState(2, t)
    }
    GetSelectedStickerIdList(t = !1)
    {
        return this.GetSelectedItemIdList(2, t)
    }
    GetSelectedStickerId(t)
    {
        return this.Utg.get(t) ?? 0
    }
    GetEquippedStickerIdList()
    {
        return this.wEg(2)
    }
    GetEquippedStickerId(t)
    {
        return this.Dtg.get(t) ?? 0
    }
    SetSelectStickerInfo(t, e)
    {
        this.Utg.set(t, e)
    }
    IsEquipDefaultSticker(t)
    {
        return 0 === this.Dtg.get(t)
    }
    IsBanSticker(t)
    {
        return this.REg(2, t)
    }
    HasSticker(t)
    {
        return t <= 0 || this.uEg.includes(t)
    }
    GetDecorationState(t)
    {
        return this.GetItemState(3, t)
    }
    GetSelectedDecorationIdList(t = !1)
    {
        return this.GetSelectedItemIdList(3, t)
    }
    GetSelectedDecorationId(t)
    {
        return this.pEg.get(t) ?? 0
    }
    GetEquippedDecorationIdList()
    {
        return this.wEg(3)
    }
    GetEquippedDecorationId(t)
    {
        return this.gEg.get(t) ?? 0
    }
    SetSelectDecorationInfo(t, e)
    {
        this.pEg.set(t, e)
    }
    IsEquipDefaultDecoration(t)
    {
        return 0 === this.gEg.get(t)
    }
    IsBanDecoration(t)
    {
        return this.REg(3, t)
    }
    HasDecoration(t)
    {
        return t <= 0 || this.dEg.includes(t)
    }
    CanShowDiyPartRedDot()
    {
        return this.IsEquipDefaultSkin()
    }
    RedDotHasAnyNewItem()
    {
        return this.RedDotHasNewFrame() || this.RedDotHasNewStickerByAnyPart() || this.RedDotHasNewDecorationByAnyPart() || this.RedDotHasNewSkin()
    }
    RedDotHasAnyNewItemVisible()
    {
        return !!this.CanShowDiyPartRedDot() && this.RedDotHasAnyNewItem()
    }
    RedDotForDiyTab()
    {
        return this.RedDotHasAnyNewItemVisible() || this.RedDotHasAnyNewScene()
    }
    RedDotHasNewFrameVisible()
    {
        return this.CanShowDiyPartRedDot() && this.RedDotHasNewFrame()
    }
    RedDotHasNewStickerByAnyPartVisible()
    {
        return this.CanShowDiyPartRedDot() && this.RedDotHasNewStickerByAnyPart()
    }
    RedDotHasNewDecorationByAnyPartVisible()
    {
        return this.CanShowDiyPartRedDot() && this.RedDotHasNewDecorationByAnyPart()
    }
    RedDotHasNewFrame()
    {
        for (const t of this.cEg)
            if (this.RedDotHasNewItem(t)) return !0;
        return !1
    }
    RedDotHasNewStickerByAnyPart()
    {
        return this.RedDotHasNewItemByAnyPart(2)
    }
    RedDotHasNewStickerByPart(t)
    {
        return this.RedDotHasNewItemByPart(2, t)
    }
    RedDotHasNewDecorationByAnyPart()
    {
        return this.RedDotHasNewItemByAnyPart(3)
    }
    RedDotHasNewDecorationByPart(t)
    {
        return this.RedDotHasNewItemByPart(3, t)
    }
    RedDotHasNewSkin()
    {
        for (const t of this._Eg)
            if (this.RedDotHasNewItem(t)) return !0;
        return !1
    }
    RedDotHasNewScene(t)
    {
        return t !== this.Bbv && !!this.HasScene(t) && !(this.qbv?.Has(t) ?? !1)
    }
    RedDotHasAnyNewScene()
    {
        for (const t of this.kbv)
            if (this.RedDotHasNewScene(t)) return !0;
        return !1
    }
    RecordHadCheckNewScene(t)
    {
        t !== this.Bbv && this.HasScene(t) && (this.qbv?.Add(t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MotorDiySceneItemUpdate))
    }
    IsSceneItemId(t)
    {
        return this.Gbv.has(t)
    }
    RedDotHasNewItem(t)
    {
        return this.toC?.Has(t) ?? !1
    }
    RedDotIsPreviewInAnyPart(t)
    {
        let e = [];
        2 === t ? e = MotorcycleDiyDefine_1.MOTORCYCLE_DIY_STICKER_PART : 3 === t && (e = MotorcycleDiyDefine_1.MOTORCYCLE_DIY_DECORATION_PART);
        for (const i of e)
            if (this.RedDotIsPreview(t, i)) return !0;
        return !1
    }
    RedDotIsPreview(t, e)
    {
        e = this.GetSelectedItemId(t, e);
        return 3 === this.GetItemState(t, e)
    }
}
exports.MotorcycleDiyModel = MotorcycleDiyModel;
//# sourceMappingURL=MotorcycleDiyModel.js.map
