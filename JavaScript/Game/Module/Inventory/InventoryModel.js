"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.InventoryModel = void 0;
const Log_1 = require("../../../Core/Common/Log");
CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
ModelBase_1 = require("../../../Core/Framework/ModelBase");
TimerSystem_1 = require("../../../Core/Timer/TimerSystem");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
StringUtils_1 = require("../../../Core/Utils/StringUtils");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
LocalStorageDefine_1 = require("../../Common/LocalStorageDefine");
ConfigManager_1 = require("../../Manager/ConfigManager");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
ItemDefines_1 = require("../Item/Data/ItemDefines");
SkipTaskManager_1 = require("../SkipInterface/SkipTaskManager");
InventoryDataProxy_1 = require("./InventoryDataProxy");
InventoryDefine_1 = require("./InventoryDefine");
CalabashSkinItemData_1 = require("./ItemData/CalabashSkinItemData");
CommonItemData_1 = require("./ItemData/CommonItemData");
OrnamentItemData_1 = require("./ItemData/OrnamentItemData");
PhantomItemData_1 = require("./ItemData/PhantomItemData");
WeaponItemData_1 = require("./ItemData/WeaponItemData");
ItemMainTypeMapping_1 = require("./ItemMainTypeMapping");
PhantomStackUtil_1 = require("./PhantomStackUtil");
PhantomManageConfigData_1 = require("./Views/PhantomManageConfigData");
CD_TIME_REASON = "限时物品主动添加倒计时 [ConfigId:{0}, UniqueId:{1}]";
class InventoryModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.jci = void 0;
        this.Wci = 0;
        this.Kci = void 0;
        this.Qci = void 0;
        this.Xci = new Map;
        this.dWt = new Map;
        this.$ci = new Map;
        this.TBd = new Map;
        this.XPp = new Map;
        this.VQf = new Map;
        this.Yci = new Map;
        this.Jci = new Map;
        this.Zci = void 0;
        this.emi = new Set;
        this.tmi = new Map;
        this.IsConfirmDestruction = !1;
        this.rlv = new InventoryDataProxy_1.NormalInventoryDataProxy(this);
        this.olv = this.rlv;
        this.Yfm = void 0;
        this.Uqu = new Map;
        this.ySd = void 0;
        this.lIy = !0
    }
    SetItemNeedCount(e)
    {
        this.Yfm = e
    }
    GetItemNeedCount()
    {
        return this.Yfm
    }
    OnInit()
    {
        return !(ConfigManager_1.ConfigManager.InventoryConfig.GetAllMainTypeConfig().length <= 0 || (this.SetSelectedTypeIndex(0), 0))
    }
    OnClear()
    {
        this.ClearAllItemData();
        for (const e of this.tmi.values()) TimerSystem_1.RealTimeTimerSystem.Remove(e);
        return this.tmi.clear(), !0
    }
    RefreshItemRedDotSet()
    {
        var r;
        a = ModelManager_1.ModelManager.NewFlagModel;
        n = a.GetNewFlagSet(LocalStorageDefine_1.ELocalStoragePlayerKey.InventoryCommonItemRedDot);
        if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Inventory", 38, "[InventoryRedDot]当前本地保存的常规道具红点", ["commonItemRedDotSet", n]), n && 0 < n.size)
        {
            let t = !1;
            for (const h of n)
            {
                let e = !1;
                (e = this.GetCommonItemCount(h) <= 0 || (r = this.GetCommonItemData(h, 0)) && (3 === (r = r.GetRedDotDisableRule()) || 0 === r) ? !0 : e) && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Inventory", 38, "[InventoryRedDot]消除常规道具红点", ["configId", h]), a.RemoveNewFlag(LocalStorageDefine_1.ELocalStoragePlayerKey.InventoryCommonItemRedDot, h); t = !0)
            }
            t && this.SaveRedDotCommonItemConfigIdList()
        }
        var t, o;
        i = ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_ItemBackpackFirstCheck);
        for ([t, o] of i.GetContainer())
        {
            let e = !1;
            var s = this.GetCommonItemData(t, 0);
            1 === o && this.GetCommonItemCount(t) <= 0 && (e = !0), (e = s && 3 !== s.GetRedDotDisableRule() ? !0 : e) && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Inventory", 38, "[InventoryRedDot]消除服务器首次查看道具红点", ["configId", t]), i.Delete(t))
        }
        n = a.GetNewFlagSet(LocalStorageDefine_1.ELocalStoragePlayerKey.InventoryAttributeItemRedDot);
        if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Inventory", 38, "[InventoryRedDot]当前本地保存的属性道具红点", ["attributeItemRedDotSet", n]), n)
        {
            let e = !1;
            for (const _ of n)
            {
                var m = this.GetAttributeItemData(_);
                m ? m?.GetCount() <= 0 && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Inventory", 38, "[InventoryRedDot]消除属性道具红点", ["uniqueId", _]), a.RemoveNewFlag(LocalStorageDefine_1.ELocalStoragePlayerKey.InventoryAttributeItemRedDot, _); e = !0) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Inventory", 38, "[InventoryRedDot]消除属性道具红点", ["uniqueId", _]), a.RemoveNewFlag(LocalStorageDefine_1.ELocalStoragePlayerKey.InventoryAttributeItemRedDot, _); e = !0)
            }
            e && this.SaveRedDotAttributeItemUniqueIdList()
        }
    }
    SetInventoryTabOpenIdList(e)
    {
        this.Qci = e
    }
    GetOpenIdMainTypeConfig()
    {
        return this.olv.GetOpenIdMainTypeConfig()
    }
    GetCurrentMainTypeId()
    {
        var e = this.GetOpenIdMainTypeConfig();
        if (!(e.length <= 0))
        {
            var t = this.GetSelectedTypeIndex();
            if (!(t < 0 || t >= e.length)) return e[t]?.Id
        }
    }
    IsResourceOrMaterialTab()
    {
        var e = this.GetCurrentMainTypeId();
        return 5 === e || 4 === e
    }
    imi(e)
    {
        var t = e.GetType();
        let r = this.Yci.get(t);
        r || (r = new Set; this.Yci.set(t, r)), r.add(e)
    }
    omi(e)
    {
        var t = e.GetType();
        t = this.Yci.get(t);
        t && t.delete(e)
    }
    rmi(e)
    {
        this.Yci.delete(e)
    }
    nmi(e)
    {
        var t = e.GetMainType();
        let r = this.Jci.get(t);
        r || (r = new ItemMainTypeMapping_1.ItemMainTypeMapping(t); this.Jci.set(t, r)), r.Add(e)
    }
    smi(e)
    {
        var t = e.GetMainType();
        t = this.Jci.get(t);
        t && t.Remove(e)
    }
    ami(e)
    {
        this.Jci.delete(e)
    }
    HQf(e)
    {
        var t = e.GetType();
        let r = this.VQf.get(t);
        r || (r = new Set; this.VQf.set(t, r)), r.add(e)
    }
    jQf(e)
    {
        var t = e.GetType();
        t = this.VQf.get(t);
        t && t.delete(e)
    }
    $Qf(e)
    {
        this.VQf.delete(e)
    }
    NewCommonItemData(e, t; r = 0, a)
    {
        t = new CommonItemData_1.CommonItemData(e, r, t, 0, a);
        let n = this.Xci.get(e);
        (n = n || new Map).get(r) || (n.set(r, t); this.Xci.set(e, n); this.HQf(t); this.imi(t); this.nmi(t); this.hmi(t))
    }
    RemoveCommonItemData(e; t = 0)
    {
        var r;
        a = this.Xci.get(e);
        a && (r = a.get(t)) && (a.delete(t); 0 === a.size && this.Xci.delete(e); this.omi(r); this.smi(r); this.jQf(r))
    }
    RemoveCommonItemDataAndSaveNewList(e)
    {
        for (const t of e) this.RemoveCommonItemData(t.ItemId, t.IncId);
        this.RemoveNewCommonItem(t.ItemId, t.IncId);
        this.RemoveRedDotCommonItem(t.ItemId, t.IncId);
        this.SaveNewCommonItemConfigIdList();
        this.SaveNewAttributeItemUniqueIdList();
        this.SaveRedDotCommonItemConfigIdList();
        this.SaveRedDotAttributeItemUniqueIdList()
    }
    hmi(e)
    {
        if (0 < e.GetEndTime())
            if (e.IsOverTime()) ControllerHolder_1.ControllerHolder.InventoryController.InvalidItemRemoveRequest();
            else
            {
                const t = e.GetEndTime() + TimerSystem_1.MIN_TIME;
                this.emi.has(t) || (e = StringUtils_1.StringUtils.Format(CD_TIME_REASON; e.GetConfigId().toString(); e.GetUniqueId().toString()), (e = TimerSystem_1.RealTimeTimerSystem.EmitOnTime(() =>
                {
                    this.lmi(t)
                }, t, void 0, e)) && (this.emi.add(t); this.tmi.set(t, e)))
            }
    }
    lmi(e)
    {
        ControllerHolder_1.ControllerHolder.InventoryController.InvalidItemRemoveRequest();
        var t = this.tmi.get(e);
        t && (TimerSystem_1.RealTimeTimerSystem.Remove(t); this.tmi.delete(e));
        this.emi.delete(e)
    }
    GetCommonItemData(e; t = 0)
    {
        e = this.Xci.get(e);
        if (e)
        {
            e = e.get(t);
            if (!e || e.IsValid()) return e
        }
    }
    GetAllCommonItemDataByConfigId(e)
    {
        var t = [];
        e = this.Xci.get(e);
        if (e)
            for (const r of Array.from(e.values())) r.IsValid() && t.push(r);
        return t
    }
    GetItemDataBaseByConfigId(e)
    {
        switch (ConfigManager_1.ConfigManager.InventoryConfig.GetItemDataTypeByConfigId(e))
        {
            case 2:
                return this.GetAllWeaponItemDataByConfigId(e);
            case 3:
                return this.GetAllPhantomItemDataByConfigId(e);
            default:
                return this.GetAllCommonItemDataByConfigId(e)
        }
    }
    GetAllPhantomItemDataByConfigId(e)
    {
        var t = [];
        for (const r of this.GetAllPhantomItemDataIterator()) r.GetConfigId() === e && t.push(r);
        return t
    }
    GetAllWeaponItemDataByConfigId(e)
    {
        var t = [];
        for (const r of this.GetWeaponItemDataList()) r.GetConfigId() === e && t.push(r);
        return t
    }
    GetAllWeaponItemDataByQualityAndType(e, t)
    {
        var r = [];
        for (const a of this.GetWeaponItemDataList()) 0 !== e && a.GetQuality() !== e || 0 !== t && a.GetConfig().WeaponType !== t || r.push(a);
        return r
    }
    GetCommonItemCount(e; t = 0)
    {
        return this.olv.GetCommonItemCount(e, t)
    }
    GetCommonItemCountBase(e; t = 0)
    {
        e = this.GetCommonItemData(e, t);
        return e ? e.GetCount() : 0
    }
    NewWeaponItemData(e, t, r)
    {
        this.dWt.get(t) || (e = new WeaponItemData_1.WeaponItemData(e, t, r, 2); this.dWt.set(t, e); this.imi(e); this.nmi(e))
    }
    RemoveWeaponItemData(e)
    {
        var t = this.dWt.get(e);
        t && (this.dWt.delete(e); this.omi(t); this.smi(t))
    }
    RemoveWeaponItemDataAndSaveNewList(e)
    {
        for (const t of e) this.RemoveWeaponItemData(t);
        this.RemoveNewAttributeItem(t);
        this.RemoveRedDotAttributeItem(t);
        this.SaveNewAttributeItemUniqueIdList();
        this.SaveRedDotAttributeItemUniqueIdList()
    }
    GetWeaponItemData(e)
    {
        return this.dWt.get(e)
    }
    NewPhantomItemData(e, t, r; a = 0; n = 0)
    {
        this.$ci.get(t) || (e = new PhantomItemData_1.PhantomItemData(e, t, r, 3), 0 < a && e.SetStackCount(a), 0 < n && e.SetAddTime(n); this.$ci.set(t, e); this.imi(e); this.nmi(e))
    }
    UpdatePhantomItemData(e; t = "")
    {
        var r;
        a = e.s5n;
        n = e.b9n;
        o = e.Vws;
        i = e.Bjn;
        s = MathUtils_1.MathUtils.LongToNumber(e.Xtm);
        PhantomStackUtil_1.PhantomStackUtil.IsUpdateInfoRemoved(e) ? this.RemovePhantomItemDataAndNotify([n], t ? "UpdateWithZeroStackCount:" + t : "UpdateWithZeroStackCount") : (e = this.$ci.get(n)) && e.GetConfigId() === a ? ((r = e.GetStackCount()) !== i && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Phantom", 96, "[声骸堆叠] 声骸数量更新", ["reason", t], ["uniqueId", n], ["oldCount", r], ["newCount", i]); e.SetFunctionValue(o); e.SetStackCount(i), 0 < s && e.SetAddTime(s)) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Phantom", 96, "[声骸堆叠] 更新重建声骸记录", ["reason", t], ["uniqueId", n], ["oldConfigId", e?.GetConfigId() ?? 0], ["newConfigId", a], ["newCount", i]); this.RemovePhantomItemData(n); this.NewPhantomItemData(a, n, o, i, s))
    }
    RemovePhantomItemData(e)
    {
        var t = this.$ci.get(e);
        t && (this.$ci.delete(e); this.omi(t); this.smi(t))
    }
    RemovePhantomItemDataAndSaveNewList(e)
    {
        for (const t of e) this.RemovePhantomItemData(t);
        this.RemoveNewAttributeItem(t);
        this.RemoveRedDotAttributeItem(t);
        this.SaveNewAttributeItemUniqueIdList();
        this.SaveRedDotAttributeItemUniqueIdList()
    }
    RemovePhantomItemDataAndNotify(e; t = "")
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Phantom", 96, "[声骸堆叠] 移除声骸记录", ["reason", t], ["uniqueIdList", e]);
        this.RemovePhantomItemDataAndSaveNewList(e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRemovePhantomItem, e)
    }
    GetPhantomItemData(e)
    {
        return this.$ci.get(e)
    }
    NewCalabashSkinItemData(e)
    {
        var t;
        this.TBd.get(e) || (t = new CalabashSkinItemData_1.CalabashSkinItemData(e, 1, 18); this.TBd.set(e, t); this.imi(t); this.nmi(t))
    }
    NewOrnamentItemData(e)
    {
        var t;
        this.XPp.get(e) || (t = new OrnamentItemData_1.OrnamentItemData(e, 1, 30); this.XPp.set(e, t); this.imi(t); this.nmi(t))
    }
    ClearCommonItemData()
    {
        for (const r of this.Xci.values())
            for (const a of r.values())
            {
                var e = a.GetMainType();
                t = a.GetType();
                this.ami(e);
                this.rmi(t);
                this.$Qf(t)
            }
        this.Xci.clear()
    }
    ClearWeaponItemData()
    {
        for (const r of this.dWt.values())
        {
            var e = r.GetMainType();
            t = r.GetType();
            this.ami(e);
            this.rmi(t)
        }
        this.dWt.clear()
    }
    ClearPhantomItemData()
    {
        for (const r of this.$ci.values())
        {
            var e = r.GetMainType();
            t = r.GetType();
            this.ami(e);
            this.rmi(t)
        }
        this.$ci.clear()
    }
    ClearCalabashSkinItemData()
    {
        for (const r of this.TBd.values())
        {
            var e = r.GetMainType();
            t = r.GetType();
            this.ami(e);
            this.rmi(t)
        }
        this.TBd.clear()
    }
    ClearOrnamentItemData()
    {
        for (const r of this.XPp.values())
        {
            var e = r.GetMainType();
            t = r.GetType();
            this.ami(e);
            this.rmi(t)
        }
        this.XPp.clear()
    }
    ClearAllItemData()
    {
        this.ClearCommonItemData();
        this.ClearWeaponItemData();
        this.ClearPhantomItemData();
        this.ClearCalabashSkinItemData();
        this.ClearOrnamentItemData();
        this.Yci.clear();
        this.Jci.clear();
        this.VQf.clear()
    }
    GetAttributeItemData(e)
    {
        let t = this.GetWeaponItemData(e);
        return t = (t = t || this.GetPhantomItemData(e)) || ModelManager_1.ModelManager.DangoAbyssModel.GetPluginItemInfoById(e)
    }
    GetWeaponItemDataList()
    {
        var e = [];
        for (const t of this._mi()) ModelManager_1.ModelManager.WeaponModel.IsWeaponUsedByUncommonRole(t.GetUniqueId()) || e.push(t);
        return e
    }
    GetPhantomItemDataList()
    {
        var e = [];
        for (const t of this.$ci.values()) e.push(t);
        return e
    }
    GetUnEquipPhantomItemDataList()
    {
        var e = this.GetPhantomItemDataList();
        const t = [];
        return e.forEach(e =>
        {
            ControllerHolder_1.ControllerHolder.PhantomBattleController.CheckIsEquip(e.GetUniqueId()) || t.push(e)
        }), t
    }
    GetPhantomItemDataListByPhantomItemId(e)
    {
        var t = [];
        for (const r of this.$ci.values()) r.GetConfigId() === e && t.push(r);
        return t
    }
    GetPhantomItemDataListByPhantomItem(e)
    {
        const t = [];
        return e.forEach(e =>
        {
            e = this.GetPhantomItemDataByPhantomItem(e);
            t.push(e)
        }), t
    }
    GetPhantomItemDataByPhantomItem(e)
    {
        var t = new PhantomItemData_1.PhantomItemData(e.s5n, e.b9n, e.Vws, 3);
        return t.SetFetterGroupId(e.Kws), t
    }
    GetPhantomItemDataListByAddCountItemInfo(e)
    {
        const t = [];
        return e.forEach(e =>
        {
            e = new PhantomItemData_1.PhantomItemData(e.s5n, e.b9n, 0, 3);
            t.push(e)
        }), t
    }
    GetCommonItemDataList()
    {
        var e = [];
        for (const t of this.Xci.values())
            for (const r of t.values()) r.IsValid() && e.push(r);
        return e
    }
    GetCommonItemByItemType(e)
    {
        e = this.VQf.get(e);
        return e ? Array.from(e) : []
    }
    GetCommonItemByShowType(e)
    {
        var t = [];
        for (const r of this.Xci.values())
            for (const a of r.values()) a.GetShowTypeList().includes(e) && a.IsValid() && t.push(a);
        return t
    }
    GetWeaponItemByItemType(e)
    {
        var t = [];
        for (const r of this.GetWeaponItemDataList()) r.GetType() === e && t.push(r);
        return t
    }
    GetPhantomItemByItemType(e)
    {
        var t = [];
        for (const r of this.$ci.values()) r.GetType() === e && t.push(r);
        return t
    }
    GetItemDataBase(e)
    {
        var t = e.IncId;
        return 0 < t ? [this.GetAttributeItemData(t)] : this.GetItemDataBaseByConfigId(e.ItemId)
    }
    GetItemMainTypeMapping(e)
    {
        return this.Jci.get(e)
    }
    GetItemDataBaseByMainType(e)
    {
        return this.olv.GetItemDataBaseByMainType(e)
    }
    GetInventoryItemGridCountByMainType(e)
    {
        return this.olv.GetInventoryItemGridCountByMainType(e)
    }
    GetItemDataBaseByItemType(e)
    {
        var t = new Set;
        e = this.Yci.get(e);
        if (e)
            for (const r of e) r.IsValid() && t.add(r);
        return t
    }
    _mi()
    {
        return this.dWt.values()
    }
    GetAllPhantomItemDataIterator()
    {
        return this.$ci.values()
    }
    SetSelectedItemViewData(e)
    {
        this.Kci = e
    }
    SetCurrentLockItemUniqueId(e)
    {
        this.Wci = e
    }
    GetSelectedItemData()
    {
        return this.Kci
    }
    get GetCurrentLockItemUniqueId()
    {
        return this.Wci
    }
    SetSelectedTypeIndex(e)
    {
        this.olv.SetSelectedTypeIndex(e)
    }
    GetSelectedTypeIndex()
    {
        return this.olv.GetSelectedTypeIndex()
    }
    SetOutsideUniqueId(e)
    {
        this.jci = e
    }
    GetOutsideUniqueId()
    {
        return this.jci
    }
    ClearOutsideUniqueId()
    {
        this.jci = void 0
    }
    GetItemCountByConfigId(e; t = 0)
    {
        return this.olv.GetItemCountByConfigId(e, t)
    }
    GetItemCountByConfigIdBase(e; t = 0)
    {
        if (e in ItemDefines_1.EItemId) return ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerMoney(e);
        switch (ConfigManager_1.ConfigManager.InventoryConfig.GetItemDataTypeByConfigId(e))
        {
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
            case 33:
                return this.ULv(e);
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
            case 29:
                return this.sAy(e);
            case 26:
                return this.M1g(e);
            case 30:
                return this.lFC(e);
            case 31:
                return this.SUp(e);
            case 32:
                return this.MUp(e);
            default:
                return this.GetCommonItemCount(e, t)
        }
    }
    GetGetWayDataList(e)
    {
        var t = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(e);
        if (!t.ItemAccess || t.ItemAccess.length <= 0) return [];
        var r = [];
        for (const n of t.ItemAccess)
        {
            var a = ConfigManager_1.ConfigManager.GetWayConfig.GetConfigById(n);
            a && (a = {
                Id: n,
                Type: a?.Type,
                Text: a?.Description,
                SortIndex: a?.SortIndex,
                Function: () =>
                {
                    SkipTaskManager_1.SkipTaskManager.RunByConfigId(n, e)
                }
            }, r.push(a))
        }
        return r.sort((e, t) =>
        {
            var r = e.SortIndex;
            a = t.SortIndex;
            return r === a ? t.Id - e.Id : a - r
        }), r
    }
    umi(e)
    {
        let t = 0;
        for (const r of this.GetWeaponItemDataList()) r.GetConfigId() === e && t++;
        return t
    }
    dmi(e)
    {
        return ModelManager_1.ModelManager.RoguelikeModel?.GetRoguelikeInventoryCurrency(e) ?? 0
    }
    ee1(e)
    {
        return ModelManager_1.ModelManager.ActivityPermanentRogueModel?.GetCurrency(e) ?? 0
    }
    ULv(e)
    {
        return ModelManager_1.ModelManager.RoverlikeModel?.GetCurrency(e) ?? 0
    }
    Qtl(e)
    {
        return ModelManager_1.ModelManager.WeaponSkinModel?.GetSkinCountById(e) ?? 0
    }
    Zvl(e)
    {
        return ModelManager_1.ModelManager.RoleSkinModel?.GetSkinCountById(e) ?? 0
    }
    dGc(e)
    {
        return ModelManager_1.ModelManager.FlySkinModel?.GetFlySkinItemCount(e) ?? 0
    }
    v3f(e)
    {
        e = ModelManager_1.ModelManager.MotorcycleDiyModel.GetStickerState(e);
        return 1 === e || 2 === e ? 1 : 0
    }
    sAy(e)
    {
        return ModelManager_1.ModelManager.MotorcycleDiyModel.HasSkin(e) ? 1 : 0
    }
    cYu(e)
    {
        return ModelManager_1.ModelManager.PhantomArenaModel?.IsCardUnlock(e) ?? !1 ? ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleCardConfig(e).CardGroupNum : 0
    }
    bBd(e)
    {
        return ModelManager_1.ModelManager.CalabashSkinModel.GetSkinCountById(e)
    }
    cmi(e)
    {
        let t = 0;
        for (const r of this.GetAllPhantomItemDataIterator()) r.GetConfigId() === e && t++;
        return t
    }
    Cr_(e)
    {
        e = ModelManager_1.ModelManager.PersonalModel.GetPlayerHeadData(e);
        return e && !e.Lock ? 1 : 0
    }
    mmi(t)
    {
        var r = ModelManager_1.ModelManager.PersonalModel.GetCardDataList();
        a = r.length;
        for (let e = 0; e < a; e++)
        {
            var n = r[e];
            if (n.CardId === t && n.IsUnLock) return 1
        }
        return 0
    }
    M1g(e)
    {
        return ModelManager_1.ModelManager.FurnitureModel.GetIsFurnitureUnlockById(e) ? 1 : 0
    }
    lFC(e)
    {
        return ModelManager_1.ModelManager.RoleOrnamentModel.GetOrnamentCountById(e)
    }
    SUp(e)
    {
        return ModelManager_1.ModelManager.PinballModel.IsRoleUnlock(e) ? 1 : 0
    }
    MUp(e)
    {
        return ModelManager_1.ModelManager.PinballModel.GetWeaponItemCount(e)
    }
    TryAddNewCommonItem(e; t = 0)
    {
        return 0 !== t ? this.TryAddNewAttributeItem(t) : !ModelManager_1.ModelManager.NewFlagModel.HasNewFlag(LocalStorageDefine_1.ELocalStoragePlayerKey.InventoryCommonItem, e) && (ModelManager_1.ModelManager.NewFlagModel.AddNewFlag(LocalStorageDefine_1.ELocalStoragePlayerKey.InventoryCommonItem, e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGetNewItem, e), !0)
    }
    TryAddNewAttributeItem(e)
    {
        return !ModelManager_1.ModelManager.NewFlagModel.HasNewFlag(LocalStorageDefine_1.ELocalStoragePlayerKey.InventoryAttributeItem, e) && (ModelManager_1.ModelManager.NewFlagModel.AddNewFlag(LocalStorageDefine_1.ELocalStoragePlayerKey.InventoryAttributeItem, e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGetNewItem, e), !0)
    }
    RemoveNewCommonItem(e; t = 0)
    {
        return 0 !== t ? this.RemoveNewAttributeItem(t) : ModelManager_1.ModelManager.NewFlagModel.RemoveNewFlag(LocalStorageDefine_1.ELocalStoragePlayerKey.InventoryCommonItem, e)
    }
    RemoveNewAttributeItem(e)
    {
        return ModelManager_1.ModelManager.NewFlagModel.RemoveNewFlag(LocalStorageDefine_1.ELocalStoragePlayerKey.InventoryAttributeItem, e)
    }
    SaveNewCommonItemConfigIdList()
    {
        return ModelManager_1.ModelManager.NewFlagModel.SaveNewFlagConfig(LocalStorageDefine_1.ELocalStoragePlayerKey.InventoryCommonItem)
    }
    SaveNewAttributeItemUniqueIdList()
    {
        return ModelManager_1.ModelManager.NewFlagModel.SaveNewFlagConfig(LocalStorageDefine_1.ELocalStoragePlayerKey.InventoryAttributeItem)
    }
    IsNewCommonItem(e; t = 0)
    {
        return 0 !== t ? this.IsNewAttributeItem(t) : ModelManager_1.ModelManager.NewFlagModel.HasNewFlag(LocalStorageDefine_1.ELocalStoragePlayerKey.InventoryCommonItem, e)
    }
    IsNewAttributeItem(e)
    {
        return ModelManager_1.ModelManager.NewFlagModel.HasNewFlag(LocalStorageDefine_1.ELocalStoragePlayerKey.InventoryAttributeItem, e)
    }
    GetNewAttributeItemUniqueIdList()
    {
        return ModelManager_1.ModelManager.NewFlagModel.GetNewFlagSet(LocalStorageDefine_1.ELocalStoragePlayerKey.InventoryAttributeItem)
    }
    TryAddRedDotCommonItem(e; t = 0)
    {
        var r = this.GetCommonItemData(e, t);
        return !!r && 0 !== (r = r.GetRedDotDisableRule()) && (0 !== t ? ModelManager_1.ModelManager.NewFlagModel.AddNewFlag(LocalStorageDefine_1.ELocalStoragePlayerKey.InventoryAttributeItemRedDot, t) : 3 === r ? this.PCp(e) : ModelManager_1.ModelManager.NewFlagModel.AddNewFlag(LocalStorageDefine_1.ELocalStoragePlayerKey.InventoryCommonItemRedDot, e), !0)
    }
    PCp(e)
    {
        var t = ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_ItemBackpackFirstCheck);
        t.Has(e) || t.Set(e, 1)
    }
    ACp(e)
    {
        var t = ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_ItemBackpackFirstCheck);
        return 1 === t.Get(e) && (t.Set(e, 0), !0)
    }
    HasCommonItemServerFirstSelectRedDot(e)
    {
        return 1 === ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_ItemBackpackFirstCheck).Get(e)
    }
    HasAnyCommonItemServerFirstSelectRedDot()
    {
        var e = ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_ItemBackpackFirstCheck).GetContainer();
        return Array.from(e.values()).some(e => 1 === e)
    }
    TryAddRedDotAttributeItem(e)
    {
        var t;
        return !ModelManager_1.ModelManager.NewFlagModel.HasNewFlag(LocalStorageDefine_1.ELocalStoragePlayerKey.InventoryAttributeItemRedDot, e) && !!(t = this.GetAttributeItemData(e)) && 0 !== t.GetRedDotDisableRule() && (ModelManager_1.ModelManager.NewFlagModel.AddNewFlag(LocalStorageDefine_1.ELocalStoragePlayerKey.InventoryAttributeItemRedDot, e), !0)
    }
    HasRedDot()
    {
        var e = ModelManager_1.ModelManager.NewFlagModel;
        t = e.GetNewFlagSet(LocalStorageDefine_1.ELocalStoragePlayerKey.InventoryCommonItemRedDot);
        let r = 0;
        a = (t && (r = t.size), 0);
        t = e.GetNewFlagSet(LocalStorageDefine_1.ELocalStoragePlayerKey.InventoryAttributeItemRedDot);
        return t && (a = t.size), 0 < r || 0 < a || this.HasAnyCommonItemServerFirstSelectRedDot()
    }
    IsMainTypeHasRedDot(e)
    {
        return this.GetItemMainTypeMapping(e)?.HasRedDot() ?? !1
    }
    IsCommonItemHasRedDot(e; t = 0)
    {
        return 0 !== t ? this.IsAttributeItemHasRedDot(t) : ModelManager_1.ModelManager.NewFlagModel.HasNewFlag(LocalStorageDefine_1.ELocalStoragePlayerKey.InventoryCommonItemRedDot, e) || this.HasCommonItemServerFirstSelectRedDot(e)
    }
    IsAttributeItemHasRedDot(e)
    {
        return ModelManager_1.ModelManager.NewFlagModel.HasNewFlag(LocalStorageDefine_1.ELocalStoragePlayerKey.InventoryAttributeItemRedDot, e)
    }
    RemoveRedDotCommonItem(e; t = 0)
    {
        return 0 !== t ? this.RemoveRedDotAttributeItem(t) : (t = ModelManager_1.ModelManager.NewFlagModel.RemoveNewFlag(LocalStorageDefine_1.ELocalStoragePlayerKey.InventoryCommonItemRedDot, e); e = this.ACp(e), !(!t && !e || (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRemoveItemRedDot), 0)))
    }
    RemoveRedDotAttributeItem(e)
    {
        return !!ModelManager_1.ModelManager.NewFlagModel.RemoveNewFlag(LocalStorageDefine_1.ELocalStoragePlayerKey.InventoryAttributeItemRedDot, e) && (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRemoveItemRedDot), !0)
    }
    SaveRedDotCommonItemConfigIdList()
    {
        return ModelManager_1.ModelManager.NewFlagModel.SaveNewFlagConfig(LocalStorageDefine_1.ELocalStoragePlayerKey.InventoryCommonItemRedDot)
    }
    SaveRedDotAttributeItemUniqueIdList()
    {
        return ModelManager_1.ModelManager.NewFlagModel.SaveNewFlagConfig(LocalStorageDefine_1.ELocalStoragePlayerKey.InventoryAttributeItemRedDot)
    }
    SetAcquireData(e)
    {
        this.Zci = e
    }
    GetAcquireData()
    {
        return this.Zci
    }
    CheckIsCoinEnough(e, t)
    {
        for (const r of t)
            if (r.ItemId === e) return ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(e) >= r.Count;
        return !0
    }
    GetPhantomManageConfigClear()
    {
        return 0 === this.Uqu.size
    }
    GetPhantomManageConfigByType(e)
    {
        return 0 !== this.Uqu.size && this.Uqu.get(e) ? this.Uqu.get(e) : (Log_1.Log.CheckError() && Log_1.Log.Error("Inventory", 76, "批量管理方案未初始化"), [])
    }
    GetPhantomManageConfigByTypeAndIndex(e, t)
    {
        for (const r of this.GetPhantomManageConfigByType(e))
            if (r.GetIndex() === t) return r;
        Log_1.Log.CheckError() && Log_1.Log.Error("Inventory", 76, "批量管理方案未初始化")
    }
    UpdatePhantomManageConfig(e, t)
    {
        var r = t.Axu;
        t = this.Uqu.get(e);
        if (r && t)
        {
            var a = r.c5n;
            for (const n of t)
                if (a === n.GetIndex())
                {
                    n.Parse(r);
                    break
                }
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("Inventory", 76, "批量管理方案更新失败")
    }
    CoverAllPhantomManageConfig(e)
    {
        this.Uqu.clear();
        for (const s of e)
        {
            var t = s.Pxu;
            let e = this.Uqu.get(t);
            e || (e = []; this.Uqu.set(t, e));
            var r;
            a = s.Axu;
            a ? ((r = new PhantomManageConfigData_1.PhantomManageConfigData(a.c5n)).SetType(t), r.Parse(a), e.push(r); this.Uqu.set(t, e)) : Log_1.Log.CheckError() && Log_1.Log.Error("Inventory", 44, "批量管理方案设置数据为空")
        }
        for (var [n, o] of this.Uqu.entries())
            for (; o.length < this.GetConfigMaxCountConst();)
            {
                var i = new PhantomManageConfigData_1.PhantomManageConfigData(o.length);
                i.SetType(n), o.push(i)
            }
    }
    InitPhantomManageConfig(e)
    {
        this.Uqu.clear();
        this.Dqu(Protocol_1.Aki.Protocol.Oxu.Proto_AutoLock, e.xxu);
        this.Dqu(Protocol_1.Aki.Protocol.Oxu.Proto_AutoDisuse, e.Uxu)
    }
    Bqu(e, t)
    {
        for (const r of t)
            if (r.c5n === e) return r
    }
    Dqu(t, r)
    {
        var a = [];
        n = this.GetConfigMaxCountConst();
        for (let e = 0; e < n; e++)
        {
            var o = new PhantomManageConfigData_1.PhantomManageConfigData(e);
            i = (o.SetType(t); this.Bqu(e, r));
            i && o.Parse(i), a.push(o)
        }
        this.Uqu.set(t, a)
    }
    GetSettingTitleItemDataList()
    {
        var e = this.GetFilterIdConst();
        t = ConfigManager_1.ConfigManager.FilterConfig.GetFilterConfig(e)?.RuleList;
        r = [];
        if (t)
            for (const n of t)
            {
                var a = {
                    FilterId: e,
                    FilterRuleId: n
                };
                r.push(a)
            }
        return r
    }
    GetFilterIdConst()
    {
        return CommonParamById_1.configCommonParamById.GetIntConfig("PhantomAutoLockFilterId") ?? 0
    }
    GetConfigMaxCountConst()
    {
        return CommonParamById_1.configCommonParamById.GetIntConfig("PhantomSettingFilterMaxCount") ?? InventoryDefine_1.MANAGE_CONFIG_MAX_COUNT
    }
    GetGridTypeByFilterRuleId(e)
    {
        return InventoryDefine_1.recFilterRuleToGirdType[e] ?? 1
    }
    SetPhantomManageSelectSet(e)
    {
        this.ySd = e
    }
    GetPhantomManageSelectSet()
    {
        return this.ySd
    }
    SetInventoryDataProxy(e)
    {
        this.olv = e
    }
    ResetInventoryDataProxy()
    {
        this.olv = this.rlv
    }
    GetOpenIdMainTypeConfigBase()
    {
        var e = [];
        for (const r of this.Qci)
        {
            var t = ConfigManager_1.ConfigManager.InventoryConfig.GetItemMainTypeConfig(r);
            t?.bShowInInventoryView && e.push(t)
        }
        return e.sort((e, t) => e.SequenceId - t.SequenceId), e
    }
    GetItemDataBaseByMainTypeBase(e)
    {
        var t = new Set;
        e = this.Jci.get(e);
        if (e)
            for (const r of e.GetSet()) r.IsValid() && t.add(r);
        return t
    }
    GetInventoryItemGridCountByMainTypeBase(e)
    {
        var t;
        let r = 0;
        for (const a of this.GetItemDataBaseByMainTypeBase(e)) 0 !== a.GetType() && (a instanceof CommonItemData_1.CommonItemData ? (t = a.GetMaxStackCount()) <= 0 || (r += Math.ceil(a.GetCount() / t)) : r += 1);
        return r
    }
    SupportInventoryViewShowCurrency()
    {
        return this.olv.SupportShowCurrency()
    }
    GetInteractiveItemsFunctionEnable()
    {
        return this.lIy
    }
    SetInteractiveItemsFunctionEnable(e)
    {
        var t = this.lIy !== e;
        this.lIy = e, t && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnInteractiveItemsFunctionEnableChanged, e)
    }
}
exports.InventoryModel = InventoryModel;
//# sourceMappingURL=InventoryModel.js.map
