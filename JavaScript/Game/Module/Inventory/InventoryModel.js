"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.InventoryModel = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    ModelBase_1 = require("../../../Core/Framework/ModelBase"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    StringUtils_1 = require("../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    LocalStorageDefine_1 = require("../../Common/LocalStorageDefine"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    ItemDefines_1 = require("../Item/Data/ItemDefines"),
    SkipTaskManager_1 = require("../SkipInterface/SkipTaskManager"),
    InventoryDefine_1 = require("./InventoryDefine"),
    CalabashSkinItemData_1 = require("./ItemData/CalabashSkinItemData"),
    CommonItemData_1 = require("./ItemData/CommonItemData"),
    OrnamentItemData_1 = require("./ItemData/OrnamentItemData"),
    PhantomItemData_1 = require("./ItemData/PhantomItemData"),
    WeaponItemData_1 = require("./ItemData/WeaponItemData"),
    ItemMainTypeMapping_1 = require("./ItemMainTypeMapping"),
    PhantomManageConfigData_1 = require("./Views/PhantomManageConfigData"),
    CD_TIME_REASON = "限时物品主动添加倒计时 [ConfigId:{0}, UniqueId:{1}]";
class InventoryModel extends ModelBase_1.ModelBase {
    constructor() {
        super(...arguments), this.Hci = 0, this.jci = void 0, this.Wci = 0, this.Kci = void 0, this.Qci = void 0, this.Xci = new Map, this.dWt = new Map, this.$ci = new Map, this.TBd = new Map, this.T_p = new Map, this.VQf = new Map, this.Yci = new Map, this.Jci = new Map, this.Zci = void 0, this.emi = new Set, this.tmi = new Map, this.IsConfirmDestruction = !1, this.Yfm = void 0, this.Uqu = new Map, this.ySd = void 0
    }
    SetItemNeedCount(e) {
        this.Yfm = e
    }
    GetItemNeedCount() {
        return this.Yfm
    }
    OnInit() {
        return !(ConfigManager_1.ConfigManager.InventoryConfig.GetAllMainTypeConfig().length <= 0 || (this.SetSelectedTypeIndex(0), 0))
    }
    OnClear() {
        this.ClearAllItemData();
        for (const e of this.tmi.values()) TimerSystem_1.RealTimeTimerSystem.Remove(e);
        return this.tmi.clear(), !0
    }
    RefreshItemRedDotSet() {
        var a, r = ModelManager_1.ModelManager.NewFlagModel,
            n = r.GetNewFlagSet(LocalStorageDefine_1.ELocalStoragePlayerKey.InventoryCommonItemRedDot);
        if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Inventory", 37, "[InventoryRedDot]当前本地保存的常规道具红点", ["commonItemRedDotSet", n]), n && 0 < n.size) {
            let t = !1;
            for (const o of n) {
                let e = !1;
                (e = this.GetCommonItemCount(o) <= 0 || (a = this.GetCommonItemData(o, 0)) && 0 === a.GetRedDotDisableRule() ? !0 : e) && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Inventory", 37, "[InventoryRedDot]消除常规道具红点", ["configId", o]), r.RemoveNewFlag(LocalStorageDefine_1.ELocalStoragePlayerKey.InventoryCommonItemRedDot, o), t = !0)
            }
            t && this.SaveRedDotCommonItemConfigIdList()
        }
        n = r.GetNewFlagSet(LocalStorageDefine_1.ELocalStoragePlayerKey.InventoryAttributeItemRedDot);
        if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Inventory", 37, "[InventoryRedDot]当前本地保存的属性道具红点", ["attributeItemRedDotSet", n]), n) {
            let e = !1;
            for (const i of n) {
                var t = this.GetAttributeItemData(i);
                t ? t?.GetCount() <= 0 && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Inventory", 37, "[InventoryRedDot]消除属性道具红点", ["uniqueId", i]), r.RemoveNewFlag(LocalStorageDefine_1.ELocalStoragePlayerKey.InventoryAttributeItemRedDot, i), e = !0) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Inventory", 37, "[InventoryRedDot]消除属性道具红点", ["uniqueId", i]), r.RemoveNewFlag(LocalStorageDefine_1.ELocalStoragePlayerKey.InventoryAttributeItemRedDot, i), e = !0)
            }
            e && this.SaveRedDotAttributeItemUniqueIdList()
        }
    }
    SetInventoryTabOpenIdList(e) {
        this.Qci = e
    }
    GetOpenIdMainTypeConfig() {
        var e = [];
        for (const a of this.Qci) {
            var t = ConfigManager_1.ConfigManager.InventoryConfig.GetItemMainTypeConfig(a);
            t?.bShowInInventoryView && e.push(t)
        }
        return e
    }
    imi(e) {
        var t = e.GetType();
        let a = this.Yci.get(t);
        a || (a = new Set, this.Yci.set(t, a)), a.add(e)
    }
    omi(e) {
        var t = e.GetType(),
            t = this.Yci.get(t);
        t && t.delete(e)
    }
    rmi(e) {
        this.Yci.delete(e)
    }
    nmi(e) {
        var t = e.GetMainType();
        let a = this.Jci.get(t);
        a || (a = new ItemMainTypeMapping_1.ItemMainTypeMapping(t), this.Jci.set(t, a)), a.Add(e)
    }
    smi(e) {
        var t = e.GetMainType(),
            t = this.Jci.get(t);
        t && t.Remove(e)
    }
    ami(e) {
        this.Jci.delete(e)
    }
    HQf(e) {
        var t = e.GetType();
        let a = this.VQf.get(t);
        a || (a = new Set, this.VQf.set(t, a)), a.add(e)
    }
    jQf(e) {
        var t = e.GetType(),
            t = this.VQf.get(t);
        t && t.delete(e)
    }
    $Qf(e) {
        this.VQf.delete(e)
    }
    NewCommonItemData(e, t, a = 0, r) {
        t = new CommonItemData_1.CommonItemData(e, a, t, 0, r);
        let n = this.Xci.get(e);
        (n = n || new Map).get(a) || (n.set(a, t), this.Xci.set(e, n), this.HQf(t), this.imi(t), this.nmi(t), this.hmi(t))
    }
    RemoveCommonItemData(e, t = 0) {
        var a, r = this.Xci.get(e);
        r && (a = r.get(t)) && (r.delete(t), 0 === r.size && this.Xci.delete(e), this.omi(a), this.smi(a), this.jQf(a))
    }
    RemoveCommonItemDataAndSaveNewList(e) {
        for (const t of e) this.RemoveCommonItemData(t.ItemId, t.IncId), this.RemoveNewCommonItem(t.ItemId, t.IncId), this.RemoveRedDotCommonItem(t.ItemId, t.IncId);
        this.SaveNewCommonItemConfigIdList(), this.SaveNewAttributeItemUniqueIdList(), this.SaveRedDotCommonItemConfigIdList(), this.SaveRedDotAttributeItemUniqueIdList()
    }
    hmi(e) {
        if (0 < e.GetEndTime())
            if (e.IsOverTime()) ControllerHolder_1.ControllerHolder.InventoryController.InvalidItemRemoveRequest();
            else {
                const t = e.GetEndTime() + TimerSystem_1.MIN_TIME;
                this.emi.has(t) || (e = StringUtils_1.StringUtils.Format(CD_TIME_REASON, e.GetConfigId().toString(), e.GetUniqueId().toString()), (e = TimerSystem_1.RealTimeTimerSystem.EmitOnTime(() => {
                    this.lmi(t)
                }, t, void 0, e)) && (this.emi.add(t), this.tmi.set(t, e)))
            }
    }
    lmi(e) {
        ControllerHolder_1.ControllerHolder.InventoryController.InvalidItemRemoveRequest();
        var t = this.tmi.get(e);
        t && (TimerSystem_1.RealTimeTimerSystem.Remove(t), this.tmi.delete(e)), this.emi.delete(e)
    }
    GetCommonItemData(e, t = 0) {
        e = this.Xci.get(e);
        if (e) {
            e = e.get(t);
            if (!e || e.IsValid()) return e
        }
    }
    GetAllCommonItemDataByConfigId(e) {
        var t = [],
            e = this.Xci.get(e);
        if (e)
            for (const a of Array.from(e.values())) a.IsValid() && t.push(a);
        return t
    }
    GetItemDataBaseByConfigId(e) {
        switch (ConfigManager_1.ConfigManager.InventoryConfig.GetItemDataTypeByConfigId(e)) {
            case 2:
                return this.GetAllWeaponItemDataByConfigId(e);
            case 3:
                return this.GetAllPhantomItemDataByConfigId(e);
            default:
                return this.GetAllCommonItemDataByConfigId(e)
        }
    }
    GetAllPhantomItemDataByConfigId(e) {
        var t = [];
        for (const a of this.GetAllPhantomItemDataIterator()) a.GetConfigId() === e && t.push(a);
        return t
    }
    GetAllWeaponItemDataByConfigId(e) {
        var t = [];
        for (const a of this.GetWeaponItemDataList()) a.GetConfigId() === e && t.push(a);
        return t
    }
    GetAllWeaponItemDataByQualityAndType(e, t) {
        var a = [];
        for (const r of this.GetWeaponItemDataList()) 0 !== e && r.GetQuality() !== e || 0 !== t && r.GetConfig().WeaponType !== t || a.push(r);
        return a
    }
    GetCommonItemCount(e, t = 0) {
        e = this.GetCommonItemData(e, t);
        return e ? e.GetCount() : 0
    }
    NewWeaponItemData(e, t, a) {
        this.dWt.get(t) || (e = new WeaponItemData_1.WeaponItemData(e, t, a, 2), this.dWt.set(t, e), this.imi(e), this.nmi(e))
    }
    RemoveWeaponItemData(e) {
        var t = this.dWt.get(e);
        t && (this.dWt.delete(e), this.omi(t), this.smi(t))
    }
    RemoveWeaponItemDataAndSaveNewList(e) {
        for (const t of e) this.RemoveWeaponItemData(t), this.RemoveNewAttributeItem(t), this.RemoveRedDotAttributeItem(t);
        this.SaveNewAttributeItemUniqueIdList(), this.SaveRedDotAttributeItemUniqueIdList()
    }
    GetWeaponItemData(e) {
        return this.dWt.get(e)
    }
    NewPhantomItemData(e, t, a) {
        this.$ci.get(t) || (e = new PhantomItemData_1.PhantomItemData(e, t, a, 3), this.$ci.set(t, e), this.imi(e), this.nmi(e))
    }
    UpdatePhantomItemData(e) {
        var t = e.s5n,
            a = e.b9n,
            e = e.Vws;
        this.RemovePhantomItemData(a), this.NewPhantomItemData(t, a, e)
    }
    RemovePhantomItemData(e) {
        var t = this.$ci.get(e);
        t && (this.$ci.delete(e), this.omi(t), this.smi(t))
    }
    RemovePhantomItemDataAndSaveNewList(e) {
        for (const t of e) this.RemovePhantomItemData(t), this.RemoveNewAttributeItem(t), this.RemoveRedDotAttributeItem(t);
        this.SaveNewAttributeItemUniqueIdList(), this.SaveRedDotAttributeItemUniqueIdList()
    }
    GetPhantomItemData(e) {
        return this.$ci.get(e)
    }
    NewCalabashSkinItemData(e) {
        var t;
        this.TBd.get(e) || (t = new CalabashSkinItemData_1.CalabashSkinItemData(e, 1, 18), this.TBd.set(e, t), this.imi(t), this.nmi(t))
    }
    NewOrnamentItemData(e) {
        var t;
        this.T_p.get(e) || (t = new OrnamentItemData_1.OrnamentItemData(e, 1, 28), this.T_p.set(e, t), this.imi(t), this.nmi(t))
    }
    ClearCommonItemData() {
        for (const a of this.Xci.values())
            for (const r of a.values()) {
                var e = r.GetMainType(),
                    t = r.GetType();
                this.ami(e), this.rmi(t), this.$Qf(t)
            }
        this.Xci.clear()
    }
    ClearWeaponItemData() {
        for (const a of this.dWt.values()) {
            var e = a.GetMainType(),
                t = a.GetType();
            this.ami(e), this.rmi(t)
        }
        this.dWt.clear()
    }
    ClearPhantomItemData() {
        for (const a of this.$ci.values()) {
            var e = a.GetMainType(),
                t = a.GetType();
            this.ami(e), this.rmi(t)
        }
        this.$ci.clear()
    }
    ClearCalabashSkinItemData() {
        for (const a of this.TBd.values()) {
            var e = a.GetMainType(),
                t = a.GetType();
            this.ami(e), this.rmi(t)
        }
        this.TBd.clear()
    }
    ClearOrnamentItemData() {
        for (const a of this.T_p.values()) {
            var e = a.GetMainType(),
                t = a.GetType();
            this.ami(e), this.rmi(t)
        }
        this.T_p.clear()
    }
    ClearAllItemData() {
        this.ClearCommonItemData(), this.ClearWeaponItemData(), this.ClearPhantomItemData(), this.ClearCalabashSkinItemData(), this.ClearOrnamentItemData(), this.Yci.clear(), this.Jci.clear(), this.VQf.clear()
    }
    GetAttributeItemData(e) {
        let t = this.GetWeaponItemData(e);
        return t = (t = t || this.GetPhantomItemData(e)) || ModelManager_1.ModelManager.DangoAbyssModel.GetPluginItemInfoById(e)
    }
    GetWeaponItemDataList() {
        var e = [];
        for (const t of this._mi()) ModelManager_1.ModelManager.WeaponModel.IsWeaponUsedByUncommonRole(t.GetUniqueId()) || e.push(t);
        return e
    }
    GetPhantomItemDataList() {
        var e = [];
        for (const t of this.$ci.values()) e.push(t);
        return e
    }
    GetUnEquipPhantomItemDataList() {
        var e = this.GetPhantomItemDataList();
        const t = [];
        return e.forEach(e => {
            ControllerHolder_1.ControllerHolder.PhantomBattleController.CheckIsEquip(e.GetUniqueId()) || t.push(e)
        }), t
    }
    GetPhantomItemDataListByPhantomItemId(e) {
        var t = [];
        for (const a of this.$ci.values()) a.GetConfigId() === e && t.push(a);
        return t
    }
    GetPhantomItemDataListByPhantomItem(e) {
        const t = [];
        return e.forEach(e => {
            e = this.GetPhantomItemDataByPhantomItem(e);
            t.push(e)
        }), t
    }
    GetPhantomItemDataByPhantomItem(e) {
        var t = new PhantomItemData_1.PhantomItemData(e.s5n, e.b9n, e.Vws, 3);
        return t.SetFetterGroupId(e.Kws), t
    }
    GetPhantomItemDataListByAddCountItemInfo(e) {
        const t = [];
        return e.forEach(e => {
            e = new PhantomItemData_1.PhantomItemData(e.s5n, e.b9n, 0, 3);
            t.push(e)
        }), t
    }
    GetCommonItemDataList() {
        var e = [];
        for (const t of this.Xci.values())
            for (const a of t.values()) a.IsValid() && e.push(a);
        return e
    }
    GetCommonItemByItemType(e) {
        e = this.VQf.get(e);
        return e ? Array.from(e) : []
    }
    GetCommonItemByShowType(e) {
        var t = [];
        for (const a of this.Xci.values())
            for (const r of a.values()) r.GetShowTypeList().includes(e) && r.IsValid() && t.push(r);
        return t
    }
    GetWeaponItemByItemType(e) {
        var t = [];
        for (const a of this.GetWeaponItemDataList()) a.GetType() === e && t.push(a);
        return t
    }
    GetPhantomItemByItemType(e) {
        var t = [];
        for (const a of this.$ci.values()) a.GetType() === e && t.push(a);
        return t
    }
    GetItemDataBase(e) {
        var t = e.IncId;
        return 0 < t ? [this.GetAttributeItemData(t)] : this.GetItemDataBaseByConfigId(e.ItemId)
    }
    GetItemMainTypeMapping(e) {
        return this.Jci.get(e)
    }
    GetItemDataBaseByMainType(e) {
        var t = new Set,
            e = this.Jci.get(e);
        if (e)
            for (const a of e.GetSet()) a.IsValid() && t.add(a);
        return t
    }
    GetInventoryItemGridCountByMainType(e) {
        var t;
        let a = 0;
        for (const r of this.GetItemDataBaseByMainType(e)) 0 !== r.GetType() && (r instanceof CommonItemData_1.CommonItemData ? (t = r.GetMaxStackCount()) <= 0 || (a += Math.ceil(r.GetCount() / t)) : a += 1);
        return a
    }
    GetItemDataBaseByItemType(e) {
        var t = new Set,
            e = this.Yci.get(e);
        if (e)
            for (const a of e) a.IsValid() && t.add(a);
        return t
    }
    _mi() {
        return this.dWt.values()
    }
    GetAllPhantomItemDataIterator() {
        return this.$ci.values()
    }
    SetSelectedItemViewData(e) {
        this.Kci = e
    }
    SetCurrentLockItemUniqueId(e) {
        this.Wci = e
    }
    GetSelectedItemData() {
        return this.Kci
    }
    get GetCurrentLockItemUniqueId() {
        return this.Wci
    }
    SetSelectedTypeIndex(e) {
        this.Hci = e
    }
    GetSelectedTypeIndex() {
        return this.Hci
    }
    SetOutsideUniqueId(e) {
        this.jci = e
    }
    GetOutsideUniqueId() {
        return this.jci
    }
    ClearOutsideUniqueId() {
        this.jci = void 0
    }
    GetItemCountByConfigId(e, t = 0) {
        if (e in ItemDefines_1.EItemId) return ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerMoney(e);
        switch (ConfigManager_1.ConfigManager.InventoryConfig.GetItemDataTypeByConfigId(e)) {
            case 2:
                return this.umi(e);
            case 3:
                return this.cmi(e);
            case 6:
                return this.mmi(e);
            case 8:
                return this.dmi(e);
            case 9:
                return this.ee1(e);
            case 10:
                return this.Qtl(e);
            case 11:
                return this.Zvl(e);
            case 12:
                return this.Cr_(e);
            case 14:
                return this.dGc(e);
            case 15:
                return this.cYu(e);
            case 18:
                return this.bBd(e);
            case 21:
                return this.v3f(e);
            case 24:
                return this.M1g(e);
            case 28:
                return this.FBC(e);
            case 29:
                return this.vcp(e);
            case 30:
                return this.ycp(e);
            default:
                return this.GetCommonItemCount(e, t)
        }
    }
    GetGetWayDataList(e) {
        var t = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(e);
        if (!t.ItemAccess || t.ItemAccess.length <= 0) return [];
        var a = [];
        for (const n of t.ItemAccess) {
            var r = ConfigManager_1.ConfigManager.GetWayConfig.GetConfigById(n);
            r && (r = {
                Id: n,
                Type: r?.Type,
                Text: r?.Description,
                SortIndex: r?.SortIndex,
                Function: () => {
                    SkipTaskManager_1.SkipTaskManager.RunByConfigId(n, e)
                }
            }, a.push(r))
        }
        return a.sort((e, t) => {
            var a = e.SortIndex,
                r = t.SortIndex;
            return a === r ? t.Id - e.Id : r - a
        }), a
    }
    umi(e) {
        let t = 0;
        for (const a of this.GetWeaponItemDataList()) a.GetConfigId() === e && t++;
        return t
    }
    dmi(e) {
        return ModelManager_1.ModelManager.RoguelikeModel?.GetRoguelikeCurrency(e) ?? 0
    }
    ee1(e) {
        return ModelManager_1.ModelManager.ActivityPermanentRogueModel?.GetCurrency(e) ?? 0
    }
    Qtl(e) {
        return ModelManager_1.ModelManager.WeaponSkinModel?.GetSkinCountById(e) ?? 0
    }
    Zvl(e) {
        return ModelManager_1.ModelManager.RoleSkinModel?.GetSkinCountById(e) ?? 0
    }
    dGc(e) {
        return ModelManager_1.ModelManager.FlySkinModel?.GetFlySkinItemCount(e) ?? 0
    }
    v3f(e) {
        e = ModelManager_1.ModelManager.MotorcycleDiyModel.GetStickerState(e);
        return 1 === e || 2 === e ? 1 : 0
    }
    cYu(e) {
        return ModelManager_1.ModelManager.PhantomArenaModel?.IsCardUnlock(e) ?? !1 ? ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleCardConfig(e).CardGroupNum : 0
    }
    bBd(e) {
        return ModelManager_1.ModelManager.CalabashSkinModel.GetSkinCountById(e)
    }
    cmi(e) {
        let t = 0;
        for (const a of this.GetAllPhantomItemDataIterator()) a.GetConfigId() === e && t++;
        return t
    }
    Cr_(e) {
        e = ModelManager_1.ModelManager.PersonalModel.GetPlayerHeadData(e);
        return e && !e.Lock ? 1 : 0
    }
    mmi(t) {
        var a = ModelManager_1.ModelManager.PersonalModel.GetCardDataList(),
            r = a.length;
        for (let e = 0; e < r; e++) {
            var n = a[e];
            if (n.CardId === t && n.IsUnLock) return 1
        }
        return 0
    }
    M1g(e) {
        return ModelManager_1.ModelManager.FurnitureModel.GetIsFurnitureUnlockById(e) ? 1 : 0
    }
    FBC(e) {
        return ModelManager_1.ModelManager.RoleOrnamentModel.GetOrnamentCountById(e)
    }
    vcp(e) {
        return ModelManager_1.ModelManager.PinballModel.IsRoleUnlock(e) ? 1 : 0
    }
    ycp(e) {
        return ModelManager_1.ModelManager.PinballModel.GetWeaponItemCount(e)
    }
    TryAddNewCommonItem(e, t = 0) {
        return 0 !== t ? this.TryAddNewAttributeItem(t) : !ModelManager_1.ModelManager.NewFlagModel.HasNewFlag(LocalStorageDefine_1.ELocalStoragePlayerKey.InventoryCommonItem, e) && (ModelManager_1.ModelManager.NewFlagModel.AddNewFlag(LocalStorageDefine_1.ELocalStoragePlayerKey.InventoryCommonItem, e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGetNewItem, e), !0)
    }
    TryAddNewAttributeItem(e) {
        return !ModelManager_1.ModelManager.NewFlagModel.HasNewFlag(LocalStorageDefine_1.ELocalStoragePlayerKey.InventoryAttributeItem, e) && (ModelManager_1.ModelManager.NewFlagModel.AddNewFlag(LocalStorageDefine_1.ELocalStoragePlayerKey.InventoryAttributeItem, e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGetNewItem, e), !0)
    }
    RemoveNewCommonItem(e, t = 0) {
        return 0 !== t ? this.RemoveNewAttributeItem(t) : ModelManager_1.ModelManager.NewFlagModel.RemoveNewFlag(LocalStorageDefine_1.ELocalStoragePlayerKey.InventoryCommonItem, e)
    }
    RemoveNewAttributeItem(e) {
        return ModelManager_1.ModelManager.NewFlagModel.RemoveNewFlag(LocalStorageDefine_1.ELocalStoragePlayerKey.InventoryAttributeItem, e)
    }
    SaveNewCommonItemConfigIdList() {
        return ModelManager_1.ModelManager.NewFlagModel.SaveNewFlagConfig(LocalStorageDefine_1.ELocalStoragePlayerKey.InventoryCommonItem)
    }
    SaveNewAttributeItemUniqueIdList() {
        return ModelManager_1.ModelManager.NewFlagModel.SaveNewFlagConfig(LocalStorageDefine_1.ELocalStoragePlayerKey.InventoryAttributeItem)
    }
    IsNewCommonItem(e, t = 0) {
        return 0 !== t ? this.IsNewAttributeItem(t) : ModelManager_1.ModelManager.NewFlagModel.HasNewFlag(LocalStorageDefine_1.ELocalStoragePlayerKey.InventoryCommonItem, e)
    }
    IsNewAttributeItem(e) {
        return ModelManager_1.ModelManager.NewFlagModel.HasNewFlag(LocalStorageDefine_1.ELocalStoragePlayerKey.InventoryAttributeItem, e)
    }
    GetNewAttributeItemUniqueIdList() {
        return ModelManager_1.ModelManager.NewFlagModel.GetNewFlagSet(LocalStorageDefine_1.ELocalStoragePlayerKey.InventoryAttributeItem)
    }
    TryAddRedDotCommonItem(e, t = 0) {
        var a;
        return !ModelManager_1.ModelManager.NewFlagModel.HasNewFlag(LocalStorageDefine_1.ELocalStoragePlayerKey.InventoryCommonItemRedDot, e) && !!(a = this.GetCommonItemData(e, t)) && 0 !== a.GetRedDotDisableRule() && (0 !== t ? ModelManager_1.ModelManager.NewFlagModel.AddNewFlag(LocalStorageDefine_1.ELocalStoragePlayerKey.InventoryAttributeItemRedDot, t) : ModelManager_1.ModelManager.NewFlagModel.AddNewFlag(LocalStorageDefine_1.ELocalStoragePlayerKey.InventoryCommonItemRedDot, e), !0)
    }
    TryAddRedDotAttributeItem(e) {
        var t;
        return !ModelManager_1.ModelManager.NewFlagModel.HasNewFlag(LocalStorageDefine_1.ELocalStoragePlayerKey.InventoryAttributeItemRedDot, e) && !!(t = this.GetAttributeItemData(e)) && 0 !== t.GetRedDotDisableRule() && (ModelManager_1.ModelManager.NewFlagModel.AddNewFlag(LocalStorageDefine_1.ELocalStoragePlayerKey.InventoryAttributeItemRedDot, e), !0)
    }
    HasRedDot() {
        var e = ModelManager_1.ModelManager.NewFlagModel,
            t = e.GetNewFlagSet(LocalStorageDefine_1.ELocalStoragePlayerKey.InventoryCommonItemRedDot);
        let a = 0,
            r = (t && (a = t.size), 0);
        t = e.GetNewFlagSet(LocalStorageDefine_1.ELocalStoragePlayerKey.InventoryAttributeItemRedDot);
        return t && (r = t.size), 0 < a || 0 < r
    }
    IsMainTypeHasRedDot(e) {
        return this.GetItemMainTypeMapping(e)?.HasRedDot() ?? !1
    }
    IsCommonItemHasRedDot(e, t = 0) {
        return 0 !== t ? this.IsAttributeItemHasRedDot(t) : ModelManager_1.ModelManager.NewFlagModel.HasNewFlag(LocalStorageDefine_1.ELocalStoragePlayerKey.InventoryCommonItemRedDot, e)
    }
    IsAttributeItemHasRedDot(e) {
        return ModelManager_1.ModelManager.NewFlagModel.HasNewFlag(LocalStorageDefine_1.ELocalStoragePlayerKey.InventoryAttributeItemRedDot, e)
    }
    RemoveRedDotCommonItem(e, t = 0) {
        return 0 !== t ? this.RemoveRedDotAttributeItem(t) : !!ModelManager_1.ModelManager.NewFlagModel.RemoveNewFlag(LocalStorageDefine_1.ELocalStoragePlayerKey.InventoryCommonItemRedDot, e) && (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRemoveItemRedDot), !0)
    }
    RemoveRedDotAttributeItem(e) {
        return !!ModelManager_1.ModelManager.NewFlagModel.RemoveNewFlag(LocalStorageDefine_1.ELocalStoragePlayerKey.InventoryAttributeItemRedDot, e) && (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRemoveItemRedDot), !0)
    }
    SaveRedDotCommonItemConfigIdList() {
        return ModelManager_1.ModelManager.NewFlagModel.SaveNewFlagConfig(LocalStorageDefine_1.ELocalStoragePlayerKey.InventoryCommonItemRedDot)
    }
    SaveRedDotAttributeItemUniqueIdList() {
        return ModelManager_1.ModelManager.NewFlagModel.SaveNewFlagConfig(LocalStorageDefine_1.ELocalStoragePlayerKey.InventoryAttributeItemRedDot)
    }
    SetAcquireData(e) {
        this.Zci = e
    }
    GetAcquireData() {
        return this.Zci
    }
    CheckIsCoinEnough(e, t) {
        for (const a of t)
            if (a.ItemId === e) return ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(e) >= a.Count;
        return !0
    }
    GetPhantomManageConfigClear() {
        return 0 === this.Uqu.size
    }
    GetPhantomManageConfigByType(e) {
        return 0 !== this.Uqu.size && this.Uqu.get(e) ? this.Uqu.get(e) : (Log_1.Log.CheckError() && Log_1.Log.Error("Inventory", 75, "批量管理方案未初始化"), [])
    }
    GetPhantomManageConfigByTypeAndIndex(e, t) {
        for (const a of this.GetPhantomManageConfigByType(e))
            if (a.GetIndex() === t) return a;
        Log_1.Log.CheckError() && Log_1.Log.Error("Inventory", 75, "批量管理方案未初始化")
    }
    UpdatePhantomManageConfig(e, t) {
        var a = t.Axu,
            t = this.Uqu.get(e);
        if (a && t) {
            var r = a.c5n;
            for (const n of t)
                if (r === n.GetIndex()) {
                    n.Parse(a);
                    break
                }
        } else Log_1.Log.CheckError() && Log_1.Log.Error("Inventory", 75, "批量管理方案更新失败")
    }
    CoverAllPhantomManageConfig(e) {
        this.Uqu.clear();
        for (const s of e) {
            var t = s.Pxu;
            let e = this.Uqu.get(t);
            e || (e = [], this.Uqu.set(t, e));
            var a, r = s.Axu;
            r ? ((a = new PhantomManageConfigData_1.PhantomManageConfigData(r.c5n)).SetType(t), a.Parse(r), e.push(a), this.Uqu.set(t, e)) : Log_1.Log.CheckError() && Log_1.Log.Error("Inventory", 43, "批量管理方案设置数据为空")
        }
        for (var [n, o] of this.Uqu.entries())
            for (; o.length < this.GetConfigMaxCountConst();) {
                var i = new PhantomManageConfigData_1.PhantomManageConfigData(o.length);
                i.SetType(n), o.push(i)
            }
    }
    InitPhantomManageConfig(e) {
        this.Uqu.clear(), this.Dqu(Protocol_1.Aki.Protocol.Oxu.Proto_AutoLock, e.xxu), this.Dqu(Protocol_1.Aki.Protocol.Oxu.Proto_AutoDisuse, e.Uxu)
    }
    Bqu(e, t) {
        for (const a of t)
            if (a.c5n === e) return a
    }
    Dqu(t, a) {
        var r = [],
            n = this.GetConfigMaxCountConst();
        for (let e = 0; e < n; e++) {
            var o = new PhantomManageConfigData_1.PhantomManageConfigData(e),
                i = (o.SetType(t), this.Bqu(e, a));
            i && o.Parse(i), r.push(o)
        }
        this.Uqu.set(t, r)
    }
    GetSettingTitleItemDataList() {
        var e = this.GetFilterIdConst(),
            t = ConfigManager_1.ConfigManager.FilterConfig.GetFilterConfig(e)?.RuleList,
            a = [];
        if (t)
            for (const n of t) {
                var r = {
                    FilterId: e,
                    FilterRuleId: n
                };
                a.push(r)
            }
        return a
    }
    GetFilterIdConst() {
        return CommonParamById_1.configCommonParamById.GetIntConfig("PhantomAutoLockFilterId") ?? 0
    }
    GetConfigMaxCountConst() {
        return CommonParamById_1.configCommonParamById.GetIntConfig("PhantomSettingFilterMaxCount") ?? InventoryDefine_1.MANAGE_CONFIG_MAX_COUNT
    }
    GetGridTypeByFilterRuleId(e) {
        return InventoryDefine_1.recFilterRuleToGirdType[e] ?? 1
    }
    SetPhantomManageSelectSet(e) {
        this.ySd = e
    }
    GetPhantomManageSelectSet() {
        return this.ySd
    }
}
exports.InventoryModel = InventoryModel;
//# sourceMappingURL=InventoryModel.js.map