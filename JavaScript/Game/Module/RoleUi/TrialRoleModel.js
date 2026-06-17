"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TrialRoleModel = void 0;
const Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    ModelBase_1 = require("../../../Core/Framework/ModelBase"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    LocalStorage_1 = require("../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../Common/LocalStorageDefine"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    PhantomUtil_1 = require("../Phantom/PhantomUtil"),
    RoleSpecialRobotData_1 = require("./RoleData/RoleSpecialRobotData"),
    RoleUtils_1 = require("./RoleUtils"),
    TrialRoleGroupData_1 = require("./TrialRoleGroupData");
class TrialRoleModel extends ModelBase_1.ModelBase {
    constructor() {
        super(...arguments), this.mNf = [], this.fNf = new Map, this.gNf = new Map, this.CNf = new Map, this
            ._Cg = new Set, this.o5t = "TrialRoleOperateForbidState"
    }
    AddTrialRoles(e) {
        for (const r of e) this.AddTrialRole(r)
    }
    AddTrialRole(e) {
        var r, t = e.TrialRoleId;
        RoleUtils_1.RoleUtils.IsSpecialTrialRole(t) && (r = ConfigManager_1.ConfigManager.TrialRoleConfig
            ?.GetTrialRoleGroupId(t), this.fNf.get(r) || ((r = new TrialRoleGroupData_1.TrialRoleGroupData(
                    t))
                .SetIsUnlocked(e.IsUnlocked), this.mNf.push(r), this.fNf.set(r.TrialRoleGroupId, r), t = r
                .TrialRoleType, this.gNf.get(t) || this.gNf.set(t, []), this.gNf.get(t)
                .push(r)))
    }
    GetDataListByType(e) {
        return this.gNf.get(e) ?? []
    }
    GetDataByGroupId(e) {
        return this.fNf.get(e)
    }
    GetCurUseTrialRole(e) {
        return this.CNf.get(e)
    }
    SetCurUseTrialRole(e, r) {
        var t;
        RoleUtils_1.RoleUtils.IsTrialRole(e) && (t = ConfigManager_1.ConfigManager.TrialRoleConfig
            ?.GetTrialRoleGroupId(e)) && (this.SetCurUseTrialRoleByGroupId(t), r) && (t = RoleUtils_1
            .RoleUtils.GetTrialRoleType(e), this.GetCurUseTrialRole(t)
            .SetActivatedRoleAttr(r.bws, r.Bws))
    }
    SetCurUseTrialRoleByGroupId(e) {
        var r, t, e = this.fNf.get(e);
        e && (r = e.TrialRoleType, (t = this.CNf.get(r))
            ?.TrialRoleData?.SetIsVisibleInFormation(!1), t?.TrialRoleData?.SetIsVisibleInRoleSystem(!1),
            this.CNf.set(r, e), e.TrialRoleData.SetIsVisibleInFormation(!0), e.TrialRoleData
            .SetIsVisibleInRoleSystem(!0), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .OnCurTrialRoleGroupChanged, t?.TrialRoleGroupId, e.TrialRoleGroupId))
    }
    SetGroupTrialRoleId(e, r) {
        var t, o, i, a = ConfigManager_1.ConfigManager.TrialRoleConfig?.GetTrialRoleGroupId(e);
        a && (t = this.fNf.get(a)) && (t.IsLocked() && this.SaveTrialRoleUnlockRedDotById(t.TrialRoleGroupId, !
                0), o = t.TrialRoleId, t.SetActivatedTrialRoleId(e), t.SetIsUnlocked(!0), i = this
            .GetCurUseTrialRole(t.TrialRoleType) === t, t.SetIsVisibleInFormation(i), t
            .SetIsVisibleInRoleSystem(i), r && t.SetActivatedRoleAttr(r.bws, r.Bws), (ModelManager_1
                .ModelManager.EditFormationModel.GetCurrentFormationData?.GetRoleIdList ?? [])
            .includes(e) && (i = ConfigManager_1.ConfigManager.TrialRoleConfig?.GetTrialRoleConfig(o), r =
                ConfigManager_1.ConfigManager.TrialRoleConfig?.GetTrialRoleConfig(e), i) && r && r.Level > i
            .Level && this._Cg.add(a), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .OnGroupTrialRoleChanged, o, e, t.TrialRoleGroupId))
    }
    SaveTrialRoleUnlockRedDotById(e, r) {
        let t = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
            .TrialRoleGroupUnlock);
        (t = t || new Map)
        .get(e) !== r && (t.set(e, r), LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1
            .ELocalStoragePlayerKey.TrialRoleGroupUnlock, t), EventSystem_1.EventSystem.Emit(
            EventDefine_1.EEventName.OnGroupTrialRoleRedDotUpdate))
    }
    GetTrialRoleUnlockRedDotById(e) {
        var r = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
            .TrialRoleGroupUnlock);
        return !!r && (r.get(e) ?? !1)
    }
    GetUpgradeRedDotById(e) {
        e = this.GetDataByGroupId(e);
        return !!e && e.CanUpgrade()
    }
    CheckCanOperateTrialRole() {
        var e = ControllerHolder_1.ControllerHolder.ScrollingTipsController;
        if (!ModelManager_1.ModelManager.FunctionModel.IsOpen(10007)) return !1;
        if (ModelManager_1.ModelManager.FunctionModel.IsLockByBehaviorTree(10007)) return e.ShowTipsById(this
            .o5t), !1;
        if (!ModelManager_1.ModelManager.RoleModel.CanUseSpecialTrialRole()) return e.ShowTipsById(this.o5t), !
        1;
        if (ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.CheckInstanceShieldView(
                "EditFormationView")) return e.ShowTipsById(this.o5t), !1;
        var r = ModelManager_1.ModelManager.SceneTeamModel;
        if (r.IsPhantomTeam) return e.ShowTipsById(this.o5t), !1;
        var t = r.GetCurrentEntity;
        if (!t?.Valid) return !1;
        var o = ModelManager_1.ModelManager.CreatureModel.GetPlayerId();
        if (2 === r.GetCurrentGroupLivingState(o)) return !1;
        o = t.Entity.GetComponent(221);
        if (!o?.Valid) return !1;
        var i = t.Entity.GetComponent(188);
        if (!i?.Valid) return !1;
        if (t.Entity.GetComponent(247)
            ?.IsOnVehicle) return e.ShowTipsById(this.o5t), !1;
        if (ControllerHolder_1.ControllerHolder.RoleController.IsInRoleTrial()) return e.ShowTipsById(this.o5t),
            ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode(
                "TrialRoleTeamLimit"), !1;
        if (o.HasTag(855966206)) return e.ShowTipsById(this.o5t), !1;
        if (o.HasTag(191377386)) return e.ShowTipsById(this.o5t), !1;
        if (o.HasTag(40422668)) return e.ShowTipsById(this.o5t), !1;
        if (o.HasTag(1996802261)) return e.ShowTipsById("ForbiddenActionInFight"), !1;
        if (o.HasTag(504239013)) return e.ShowTipsById(this.o5t), !1;
        if (o.HasTag(-1697149502)) return e.ShowTipsById(this.o5t), !1;
        if (o.HasTag(-2100129479)) {
            var o = PhantomUtil_1.PhantomUtil.GetSummonedEntity(t.Entity, Protocol_1.Aki.Protocol.Summon.x3s
                .Proto_ESummonTypeConcomitantVision);
            if (o && o.Entity.GetComponent(221)
                ?.HasTag(40422668)) return e.ShowTipsById(this.o5t), !1
        }
        return 0 < i.GetBuffTotalStackById(90003001) || (o = t.Entity.GetComponent(86)) && 0 < o
            .WalkOnWaterStage ? (e.ShowTipsById(this.o5t), !1) : 1 === r.CurrentGroupType
    }
    SetTrialRoleVisibility(e, r) {
        RoleUtils_1.RoleUtils.IsSpecialTrialRole(e) && (e = ModelManager_1.ModelManager.RoleModel
            .GetRoleDataById(e)) instanceof RoleSpecialRobotData_1.RoleSpecialRobotData && (e
            .SetIsVisibleInFormation(r), e.SetIsVisibleInRoleSystem(r))
    }
}
exports.TrialRoleModel = TrialRoleModel;
//# sourceMappingURL=TrialRoleModel.js.map
