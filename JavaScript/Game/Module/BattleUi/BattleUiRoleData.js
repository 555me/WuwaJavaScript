"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BattleUiRoleData = void 0;
const UE = require("ue");
RoleBattleViewInfoById_1 = require("../../../Core/Define/ConfigQuery/RoleBattleViewInfoById");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
ConfigManager_1 = require("../../Manager/ConfigManager");
var EAttributeId = Protocol_1.Aki.Protocol.Vks;
const Log_1 = require("../../../Core/Common/Log");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
BattleUiSpecialRoleDataAiMiSi_1 = require("./SpecialRoleData/BattleUiSpecialRoleDataAiMiSi");
BattleUiSpecialRoleDataFuLuoLuo_1 = require("./SpecialRoleData/BattleUiSpecialRoleDataFuLuoLuo");
BattleUiSpecialRoleDataLuoSeLa_1 = require("./SpecialRoleData/BattleUiSpecialRoleDataLuoSeLa");
BattleUiSpecialRoleDataLuPa_1 = require("./SpecialRoleData/BattleUiSpecialRoleDataLuPa");
BattleUiSpecialRoleDataQingXiao_1 = require("./SpecialRoleData/BattleUiSpecialRoleDataQingXiao");
BattleUiSpecialRoleDataSuoMing_1 = require("./SpecialRoleData/BattleUiSpecialRoleDataSuoMing");
BattleUiSpecialRoleDataXinYueHu_1 = require("./SpecialRoleData/BattleUiSpecialRoleDataXinYueHu");
specialRoleDataClassMap = new Map([[1207, BattleUiSpecialRoleDataLuPa_1.BattleUiSpecialRoleDataLuPa], [1608, BattleUiSpecialRoleDataFuLuoLuo_1.BattleUiSpecialRoleDataFuLuoLuo], [1210, BattleUiSpecialRoleDataAiMiSi_1.BattleUiSpecialRoleDataAiMiSi], [1109, BattleUiSpecialRoleDataLuoSeLa_1.BattleUiSpecialRoleDataLuoSeLa], [1413, BattleUiSpecialRoleDataQingXiao_1.BattleUiSpecialRoleDataQingXiao], [1312, BattleUiSpecialRoleDataSuoMing_1.BattleUiSpecialRoleDataSuoMing], [1311, BattleUiSpecialRoleDataXinYueHu_1.BattleUiSpecialRoleDataXinYueHu]]);
class BattleUiRoleData
{
    constructor()
    {
        this.IsCurEntity = !1;
        this.EntityHandle = void 0;
        this.AttributeComponent = void 0;
        this.GameplayTagComponent = void 0;
        this.RoleElementComponent = void 0;
        this.BuffComponent = void 0;
        this.ShieldComponent = void 0;
        this.CombatValComponent = void 0;
        this.RoleQteComponent = void 0;
        this.CreatureDataComponent = void 0;
        this.BaseDeathComponent = void 0;
        this.ActorComp = void 0;
        this.ElementType = void 0;
        this.ElementConfig = void 0;
        this.ElementColor = void 0;
        this.ElementLinearColor = void 0;
        this.UltimateSkillColor = void 0;
        this.CreatureDataId = 0;
        this.CreatureRoleId = 0;
        this.CreatureSkinId = void 0;
        this.RoleConfig = void 0;
        this.RoleBattleViewInfo = void 0;
        this.HeadIconEnergyBarConfig = void 0;
        this.QteCdTagId = 0;
        this.boa = void 0;
        this.SpecialStateMap = new Map;
        this.MorphShowSpecialEnergyBar = !0;
        this.OnlyBattleInput = !1;
        this.HasEnergyTag = !1;
        this.CheckEnergyTag = !1;
        this.i$e = [];
        this.oUg = void 0;
        this.o$e = (t, i, e) =>
        {
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.BattleUiElementEnergyChanged; this.EntityHandle.Id)
        };
        this.Trc = (t, i, e) =>
        {
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.BattleUiEnergyChanged; this.EntityHandle.Id)
        };
        this.r$e = (t, i) =>
        {
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.BattleUiElementHideTagChanged; this.EntityHandle.Id, t, i)
        };
        this.n$e = (t, i) =>
        {
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.BattleUiDeadTagChanged; this.EntityHandle.Id, t, i)
        };
        this.s$e = (t, i) =>
        {
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.BattleUiQteEnableTagChanged; this.EntityHandle.Id, t, i)
        };
        this.a$e = (t, i) =>
        {
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.BattleUiQteCdTagChanged; this.EntityHandle.Id, t, i)
        };
        this.h$e = (t, i) =>
        {
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.BattleUiUseQteTagChanged; this.EntityHandle.Id, t, i)
        };
        this.l$e = (t, i) =>
        {
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.BattleUiConcertoEnableTagChanged; this.EntityHandle.Id, t, i)
        };
        this.wGa = (t, i) =>
        {
            i && ControllerHolder_1.ControllerHolder.HudUnitController.TryCreateHud(0)
        };
        this.NQ_ = (t, i) =>
        {
            i && ControllerHolder_1.ControllerHolder.HudUnitController.TryCreateHud(6)
        };
        this.vJ1 = (t, i) =>
        {
            t = BattleUiRoleData.SpecialStateTagMap.get(t);
            void 0 !== t && (this.SpecialStateMap.set(t, i); this.IsCurEntity) && ModelManager_1.ModelManager.BattleUiModel.RefreshRoleSpecialState(t)
        };
        this._$e = (t, i) =>
        {
            this.IsCurEntity && t !== i && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnAimStateChanged)
        };
        this.u$e = t =>
        {
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.BattleUiShieldChanged; this.EntityHandle.Id)
        };
        this.DdS = (t, i) =>
        {
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.BattleUiVirtualHpChanged; this.EntityHandle.Id, t, i)
        };
        this.qoa = () =>
        {
            this.Goa()
        };
        this.hXe = (t, i, e) =>
        {
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.BattleUiHealthChanged; this.EntityHandle.Id)
        };
        this.m2 = (t, i, e) =>
        {
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.BattleUiLevelChanged; this.EntityHandle.Id)
        }
    }
    Init(t, i)
    {
        this.EntityHandle = t;
        this.IsCurEntity = i;
        this.AttributeComponent = t.Entity.GetComponent(191);
        this.GameplayTagComponent = t.Entity.GetComponent(229);
        this.RoleElementComponent = t.Entity.GetComponent(104);
        this.BuffComponent = t.Entity.GetComponent(193);
        this.ShieldComponent = t.Entity.GetComponent(84);
        this.CombatValComponent = t.Entity.GetComponent(395);
        this.RoleQteComponent = t.Entity.GetComponent(111);
        this.CreatureDataComponent = t.Entity.GetComponent(0);
        this.BaseDeathComponent = t.Entity.GetComponent(17);
        this.ActorComp = t.Entity.GetComponent(3);
        this.ElementType = this.AttributeComponent.GetCurrentValue(EAttributeId.Proto_ElementPropertyType);
        this.ElementConfig = ConfigManager_1.ConfigManager.ElementInfoConfig.GetElementInfo(this.ElementType);
        this.ElementColor = UE.Color.FromHex(this.ElementConfig.ElementColor);
        this.ElementLinearColor = new UE.LinearColor(this.ElementColor);
        this.UltimateSkillColor = UE.Color.FromHex(this.ElementConfig.UltimateSkillColor);
        this.CreatureRoleId = this.CreatureDataComponent?.GetRoleId() ?? 0;
        this.CreatureDataId = this.CreatureDataComponent?.GetCreatureDataId() ?? 0;
        this.CreatureSkinId = this.CreatureDataComponent?.GetSkinId();
        this.RoleConfig = this.CreatureDataComponent?.GetRoleConfig();
        this.RoleConfig && (2 === this.RoleConfig.RoleType && (this.RoleBattleViewInfo = RoleBattleViewInfoById_1.configRoleBattleViewInfoById.GetConfig(this.RoleConfig.Id)); this.HeadIconEnergyBarConfig = ModelManager_1.ModelManager.BattleUiModel?.GetHeadIconEnergyBarConfig(this.RoleConfig.Id); i = specialRoleDataClassMap.get(this.RoleConfig.Id)) && (this.oUg = new i; this.oUg.Init(this));
        this.c$e()
    }
    OnChangeRole(t)
    {
        this.IsCurEntity = t;
        this.oUg?.OnChangeRole(t)
    }
    Clear()
    {
        this.m$e();
        this.oUg && (this.oUg.Clear(); this.oUg = void 0);
        this.IsCurEntity && (this.SpecialStateMap.clear(), ModelManager_1.ModelManager.BattleUiModel?.RefreshAllRoleSpecialState());
        this.AttributeComponent = void 0;
        this.GameplayTagComponent = void 0;
        this.RoleElementComponent = void 0;
        this.BuffComponent = void 0;
        this.ShieldComponent = void 0;
        this.CombatValComponent = void 0;
        this.RoleQteComponent = void 0;
        this.CreatureDataComponent = void 0;
        this.BaseDeathComponent = void 0;
        this.ActorComp = void 0;
        this.ElementType = void 0;
        this.ElementConfig = void 0;
        this.ElementColor = void 0;
        this.ElementLinearColor = void 0;
        this.UltimateSkillColor = void 0;
        this.CreatureDataId = 0;
        this.CreatureRoleId = 0;
        this.RoleConfig = void 0;
        this.RoleBattleViewInfo = void 0;
        this.HeadIconEnergyBarConfig = void 0;
        this.QteCdTagId = 0;
        this.CheckEnergyTag = !1;
        this.HasEnergyTag = !1
    }
    c$e()
    {
        for (const i of BattleUiRoleData.HideElementTagList) this.ListenForTagSignificantChanged(i; this.r$e);
        this.ListenForTagSignificantChanged(1008164187; this.n$e);
        this.ListenForTagSignificantChanged(166024319; this.s$e);
        this.ListenForTagSignificantChanged(2014048239; this.s$e);
        this.ListenForTagSignificantChanged(1674960297; this.h$e);
        this.ListenForTagSignificantChanged(-426018619; this.l$e);
        this.ListenForTagSignificantChanged(-640833006; this.wGa, !0);
        this.ListenForTagSignificantChanged(913890514; this.NQ_, !0);
        for (const e of BattleUiRoleData.SpecialStateTagMap.keys()) this.ListenForTagSignificantChanged(e; this.vJ1, !0);
        EventSystem_1.EventSystem.AddWithTarget(this.EntityHandle.Entity, EventDefine_1.EEventName.CharOnDirectionStateChanged; this._$e), EventSystem_1.EventSystem.AddWithTarget(this.EntityHandle.Entity, EventDefine_1.EEventName.CharShieldChange; this.u$e);
        this.CombatValComponent.AddCombatValListener(Protocol_1.Aki.Protocol.nVy.Proto_CVT_VirtualHp; this.DdS);
        this.Goa(), EventSystem_1.EventSystem.AddWithTarget(this.EntityHandle.Entity, EventDefine_1.EEventName.CharQteTagRowNameChanged; this.qoa);
        var t = this.AttributeComponent;
        t.AddListener(EAttributeId.Proto_Life; this.hXe), t.AddListener(EAttributeId.l5n; this.hXe), t.AddListener(EAttributeId.Proto_Lv; this.m2), t.AddListener(EAttributeId.Proto_ElementEnergy; this.o$e), t.AddListener(EAttributeId.Proto_ElementEnergyMax; this.o$e), t.AddListener(EAttributeId.qQS; this.Trc), t.AddListener(EAttributeId.Proto_EnergyMax; this.Trc)
    }
    m$e()
    {
        for (const i of this.i$e) i?.EndTask();
        var t;
        this.i$e.length = 0;
        this.boa && (this.boa.EndTask(); this.boa = void 0);
        this.EntityHandle?.Valid ? (EventSystem_1.EventSystem.RemoveWithTarget(this.EntityHandle.Entity, EventDefine_1.EEventName.CharOnDirectionStateChanged; this._$e), EventSystem_1.EventSystem.RemoveWithTarget(this.EntityHandle.Entity, EventDefine_1.EEventName.CharShieldChange; this.u$e); this.CombatValComponent && this.CombatValComponent.RemoveCombatValListener(Protocol_1.Aki.Protocol.nVy.Proto_CVT_VirtualHp; this.DdS), EventSystem_1.EventSystem.RemoveWithTarget(this.EntityHandle.Entity, EventDefine_1.EEventName.CharQteTagRowNameChanged; this.qoa), (t = this.AttributeComponent).RemoveListener(EAttributeId.Proto_Life; this.hXe), t.RemoveListener(EAttributeId.l5n; this.hXe), t.RemoveListener(EAttributeId.Proto_Lv; this.m2), t.RemoveListener(EAttributeId.Proto_ElementEnergy; this.o$e), t.RemoveListener(EAttributeId.Proto_ElementEnergyMax; this.o$e)) : Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 17, "BattelUi清理RoleData时，Entity不合法")
    }
    ListenForTagSignificantChanged(t, i; e = !1)
    {
        e && this.GameplayTagComponent?.HasTag(t) && i(t, !0);
        e = this.GameplayTagComponent.ListenForTagAddOrRemove(t, i);
        e && this.i$e.push(e)
    }
    Goa()
    {
        var t = this.RoleQteComponent?.GetQteTagData()?.NoTag.TagId ?? 0;
        t !== this.QteCdTagId && (this.boa && (this.boa.EndTask(); this.boa = void 0); this.QteCdTagId = t; this.QteCdTagId) && (this.boa = this.GameplayTagComponent.ListenForTagAddOrRemove(t; this.a$e))
    }
    GetTopButtonVisible()
    {
        return !this.RoleBattleViewInfo || this.RoleBattleViewInfo.TopButtonVisible
    }
    GetElementAttributePercent()
    {
        var t, i;
        return !this.RoleElementComponent || (t = this.RoleElementComponent.RoleElementEnergy, (i = this.RoleElementComponent.RoleElementEnergyMax) <= 0) ? 0 : t / i
    }
    IsPhantom()
    {
        return 2 === this.RoleConfig?.RoleType
    }
    CanUseUltraSkill()
    {
        var t, i;
        return this.CheckEnergyTag ? this.HasEnergyTag : !!(t = this.AttributeComponent) && (i = t.GetCurrentValue(EAttributeId.qQS); t.GetCurrentValue(EAttributeId.Proto_EnergyMax) <= i)
    }
    SetHasEnergyTag(t)
    {
        this.HasEnergyTag !== t && (this.HasEnergyTag = t, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.BattleUiEnergyChanged; this.EntityHandle.Id))
    }
}(exports.BattleUiRoleData = BattleUiRoleData).HideElementTagList = [-1623647531, 666997186, -1987078323, -1751370752, 1522720219, 33752370];
BattleUiRoleData.SpecialStateTagMap = new Map([[-1254507003, 0], [342806233, 2], [-1602588323, 1], [-1785184580, 3], [-1976301727, 4], [-106828648, 5], [-1046853507, 6], [-1382663732, 7]]);
//# sourceMappingURL=BattleUiRoleData.js.map
