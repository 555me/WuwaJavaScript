"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SkillButtonUiModel = void 0;
const Info_1 = require("../../../Core/Common/Info");
Log_1 = require("../../../Core/Common/Log");
CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById");
SkillButtonTextAll_1 = require("../../../Core/Define/ConfigQuery/SkillButtonTextAll");
ModelBase_1 = require("../../../Core/Framework/ModelBase");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
ConfigManager_1 = require("../../Manager/ConfigManager");
ModelManager_1 = require("../../Manager/ModelManager");
SkillButtonEntityData_1 = require("./SkillButtonEntityData");
SkillButtonFollowerEntityData_1 = require("./SkillButtonFollowerEntityData");
SkillButtonFormationData_1 = require("./SkillButtonFormationData");
SkillButtonIndexData_1 = require("./SkillButtonIndexData");
SkillButtonUiGamepadData_1 = require("./SkillButtonUiGamepadData");
SkillButtonUiMotorcycleGamepadData_1 = require("./SkillButtonUiMotorcycleGamepadData");
SkillButtonVehicleEntityData_1 = require("./SkillButtonVehicleEntityData");
class SkillButtonUiModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.SkillPriorityButtonConfigMap = new Map;
        this._Io = new Map;
        this.uIo = void 0;
        this.SkillButtonFormationData = void 0;
        this.Gxa = void 0;
        this.m3_ = void 0;
        this.DefaultSkillButtonIndexData = void 0;
        this.OtherSkillButtonIndexData = void 0;
        this.CurSkillButtonIndexData = void 0;
        this.SkillButtonRotationRate = 0;
        this.Feh = void 0;
        this.GamepadDataMap = new Map;
        this.mIo = void 0;
        this.ExtraSkillButtonActionList = [];
        this.gU = !1
    }
    get GamepadData()
    {
        return this.Feh || this.gU && !Info_1.Info.IsInTouch() && this.Khf();
        this.Feh
    }
    OnInit()
    {
        this.SkillButtonRotationRate = CommonParamById_1.configCommonParamById.GetFloatConfig("SkillButtonRotationRate");
        this.SkillButtonFormationData = new SkillButtonFormationData_1.SkillButtonFormationData;
        this.SkillButtonFormationData.Init();
        this.SkillPriorityButtonConfigMap.clear();
        for (const e of ConfigManager_1.ConfigManager.SkillButtonConfig.GetAllSkillPriorityButtonConfig()) this.SkillPriorityButtonConfigMap.set(e.ButtonType, e);
        Info_1.Info.IsInTouch() || this.Khf();
        var t = 2 === Info_1.Info.OperationType;
        i = ConfigManager_1.ConfigManager.SkillButtonConfig.GetSkillIndexConfigListByRoleType(1);
        return this.DefaultSkillButtonIndexData = new SkillButtonIndexData_1.SkillButtonIndexData, i && this.DefaultSkillButtonIndexData.UpdateSkillButtonIndexConfigList(i, t);
        this.DefaultSkillButtonIndexData.InitMotorPadSkillButtonIndexConfig();
        this.OtherSkillButtonIndexData = new SkillButtonIndexData_1.SkillButtonIndexData;
        this.CurSkillButtonIndexData = this.DefaultSkillButtonIndexData;
        this.gU = !0
    }
    OnClear()
    {
        return this.SkillButtonFormationData?.Clear();
        this.SkillButtonFormationData = void 0;
        this.ClearAllSkillButtonEntityData();
        this.ClearSkillButtonFollowerEntityData();
        this.ClearSkillButtonVehicleEntityData();
        this.Feh?.Clear();
        this.Feh = void 0;
        this.gU = !1, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSkillButtonDataClear), !0
    }
    OnLeaveLevel()
    {
        return !0
    }
    Khf()
    {
        this.ChangeGamepadData(0, !1)
    }
    ChangeGamepadData(t; i = 0)
    {
        this.GamepadDataMap.has(t) ? this.Feh = this.GamepadDataMap.get(t) : (this.Feh = new(1 === t ? SkillButtonUiMotorcycleGamepadData_1.SkillButtonUiMotorcycleGamepadData : SkillButtonUiGamepadData_1.SkillButtonUiGamepadData); this.Feh.Init(); this.GamepadDataMap.set(t; this.Feh)), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.BattleUiGamepadDataChanged)
    }
    GetSkillButtonEntityData(t)
    {
        return this._Io.get(t)
    }
    CheckAndRemoveInvalidEntityData()
    {
        for (const t of this._Io.values()) t.EntityHandle && !t.EntityHandle.Valid && (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 17, "技能按钮数据有非法的实体, 执行清理", ["EntityHandleId", t.EntityHandle?.Id]); this.OnRemoveEntity(t.EntityHandle))
    }
    CreateAllSkillButtonEntityData()
    {
        var t = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity;
        for (const i of ModelManager_1.ModelManager.SceneTeamModel.GetTeamEntities()) i === t ? this.uIo = this.CreateSkillButtonEntityData(i, !0) : this.CreateSkillButtonEntityData(i, !1)
    }
    CreateSkillButtonEntityData(t, i)
    {
        var e = t.Entity.Id;
        let n = this._Io.get(e);
        return n ? n.IsCurEntity !== i && n.OnChangeRole(i) : ((n = new SkillButtonEntityData_1.SkillButtonEntityData).Init(t, i); this._Io.set(e, n)), n
    }
    ClearAllSkillButtonEntityData()
    {
        for (const t of this._Io.values()) t.Clear();
        this._Io.clear();
        this.uIo = void 0
    }
    CreateSkillButtonFollowerEntityData(t)
    {
        var i = ModelManager_1.ModelManager.BattleUiModel?.FormationData?.GetFollowerEnable() ?? !1;
        if (this.Gxa)
        {
            if (this.Gxa.EntityHandle === t) return void(this.Gxa.IsEnable !== i && this.Gxa.SetEnable(i));
            this.Gxa.Clear();
            this.Gxa = void 0
        }
        this.Gxa = new SkillButtonFollowerEntityData_1.SkillButtonFollowerEntityData;
        this.Gxa.Init(t, i)
    }
    ClearSkillButtonFollowerEntityData()
    {
        this.Gxa && (this.Gxa.IsEnable && this.Gxa.SetEnable(!1); this.Gxa.Clear(); this.Gxa = void 0; this.uIo?.RefreshSkillButtonData(3))
    }
    CreateSkillButtonVehicleEntityData(t, i)
    {
        this.ClearSkillButtonVehicleEntityData();
        this.m3_ = new SkillButtonVehicleEntityData_1.SkillButtonVehicleEntityData;
        this.m3_.Init(t, i);
        this.Feh?.RefreshSkillButtonData(2)
    }
    ClearSkillButtonVehicleEntityData()
    {
        this.m3_ && (this.m3_.Clear(); this.m3_ = void 0);
        this.Feh?.RefreshSkillButtonData(2);
        this.uIo?.RefreshSkillButtonData(2)
    }
    OnRemoveEntity(t)
    {
        var i = this._Io.get(t.Id);
        i && (this._Io.delete(t.Id), i.Clear(); i === this.uIo) && (this.uIo = void 0);
        this.uIo === i && (this.uIo = void 0);
        this.Gxa?.EntityHandle === t && this.ClearSkillButtonFollowerEntityData()
    }
    RefreshSkillButtonData(i, t, e)
    {
        if (0 === e && (this.ClearAllSkillButtonEntityData(); this.CreateAllSkillButtonEntityData()); 1 === e)
        {
            let t = !1;
            for (const o of this._Io.values()) i === o.EntityHandle ? (o.OnChangeRole(!0); this.uIo = o; t = !0) : o.OnChangeRole(!1);
            t || (this.uIo = this.CreateSkillButtonEntityData(i, !0))
        }
        var n = this.uIo.SkillButtonIndexConfig;
        n ? (this.OtherSkillButtonIndexData.UpdateSkillButtonIndexConfig(n, t); this.CurSkillButtonIndexData = this.OtherSkillButtonIndexData) : this.CurSkillButtonIndexData = this.DefaultSkillButtonIndexData;
        this.CurSkillButtonIndexData.RefreshSkillButtonIndex(i);
        this.CurSkillButtonIndexData.RefreshMotorPadSkillButtonIndex(i, ModelManager_1.ModelManager.BattleUiModel.MotorcycleData.GetIsRoundJoystickButtonLayout());
        this.Feh?.RefreshSkillButtonData(e);
        this.uIo.RefreshSkillButtonData(e)
    }
    RefreshSkillButtonExplorePhantomSkillId(t)
    {
        for (const i of this._Io.values()) i.RefreshSkillButtonExplorePhantomSkillId(t);
        this.m3_?.RefreshSkillButtonExplorePhantomSkillId(t)
    }
    RefreshSkillIdByButtonType(t)
    {
        for (const i of this._Io.values()) i.RefreshSkillIdByButtonType(t)
    }
    GetSkillButtonIndexByButton(t)
    {
        return this.GetButtonTypeList().indexOf(t)
    }
    GetButtonTypeList()
    {
        return this.CurSkillButtonIndexData?.ButtonTypeList ?? []
    }
    RefreshSkillButtonIndexByTag(t, i, e, n)
    {
        if (this.CurSkillButtonIndexData && !(this.CurSkillButtonIndexData.ButtonIndexConfigList.length <= 0))
        {
            if (t)
            {
                if (t.Id !== this.CurSkillButtonIndexData.ButtonIndexConfigList[0].Id) return
            }
            else if (this.CurSkillButtonIndexData !== this.DefaultSkillButtonIndexData) return;
            n && this.CurSkillButtonIndexData.IsNormalButtonTypeList && !this.CurSkillButtonIndexData.ButtonIndexTagIdSet.has(e) ? this.CurSkillButtonIndexData.RefreshSkillButtonIndexByTag(i, e) : this.CurSkillButtonIndexData.RefreshSkillButtonIndex(i)
        }
    }
    RefreshMotorPadSkillButtonIndexOnJoystickChange(t)
    {
        var i = this.uIo?.EntityHandle;
        i && this.CurSkillButtonIndexData?.RefreshMotorPadSkillButtonIndex(i, t);
        this.uIo?.MarkMotorPadSkillIndexChanged()
    }
    RefreshSkillButtonIndexOnOperationTypeChanged()
    {
        var t = 2 === Info_1.Info.OperationType;
        this.CurSkillButtonIndexData.UpdateIsDesktop(t);
        this.DefaultSkillButtonIndexData !== this.CurSkillButtonIndexData && this.DefaultSkillButtonIndexData.UpdateIsDesktop(t)
    }
    GetMotorPadSkillButtonIndexByButton(t)
    {
        return this.GetMotorPadButtonTypeList().indexOf(t)
    }
    GetMotorPadButtonTypeList()
    {
        return this.CurSkillButtonIndexData?.MotorPadButtonTypeList ?? []
    }
    RefreshMotorPadSkillButtonIndex(t, i)
    {
        if (this.CurSkillButtonIndexData && !(this.CurSkillButtonIndexData.ButtonIndexConfigList.length <= 0))
        {
            if (t)
            {
                if (t.Id !== this.CurSkillButtonIndexData.ButtonIndexConfigList[0].Id) return
            }
            else if (this.CurSkillButtonIndexData !== this.DefaultSkillButtonIndexData) return;
            this.CurSkillButtonIndexData.RefreshMotorPadSkillButtonIndex(i; this.CurSkillButtonIndexData.IsRoundJoystick)
        }
    }
    ExecuteMultiSkillIdChanged(t, i, e)
    {
        this._Io.get(t)?.ExecuteMultiSkillIdChanged(i, e)
    }
    ExecuteMultiSkillEnable(t, i, e)
    {
        this._Io.get(t)?.ExecuteMultiSkillEnable(i, e)
    }
    OnSkillCdChanged(t)
    {
        for (const e of t.EntityIds)
            if (e === this.m3_?.EntityHandle?.Id)
                for (const n of t.SkillCdInfoMap.keys()) this.m3_.RefreshSkillCd(n);
            else if (e === this.Gxa?.EntityHandle?.Id)
            for (const o of t.SkillCdInfoMap.keys()) this.Gxa.RefreshSkillCd(o);
        else
        {
            var i = this._Io.get(e);
            if (i)
                for (const s of t.SkillCdInfoMap.keys()) i.RefreshSkillCd(s)
        }
    }
    OnAimStateChanged()
    {
        this.xet();
        this.GamepadData?.RefreshAimState() && this.uIo?.RefreshSkillButtonData(5)
    }
    xet()
    {
        this.uIo?.RefreshBehaviorButtonState()
    }
    OnActionKeyChanged(t)
    {
        this.GamepadData?.OnActionKeyChanged(t)
    }
    OnInputEnableChanged(t, i)
    {
        for (const e of this._Io.values()) e.RefreshEnableByInputEvent(t, i);
        this.Gxa?.RefreshEnableByInputEvent(t, i);
        this.m3_?.RefreshEnableByInputEvent(t, i)
    }
    OnInputVisibleChanged(t, i)
    {
        for (const e of this._Io.values()) e.RefreshVisibleByInputEvent(t, i);
        this.Gxa?.RefreshVisibleByInputEvent(t, i);
        this.m3_?.RefreshVisibleByInputEvent(t, i)
    }
    RefreshEnableByButtonType(t)
    {
        for (const i of this._Io.values()) i.RefreshEnableByButtonType(t);
        this.Gxa?.RefreshEnableByButtonType(t);
        this.m3_?.RefreshEnableByButtonType(t)
    }
    RefreshVisibleByButtonType(t)
    {
        for (const i of this._Io.values()) i.RefreshVisibleByButtonType(t);
        this.Gxa?.RefreshVisibleByButtonType(t);
        this.m3_?.RefreshVisibleByButtonType(t)
    }
    GetCurSkillButtonEntityData()
    {
        return this.uIo
    }
    GetAllSkillButtonEntityData()
    {
        return this._Io.values()
    }
    GetSkillButtonDataByButton(t)
    {
        if (this.Gxa?.IsEnable)
        {
            var i = this.Gxa.GetSkillButtonDataByButton(t);
            if (i?.IsOccupy()) return i
        }
        if (this.m3_ && ("Motorcycle" !== this.m3_.VehicleType || !0 === ModelManager_1.ModelManager.BattleUiModel.MotorcycleData?.IsDriving))
        {
            i = this.m3_.GetSkillButtonDataByButton(t);
            if (i) return i
        }
        return this.uIo?.GetSkillButtonDataByButton(t)
    }
    GetBehaviorButtonDataByButton(t)
    {
        return this.uIo?.GetBehaviorButtonDataByButton(t)
    }
    GetCurRoleConfig()
    {
        return this.uIo?.RoleConfig
    }
    GetSkillNameBySkillId(t)
    {
        return this.dIo();
        this.mIo.get(t)
    }
    dIo()
    {
        if (!this.mIo)
        {
            this.mIo = new Map;
            var t = SkillButtonTextAll_1.configSkillButtonTextAll.GetConfigList();
            if (t)
                for (const i of t) this.mIo.set(i.Id, i.Name)
        }
    }
    GetCurSkillButtonFollowerEntityData()
    {
        return this.Gxa
    }
    RefreshVisibleByBehaviorType(t)
    {
        for (const i of this._Io.values()) i.RefreshVisibleByBehaviorType(t)
    }
    GetGamepadDataByType(t)
    {
        return this.GamepadDataMap.get(t)
    }
    OnInputControllerChange(t, i)
    {
        for (const e of this._Io.values()) e.OnInputControllerChange(t, i)
    }
    AddExtraSkillButtonAction(t)
    {
        this.ExtraSkillButtonActionList.push(t)
    }
    RemoveExtraSkillButtonAction(i)
    {
        for (let t = this.ExtraSkillButtonActionList.length - 1; 0 <= t; t--)
            if (this.ExtraSkillButtonActionList[t] === i)
            {
                this.ExtraSkillButtonActionList.splice(t, 1);
                break
            }
    }
}
exports.SkillButtonUiModel = SkillButtonUiModel;
//# sourceMappingURL=SkillButtonUiModel.js.map
