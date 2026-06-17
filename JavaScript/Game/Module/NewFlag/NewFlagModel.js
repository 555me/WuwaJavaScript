"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.NewFlagModel = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    ModelBase_1 = require("../../../Core/Framework/ModelBase"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    LocalStorage_1 = require("../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../Common/LocalStorageDefine"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    localToServerStorageKey = {
        [LocalStorageDefine_1.ELocalStoragePlayerKey.CalabashSkinRedDot]: Protocol_1.Aki.Protocol.Wjg
            .Proto_CalabashSkinRedDot,
        [LocalStorageDefine_1.ELocalStoragePlayerKey.FlySkinRedDot]: Protocol_1.Aki.Protocol.Wjg.Proto_FlySkinRedDot,
        [LocalStorageDefine_1.ELocalStoragePlayerKey.VisionSkin]: Protocol_1.Aki.Protocol.Wjg.Proto_VisionSkin,
        [LocalStorageDefine_1.ELocalStoragePlayerKey.RoleSkinRedDot]: Protocol_1.Aki.Protocol.Wjg.Proto_RoleSkinRedDot,
        [LocalStorageDefine_1.ELocalStoragePlayerKey.WeaponSkinRedDot]: Protocol_1.Aki.Protocol.Wjg
            .Proto_WeaponSkinRedDot
    };
class NewFlagModel extends ModelBase_1.ModelBase {
    constructor() {
        super(...arguments), this.DGi = new Map, this.RGi = new Array, this.xta = new Map, this
            .LoadNewFlagConfig = () => {
                for (const o of [LocalStorageDefine_1.ELocalStoragePlayerKey.ComposeLevelKey,
                        LocalStorageDefine_1.ELocalStoragePlayerKey.CookerLevelKey, LocalStorageDefine_1
                        .ELocalStoragePlayerKey.ForgingLevelKey, LocalStorageDefine_1.ELocalStoragePlayerKey
                        .FlySkinRedDot, LocalStorageDefine_1.ELocalStoragePlayerKey.InventoryAttributeItem,
                        LocalStorageDefine_1.ELocalStoragePlayerKey.InventoryCommonItem,
                        LocalStorageDefine_1.ELocalStoragePlayerKey.InventoryAttributeItemRedDot,
                        LocalStorageDefine_1.ELocalStoragePlayerKey.InventoryCommonItemRedDot,
                        LocalStorageDefine_1.ELocalStoragePlayerKey.MoonChasingShopItemUnlock,
                        LocalStorageDefine_1.ELocalStoragePlayerKey.MoonChasingShopItemChecked,
                        LocalStorageDefine_1.ELocalStoragePlayerKey.MoonChasingRoleUnlock,
                        LocalStorageDefine_1.ELocalStoragePlayerKey.MoonChasingQuestUnlock,
                        LocalStorageDefine_1.ELocalStoragePlayerKey.PersonalDataItem, LocalStorageDefine_1
                        .ELocalStoragePlayerKey.RoleDataItem, LocalStorageDefine_1.ELocalStoragePlayerKey
                        .RouletteAssemblyItemRedDot, LocalStorageDefine_1.ELocalStoragePlayerKey.VisionSkin,
                        LocalStorageDefine_1.ELocalStoragePlayerKey.WeaponSkinRedDot, LocalStorageDefine_1
                        .ELocalStoragePlayerKey.RoleSkinRedDot, LocalStorageDefine_1.ELocalStoragePlayerKey
                        .DockyardListItemRead, LocalStorageDefine_1.ELocalStoragePlayerKey
                        .PayShopTabItemChecked, LocalStorageDefine_1.ELocalStoragePlayerKey
                        .FishingHandBookItemRecord, LocalStorageDefine_1.ELocalStoragePlayerKey
                        .FishingShipSkinRecord, LocalStorageDefine_1.ELocalStoragePlayerKey
                        .CalabashSkinRedDot
                    ]) {
                    var e = LocalStorage_1.LocalStorage.GetPlayer(o),
                        e = new Set(e || void 0);
                    this.DGi.set(o, e), this.xta.set(o, !1)
                }
                EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnLoadedNewFlagConfig)
            }, this.ClearNewFlag = () => {
                this.DGi.clear(), this.RGi.length = 0, this.xta.clear()
            }
    }
    OnInit() {
        return this.OnAddEvents(), !0
    }
    OnClear() {
        return this.OnRemoveEvents(), !0
    }
    OnAddEvents() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnGetPlayerBasicInfo, this.LoadNewFlagConfig),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.LogOut, this.ClearNewFlag)
    }
    OnRemoveEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnGetPlayerBasicInfo, this.LoadNewFlagConfig),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.LogOut, this.ClearNewFlag)
    }
    SaveNewFlagConfig(e) {
        var o = this.DGi.get(e);
        if (!o) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("NewFlag", 37, "该系统当前没有需要保存的New标签", ["System",
            e
        ]), !1;
        if (localToServerStorageKey[e]) return !0;
        if (!this.xta.get(e)) return !1;
        this.RGi.length = o.size;
        let t = 0;
        for (const r of o) this.RGi[t++] = r;
        return this.xta.set(e, !1), LocalStorage_1.LocalStorage.SetPlayer(e, this.RGi)
    }
    AddNewFlag(e, o) {
        var t, r = this.DGi.get(e);
        return r ? ((t = localToServerStorageKey[e]) ? ModelManager_1.ModelManager.ServerStorageModel.Get(t)
            .Add(o) : (r.add(o), this.xta.set(e, !0)), !0) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug(
            "NewFlag", 37, "该系统当前没有Set缓存,无法添加, 请检查是否初始化", ["System", e]), !1)
    }
    RemoveNewFlag(e, o) {
        var t, r = this.DGi.get(e);
        return r ? (t = localToServerStorageKey[e]) ? (ModelManager_1.ModelManager.ServerStorageModel.Get(t)
            .Remove(o), !0) : (t = r.delete(o), r = this.xta.get(e), this.xta.set(e, t || r), t) : (Log_1
            .Log.CheckDebug() && Log_1.Log.Debug("NewFlag", 37, "该系统当前没有Set缓存,无法删除, 请检查是否初始化", ["System",
                e]), !1)
    }
    HasNewFlag(e, o) {
        var t = localToServerStorageKey[e];
        return t ? ModelManager_1.ModelManager.ServerStorageModel.Get(t)
            .Has(o) : !!(t = this.DGi.get(e)) && t.has(o)
    }
    GetNewFlagSet(e) {
        return this.DGi.get(e)
    }
}
exports.NewFlagModel = NewFlagModel;
//# sourceMappingURL=NewFlagModel.js.map
