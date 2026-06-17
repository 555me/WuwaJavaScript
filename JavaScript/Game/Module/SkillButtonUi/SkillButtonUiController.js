"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SkillButtonUiController = void 0;
const Info_1 = require("../../../Core/Common/Info"),
    Log_1 = require("../../../Core/Common/Log"),
    Stats_1 = require("../../../Core/Common/Stats"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiControllerBase_1 = require("../../Ui/Base/UiControllerBase"),
    InputDistributeController_1 = require("../../Ui/InputDistribute/InputDistributeController"),
    InputMappingsDefine_1 = require("../../Ui/InputDistribute/InputMappingsDefine");
class SkillButtonUiController extends UiControllerBase_1.UiControllerBase {
    static OnInit() {
        return !0
    }
    static OnClear() {
        return this.iYc.clear(), !0
    }
    static OnAddEvents() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeRole, this.xie), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.OnUpdateSceneTeam, this.kpe), EventSystem_1.EventSystem
            .Add(EventDefine_1.EEventName.ShowTypeChange, this.lEa), EventSystem_1.EventSystem.Add(EventDefine_1
                .EEventName.RemoveEntity, this.zpe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .OnMultiSkillIdChanged, this.Uyo), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .OnMultiSkillEnable, this.Ayo), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .OnChangeSelectedExploreId, this.OJe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .CharSkillCountChanged, this.Pyo), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .CharSkillRemainCdChanged, this.xyo), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .OnAimStateChanged, this.Pet), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .BattleUiFollowerAimStateChanged, this.Pet), EventSystem_1.EventSystem.Add(EventDefine_1
                .EEventName.OnActionKeyChanged, this.Dut), EventSystem_1.EventSystem.Add(EventDefine_1
                .EEventName.BattleInputEnableChanged, this.Kaa), EventSystem_1.EventSystem.Add(EventDefine_1
                .EEventName.BattleInputVisibleChanged, this.$aa), EventSystem_1.EventSystem.Add(EventDefine_1
                .EEventName.BattleUiFollowerAimStateChanged, this.HRn), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.OnPlayerFollowerPossessed, this.Wzm), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.OnPlayerFollowerUnPossessed, this.Qzm), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.OnEnterVehicle, this.M6l), EventSystem_1.EventSystem.Add(EventDefine_1
                .EEventName.OnLeaveVehicle, this.E6l), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .OpenView, this.FQe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CloseView, this
                .$Ge), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.GuideLimitActionInput, this.Qbm),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.BattleUiMotorcycleStateChanged, this.zXf),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.InputControllerChange, this.XBo),
            InputDistributeController_1.InputDistributeController.BindAction(InputMappingsDefine_1
                .actionMappings.组合主键, this.RZe), InputDistributeController_1.InputDistributeController
            .BindActionIgnoreLimit(InputMappingsDefine_1.actionMappings.通用交互, this.qah)
    }
    static OnRemoveEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeRole, this.xie), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.OnUpdateSceneTeam, this.kpe), EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.ShowTypeChange, this.lEa), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.RemoveEntity, this.zpe), EventSystem_1.EventSystem.Remove(EventDefine_1
                .EEventName.OnMultiSkillIdChanged, this.Uyo), EventSystem_1.EventSystem.Remove(EventDefine_1
                .EEventName.OnMultiSkillEnable, this.Ayo), EventSystem_1.EventSystem.Remove(EventDefine_1
                .EEventName.OnChangeSelectedExploreId, this.OJe), EventSystem_1.EventSystem.Remove(EventDefine_1
                .EEventName.CharSkillCountChanged, this.Pyo), EventSystem_1.EventSystem.Remove(EventDefine_1
                .EEventName.CharSkillRemainCdChanged, this.xyo), EventSystem_1.EventSystem.Remove(EventDefine_1
                .EEventName.OnAimStateChanged, this.Pet), EventSystem_1.EventSystem.Remove(EventDefine_1
                .EEventName.BattleUiFollowerAimStateChanged, this.Pet), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.OnActionKeyChanged, this.Dut), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.BattleInputEnableChanged, this.Kaa), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.BattleInputVisibleChanged, this.$aa), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.BattleUiFollowerAimStateChanged, this.HRn), EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.OnPlayerFollowerPossessed, this.Wzm), EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.OnPlayerFollowerUnPossessed, this.Qzm), EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.OnEnterVehicle, this.M6l), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.OnLeaveVehicle, this.E6l), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.OpenView, this.FQe), EventSystem_1.EventSystem.Remove(EventDefine_1
                .EEventName.CloseView, this.$Ge), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                .GuideLimitActionInput, this.Qbm), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                .BattleUiMotorcycleStateChanged, this.zXf), EventSystem_1.EventSystem.Remove(EventDefine_1
                .EEventName.InputControllerChange, this.XBo), InputDistributeController_1
            .InputDistributeController.UnBindAction(InputMappingsDefine_1.actionMappings.组合主键, this.RZe),
            InputDistributeController_1.InputDistributeController.UnBindActionIgnoreLimit(InputMappingsDefine_1
                .actionMappings.通用交互, this.qah)
    }
    static wyo(e, t = 5) {
        var n = 2 === Info_1.Info.OperationType;
        ModelManager_1.ModelManager.SkillButtonUiModel.RefreshSkillButtonData(e, n, t)
    }
    static GetRoleId(e) {
        var e = e.GetComponent(0);
        return e ? (e = e.GetRoleId(), ConfigManager_1.ConfigManager.RoleConfig.GetBaseRoleId(e)) : 0
    }
    static AddEventInterface(e) {
        e && this.iYc.add(e)
    }
    static RemoveEventInterface(e) {
        e && this.iYc.delete(e)
    }
    static JXf(e, t) {
        e === InputMappingsDefine_1.actionMappings.组合主键 && (ModelManager_1.ModelManager.BattleUiModel
            .MotorcycleData?.IsDriving ? this.xqf(t) : this.Otf(t))
    }
    static Otf(e) {
        this.ZXf = 0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17,
                "[SkillButtonUiController] PressCombineButton", ["isPress", e]), ModelManager_1.ModelManager
            .SkillButtonUiModel.GetGamepadDataByType(0)
            ?.SetIsPressCombineButton(e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .BattleUiPressCombineButtonChanged, e)
    }
    static xqf(e) {
        this.ZXf = 1, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17,
                "[SkillButtonUiController] PressMusicCombineButton", ["isPress", e]), ModelManager_1
            .ModelManager.SkillButtonUiModel.GetGamepadDataByType(1)
            ?.SetIsPressCombineButton(e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .BattleUiPressMotorcycleCombineButtonChanged, e)
    }
    static PlayExtraEffect(e, t, n = 0) {
        var i = ModelManager_1.ModelManager.SkillButtonUiModel.SkillButtonFormationData
            ?.GetSkillButtonTypeFormationData(e);
        i && (i.ExtraEffect = t, i.ExtraEffectDuration = n, EventSystem_1.EventSystem.Emit(EventDefine_1
            .EEventName.OnSkillButtonExtraEffectRefresh, e))
    }
}
exports.SkillButtonUiController = SkillButtonUiController, (_a = SkillButtonUiController)
    .kQe = Stats_1.Stat.Create("[ChangeRole]SkillButtonUiController"), SkillButtonUiController.iYc = new Set,
    SkillButtonUiController.ZXf = 0, SkillButtonUiController.Uyo = (e, t, n) => {
        ModelManager_1.ModelManager.SkillButtonUiModel.ExecuteMultiSkillIdChanged(e, t, n)
    }, SkillButtonUiController.Ayo = (e, t, n) => {
        ModelManager_1.ModelManager.SkillButtonUiModel.ExecuteMultiSkillEnable(e, t, n)
    }, SkillButtonUiController.xie = (e, t) => {
        SkillButtonUiController.kQe.Start(), SkillButtonUiController.wyo(e, 1), SkillButtonUiController.kQe.Stop()
    }, SkillButtonUiController.kpe = () => {
        ModelManager_1.ModelManager.SkillButtonUiModel.CheckAndRemoveInvalidEntityData(), ModelManager_1.ModelManager
            .SkillButtonUiModel.CreateAllSkillButtonEntityData()
    }, SkillButtonUiController.lEa = () => {
        ModelManager_1.ModelManager.SkillButtonUiModel.RefreshSkillButtonIndexOnOperationTypeChanged();
        var e = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity;
        e && SkillButtonUiController.wyo(e)
    }, SkillButtonUiController.zpe = (e, t) => {
        ModelManager_1.ModelManager.SkillButtonUiModel.OnRemoveEntity(t)
    }, SkillButtonUiController.OJe = () => {
        var e = ModelManager_1.ModelManager.RouletteModel.CurrentExploreSkillId;
        5 !== ConfigManager_1.ConfigManager.RouletteConfig.GetExploreConfigById(e)
            ?.SkillType && ModelManager_1.ModelManager.SkillButtonUiModel.RefreshSkillButtonExplorePhantomSkillId(7);
        for (const t of _a.iYc) t.EquipExplorePhantomSkill?.()
    }, SkillButtonUiController.Pyo = e => {
        ModelManager_1.ModelManager.SkillButtonUiModel.OnSkillCdChanged(e);
        for (const t of _a.iYc) t.SkillCountChanged?.(e)
    }, SkillButtonUiController.xyo = e => {
        ModelManager_1.ModelManager.SkillButtonUiModel.OnSkillCdChanged(e);
        for (const t of _a.iYc) t.SkillRemainCdChanged?.(e)
    }, SkillButtonUiController.Pet = () => {
        ModelManager_1.ModelManager.SkillButtonUiModel.OnAimStateChanged()
    }, SkillButtonUiController.Dut = e => {
        ModelManager_1.ModelManager.SkillButtonUiModel.OnActionKeyChanged(e)
    }, SkillButtonUiController.Kaa = (e, t) => {
        ModelManager_1.ModelManager.SkillButtonUiModel.OnInputEnableChanged(e, t)
    }, SkillButtonUiController.HRn = e => {
        ModelManager_1.ModelManager.SkillButtonUiModel.SkillButtonFormationData?.RefreshOnFollowerAimStateChange(e)
    }, SkillButtonUiController.$aa = (e, t) => {
        ModelManager_1.ModelManager.SkillButtonUiModel.OnInputVisibleChanged(e, t)
    }, SkillButtonUiController.Wzm = e => {
        ModelManager_1.ModelManager.SkillButtonUiModel.CreateSkillButtonFollowerEntityData(e)
    }, SkillButtonUiController.Qzm = () => {
        ModelManager_1.ModelManager.SkillButtonUiModel.ClearSkillButtonFollowerEntityData()
    }, SkillButtonUiController.M6l = e => {
        e.IsRolePassenger(!0) && (e = ModelManager_1.ModelManager.CreatureModel.GetEntityById(e.VehicleEntity?.Id ?? 0))
            ?.Valid && ModelManager_1.ModelManager.SkillButtonUiModel.CreateSkillButtonVehicleEntityData(e)
    }, SkillButtonUiController.E6l = e => {
        e.IsRolePassenger(!0) && ModelManager_1.ModelManager.SkillButtonUiModel.ClearSkillButtonVehicleEntityData()
    }, SkillButtonUiController.FQe = e => {
        if ("MenuView" === e)
            for (const t of ModelManager_1.ModelManager.SkillButtonUiModel.GamepadDataMap.values()) t
                .AddChangeKeyReason(0)
    }, SkillButtonUiController.$Ge = e => {
        if ("MenuView" === e)
            for (const t of ModelManager_1.ModelManager.SkillButtonUiModel.GamepadDataMap.values()) t
                .RemoveChangeKeyReason(0), t.RefreshSwitchInteractOpen()
    }, SkillButtonUiController.Qbm = (e, t) => {
        _a.JXf(e, t)
    }, SkillButtonUiController.zXf = e => {
        ModelManager_1.ModelManager.InputDistributeModel.IsActionInPress(InputMappingsDefine_1.actionMappings.组合主键) && (
            1 === _a.ZXf ? (_a.xqf(!1), _a.Otf(!0)) : 0 === _a.ZXf && (_a.Otf(!1), _a.xqf(!0)))
    }, SkillButtonUiController.XBo = (e, t) => {
        ModelManager_1.ModelManager.SkillButtonUiModel.OnInputControllerChange(e, t)
    }, SkillButtonUiController.RZe = (e, t) => {
        _a.JXf(e, 0 === t)
    }, SkillButtonUiController.qah = (e, t) => {
        t = 0 === t;
        ModelManager_1.ModelManager.SkillButtonUiModel.GamepadData?.SwitchInteractData.InputInteractButton(t)
    };
//# sourceMappingURL=SkillButtonUiController.js.map
