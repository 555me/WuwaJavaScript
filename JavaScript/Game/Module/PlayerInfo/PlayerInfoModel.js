"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PlayerInfoModel = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    ModelBase_1 = require("../../../Core/Framework/ModelBase"),
    RandomSystem_1 = require("../../../Core/Random/RandomSystem"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    LocalStorage_1 = require("../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../Common/LocalStorageDefine"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    ItemDefines_1 = require("../Item/Data/ItemDefines");
class PlayerInfoModel extends ModelBase_1.ModelBase {
    constructor() {
        super(...arguments), this.xe = 0, this.fXi = [], this.pXi = [], this.vXi = new Map, this.MXi = new Map,
            this.tMi = void 0, this.N3a = void 0, this.F3a = void 0, this.RandomSeed = 0, this.NewbieGuideV2 = !
            1
    }
    GetId() {
        return this.xe
    }
    SetId(e) {
        this.xe = e, LocalStorage_1.LocalStorage.SetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey
                .RecentlyLoginUID, e), Log_1.Log.CheckInfo() && Log_1.Log.Info("Log", 37, "设置当前UID", ["UID",
            e]), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ChangePlayerInfoId, e)
    }
    GetIconList() {
        return this.fXi
    }
    SetIconList(e) {
        this.fXi = e
    }
    GetFrameList() {
        return this.pXi
    }
    SetFrameList(e) {
        this.pXi = e
    }
    GetNumberProp() {
        return this.vXi
    }
    SetNumberProp(e) {
        this.vXi = e
    }
    GetStringProp() {
        return this.MXi
    }
    SetStringProp(e) {
        this.MXi = e
    }
    SetPlayerName(e) {
        this.ChangeStringProp(7, e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnNameChange)
    }
    UpdatePlayerAttributeNumberInfo(e) {
        let t = 0,
            r = void 0;
        e.has(0) && (t = this.GetPlayerLevel()), e.has(1) && (r = this.GetNumberPropById(1)), e.forEach((e,
            t) => {
                this.ChangeNumberProp(t, e)
            });
        var i, n, o, e = this.GetNumberPropById(1),
            a = this.GetPlayerLevel(),
            s = ConfigManager_1.ConfigManager.FunctionConfig;
        0 < t && t < a && void 0 !== r ? !(o = s.GetRangePlayerExpConfig(t, a)) || o.length < 1 || (i = o[0],
                n = o[o.length - 1], i = i.LevelExp, o = this.A7t(o, r, e), n = n.LevelExp, ControllerHolder_1
                .ControllerHolder.KuroSdkController.PostKuroSdkEvent(4), EventSystem_1.EventSystem.Emit(
                    EventDefine_1.EEventName.OnPlayerLevelChanged, t, a, e, r, o, n, i)) : void 0 !== r && r <
            e && (o = s.GetPlayerLevelConfig(a)
                .LevelExp, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPlayerExpChanged, e, r, o))
    }
    ChangeNumberProp(e, t) {
        void 0 !== this.vXi && this.vXi.set(e, t), 13 !== e && 2 !== e && 3 !== e || (t = this
            .GetPlayerMoneyItemId(e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .OnPlayerCurrencyChange, t))
    }
    UpdatePlayerAttributeStringInfo(e) {
        e.forEach((e, t) => {
            this.ChangeStringProp(t, e)
        })
    }
    ChangeStringProp(e, t) {
        this.MXi && this.MXi.set(e, t)
    }
    A7t(e, t, r) {
        let i = 0;
        for (const n of e) i += n.LevelExp;
        return i - t + r
    }
    GetNumberPropById(e) {
        if (void 0 !== this.vXi) return this.vXi.get(e)
    }
    SetNumberPropById(e, t) {
        void 0 !== this.vXi && this.vXi.set(e, t)
    }
    GetStringPropById(e) {
        return this.MXi.get(e)
    }
    GetPlayerGender() {
        var e = this.GetNumberPropById(9);
        return void 0 === e ? 2 : e
    }
    GetPlayerMoney(e) {
        return e === ItemDefines_1.EItemId.Gold ? this.GetNumberPropById(2) ?? 0 : e === ItemDefines_1.EItemId
            .BlackCard ? this.GetNumberPropById(3) ?? 0 : e === ItemDefines_1.EItemId.PayGold ? this
            .GetNumberPropById(13) ?? 0 : e === ItemDefines_1.EItemId.Power ? ModelManager_1.ModelManager
            .PowerModel.GetPowerDataById(ItemDefines_1.EItemId.Power)
            .GetCurrentPower() : e === ItemDefines_1.EItemId.OverPower ? ModelManager_1.ModelManager.PowerModel
            .GetPowerDataById(ItemDefines_1.EItemId.OverPower)
            .GetCurrentPower() : 0
    }
    GetPlayerMoneyItemId(e) {
        return 2 === e ? ItemDefines_1.EItemId.Gold : 3 === e ? ItemDefines_1.EItemId.BlackCard : 13 === e ?
            ItemDefines_1.EItemId.PayGold : void 0
    }
    GetAccountName(e = !0) {
        if (this.MXi) return !e || ConfigManager_1.ConfigManager.PlayerInfoConfig.GetIsUseAccountName() ? this
            .GetStringPropById(7) : (e = this.GetPlayerRoleId(), ModelManager_1.ModelManager.RoleModel
                .GetRoleInstanceById(e)
                .GetRoleRealName())
    }
    IsPlayerId(e, t = void 0) {
        var t = t ?? this.GetId(),
            r = this.GetPlayerRoleId();
        return t === this.GetId() && e === r
    }
    GetPlayerRoleId() {
        return ModelManager_1.ModelManager.RoleModel.GetCurSelectMainRoleId()
    }
    GetPlayerHeadIconBig() {
        var e = this.GetNumberPropById(4);
        if (e) {
            e = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(e);
            if (e) return e.RoleHeadIconBig
        }
        return ""
    }
    GetPlayerHeadIconLarge() {
        var e = this.GetNumberPropById(4);
        if (e) {
            e = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(e);
            if (e) return e.RoleHeadIconLarge
        }
        return ""
    }
    GetPlayerHeadIconCircle() {
        var e = this.GetNumberPropById(4);
        if (e) {
            e = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(e);
            if (e) return e.RoleHeadIconCircle
        }
        return ""
    }
    GetHeadIconId() {
        var e = this.GetNumberPropById(4);
        return e || 0
    }
    GetPlayerStand() {
        var e = this.GetPlayerGender();
        return 1 === e ? ConfigManager_1.ConfigManager.PlayerInfoConfig.GetMaleStandPath() : 0 === e ?
            ConfigManager_1.ConfigManager.PlayerInfoConfig.GetFemaleStandPath() : void 0
    }
    GetPlayerName() {
        return this.GetStringPropById(7)
    }
    GetPlayerLevel() {
        return this.GetNumberPropById(0)
    }
    GetRandomSeed() {
        return this.RandomSeed
    }
    AdvanceRandomSeed(e) {
        var t = this.RandomSeed;
        return this.RandomSeed = RandomSystem_1.default.IterateRandomSeed(t, e), t
    }
    InitThirdPartyId(e, t, r) {
        this.tMi = e, this.N3a = t, this.F3a = r, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
            .TsSyncThirdPartyInfo, e, t, r)
    }
    GetThirdPartyUserId() {
        return this.tMi
    }
    GetThirdPartyOnlineId() {
        return this.N3a
    }
    GetThirdPartyAccountId() {
        return this.F3a
    }
}
exports.PlayerInfoModel = PlayerInfoModel;
//# sourceMappingURL=PlayerInfoModel.js.map
