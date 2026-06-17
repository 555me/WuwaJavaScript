"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleModel = void 0;
const CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById"),
    BasePropertyById_1 = require("../../../Core/Define/ConfigQuery/BasePropertyById"),
    MultiTextLang_1 = require("../../../Core/Define/ConfigQuery/MultiTextLang"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    ModelBase_1 = require("../../../Core/Framework/ModelBase"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    ItemDefines_1 = require("../Item/Data/ItemDefines"),
    SkillNodeDataInfo_1 = require("./RoleData/Module/DataInfo/SkillNodeDataInfo"),
    RoleOnlineInstanceData_1 = require("./RoleData/RoleOnlineInstanceData"),
    RoleRobotData_1 = require("./RoleData/RoleRobotData"),
    RoleDefine_1 = require("./RoleDefine"),
    RoleSkillResponseData_1 = require("./RoleSkill/RoleSkillResponseData"),
    RoleInstance_1 = require("./View/ViewData/RoleInstance");
var EAttributeId = Protocol_1.Aki.Protocol.Vks;
const Log_1 = require("../../../Core/Common/Log"),
    ConfigCommon_1 = require("../../../Core/Config/ConfigCommon"),
    ResonantChainByGroupId_1 = require("../../../Core/Define/ConfigQuery/ResonantChainByGroupId"),
    RolePropertyGrowthByLevelAndBreachLevel_1 = require(
        "../../../Core/Define/ConfigQuery/RolePropertyGrowthByLevelAndBreachLevel"),
    StringBuilder_1 = require("../../../Core/Utils/StringBuilder"),
    StringUtils_1 = require("../../../Core/Utils/StringUtils"),
    LocalStorage_1 = require("../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../Common/LocalStorageDefine"),
    GameSettingsDefine_1 = require("../../GameSettings/GameSettingsDefine"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    RoleController_1 = require("./RoleController"),
    RoleSpecialRobotData_1 = require("./RoleData/RoleSpecialRobotData"),
    RoleDevUtils_1 = require("./RoleDev/RoleDevUtils"),
    RoleUtils_1 = require("./RoleUtils"),
    RoleNewJoinAgent_1 = require("./View/AgentData/RoleNewJoinAgent"),
    RolePreviewAgent_1 = require("./View/AgentData/RolePreviewAgent"),
    RoleViewAgent_1 = require("./View/AgentData/RoleViewAgent");
class RoleModel extends ModelBase_1.ModelBase {
    constructor() {
        super(...arguments), this.dco = new Map, this.Cco = new Map, this.kOf = new Map, this.qOf = new Map,
            this.gco = new Set, this.P9l = new Set, this.fco = new Map, this.pco = !1, this.vco = void 0, this
            .Mco = !1, this.RoleTrialIdList = new Set, this.c9f = new Map, this.nBC = new Map, this.VjC =
            "Normal", this.sip = new Set, this.aip = !1, this.OOf = !0, this.GOf = (t, r) => {
                let o = -1,
                    n = -1;
                var i = ModelManager_1.ModelManager.SceneTeamModel.GetTeamItems(!0);
                for (let e = 0; e < i.length; e++) {
                    var a = i[e];
                    t === a.GetConfigId && (o = e), r === a.GetConfigId && (n = e)
                }
                var e = void 0 !== i[o],
                    l = void 0 !== i[n];
                return e != l ? (l ? 1 : 0) - (e ? 1 : 0) : e ? o - n : (l = this.GetRoleDataById(t), e = this
                    .GetRoleDataById(r), this.DefaultSortFunc(l, e))
            }, this.DefaultSortFunc = (e, t) => {
                var r = e.GetLevelData(),
                    o = t.GetLevelData();
                return r.GetLevel() !== o.GetLevel() ? o.GetLevel() - r.GetLevel() : e.GetRoleConfig()
                    .QualityId !== t.GetRoleConfig()
                    .QualityId ? t.GetRoleConfig()
                    .QualityId - e.GetRoleConfig()
                    .QualityId : e.GetRoleConfig()
                    .Priority !== t.GetRoleConfig()
                    .Priority ? t.GetRoleConfig()
                    .Priority - e.GetRoleConfig()
                    .Priority : -1
            }, this.yco = void 0, this.Ico = [], this.zyn = !1, this.xie = (e, t) => {
                t && (t.Entity?.GetComponent(209))
                    .RemoveTagAddOrRemoveListener(1733479717, this.Zyn), e && ((t = e.Entity?.GetComponent(209))
                        .AddTagAddOrRemoveListener(1733479717, this.Zyn), this.zyn !== t.HasTag(1733479717)) &&
                    (this.zyn = !this.zyn, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                        .OnEnterOrExitUltraSkill, this.zyn))
            }, this.Zyn = (e, t) => {
                1733479717 === e && (this.zyn = t, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                    .OnEnterOrExitUltraSkill, t))
            }
    }
    set IsInRoleTrial(e) {
        this.Mco = e, ModelManager_1.ModelManager.OnlineModel.DisableOnline(2, e)
    }
    get IsInRoleTrial() {
        return this.Mco
    }
    get IsInGamePlayRoleEdit() {
        return "Normal" !== this.VjC
    }
    get RoleSkillBranchCacheType() {
        return this.VjC
    }
    SetCanUseSpecialTrialRole(e) {
        this.OOf = e
    }
    CanUseSpecialTrialRole(e = void 0) {
        return !(ModelManager_1.ModelManager.GameModeModel?.IsMulti || (e = e ?? ModelManager_1.ModelManager
            .GameModeModel.InstanceDungeon?.Id) && !this.IsDungeonCanUseSpecialTrialRole(e)) && this.OOf
    }
    IsDungeonCanUseSpecialTrialRole(e) {
        var t, e = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(e);
        return !!e && !!(t = CommonParamById_1.configCommonParamById.GetIntArrayConfig(
            "NewTrialRoleEnableInsSubType")) && t.includes(e.InstSubType)
    }
    OnInit() {
        return EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeRole, this.xie), !0
    }
    OnClear() {
        return EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeRole, this.xie), ModelManager_1
            .ModelManager.NewFlagModel.SaveNewFlagConfig(LocalStorageDefine_1.ELocalStoragePlayerKey
                .RoleDataItem), this.IsInRoleTrial = !1, this.dco.clear(), this.Cco.clear(), this.kOf.clear(),
            this.qOf.clear(), !0
    }
    UpdateRoleInfoByServerData(e) {
        for (const t of e) this.UpdateRoleInfo(t);
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RoleInfoUpdate)
    }
    RoleChange(e, t) {
        this.dco.delete(e), this.UpdateRoleInfo(t), this.UpdateMainRoleMap(t.Q6n), EventSystem_1.EventSystem
            .Emit(EventDefine_1.EEventName.RoleSystemDeleteRole, e), EventSystem_1.EventSystem.Emit(
                EventDefine_1.EEventName.RoleSystemChangeRole, t.Q6n)
    }
    UpdateRoleInfo(e) {
        let t = this.dco.get(e.Q6n);
        t || (t = new RoleInstance_1.RoleInstance(e.Q6n), this.dco.set(e.Q6n, t)), this.IsMainRole(e.Q6n) &&
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshMenuSetting, GameSettingsDefine_1
                .EFunction.GENDERSETTING), t.RefreshRoleInfo(e)
    }
    UpdateMainRoleMap(e) {
        for (const t of this.Tco()
                .values()) this.fco.set(t, e)
    }
    RoleLevelUp(e, t, r) {
        var o = this.GetRoleInstanceById(e),
            n = o.GetLevelData(),
            i = n.GetLevel();
        o && (n.SetLevel(r), n.SetExp(t)), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
            .RoleInfoUpdate), i < r && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RoleLevelUp,
            e, t, r)
    }
    RoleLevelUpReceiveItem(e) {
        var t = [];
        for (const o of Object.keys(e)) {
            var r = [{
                IncId: 0,
                ItemId: Number.parseInt(o)
            }, e[o]];
            t.push(r)
        }
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RoleLevelUpReceiveItem, t)
    }
    RoleBreakUp(e, t) {
        var r = this.GetRoleInstanceById(e);
        r && r.GetLevelData()
            .SetBreachLevel(t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RoleInfoUpdate),
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RoleBreakUp, e, t)
    }
    RoleSkillLevelUp(e, t) {
        var r = this.GetRoleInstanceById(e);
        r && r.RefreshSkillInfo(t.Z4n, t.e5n), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
            .RoleSkillLevelUp, e, t)
    }
    RoleNameUpdate(e, t) {
        e = this.GetRoleInstanceById(e);
        e && (e.SetRoleName(t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RoleRefreshName))
    }
    RoleAttrUpdate(e, t, r) {
        e = this.GetRoleInstanceById(e);
        e && e.RefreshRoleAttr(t, r)
    }
    RoleResonanceLockFinish(e) {
        this.dco.get(e.Q6n)
            .GetResonanceData()
            .SetResonanceLock(e.nxs)
    }
    GetRoleViewAgent(e) {
        switch (e) {
            case 1:
                return new RolePreviewAgent_1.RolePreviewAgent;
            case 2:
                return new RoleNewJoinAgent_1.RoleNewJoinAgent;
            default:
                return new RoleViewAgent_1.RoleViewAgent
        }
    }
    get IsShowMultiSkillDesc() {
        return this.pco
    }
    set IsShowMultiSkillDesc(e) {
        this.pco = e
    }
    get IsShowSkillResume() {
        return LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
            .ShowSkillResume) ?? !1
    }
    set IsShowSkillResume(e) {
        LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.ShowSkillResume, e)
    }
    get IsShowSkillShowTag() {
        return LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
            .ShowSkillShowTag) ?? !0
    }
    set IsShowSkillShowTag(e) {
        LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.ShowSkillShowTag, e)
    }
    IsSkillShowTagUnlocked() {
        return ModelManager_1.ModelManager.FunctionModel.IsOpen(10097)
    }
    GetRoleSkillDescType() {
        return ModelManager_1.ModelManager.GameModeModel.IsMulti ? 1 : 0
    }
    GetRoleList() {
        var e = Array.from(this.dco.keys()),
            t = (this.rVi(e), []);
        for (const o of e) {
            var r = this.dco.get(o);
            1 === r.GetRoleConfig()
                .RoleType && t.push(r)
        }
        return t
    }
    GetRoleDataList(e = !1) {
        var t = [];
        for (const n of Array.from(this.dco.keys())) {
            var r = this.dco.get(n);
            1 === r.GetRoleConfig()
                .RoleType && t.push(r)
        }
        if (e)
            for (const i of Array.from(this.qOf.keys())) {
                var o = this.qOf.get(i);
                o?.IsVisibleInFormation() && t.push(o)
            }
        return t.sort((e, t) => this.GOf(e.GetDataId(), t.GetDataId())), t
    }
    GetRoleListWithoutMainRole() {
        var e = Array.from(this.dco.keys()),
            t = (this.rVi(e), []);
        for (const o of e) {
            var r = this.dco.get(o);
            1 !== r.GetRoleConfig()
                .RoleType || this.IsMainRole(o) || t.push(r)
        }
        return t
    }
    GetRoleMap() {
        return this.dco
    }
    GetRoleDataMap(e = !1) {
        var t = this.GetRoleMap();
        if (!e) return t;
        var r, o, n = new Map(t);
        for ([r, o] of this.qOf) o?.IsVisibleInFormation() && n.set(r, o);
        return n
    }
    GetRoleRobotMap() {
        return this.Cco
    }
    GetCommonRoleRobotMap() {
        return this.kOf
    }
    GetRoleFormationRobotMap() {
        return this.qOf
    }
    GetBattleTeamFirstRoleId() {
        return ModelManager_1.ModelManager.SceneTeamModel.GetCurrentTeamItem?.GetConfigId
    }
    rVi(e) {
        e.sort(this.GOf)
    }
    GetRoleDataById(e, t = !0) {
        let r = void 0;
        return t ? (RoleUtils_1.RoleUtils.IsTrialRole(e) ? r = this.GetRoleRobotData(e) : !(r = this.dco.get(
                e)) && this.IsMainRole(e) && (t = this.GetNewMainRoleId(e), r = this.dco.get(t)), r) :
            new RoleOnlineInstanceData_1.RoleOnlineInstanceData(e)
    }
    GetRoleDataByTrialRoleId(e) {
        let t = void 0;
        var r;
        return RoleUtils_1.RoleUtils.IsTrialRole(e) && (r = RoleUtils_1.RoleUtils.GetTrailRoleRealRoleId(e), t =
            (t = !(t = this.dco.get(r)) && this.IsMainRole(r) ? this.GetCurSelectMainRoleInstance() : t) ||
            this.GetRoleRobotData(e)), t
    }
    GetNewMainRoleId(e) {
        return this.fco.get(e)
    }
    GetRoleRobotData(e) {
        let t = this.Cco.get(e);
        return t || ((RoleUtils_1.RoleUtils.IsSpecialTrialRole(e) ? (t = new RoleSpecialRobotData_1
                .RoleSpecialRobotData(e), this.qOf) : (t = new RoleRobotData_1.RoleRobotData(e), this
                .kOf))
            .set(e, t), this.Cco.set(e, t)), t
    }
    HasAnyTrialRole() {
        for (const e of this.GetRoleSystemRoleList())
            if (RoleUtils_1.RoleUtils.IsTrialRole(e)) return !0;
        return !1
    }
    GetRoleInstanceById(e) {
        return this.dco.get(e)
    }
    GetRoleName(e, t = void 0) {
        var r = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(e);
        return r ? r.GetName(t) : (r = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(e),
            MultiTextLang_1.configMultiTextLang.GetLocalTextNew(r.Name))
    }
    Lco(e, t, r) {
        let o = 0;
        ModelManager_1.ModelManager.WeaponModel.AutoAddExpItemEx(e, t, r);
        for (const n of t) o += n.SelectedCount * r(n);
        return o
    }
    GetExpItemInInventory() {
        var e = [];
        for (const r of ModelManager_1.ModelManager.RoleModel.GetRoleCostExpList()) {
            var t = {
                IncId: 0,
                ItemId: r.Id,
                Count: ModelManager_1.ModelManager.InventoryModel.GetCommonItemCount(r.Id),
                SelectedCount: 0
            };
            e.push(t)
        }
        return e
    }
    GetSelectLevelUpItemNeedMoney(e) {
        var e = this.GetRoleInstanceById(e)
            .GetLevelData()
            .GetLevelUpNeedExp(),
            t = this.GetExpItemInInventory(),
            e = this.Lco(e, t, e => this.GetRoleExpItemExp(e.ItemId));
        return this.GetMoneyToLevelUp(e)
    }
    GetMoneyToLevelUp(e) {
        var t = CommonParamById_1.configCommonParamById.GetIntConfig("ExpConversionCount");
        return Math.ceil(e * t / 1e3)
    }
    GetHasEnoughMoneyLevelUp(e) {
        e = this.GetSelectLevelUpItemNeedMoney(e);
        return !(ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerMoney(ItemDefines_1.EItemId.Gold) < e)
    }
    GetSelectHasEnoughItemToLevelUp(e) {
        e = (this.GetRoleInstanceById(e)
                ?.GetLevelData())
            ?.GetLevelUpNeedExp();
        let t = 0;
        for (const o of this.GetRoleCostExpList()) {
            var r = ModelManager_1.ModelManager.InventoryModel.GetCommonItemCount(o.Id);
            t += this.GetRoleExpItemExp(o.Id) * r
        }
        return t >= e
    }
    GetRoleBreachState(e) {
        e = this.GetRoleInstanceById(e)
            .GetLevelData(), e = e.GetBreachConfig(e.GetBreachLevel() + 1);
        if (!e) return 3;
        if (!ControllerHolder_1.ControllerHolder.LevelGeneralController.CheckCondition(e.ConditionId.toString(),
                void 0, !0)) return 4;
        for (const t of e.BreachConsume)
            if (t[0] === ItemDefines_1.EItemId.Gold) {
                if (ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerMoney(ItemDefines_1.EItemId.Gold) < t[
                        1]) return 1
            } else if (ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(t[0]) < t[1]) return 0;
        return 2
    }
    GetRoleNeedBreakUp(e) {
        e = this.GetRoleInstanceById(e);
        return !!e && e.GetLevelData()
            .GetRoleNeedBreakUp()
    }
    GetRoleCostExpList() {
        var e = [],
            t = ConfigManager_1.ConfigManager.RoleConfig.GetRoleExpItemList();
        if (t)
            for (const o of t) {
                var r = ConfigManager_1.ConfigManager.ItemConfig.GetConfig(o.Id);
                r && e.push(r)
            }
        return e
    }
    GetRoleExpItemExp(e) {
        return ConfigManager_1.ConfigManager.RoleConfig.GetRoleExpItemExp(e)
    }
    GetAllRoleList() {
        return Array.from(this.dco.values())
    }
    GetRoleIdList() {
        var e = Array.from(this.dco.keys()),
            t = (this.rVi(e), []);
        for (const r of e) 1 === this.dco.get(r)
            .GetRoleConfig()
            .RoleType && t.push(r);
        return t
    }
    GetOfficialRoleList() {
        var e = [];
        for (const t of this.dco.values()) 1 !== t.GetRoleConfig()
            .RoleType || t.IsTrialRole() || e.push(t);
        return e
    }
    GetRoleTabList() {
        var t = ConfigManager_1.ConfigManager.DynamicTabConfig.GetViewTabList("RoleRootView"),
            r = t.length,
            o = [];
        for (let e = 0; e < r; e++) {
            var n = t[e];
            ModelManager_1.ModelManager.FunctionModel.IsOpen(n.FunctionId) && o.push(n)
        }
        return o
    }
    GetNormalRoleTabList() {
        return this.GetRoleTabList()
            .filter(e => "RoleAttributeTabView" === e.ChildViewName || "RoleWeaponTabView" === e
                .ChildViewName || "RolePhantomTabView" === e.ChildViewName || "RoleSkillTabView" === e
                .ChildViewName || "RoleResonanceTabNewView" === e.ChildViewName || "RoleFavorTabView" === e
                .ChildViewName)
    }
    GetTrialRoleTabList() {
        return this.GetRoleTabList()
            .filter(e => "RoleAttributeTabView" === e.ChildViewName || "RoleWeaponTabView" === e
                .ChildViewName || "RolePhantomTabView" === e.ChildViewName || "RoleSkillTabView" === e
                .ChildViewName || "RoleResonanceTabNewView" === e.ChildViewName)
    }
    GetSpecialTrialRoleTabList() {
        return this.GetRoleTabList()
            .filter(e => "RoleAttributeTabView" === e.ChildViewName || "RoleWeaponTabView" === e
                .ChildViewName || "RolePhantomTabView" === e.ChildViewName || "RoleSkillTabView" === e
                .ChildViewName || "RoleResonanceTabNewView" === e.ChildViewName)
    }
    GetPreviewRoleTabList() {
        return this.GetRoleTabList()
            .filter(e => "RolePreviewAttributeTabView" === e.ChildViewName || "RoleSkillTabView" === e
                .ChildViewName || "RoleResonanceTabNewView" === e.ChildViewName)
    }
    GetRoleTabListByUiParam(e) {
        switch (e) {
            case 1:
            case 3:
                return this.GetNormalRoleTabList();
            case 0:
                return this.GetTrialRoleTabList();
            case 4:
                return this.GetSpecialTrialRoleTabList();
            case 2:
                return this.GetPreviewRoleTabList();
            default:
                return this.GetNormalRoleTabList()
        }
    }
    RedDotRoleSelectionListCondition() {
        var e = ModelManager_1.ModelManager.NewFlagModel.GetNewFlagSet(LocalStorageDefine_1
            .ELocalStoragePlayerKey.RoleDataItem);
        if (void 0 !== e)
            for (const t of this.GetAllRoleList())
                if (e.has(t.GetDataId())) return !0;
        return !1
    }
    RedDotRoleSystemRoleListCondition(e) {
        let t = !1;
        var r = ModelManager_1.ModelManager.EditFormationModel.GetCurrentFormationData?.GetRoleIdList;
        return (t = r ? r.includes(e) : t) ? !!this.RedDotResonanceTabCondition(e) || !!ModelManager_1
            .ModelManager.VisionRecommendModel.CheckVisionOneKeyEquipRedDot(e) : this
            .RedDotResonanceTabCondition(e)
    }
    RedDotAttributeTabLevelUpCondition(e) {
        var t = this.GetRoleDataById(e);
        return !(!t || t.IsTrialRole() || t.GetLevelData()
            .GetRoleIsMaxLevel() || !this.GetSelectHasEnoughItemToLevelUp(e) || !this
            .GetHasEnoughMoneyLevelUp(e))
    }
    RedDotAttributeTabBreakUpCondition(e) {
        e = this.GetRoleDataById(e);
        return !!e && !e.IsTrialRole() && !!e.GetLevelData()
            .GetRoleNeedBreakUp() && this.Rco(e)
    }
    RedDotFavorItemActiveCondition(e) {
        e = this.GetRoleDataById(e);
        return !e.IsTrialRole() && e.GetFavorData()
            .IsExistCanUnlockFavorItem()
    }
    Rco(e) {
        return e.GetLevelData()
            .IsEnoughBreachConsume()
    }
    RedDotResonanceTabCondition(e) {
        e = ModelManager_1.ModelManager.RoleModel.GetRoleInstanceById(e);
        if (void 0 === e) return !1;
        var t = this.GetRoleResonanceGroupIndex(e),
            e = e.GetRoleConfig()
            .ResonanceId,
            e = ResonantChainByGroupId_1.configResonantChainByGroupId.GetConfigList(e);
        if (t < 0 || t >= e.length) return !1;
        for (const r of e[t].ActivateConsume)
            if (ModelManager_1.ModelManager.InventoryModel.GetCommonItemCount(r[0]) < r[1]) return !1;
        return !0
    }
    RedDotCondition() {
        return this.RedDotResonanceCondition() || this.RedDotRoleSkinCondition() || this
            .RedDotRoleOrnamentCondition()
    }
    RedDotResonanceCondition() {
        for (const e of this.GetAllRoleList())
            if (this.RedDotResonanceTabCondition(e.GetDataId())) return !0;
        return !1
    }
    RedDotRoleSkinCondition() {
        for (const e of this.GetAllRoleList())
            if (ModelManager_1.ModelManager.RoleSkinModel.HasRoleSkinRedDotByRoleId(e.GetDataId())) return !0;
        return !1
    }
    RedDotResonanceTabHoleCondition(e, t) {
        e = ModelManager_1.ModelManager.RoleModel.GetRoleInstanceById(e);
        if (!e) return !1;
        if (t - this.GetRoleResonanceGroupIndex(e) != 1) return !1;
        e = this.GetRoleResonanceConfigList(e)[t - 1];
        let r = !0;
        return e.ActivateConsume.forEach((e, t) => {
            ModelManager_1.ModelManager.InventoryModel.GetCommonItemCount(t) < e && (r = !1)
        }), r
    }
    GetRoleResonanceState(e, t) {
        e = e.GetResonanceData()
            .GetResonantChainGroupIndex();
        return t <= e ? 2 : t - 1 === e ? 1 : 0
    }
    GetRoleResonanceGroupIndex(e) {
        return e.GetResonanceData()
            .GetResonantChainGroupIndex()
    }
    GetRoleResonanceConfigList(e) {
        e = e.GetDataId(), e = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(e)
            .ResonantChainGroupId;
        return ConfigManager_1.ConfigManager.RoleResonanceConfig.GetRoleResonanceList(e)
    }
    get RoleSkillResponseData() {
        return this.yco || (this.yco = new RoleSkillResponseData_1.RoleSkillResponseData), this.yco
    }
    GetCurRoleSkillViewDataLocal(e, t) {
        e = this.GetRoleDataById(e)
            .GetSkillData()
            .GetSkillLevel(t);
        return this.GetRoleSkillEffect(t, e)
    }
    GetNextRoleSkillViewDataLocal(e, t) {
        var e = this.GetRoleDataById(e)
            .GetSkillData()
            .GetSkillLevel(t),
            r = ConfigManager_1.ConfigManager.RoleSkillConfig.GetSkillConfigById(t)
            .MaxSkillLevel;
        return this.GetRoleSkillEffect(t, e < r ? e + 1 : r)
    }
    GetRoleSkillEffect(e, t) {
        var r = new RoleDefine_1.SkillEffect,
            e = ConfigCommon_1.ConfigCommon.ToList(ConfigManager_1.ConfigManager.RoleSkillConfig
                .GetAllRoleSkillDescConfigByGroupId(e)),
            o = (e.sort((e, t) => e.Order - t.Order), []);
        for (const i of e) {
            var n = new RoleDefine_1.OneSkillEffect;
            n.Id = i.Id, n.Desc = [];
            for (const a of i.SkillDetailNum) a.ArrayString.length <= 0 || t > a.ArrayString.length || n.Desc
                .push(a.ArrayString[t - 1]);
            o.push(n)
        }
        return r.Level = t, r.EffectDescList = o, r
    }
    UpdateRoleSkillViewData(e, t, r) {
        this.RoleSkillResponseData.UpdateRoleSkillViewResponse(e, t, r)
    }
    UpdateRoleSkillNodeData(e, t) {
        e = ModelManager_1.ModelManager.RoleModel.GetRoleInstanceById(e);
        if (e) {
            e = e.GetSkillData();
            if (e) {
                var r = t.length,
                    o = new Map;
                for (let e = 0; e < r; e++) {
                    var n = t[e],
                        i = n.qHn,
                        n = new SkillNodeDataInfo_1.SkillNodeDataInfo(i, n.WHn, n.r5n);
                    o.set(i, n)
                }
                e.SetSkillNodeStateData(o)
            }
        }
    }
    GetUpgradeSkillIdIfUpgraded(e, t) {
        return this.GetRoleDataById(t)
            .GetSkillData()
            .GetSkillIdAfterUpgrade(e)
    }
    UpdateRoleFavorData(t) {
        var r = t.length;
        for (let e = 0; e < r; e++) this.UpdateRoleFavorDataSingle(t[e])
    }
    UpdateRoleFavorCondition(e) {
        for (var [t, r] of e) ModelManager_1.ModelManager.RoleFavorConditionModel.UpdateRoleFavorCondition(t, r)
    }
    UpdateRoleFavorDataSingle(e) {
        var t, r, o, n, i = e.Q6n,
            a = ModelManager_1.ModelManager.RoleModel.GetRoleInstanceById(i);
        a && (a = a.GetFavorData()) && (t = e.F6n, r = e.U8n, o = e.KPs, n = e.QPs, e = e.XPs, a.SetFavorLevel(
                t), a.SetFavorExp(r), a.UpdateRoleFavorData(0, o), a.UpdateRoleFavorData(2, n), a
            .UpdateRoleFavorData(4, e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .UpdateRoleFavorData, i))
    }
    UpdateRoleFavorNewCanUnLockId(e) {
        var t = e.Q6n,
            t = ModelManager_1.ModelManager.RoleModel.GetRoleInstanceById(t);
        t && t.GetFavorData()
            .UpdateCanUnlockId(e.H9n, e.eUs)
    }
    UpdateRoleFavorLevelAndExp(e) {
        var t = e.Q6n,
            t = ModelManager_1.ModelManager.RoleModel.GetRoleInstanceById(t)
            .GetFavorData();
        t.SetFavorLevel(e.F6n), t.SetFavorExp(e.U8n)
    }
    UpdateRoleSkinInfo(e, t) {
        var r = ModelManager_1.ModelManager.RoleModel.GetRoleInstanceById(e);
        void 0 === r ? Log_1.Log.CheckError() && Log_1.Log.Error("Role", 58, "UpdateRoleSkinInfo 无效roleId", [
            "roleId", e
        ]) : r.SetRoleSkinId(t)
    }
    UpdateRoleBackgroundMusicEnabled(e, t) {
        var r = ModelManager_1.ModelManager.RoleModel.GetRoleInstanceById(e);
        void 0 === r ? Log_1.Log.CheckError() && Log_1.Log.Error("Role", 43,
            "UpdateRoleBackgroundMusicEnabled 无效roleId", ["roleId", e]) : r.SetBackgroundMusicEnabled(t)
    }
    GetRoleBackgroundMusicEnabled(e) {
        e = ModelManager_1.ModelManager.RoleModel.GetRoleInstanceById(e);
        return void 0 === e || e.GetBackgroundMusicEnabled()
    }
    GetRoleSystemRoleList(e = !1) {
        if (ModelManager_1.ModelManager.DangoAbyssModel.CheckIfInSmallWorldInstance()) return this
            .GetRoleIdList();
        if (ModelManager_1.ModelManager.GameModeModel.IsMulti) return this.GetRoleIdList();
        var t = [];
        for (const a of ModelManager_1.ModelManager.SceneTeamModel.GetTeamItems()) {
            var r = a.GetConfigId,
                o = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(r);
            o && o.IsTrialRole() && t.push(r)
        }
        var n = ModelManager_1.ModelManager.SceneTeamModel.GetTeamLength();
        if (ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance() && 0 < t.length && t
            .length === n) return t;
        if (0 < t.length) {
            const i = Array.from(this.dco.keys());
            for (const l of t) i.push(l);
            return e && this.cog(i), this.rVi(i), i
        }
        const i = this.GetRoleIdList();
        return e && (this.cog(i), this.rVi(i)), i
    }
    cog(e) {
        for (const r of this.qOf.values()) {
            var t;
            r.IsVisibleInRoleSystem() && (t = r.GetDataId(), 0 <= e.indexOf(t) || e.push(t))
        }
    }
    GetRoleListHighestLevel() {
        let e = -1;
        for (var [, t] of this.dco) {
            t = t.GetLevelData()
                .GetLevel();
            e = t > e ? t : e
        }
        for (var [, r] of this.Cco) ModelManager_1.ModelManager.SceneTeamModel.GetTeamItem(r.GetDataId(), {
            ParamType: 0
        }) && (r = r.GetLevelData()
            .GetLevel(), e = r > e ? r : e);
        return e
    }
    UpdateCanChangeRoleIdList(e) {
        this.Ico = this.Ico.concat(e)
    }
    GetCanChangeRoleIdList() {
        return this.Ico
    }
    IsMainRole(e) {
        return this.Tco()
            .has(e)
    }
    IsLightMainRole(e) {
        return this.U9l()
            .has(e)
    }
    Tco() {
        return 0 === this.gco.size && this.Uco(), this.gco
    }
    U9l() {
        return 0 === this.P9l.size && this.D9l(), this.P9l
    }
    Uco() {
        var t = ConfigManager_1.ConfigManager.RoleConfig.GetAllMainRoleConfig(),
            r = t.length;
        for (let e = 0; e < r; e++) {
            var o = t[e];
            this.gco.add(o.Id)
        }
    }
    D9l() {
        for (const e of CommonParamById_1.configCommonParamById.GetIntArrayConfig("LightMainRoleIdList")) this
            .P9l.add(e)
    }
    GetCurSelectMainRoleId() {
        for (const e of this.Tco()
                .values())
            if (this.dco.get(e)) return e
    }
    GetCurSelectMainRoleInstance() {
        for (const t of this.Tco()
                .values()) {
            var e = this.dco.get(t);
            if (e) return e
        }
    }
    GetCorrectMainRoleConfig(e) {
        if (this.IsMainRole(e)) {
            var t = ConfigManager_1.ConfigManager.RoleConfig.GetMainRoleById(e),
                r = ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender(),
                o = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(e);
            if (t.Gender !== r)
                for (const n of ConfigManager_1.ConfigManager.RoleConfig.GetMainRoleByGender(r))
                    if (ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(n.Id)
                        .ElementId === o.ElementId) return n;
            return t
        }
    }
    IsHasRole(e) {
        var t;
        return this.IsMainRole(e) ? (t = this.GetCurSelectMainRoleId(), ConfigManager_1.ConfigManager.RoleConfig
            .GetRoleConfig(e)
            ?.ElementId === ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(t)
            .ElementId) : void 0 !== ModelManager_1.ModelManager.RoleModel.GetRoleDataById(e)
    }
    GetRoleLevelUpExp(e, t) {
        e = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(e), e = ConfigManager_1.ConfigManager
            .RoleConfig.GetRoleLevelConsume(e.LevelConsumeId, t);
        return e ? e.ExpCount : 1
    }
    CalculateExpBackItem(e) {
        var t = ConfigManager_1.ConfigManager.RoleConfig.GetRoleExpItemList(),
            r = t.length;
        let o = e;
        var n = new Map;
        for (let e = r - 1; 0 <= e; e--) {
            var i = t[e].BasicExp,
                a = Math.floor(o / i);
            o %= i, 0 < a && n.set(t[e].Id, a)
        }
        return n
    }
    GetBaseAttributeById(e, t) {
        var e = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(e),
            r = BasePropertyById_1.configBasePropertyById.GetConfig(e.PropertyId);
        switch (t) {
            case EAttributeId.Proto_Atk:
                return r.Atk;
            case EAttributeId.Proto_Def:
                return r.Def;
            case EAttributeId.l5n:
                return r.LifeMax
        }
        return 0
    }
    GetAttributeRadioByLevel(e, t, r) {
        var o = RolePropertyGrowthByLevelAndBreachLevel_1.configRolePropertyGrowthByLevelAndBreachLevel
            .GetConfig(t, r);
        switch (e) {
            case EAttributeId.Proto_Atk:
                return o.AtkRatio;
            case EAttributeId.Proto_Def:
                return o.DefRatio;
            case EAttributeId.l5n:
                return o.LifeMaxRatio
        }
        return 0
    }
    GetAttributeByLevel(e, t, r, o) {
        e = this.GetBaseAttributeById(e, t) * this.GetAttributeRadioByLevel(t, r, o) * RoleDefine_1.MUL_RATIO;
        return Math.floor(e)
    }
    GetAddAttrLevelUp(e, t, r, o, n, i) {
        t = this.GetAttributeByLevel(e, i, t, r);
        return this.GetAttributeByLevel(e, i, o, n) - t
    }
    GetRoleSkillTreeNodeLevel(e, t) {
        if (t <= 0) return 0;
        t = ConfigManager_1.ConfigManager.RoleSkillConfig.GetSkillTreeNode(t);
        if (!t) return 0;
        let r = this.GetRoleInstanceById(e);
        return r = r || this.GetRoleDataById(e), this.GetRoleSkillTreeNodeLevelByConfig(r, t)
    }
    GetRoleSkillTreeNodeLevelByConfig(e, t) {
        return e.GetSkillData()
            .GetSkillNodeLevel(t)
    }
    GetRoleSkillTreeNodeState(t, r) {
        if (!(r <= 0)) {
            r = ConfigManager_1.ConfigManager.RoleSkillConfig.GetSkillTreeNode(r);
            if (r) {
                let e = this.GetRoleInstanceById(t);
                return (e = e || this.GetRoleDataById(t))
                    .GetSkillData()
                    .GetSkillTreeNodeState(r, t)
            }
        }
    }
    GetRoleSkillTreeNodeConsumeSatisfied(e, t) {
        e = this.GetRoleInstanceById(e);
        return !!e && e.GetSkillData()
            .IsSkillTreeNodeConsumeSatisfied(t)
    }
    GetSkillAttributeNameByOneSkillEffect(e) {
        return ConfigManager_1.ConfigManager.RoleSkillConfig.GetRoleSkillDescriptionConfigById(e.Id)
            .AttributeName
    }
    GetSkillAttributeDescriptionByOneSkillEffect(t) {
        var e = ConfigManager_1.ConfigManager.RoleSkillConfig.GetRoleSkillDescriptionConfigById(t.Id);
        let r = "";
        if (e.Description) r = StringUtils_1.StringUtils.Format(MultiTextLang_1.configMultiTextLang
            .GetLocalTextNew(e.Description), ...t.Desc);
        else {
            var o = new StringBuilder_1.StringBuilder,
                n = t.Desc.length;
            for (let e = 0; e < n; ++e) o.Append(t.Desc[e]);
            r = o.ToString()
        }
        return r
    }
    GetResonantItemRoleMap() {
        if (!this.vco) {
            var e;
            this.vco = new Map;
            for (const r of ConfigManager_1.ConfigManager.RoleConfig.GetRoleList()) r.ResonantChainGroupId <=
                0 || (e = ConfigManager_1.ConfigManager.RoleResonanceConfig.GetRoleResonanceList(r
                    .ResonantChainGroupId)) && e.forEach(e => {
                    for (const t of e.ActivateConsume) {
                        let e = this.vco.get(t[0]);
                        (e = e || new Array)
                        .includes(r.Id) || e.push(r.Id), this.vco.set(t[0], e)
                    }
                })
        }
        return this.vco
    }
    GetResonantItemRoleId(e) {
        return ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfig(e)
            ?.ShowTypes.includes(30) && (e = this.GetResonantItemRoleMap()
                .get(e)) && 0 < e.length ? e : void 0
    }
    CheckRoleResonantIfMax(e) {
        e = this.GetRoleInstanceById(e);
        return !!e && (this.GetRoleResonanceGroupIndex(e) ?? 0) >= ConfigManager_1.ConfigManager
            .RoleResonanceConfig.GetResonanceMaxLevel()
    }
    GetRoleLeftResonantCount(e) {
        var e = this.GetRoleInstanceById(e);
        return e ? (e = this.GetRoleResonanceGroupIndex(e) ?? 0, ConfigManager_1.ConfigManager
            .RoleResonanceConfig.GetResonanceMaxLevel() - e) : 0
    }
    GetRoleLeftResonantCountWithInventoryItem(e) {
        var t, e = this.GetRoleInstanceById(e);
        if (!e) return 0;
        let r = 0;
        for ([t] of e.GetRoleConfig()
            .SpilloverItem) r += ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(t);
        e = this.GetRoleResonanceGroupIndex(e) ?? 0;
        return ConfigManager_1.ConfigManager.RoleResonanceConfig.GetResonanceMaxLevel() - e - r
    }
    GetResonantItemConvertItemResult(e) {
        e = ModelManager_1.ModelManager.RoleModel.GetResonantItemRoleId(e);
        if (void 0 === e || 0 === e.length) return [];
        var t = [],
            r = e[0],
            o = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(r);
        if (void 0 !== o)
            for (const [e, a] of o.SpiloverCompensate) {
                var n = [{
                    IncId: 0,
                    ItemId: e
                }, a];
                t.push(n)
            } else
                for (const [e, l] of this.GetRoleInstanceById(r)
                    .GetQualityConfig()
                    .SpiloverCompensate) {
                    var i = [{
                        IncId: 0,
                        ItemId: e
                    }, l];
                    t.push(i)
                }
        return t
    }
    InUltraSkill() {
        return this.zyn
    }
    GetRoleTagByRoleInfo(e) {
        var t;
        return this.ClientCheckRoleIsUpgradeLightMainRole(e.Id) ? (t = CommonParamById_1.configCommonParamById
            .GetIntArrayConfig("MainRoleReplaceTagList"), Array.from(t)) : e.Tag
    }
    ClientCheckRoleIsUpgradeLightMainRole(e) {
        return !!this.IsLightMainRole(e) && (e = CommonParamById_1.configCommonParamById.GetIntConfig(
                "MainRoleTagReplaceCondition"), ControllerHolder_1.ControllerHolder.LevelGeneralController
            .CheckCondition(e.toString(), void 0, !1))
    }
    GetAllConfigRoleDataList() {
        var t = [],
            r = new Set;
        for (const a of ConfigManager_1.ConfigManager.RoleConfig.GetRoleList() ?? [])
            if (1 === a.RoleType && !r.has(a.Id)) {
                r.add(a.Id);
                var o = a.Id;
                let e = this.dco.get(o);
                var n = !!e,
                    i = 0 === RoleDevUtils_1.RoleDevUtils.GetRoleTypeTagByRoleId(o);
                !n && this.IsMainRole(o) || i || ModelManager_1.ModelManager.HandBookModel
                    .GetRoleCanShowInHandBook(o) && (e = e || new RoleInstance_1.RoleInstance(o), t.push(e))
            } return this.SortRoleDataList(t), t
    }
    GetAllConfigRoleIdList() {
        var e, t, r, o = [],
            n = new Set;
        for (const i of ConfigManager_1.ConfigManager.RoleConfig.GetRoleList() ?? []) 1 !== i.RoleType || n.has(
                i.Id) || (n.add(i.Id), e = i.Id, t = !!this.dco.get(e), r = 0 === RoleDevUtils_1.RoleDevUtils
                .GetRoleTypeTagByRoleId(e), !t && this.IsMainRole(e)) || r || ModelManager_1.ModelManager
            .HandBookModel.GetRoleCanShowInHandBook(e) && o.push(e);
        return this.xWd(o), o
    }
    SortRoleDataList(e) {
        e.sort((e, t) => this.HPd(e, t))
    }
    xWd(e) {
        e.sort((e, t) => {
            e = this.GetRoleDataByIdOrCreateDefault(e), t = this.GetRoleDataByIdOrCreateDefault(t);
            return e && t ? this.HPd(e, t) : 0
        })
    }
    HPd(e, t) {
        var r = this.XRt(e, t);
        return 0 !== r || 0 !== (r = this.oRt(e, t)) ? r : this.KDt(e, t)
    }
    XRt(t, r) {
        let o = -1,
            n = -1;
        var i = ModelManager_1.ModelManager.SceneTeamModel.GetTeamItems();
        for (let e = 0; e < i.length; e++) {
            var a = i[e];
            t.GetDataId() === a.GetConfigId && (o = e), r.GetDataId() === a.GetConfigId && (n = e)
        }
        var e = void 0 !== i[o],
            l = void 0 !== i[n];
        return e || l ? e != l ? (l ? 1 : 0) - (e ? 1 : 0) : o - n : 0
    }
    oRt(e, t) {
        e = e.GetLevelData(), t = t.GetLevelData();
        return e.GetLevel() !== t.GetLevel() ? t.GetLevel() - e.GetLevel() : e.GetBreachLevel() !== t
            .GetBreachLevel() ? t.GetBreachLevel() - e.GetBreachLevel() : 0
    }
    KDt(e, t) {
        e = e.GetRoleConfig()
            .QualityId, t = t.GetRoleConfig()
            .QualityId;
        return e !== t ? t - e : 0
    }
    GetRoleDataByIdOrCreateDefault(t) {
        if (ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(t)) {
            let e = this.dco.get(t);
            return e = e || new RoleInstance_1.RoleInstance(t)
        }
    }
    IsRoleOwned(e) {
        return this.dco.has(e)
    }
    SetRoleBranch(e, t) {
        this.c9f.set(e, t)
    }
    IsRoleHasBranch(e) {
        return 0 !== e && (e = this.GetRoleBranchIdList(e)) && 2 === e.length
    }
    IsInHideSkillBranchInstSubTypeList(e) {
        return (CommonParamById_1.configCommonParamById.GetIntArrayConfig("HideSkillBranchInstSubTypeList") ??
            [])
            .includes(e)
    }
    GetRoleBranchIdList(e) {
        return ConfigManager_1.ConfigManager.RoleConfig.GetRoleBranchIds(e)
    }
    GetRoleCurrentBranchId(e) {
        if (!this.IsRoleHasBranch(e)) return 0;
        let t = this.c9f.get(e);
        return t = t || this.GetRoleDefaultBranchId(e)
    }
    GetRoleOppositeBranchId(e) {
        var t = this.GetRoleCurrentBranchIndex(e);
        return this.GetRoleBranchIdByIndex(e, 0 === t ? 1 : 0)
    }
    GetRoleBranchIdByIndex(e, t) {
        return this.GetRoleBranchIdList(e)[t]
    }
    GetRoleDefaultBranchId(e) {
        return ConfigManager_1.ConfigManager.RoleConfig.GetRoleDefaultBranch(e)
    }
    GetRoleCurrentBranchIndex(e) {
        var t = this.GetRoleBranchIdList(e);
        const r = this.GetRoleCurrentBranchId(e);
        return t.findIndex(e => r === e)
    }
    GetRoleDefaultBranchIndex(e) {
        var t = this.GetRoleBranchIdList(e);
        const r = this.GetRoleDefaultBranchId(e);
        return t.findIndex(e => r === e)
    }
    CheckCanSwitchRoleBranch(e = !1) {
        return !RoleController_1.RoleController.CheckCharacterInBattleTag(!0) || (e && ControllerHolder_1
            .ControllerHolder.ScrollingTipsController.ShowTipsById("ForbiddenActionInFight"), !1)
    }
    IsSkillNodeHasBranch(e) {
        e = this.GetSkillNodeBranchIdList(e);
        return e && 2 === e.length
    }
    GetSkillNodeCurrentBranchId(e, t) {
        e = this.GetRoleCurrentBranchIndex(e);
        return ConfigManager_1.ConfigManager.RoleConfig.GetSkillNodeBranchIds(t)[e]
    }
    GetSkillNodeBranchIdList(e) {
        return ConfigManager_1.ConfigManager.RoleConfig.GetSkillNodeBranchIds(e)
    }
    GetRoleBranchIndexById(e, t) {
        return this.GetRoleBranchIdList(e)
            .findIndex(e => t === e)
    }
    StartGamePlayRoleEdit(e) {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Role", 95, "[玩法技能分支] 开始玩法编队", ["gamePlayType", e]), this
            .VjC = e
    }
    ClearGamePlayRoleEdit(e) {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Role", 95, "[玩法技能分支] 结束玩法编队", ["gamePlayType", e]);
        var t = this.nBC.get(e);
        t && t.clear(), this.VjC === e && (this.VjC = "Normal")
    }
    SetRoleSkillBranchGamePlayCache(t, r, o) {
        if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Role", 95, "[玩法技能分支] 设置角色技能分支缓存", ["roleId", t], [
                "branchId", r
            ], ["gamePlayType", o]), 0 !== r && 0 !== t) {
            let e = this.nBC.get(o);
            e || (e = new Map, this.nBC.set(o, e)), e.set(t, r)
        }
    }
    GetRoleSkillBranchIdInCurrentGamePlay(e) {
        return this.GetRoleSkillBranchIdInGamePlay(e, this.VjC)
    }
    GetRoleSkillBranchIdInGamePlay(e, t) {
        var r;
        return 0 < e && this.IsRoleHasBranch(e) ? (r = this.nBC.get(t)
            ?.get(e)) ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Role", 95, "[玩法技能分支] 获取角色技能分支，使用缓存技能分支",
            ["roleId", e], ["branchId", r], ["gamePlayType", t]), r) : (Log_1.Log.CheckDebug() && Log_1.Log
            .Debug("Role", 95, "[玩法技能分支] 获取角色技能分支，使用默认技能分支", ["roleId", e], ["gamePlayType", t]), this
            .GetRoleCurrentBranchId(e)) : 0
    }
    GetRoleSkillBranchIndexInCurrentGamePlay(e) {
        return this.GetRoleSkillBranchIndexInGamePlay(e, this.VjC)
    }
    GetRoleSkillBranchIndexInGamePlay(e, t) {
        const r = this.GetRoleSkillBranchIdInGamePlay(e, t);
        return 0 === r ? -1 : this.GetRoleBranchIdList(e)
            .findIndex(e => r === e)
    }
    StartRecordRoleSkillBranchChangeRequest() {
        this.aip = !0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Role", 95, "[玩法技能分支] 开始记录角色技能分支修改请求")
    }
    AddRoleSkillBranchChangeRequestRecord(e) {
        this.aip && (this.sip.add(e), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Role", 95,
            "[玩法技能分支] 添加角色技能分支修改请求记录", ["roleId", e])
    }
    StopRecordRoleSkillBranchChangeRequest() {
        var e = Array.from(this.sip);
        return this.sip.clear(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Role", 95,
            "[玩法技能分支] 停止记录角色技能分支修改请求", ["requestList", e]), e
    }
    RedDotRoleOrnamentCondition() {
        return ModelManager_1.ModelManager.RoleOrnamentModel.CheckNewlyAcquiredOrnamentInMainView()
    }
}
exports.RoleModel = RoleModel;
//# sourceMappingURL=RoleModel.js.map
