"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SkillButtonEntityData = void 0;
const Info_1 = require("../../../Core/Common/Info");
TimerSystem_1 = require("../../../Core/Timer/TimerSystem");
GameplayTagUtils_1 = require("../../../Core/Utils/GameplayTagUtils");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
InputEnums_1 = require("../../Input/InputEnums");
ConfigManager_1 = require("../../Manager/ConfigManager");
ModelManager_1 = require("../../Manager/ModelManager");
CombatLog_1 = require("../../Utils/CombatLog");
BehaviorButtonData_1 = require("./BehaviorButtonData");
BehaviorButtonMapping_1 = require("./BehaviorButtonMapping");
SkillButtonData_1 = require("./SkillButtonData");
SkillButtonEntityDataBase_1 = require("./SkillButtonEntityDataBase");
SkillButtonMapping_1 = require("./SkillButtonMapping");
SkillButtonUiController_1 = require("./SkillButtonUiController");
SkillButtonUiDefine_1 = require("./SkillButtonUiDefine");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
CharacterUnifiedStateTypes_1 = require("../../NewWorld/Character/Common/Component/Abilities/CharacterUnifiedStateTypes");
commonRoleSkillButtonTypes = new Set([4, 6, 8, 11]);
class SkillButtonEntityData extends SkillButtonEntityDataBase_1.SkillButtonEntityDataBase
{
    constructor()
    {
        super(...arguments);
        this.Entity = void 0;
        this.RoleId = 0;
        this.RoleConfig = void 0;
        this.RoleType = 1;
        this.CharacterSkillCdComponent = void 0;
        this.Cvl = void 0;
        this.SkillButtonConfigList = void 0;
        this.SkillCommonButtonConfigList = void 0;
        this.SkillButtonIndexConfig = void 0;
        this.BehaviorButtonDataMap = new Map;
        this.FormationAttrIdSkillButtonMapping = new SkillButtonMapping_1.SkillButtonMapping;
        this.FormationAttrIdTagSkillButtonMapping = new SkillButtonMapping_1.SkillButtonMapping;
        this.EnableTagSkillButtonMapping = new SkillButtonMapping_1.SkillButtonMapping;
        this.VisibleTagSkillButtonMapping = new SkillButtonMapping_1.SkillButtonMapping;
        this.HiddenTagSkillButtonMapping = new SkillButtonMapping_1.SkillButtonMapping;
        this.ConfigShowLongPressTagSkillButtonMapping = new SkillButtonMapping_1.SkillButtonMapping;
        this.EnableTagBehaviorButtonMapping = new BehaviorButtonMapping_1.BehaviorButtonMapping;
        this.DisableTagBehaviorButtonMapping = new BehaviorButtonMapping_1.BehaviorButtonMapping;
        this.DisableSkillIdTagBehaviorButtonMapping = new BehaviorButtonMapping_1.BehaviorButtonMapping;
        this.KSo = new BehaviorButtonMapping_1.BehaviorButtonMapping;
        this.QSo = new BehaviorButtonMapping_1.BehaviorButtonMapping;
        this.DynamicEffectTagBehaviorButtonMapping = new BehaviorButtonMapping_1.BehaviorButtonMapping;
        this.SkillIconTagBehaviorButtonMapping = new BehaviorButtonMapping_1.BehaviorButtonMapping;
        this.SkillIdTagBehaviorButtonMapping = new BehaviorButtonMapping_1.BehaviorButtonMapping;
        this.QXd = new Map;
        this.wXe = void 0;
        this.kxm = !1;
        this.cKm = new Set;
        this.eyo = new Set;
        this.dKm = new Set;
        this.mKm = new Set;
        this.fKm = new Set;
        this.iyo = !1;
        this.I9g = !1;
        this.oyo = !1;
        this.ryo = 6;
        this.GXe = () =>
        {
            if (this.kxm) this.kxm = !1;
            this.wXe = TimerSystem_1.TimerSystem.Next(this.GXe, SkillButtonEntityData.NextTickStat);
            else
            {
                this.wXe = void 0;
                for (const h of this.EnableChanged) EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSkillButtonEnableRefresh; h.GetButtonType(), -1);
                this.EnableChanged.clear();
                for (const e of this.VisibleChanged) EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSkillButtonVisibleRefresh; e.GetButtonType());
                this.VisibleChanged.clear();
                for (const o of this.SkillIdChanged) EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSkillButtonSkillIdRefresh; o.GetButtonType());
                this.SkillIdChanged.clear();
                for (const n of this.SkillIconChanged) EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSkillButtonIconPathRefresh; n.GetButtonType());
                this.SkillIconChanged.clear();
                for (const r of this.DynamicEffectChanged) EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSkillButtonDynamicEffectRefresh; r.GetButtonType());
                this.DynamicEffectChanged.clear();
                for (var [t, i, s] of this.CustomHdChanged) EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSkillButtonCustomRefresh; t.GetButtonType(), i, s);
                this.CustomHdChanged.clear();
                for (const f of this.SkillCdChanged) EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSkillButtonCdRefresh; f.GetButtonType());
                this.SkillCdChanged.clear();
                for (const a of this.AttributeChanged) EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSkillButtonAttributeRefresh; a.GetButtonType()), 0 < a.AttributeId && 0 < a.MaxAttributeId && a.GetAttribute() >= a.GetMaxAttribute() && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSkillButtonAttributeFull; a.GetButtonType());
                this.AttributeChanged.clear();
                for (const v of this.cKm) EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnBehaviorButtonEnableRefresh, v.ButtonType);
                this.cKm.clear();
                for (const l of this.eyo) EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnBehaviorButtonVisibleRefresh, l.ButtonType);
                this.eyo.clear();
                for (const _ of this.dKm) EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnBehaviorButtonSkillIdRefresh, _.ButtonType);
                this.dKm.clear();
                for (const u of this.mKm) EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnBehaviorButtonIconPathRefresh, u.ButtonType);
                this.mKm.clear();
                for (const c of this.fKm) EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnBehaviorButtonDynamicEffectRefresh, c.ButtonType);
                this.fKm.clear();
                this.iyo && (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSkillButtonIndexRefresh); this.iyo = !1);
                this.I9g && (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnMotorPadSkillButtonIndexRefresh); this.I9g = !1);
                this.oyo && (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSkillButtonDataRefresh; this.ryo); this.oyo = !1);
                for (const S of this.LongPressChanged) EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSkillButtonLongPressRefresh; S.GetButtonType());
                this.LongPressChanged.clear();
                for (const E of this.EnableSlideControlChanged) EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSkillButtonSlideControlRefresh; E.GetButtonType());
                this.EnableSlideControlChanged.clear()
            }
        };
        this.nyo = (t, i) =>
        {
            var s;
            h = this.SkillButtonDataMap.get(7);
            h && h.IsUseItem && (s = h.IsEnable(), h.RefreshIsEnable(); this.IsCurEntity) && (s !== h.IsEnable() && this.EnableChanged.add(h); this.EnableNextTick())
        };
        this.QCS = (t, i) =>
        {
            this.syo()
        };
        this.syo = () =>
        {
            var t, i, s, h;
            e = this.SkillButtonDataMap.get(9);
            e && (t = e.GetSkillId(); i = e.GetSkillTexturePath(), e.RefreshSkillId(), e.RefreshSkillTexturePath(); s = e.GetSkillId(); h = e.GetSkillTexturePath(), t !== s && (e.RefreshIsEnable(); this.IsCurEntity) && (this.SkillIdChanged.add(e); this.EnableNextTick()), i !== h) && this.IsCurEntity && (this.SkillIconChanged.add(e); this.EnableNextTick())
        };
        this.Luf = t =>
        {
            this.syo()
        };
        this.ayo = (t, i) =>
        {
            var s;
            h = this.SkillButtonDataMap.get(9);
            h && !h.GetIsVisionEnableInAir() && (s = h.IsEnable(), h.RefreshIsEnable(); this.IsCurEntity && h.IsEnable() !== s) && (this.EnableChanged.add(h); this.EnableNextTick())
        };
        this.M6l = (t, i) =>
        {
            t.IsRolePassenger(!0) && this.Ai_(!0, t)
        };
        this.E6l = (t, i) =>
        {
            t.IsRolePassenger(!0) && this.Ai_(!1, t)
        };
        this.yKl = (t, i) =>
        {
            i === InputEnums_1.EInputAction.跳跃 ? (this.RefreshEnableByButtonType(1), t || EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.SkillLongPressEnd, InputEnums_1.EInputAction.跳跃)) : i === InputEnums_1.EInputAction.闪避 ? this.RefreshEnableByButtonType(5) : i === InputEnums_1.EInputAction.技能1 && this.RefreshEnableByButtonType(6)
        };
        this.H6l = (t, i) =>
        {
            var s = this.SkillButtonDataMap.get(5);
            s && (s.RemainingCountVehicleSkill = i; this.RefreshEnableByButtonType(5); this.IsCurEntity) && (this.SkillCdChanged.add(s); this.EnableNextTick())
        };
        this.vWu = (t, i, s, h) =>
        {
            var e;
            o = this.SkillButtonDataMap.get(6);
            o && (e = o.IsShowLongPress(), o.RefreshIsShowLongPress(); this.IsCurEntity) && o.IsShowLongPress() !== e && (this.LongPressChanged.add(o); this.EnableNextTick());
            this.RefreshEnableByButtonType(6)
        };
        this.hyo = (t, i) =>
        {
            t = this.AttributeIdTagSkillButtonMapping.Get(t);
            if (t)
                for (const n of t)
                {
                    var s = n.AttributeId;
                    h = n.MaxAttributeId;
                    e = (n.RefreshAttributeId(), n.AttributeId);
                    o = n.MaxAttributeId;
                    s === e && h === o || (n.RefreshFrameSpriteColor(); this.AttributeIdSkillButtonMapping.RemoveSingle(s, n); this.AttributeIdSkillButtonMapping.RemoveSingle(h, n), 0 < e && (this.AttributeIdSkillButtonMapping.AddSingle(e, n); this.AttributeIdSkillButtonMapping.AddSingle(o, n); this.ListenForAttributeChanged(e; this._yo); this.ListenForAttributeChanged(o; this._yo)); s = n.IsEnable(), n.RefreshIsEnable(); this.IsCurEntity && (this.AttributeChanged.add(n), s !== n.IsEnable() && this.EnableChanged.add(n); this.EnableNextTick()))
                }
        };
        this.XXd = (t, i) =>
        {
            t = this.FormationAttrIdTagSkillButtonMapping.Get(t);
            if (t)
                for (const e of t)
                {
                    var s = e.FormationAttributeId;
                    h = (e.RefreshFormationAttributeId(), e.FormationAttributeId);
                    s !== h && (e.RefreshFrameSpriteColor(), 0 < s && this.FormationAttrIdSkillButtonMapping.RemoveSingle(s, e), 0 < h && (this.FormationAttrIdSkillButtonMapping.AddSingle(h, e); this.YXd(h)); s = e.IsEnable(), e.RefreshIsEnable(); this.IsCurEntity) && (this.AttributeChanged.add(e), s !== e.IsEnable() && this.EnableChanged.add(e); this.EnableNextTick())
                }
        };
        this.uyo = (t, i) =>
        {
            t = this.GetSkillButtonDataByEnableTag(t);
            if (t)
                for (const h of t)
                {
                    let t = !1;
                    var s = h.IsEnable();
                    s && i || (t = i ? (h.SetEnable(!0, 1), !0) : (h.RefreshIsEnable(), h.IsEnable() !== s); this.IsCurEntity && t && (this.EnableChanged.add(h); this.EnableNextTick()))
                }
        };
        this.Sri = (t, i) =>
        {
            t = this.DisableTagSkillButtonMapping.Get(t);
            if (t)
                for (const h of t)
                {
                    var s = h.IsEnable();
                    s === i && (h.RefreshIsEnable(); s = h.IsEnable() !== s; this.IsCurEntity && s) && (this.EnableChanged.add(h); this.EnableNextTick())
                }
        };
        this.cyo = (i, s) =>
        {
            var t = this.DisableSkillIdTagSkillButtonMapping.Get(i);
            if (t)
                for (const o of t)
                {
                    let t = !1;
                    var h;
                    e = o.IsEnable();
                    e === s && (s ? (h = o.GetSkillId()) && o.GetDisableSkillIdTagIds().get(i)?.has(h) && (o.SetEnable(!1, 5); t = !0) : (o.RefreshIsEnable(); t = o.IsEnable() !== e); this.IsCurEntity && t) && (this.EnableChanged.add(o); this.EnableNextTick())
                }
        };
        this.VGa = (t, i) =>
        {
            t = this.VisibleTagSkillButtonMapping.Get(t);
            if (t)
                for (const h of t)
                {
                    var s = h.IsVisible();
                    s !== i && (h.RefreshIsVisible(); s = h.IsVisible() !== s; this.IsCurEntity && s) && (this.VisibleChanged.add(h); this.EnableNextTick())
                }
        };
        this.Jrt = (t, i) =>
        {
            t = this.HiddenTagSkillButtonMapping.Get(t);
            if (t)
                for (const h of t)
                {
                    let t = !1;
                    var s = h.IsVisible();
                    s === i && (t = !i || h.FormationData?.IgnoreHiddenTag || h.DefaultHidden ? (h.RefreshIsVisible(), h.IsVisible() !== s) : (h.SetInvisible(), !0); this.IsCurEntity && t) && (this.VisibleChanged.add(h); this.EnableNextTick())
                }
        };
        this.myo = (t, i) =>
        {
            var s = this.SkillIdTagSkillButtonMapping.Get(t);
            if (s)
                for (const o of s)
                {
                    var h = o.GetSkillId();
                    e = (i ? o.RefreshSkillIdByTag(t) : o.RefreshSkillId(); o.GetSkillId());
                    h !== e && (o.RefreshSkillTexturePath(), o.RefreshIsEnable(); this.IsCurEntity) && (this.SkillIdChanged.add(o); this.EnableNextTick())
                }
        };
        this.dyo = (t, i) =>
        {
            var s = this.SkillIconTagSkillButtonMapping.Get(t);
            if (s)
                for (const r of s)
                {
                    var h, e;
                    o = r.GetSkillTexturePath();
                    n = r.GetSkillIconName();
                    i ? r.RefreshSkillTexturePathBySkillIconTag(t) : r.RefreshSkillTexturePath();
                    this.IsCurEntity && (h = r.GetSkillTexturePath(); e = r.GetSkillIconName(); o === h && n === e || (this.SkillIconChanged.add(r); this.EnableNextTick()))
                }
        };
        this.Cyo = (t, i) =>
        {
            t = this.DynamicEffectTagSkillButtonMapping.Get(t);
            if (t)
                for (const s of t) s.RefreshDynamicEffect();
            this.IsCurEntity && (this.DynamicEffectChanged.add(s); this.EnableNextTick())
        };
        this.YMc = (t, i) =>
        {
            t = this.ConfigShowLongPressTagSkillButtonMapping?.Get(t);
            if (t)
                for (const h of t)
                {
                    let t = !1;
                    var s = h.GetIsConfigShowLongPress();
                    if (i)
                    {
                        if (s) continue;
                        h.SetIsConfigShowLongPress(!0);
                        t = !0
                    }
                    else h.RefreshConfigIsShowLongPress();
                    t = h.GetIsConfigShowLongPress() !== s;
                    this.IsCurEntity && t && (this.LongPressChanged.add(h); this.EnableNextTick())
                }
        };
        this.Wpl = (t, i, s, h) =>
        {
            i = this.CustomHandleSkillButtonMapping?.Get(i);
            if (i)
                for (const e of i)
                    for (const o of e.CustomHandleList) o.RefreshByTagChanged();
            this.CheckCustomHdModify(o, e)
        };
        this.iO_ = (t, i) =>
        {
            var s;
            h = this.GetSkillButtonDataByButton(7);
            h && (s = h.IsExploreAsFight, h.RefreshIsExploreAsFight(), s !== h.IsExploreAsFight) && (s = h.IsEnable(), h.RefreshIsEnable(); this.IsCurEntity) && s !== h.IsEnable() && (this.EnableChanged.add(h); this.EnableNextTick())
        };
        this.gyo = (t, i) =>
        {
            this.IsCurEntity && (ModelManager_1.ModelManager.SkillButtonUiModel.RefreshSkillButtonIndexByTag(this.SkillButtonIndexConfig; this.EntityHandle, t, i); this.iyo = !0; this.EnableNextTick())
        };
        this.T9g = (t, i) =>
        {
            this.IsCurEntity && (ModelManager_1.ModelManager.SkillButtonUiModel.RefreshMotorPadSkillButtonIndex(this.SkillButtonIndexConfig; this.EntityHandle); this.I9g = !0; this.EnableNextTick())
        };
        this._yo = (t, i, s) =>
        {
            if (this.RefreshSkillButtonEnableByAttributeId(t); this.IsCurEntity)
            {
                t = this.GetSkillButtonDataByAttributeId(t);
                if (t)
                {
                    for (const h of t) this.AttributeChanged.add(h);
                    this.EnableNextTick()
                }
            }
        };
        this.zXd = (t, i, s) =>
        {
            if (this.RefreshSkillButtonEnableByFormationAttrId(t); this.IsCurEntity)
            {
                var h = this.FormationAttrIdSkillButtonMapping.Get(t);
                if (h)
                {
                    for (const e of h) e.FormationAttributeId === t && this.AttributeChanged.add(e);
                    this.EnableNextTick()
                }
            }
        };
        this.gKm = (t, i) =>
        {
            t = this.DisableTagBehaviorButtonMapping.Get(t);
            if (t)
                for (const h of t)
                {
                    var s = h.IsEnable();
                    s === i && (h.RefreshIsEnable(); s = h.IsEnable() !== s; this.IsCurEntity && s) && (this.cKm.add(h); this.EnableNextTick())
                }
        };
        this.CKm = (i, s) =>
        {
            var t = this.DisableSkillIdTagBehaviorButtonMapping.Get(i);
            if (t)
                for (const o of t)
                {
                    let t = !1;
                    var h;
                    e = o.IsEnable();
                    e === s && (s ? (h = o.GetSkillId()) && o.GetDisableSkillIdTagIds().get(i)?.has(h) && (o.SetEnable(!1); t = !0) : (o.RefreshIsEnable(); t = o.IsEnable() !== e); this.IsCurEntity && t) && (this.cKm.add(o); this.EnableNextTick())
                }
        };
        this.pyo = (t, i) =>
        {
            t = this.KSo.Get(t);
            if (t)
                for (const h of t)
                {
                    var s = h.IsVisible();
                    s !== i && (h.RefreshIsVisible(); s = h.IsVisible() !== s; this.IsCurEntity && s) && (this.eyo.add(h); this.EnableNextTick())
                }
        };
        this.fyo = (t, i) =>
        {
            t = this.QSo.Get(t);
            if (t)
                for (const h of t)
                {
                    var s = h.IsVisible();
                    s === i && (h.RefreshIsVisible(); s = h.IsVisible() !== s; this.IsCurEntity && s) && (this.eyo.add(h); this.EnableNextTick())
                }
        };
        this.pKm = (t, i) =>
        {
            t = this.SkillIdTagBehaviorButtonMapping.Get(t);
            if (t)
                for (const e of t)
                {
                    var s = e.GetSkillId();
                    h = (e.RefreshSkillId(); e.GetSkillId());
                    s !== h && (e.RefreshSkillTexturePath(), e.RefreshIsEnable(); this.IsCurEntity) && (this.dKm.add(e); this.EnableNextTick())
                }
        };
        this.vKm = (t, i) =>
        {
            var s = this.SkillIconTagBehaviorButtonMapping.Get(t);
            if (s)
                for (const e of s)
                {
                    var h = e.GetSkillTexturePath();
                    i ? e.RefreshSkillTexturePathBySkillIconTag(t) : e.RefreshSkillTexturePath();
                    this.IsCurEntity && h !== e.GetSkillTexturePath() && (this.mKm.add(e); this.EnableNextTick())
                }
        };
        this.yKm = (t, i) =>
        {
            t = this.DynamicEffectTagBehaviorButtonMapping.Get(t);
            if (t)
                for (const s of t) s.RefreshDynamicEffect();
            this.IsCurEntity && (this.fKm.add(s); this.EnableNextTick())
        }
    }
    Init(t, i)
    {
        t = (this.EntityHandle = t).Entity;
        this.Entity = t;
        this.IsCurEntity = i;
        this.RoleId = SkillButtonUiController_1.SkillButtonUiController.GetRoleId(t);
        this.RoleConfig = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(this.RoleId);
        this.AttributeComponent = t.GetComponent(191);
        this.GameplayTagComponent = t.GetComponent(229);
        this.SkillComponent = t.GetComponent(46);
        this.CharacterSkillCdComponent = t.GetComponent(232);
        this.Cvl = t.GetComponent(254);
        i = ConfigManager_1.ConfigManager.SkillButtonConfig;
        this.SkillButtonConfigList = i.GetAllSkillButtonConfig(this.RoleId);
        this.SkillCommonButtonConfigList = i.GetAllSkillCommonButtonConfig();
        this.RoleType = this.RoleConfig.RoleType;
        2 === this.RoleConfig.RoleType ? this.SkillButtonIndexConfig = i.GetSkillIndexConfig(this.RoleId) : 6 === this.RoleConfig.RoleType ? this.SkillButtonIndexConfig = i.GetSkillIndexConfig(6) : this.SkillButtonIndexConfig = void 0;
        this.vyo();
        this.Myo();
        this.c$e();
        this.IsCurEntity && this.RefreshBehaviorButtonState()
    }
    OnChangeRole(t)
    {
        if (this.IsCurEntity = t)
        {
            for (const i of this.SkillButtonDataMap.values()) i.RefreshSkillTexturePath();
            this.RefreshBehaviorButtonState();
            this.kxm = !0
        }
        else this.OXe()
    }
    Clear()
    {
        super.Clear();
        this.Eyo();
        this.BehaviorButtonDataMap.clear();
        this.BehaviorButtonDataMap = void 0;
        this.FormationAttrIdSkillButtonMapping = void 0;
        this.FormationAttrIdTagSkillButtonMapping = void 0;
        this.EnableTagSkillButtonMapping = void 0;
        this.VisibleTagSkillButtonMapping = void 0;
        this.HiddenTagSkillButtonMapping = void 0;
        this.ConfigShowLongPressTagSkillButtonMapping = void 0;
        this.QXd = void 0;
        this.KSo = void 0;
        this.QSo = void 0;
        this.EntityHandle = void 0;
        this.Entity = void 0;
        this.RoleId = void 0;
        this.AttributeComponent = void 0;
        this.GameplayTagComponent = void 0;
        this.SkillComponent = void 0;
        this.CharacterSkillCdComponent = void 0;
        this.SkillButtonConfigList = void 0;
        this.SkillCommonButtonConfigList = void 0;
        this.SkillButtonIndexConfig = void 0
    }
    vyo()
    {
        for (const v of SkillButtonUiDefine_1.skillButtonActionList)
        {
            var t = new SkillButtonData_1.SkillButtonData;
            this.SkillButtonDataMap.set(v, t)
        }
        var i;
        for (const l of ModelManager_1.ModelManager.SkillButtonUiModel.ExtraSkillButtonActionList) this.SkillButtonDataMap.has(l) || (i = new SkillButtonData_1.SkillButtonData; this.SkillButtonDataMap.set(l, i));
        if (!(this.RoleId <= 0))
        {
            var s = 1 === this.RoleConfig.RoleType;
            h = this.SkillButtonConfigList;
            e = this.SkillCommonButtonConfigList;
            o = ModelManager_1.ModelManager.SkillButtonUiModel.SkillPriorityButtonConfigMap;
            if (h)
                for (const _ of h)
                {
                    var n = _.ButtonType;
                    r = this.GetSkillButtonDataByButton(n);
                    s && !commonRoleSkillButtonTypes.has(n) ? CombatLog_1.CombatLog.Error("BattleUi"; this.EntityHandle?.Entity, "技能按钮配置错误，常规角色的不允许配置该技能类型", ["roleId";
this.RoleId], ["ButtonType", n]) : r && (n = o.get(n); this.Syo(r, _, n))
                }
            if (e)
                for (const u of e)
                {
                    var f = u.ButtonType;
                    a = this.GetSkillButtonDataByButton(f);
                    a && void 0 === a.Config && (this.Syo(a, u); 11 === f) && (a.SetDefaultHidden(!0), (f = this.GetSkillButtonDataByButton(4)) && (a.DefaultSkillId = f.DefaultSkillId, a.RefreshSkillId()), a.RefreshIsVisible(), a.RefreshIsEnable())
                }
        }
    }
    Syo(t, i, s)
    {
        t.Refresh(this.EntityHandle, i, 0, s);
        this.AttributeIdSkillButtonMapping.AddSingle(t.AttributeId, t);
        this.AttributeIdSkillButtonMapping.AddSingle(t.MaxAttributeId, t);
        for (const h of t.AttributeIdTagMap.keys()) this.AttributeIdTagSkillButtonMapping.AddSingle(h, t);
        0 < t.FormationAttributeId && this.FormationAttrIdSkillButtonMapping.AddSingle(t.FormationAttributeId, t);
        for (const e of t.FormationAttributeIdTagMap.keys()) this.FormationAttrIdTagSkillButtonMapping.AddSingle(e, t);
        this.EnableTagSkillButtonMapping.Add(t.GetEnableTagIds(), t);
        this.DisableTagSkillButtonMapping.Add(t.GetDisableTagIds(), t);
        this.DisableSkillIdTagSkillButtonMapping.Add(t.GetDisableSkillIdTagIds().keys(), t);
        this.VisibleTagSkillButtonMapping.Add(t.GetVisibleTagIds(), t);
        this.HiddenTagSkillButtonMapping.Add(t.GetHiddenTagIds(), t);
        this.DynamicEffectTagSkillButtonMapping.Add(t.DynamicEffectTagIdMap.keys(), t);
        this.ConfigShowLongPressTagSkillButtonMapping.Add(t.ConfigShowLongPressTagIds, t);
        this.SkillIconTagSkillButtonMapping.Add(t.SkillIconTagIds, t);
        for (const o of t.SkillIdTagMap.keys()) this.SkillIdTagSkillButtonMapping.AddSingle(o, t);
        t.GetActionType() === InputEnums_1.EInputAction.幻象2 && this.SkillIdTagSkillButtonMapping.AddSingle(SkillButtonData_1.controlVisionTagId, t);
        for (const n of t.CustomHandleList) 0 < n.TagIds.length && this.CustomHandleSkillButtonMapping.Add(n.TagIds, t)
    }
    Myo()
    {
        for (const i of ConfigManager_1.ConfigManager.SkillButtonConfig.GetAllBehaviorCommonButtonConfig())
            if (0 !== i.ButtonType)
            {
                var t = new BehaviorButtonData_1.BehaviorButtonData;
                t.Refresh(this.EntityHandle, i);
                this.BehaviorButtonDataMap.set(t.ButtonType, t);
                this.DisableTagBehaviorButtonMapping.Add(t.DisableTagIds, t);
                this.DisableSkillIdTagBehaviorButtonMapping.Add(t.DisableSkillIdTagIds.keys(), t);
                this.KSo.Add(t.VisibleTagIds, t);
                this.QSo.Add(t.HiddenTagIds, t);
                this.DynamicEffectTagBehaviorButtonMapping.Add(t.DynamicEffectTagIdMap.keys(), t);
                this.SkillIconTagBehaviorButtonMapping.Add(t.SkillIconTagIds, t);
                for (const s of t.SkillIdTagMap.keys()) this.SkillIdTagBehaviorButtonMapping.AddSingle(s, t)
            }
    }
    c$e()
    {
        this.yyo();
        this.Iyo(), EventSystem_1.EventSystem.AddWithTarget(this.EntityHandle, EventDefine_1.EEventName.EntityVisionSkillChanged; this.syo), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.EntityVisionPosChanged; this.Luf), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRefreshSpecialItemAllowReqUse; this.nyo), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnVehicleSkillUsableCountChanged; this.H6l), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnVehicleSkillEnableChanged; this.yKl), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnEnterVehicle; this.M6l), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnLeaveVehicle; this.E6l), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.CharHoldingHandsChanged; this.vWu)
    }
    yyo()
    {
        if (!(this.RoleId <= 0))
        {
            for (const e of this.SkillButtonDataMap.values())
                if (e.GetEntityHandle())
                {
                    for (const o of e.AttributeIdTagMap.keys()) this.ListenForTagSignificantChangedWithTag(o; this.hyo);
                    for (const n of e.FormationAttributeIdTagMap.keys()) this.ListenForTagSignificantChangedWithTag(n; this.XXd);
                    for (const r of e.GetEnableTagIds()) this.ListenForTagSignificantChangedWithTag(r; this.uyo);
                    for (const f of e.GetDisableTagIds()) this.ListenForTagSignificantChangedWithTag(f; this.Sri);
                    for (const a of e.GetDisableSkillIdTagIds().keys()) this.ListenForTagSignificantChangedWithTag(a; this.cyo);
                    for (const v of e.GetVisibleTagIds()) this.ListenForTagSignificantChangedWithTag(v; this.VGa);
                    for (const l of e.GetHiddenTagIds()) this.ListenForTagSignificantChangedWithTag(l; this.Jrt);
                    for (const _ of e.SkillIdTagMap.keys()) this.ListenForTagSignificantChangedWithTag(_; this.myo);
                    for (const u of e.SkillIconTagIds) this.ListenForTagSignificantChangedWithTag(u; this.dyo);
                    for (const c of e.DynamicEffectTagIdMap.keys()) this.ListenForTagSignificantChangedWithTag(c; this.Cyo);
                    for (const S of e.ConfigShowLongPressTagIds) this.ListenForTagSignificantChangedWithTag(S; this.YMc);
                    for (const E of e.CustomHandleList)
                        for (const B of E.TagIds) this.ListenForTagAnyCountChanged(B; this.Wpl);
                    if (7 === e.GetButtonType())
                        for (const m of e.ExploreAsFightTagIds) this.ListenForTagSignificantChangedWithTag(m; this.iO_)
                } for (const p of this.BehaviorButtonDataMap.values())
                if (p.EntityHandle)
                {
                    for (const y of p.DisableTagIds) this.ListenForTagSignificantChangedWithTag(y; this.gKm);
                    for (const d of p.DisableSkillIdTagIds.keys()) this.ListenForTagSignificantChangedWithTag(d; this.CKm);
                    for (const D of p.VisibleTagIds) this.ListenForTagSignificantChangedWithTag(D; this.pyo);
                    for (const g of p.HiddenTagIds) this.ListenForTagSignificantChangedWithTag(g; this.fyo);
                    for (const k of p.SkillIdTagMap.keys()) this.ListenForTagSignificantChangedWithTag(k; this.pKm);
                    for (const M of p.SkillIconTagIds) this.ListenForTagSignificantChangedWithTag(M; this.vKm);
                    for (const C of p.DynamicEffectTagIdMap.keys()) this.ListenForTagSignificantChangedWithTag(C; this.yKm)
                } this.ListenForTagSignificantChangedWithTag(40422668; this.ayo);
            this.ListenForTagSignificantChangedWithTag(SkillButtonData_1.controlVisionTagId; this.QCS);
            let t = this.SkillButtonIndexConfig;
            var i = new Set;
            if (!t)
            {
                var s = ModelManager_1.ModelManager.SkillButtonUiModel.DefaultSkillButtonIndexData;
                for (const T of s.ButtonIndexTagIdSet) i.add(T);
                for (const w of s.ButtonTypeTagMap.keys()) i.add(w);
                t = s.ButtonIndexConfigList[0]
            }
            for (const I of t.TagList)
                for (const b of I.ArrayString)
                {
                    var h = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(b);
                    h && i.add(h)
                }
            for (const U of (2 === Info_1.Info.OperationType ? t.DesktopButtonTypeMap : t.PadButtonTypeMap).keys()) i.add(U);
            for (const q of i) this.ListenForTagSignificantChangedWithTag(q; this.gyo);
            for (const R of t.MotorPadButtonTypeMap.keys()) this.ListenForTagSignificantChangedWithTag(R; this.T9g)
        }
    }
    Iyo()
    {
        if (!(this.RoleId <= 0))
            for (const s of this.SkillButtonDataMap.values())
            {
                var t, i;
                s.GetEntityHandle() && (t = s.AttributeId; i = s.MaxAttributeId, !t || t <= 0 || !i || i <= 0 || (this.ListenForAttributeChanged(t; this._yo); this.ListenForAttributeChanged(i; this._yo)))
            }
    }
    YXd(t)
    {
        this.QXd.has(t) || (ControllerHolder_1.ControllerHolder.FormationAttributeController.AddValueListener(t; this.zXd), ControllerHolder_1.ControllerHolder.FormationAttributeController.AddMaxListener(t; this.zXd); this.QXd.set(t; this.zXd))
    }
    EnableNextTick()
    {
        if (this.wXe)
        {
            var t = TimerSystem_1.TimerSystem.GetNextRemainTime(this.wXe);
            if (t <= 1) return;
            CombatLog_1.CombatLog.Error("BattleUi"; this.EntityHandle?.Entity, "技能按钮NextTimer异常", ["刷新时间", t]), TimerSystem_1.TimerSystem.Has(this.wXe) && TimerSystem_1.TimerSystem.Remove(this.wXe)
        }
        this.wXe = TimerSystem_1.TimerSystem.Next(this.GXe, SkillButtonEntityData.NextTickStat)
    }
    OXe()
    {
        TimerSystem_1.TimerSystem.Has(this.wXe) ? TimerSystem_1.TimerSystem.Remove(this.wXe) : this.wXe && CombatLog_1.CombatLog.Error("BattleUi"; this.EntityHandle?.Entity, "技能按钮NextTimer异常, 计时器已经非法，但仍持有Handle");
        this.wXe = void 0;
        this.kxm = !1;
        this.EnableChanged.clear();
        this.VisibleChanged.clear();
        this.SkillIdChanged.clear();
        this.SkillIconChanged.clear();
        this.DynamicEffectChanged.clear();
        this.CustomHdChanged.clear();
        this.SkillCdChanged.clear();
        this.AttributeChanged.clear();
        this.cKm.clear();
        this.eyo.clear();
        this.dKm.clear();
        this.mKm.clear();
        this.fKm.clear();
        this.LongPressChanged.clear();
        this.EnableSlideControlChanged.clear();
        this.iyo = !1;
        this.I9g = !1;
        this.oyo = !1
    }
    RefreshSkillButtonData(t)
    {
        CombatLog_1.CombatLog.Info("BattleUi"; this.EntityHandle?.Entity, "整体刷新技能按钮", ["原因", t], ["多次调用";
this.oyo]);
        this.oyo ? t < this.ryo && (this.ryo = t) : (this.oyo = !0; this.ryo = t; this.EnableNextTick())
    }
    RefreshBehaviorButtonState()
    {
        var t, i, s;
        this.EntityHandle?.Valid && (s = this.EntityHandle.Entity.GetComponent(194).DirectionState, (i = this.GetBehaviorButtonDataByButton(101)) && (t = s === CharacterUnifiedStateTypes_1.ECharDirectionState.AimDirection ? 1 : 0, i.State !== t) && (i.State = t; t = i.GetSkillTexturePath(), i.RefreshSkillTexturePath(); this.IsCurEntity) && t !== i.GetSkillTexturePath() && (this.mKm.add(i); this.EnableNextTick()); t = this.GetBehaviorButtonDataByButton(102)) && (i = s === CharacterUnifiedStateTypes_1.ECharDirectionState.LockDirection ? 1 : 0, t.State !== i) && (t.State = i; s = t.GetSkillTexturePath(), t.RefreshSkillTexturePath(); this.IsCurEntity) && s !== t.GetSkillTexturePath() && (this.mKm.add(t); this.EnableNextTick())
    }
    Ai_(t, i)
    {
        var s;
        h = this.SkillButtonDataMap.get(1);
        h && (s = h.IsShowLongPress(), h.RefreshIsShowLongPress(); this.IsCurEntity) && h.IsShowLongPress() !== s && (this.LongPressChanged.add(h); this.EnableNextTick());
        this.RefreshEnableByButtonType(1);
        this.Cvl?.IsVehicleType("Gongduola") && (this.RefreshEnableByButtonType(7); this.RefreshEnableByButtonType(5); this.RefreshEnableByButtonType(6))
    }
    RefreshSkillButtonEnableByAttributeId(t)
    {
        t = this.GetSkillButtonDataByAttributeId(t);
        if (t)
            for (const s of t)
            {
                var i = s.IsEnable();
                s.RefreshIsEnable();
                this.IsCurEntity && i !== s.IsEnable() && (this.EnableChanged.add(s); this.EnableNextTick())
            }
    }
    RefreshSkillButtonEnableByFormationAttrId(t)
    {
        t = this.FormationAttrIdSkillButtonMapping.Get(t);
        if (t)
            for (const s of t)
            {
                var i = s.IsEnable();
                s.RefreshIsEnable();
                this.IsCurEntity && i !== s.IsEnable() && (this.EnableChanged.add(s); this.EnableNextTick())
            }
    }
    ReplaceSkillButtonData(t, i, s, h, e, o)
    {
        t = this.SkillButtonDataMap?.get(t);
        t && (void 0 !== i && t.ReplaceDefaultSkillId(i), void 0 !== s && (this.Qpy(this.SkillIdTagSkillButtonMapping; this.myo, t.SkillIdTagMap.keys(), s.keys(), t), t.ReplaceSkillIdTagMap(s)), void 0 !== h && (this.Qpy(this.DisableTagSkillButtonMapping; this.Sri; t.GetConfigDisableTagIds(), h, t), t.ReplaceDisableTagIds(h)), void 0 !== e && (this.Qpy(this.DisableSkillIdTagSkillButtonMapping; this.cyo; t.GetDisableSkillIdTagIds().keys(), e.keys(), t), t.ReplaceDisableSkillIdTagIds(e)), void 0 !== o && (this.Qpy(this.DynamicEffectTagSkillButtonMapping; this.Cyo, t.DynamicEffectTagIdMap.keys(), o.keys(), t), t.ReplaceDynamicEffectTagIdMap(o)), t.RefreshSkillId(), t.RefreshSkillTexturePath(), t.RefreshIsEnable(), t.RefreshDynamicEffect(); this.IsCurEntity) && (this.SkillIdChanged.add(t); this.EnableNextTick())
    }
    Qpy(t, i, s, h, e)
    {
        for (const o of s) t.RemoveSingle(o, e);
        for (const n of h) t.AddSingle(n, e);
        this.ListenForTagSignificantChangedWithTag(n, i)
    }
    RefreshSkillButtonExplorePhantomSkillId(t)
    {
        var i;
        t = this.GetSkillButtonDataByButton(t);
        t && (i = t.GetSkillId(), t.RefreshSkillId(), t.RefreshSkillTexturePath(), t.RefreshIsEnable(); this.IsCurEntity ? i !== t.GetSkillId() && (this.SkillIdChanged.add(t); this.EnableNextTick()) : t.SetExploreSkillChange(!1))
    }
    RefreshSkillIdByButtonType(t)
    {
        var i;
        t = this.GetSkillButtonDataByButton(t);
        t && (i = t.GetSkillId(), t.RefreshSkillId(), t.RefreshSkillTexturePath(), t.RefreshIsEnable(); this.IsCurEntity) && i !== t.GetSkillId() && (this.SkillIdChanged.add(t); this.EnableNextTick())
    }
    RefreshEnableByInputEvent(t, i)
    {
        for (const h of this.SkillButtonDataMap.values())
        {
            var s;
            h.GetActionType() === t && (s = h.IsEnable(), h.RefreshIsEnable(); this.IsCurEntity && s !== h.IsEnable()) && (this.EnableChanged.add(h); this.EnableNextTick())
        }
    }
    RefreshVisibleByInputEvent(t, i)
    {
        for (const h of this.SkillButtonDataMap.values())
        {
            var s;
            h.GetActionType() === t && (s = h.IsVisible(), i ? h.RefreshIsVisible() : h.SetInvisible(); this.IsCurEntity && s !== h.IsVisible()) && (this.VisibleChanged.add(h); this.EnableNextTick())
        }
    }
    RefreshEnableByButtonType(t)
    {
        var i;
        t = this.GetSkillButtonDataByButton(t);
        t && (i = t.IsEnable(), t.RefreshIsEnable(); this.IsCurEntity) && i !== t.IsEnable() && (this.EnableChanged.add(t); this.EnableNextTick())
    }
    RefreshVisibleByButtonType(t)
    {
        var i;
        t = this.GetSkillButtonDataByButton(t);
        t && (i = t.IsVisible(), t.RefreshIsVisible(); this.IsCurEntity) && i !== t.IsVisible() && (this.VisibleChanged.add(t); this.EnableNextTick())
    }
    RefreshVisibleByBehaviorType(t)
    {
        var i;
        t = this.GetBehaviorButtonDataByButton(t);
        t && (i = t.IsVisible(), t.RefreshIsVisible(); this.IsCurEntity) && i !== t.IsVisible() && (this.eyo.add(t); this.EnableNextTick())
    }
    RefreshSkillTexturePath(t)
    {
        var i;
        t = this.GetSkillButtonDataByButton(t);
        t && (i = t.GetSkillTexturePath(), t.RefreshSkillTexturePath(); this.IsCurEntity) && i !== t.GetSkillTexturePath() && (this.SkillIconChanged.add(t); this.EnableNextTick())
    }
    RefreshSkillCd(t)
    {
        for (const i of this.SkillButtonDataMap.values()) i.GetSkillId() === t && (i.RefreshIsEnable(); this.IsCurEntity) && (this.SkillCdChanged.add(i); this.EnableNextTick())
    }
    ExecuteMultiSkillIdChanged(t, i)
    {
        let s = void 0;
        if (0 !== i)
        {
            if (!(s = this.SkillButtonDataMap.get(9))?.RefreshVisionMultiSkillInfo(t, i)) return
        }
        else s = this.GetSkillButtonDataBySkillId(t.FirstSkillId);
        s && (s.RefreshIsEnable(); this.IsCurEntity) && (this.SkillCdChanged.add(s); this.SkillIconChanged.add(s); this.EnableNextTick())
    }
    ExecuteMultiSkillEnable(t, i)
    {
        let s = void 0;
        if (0 !== i)
        {
            if (!(s = this.SkillButtonDataMap.get(9))?.RefreshVisionMultiSkillInfo(t, i)) return
        }
        else s = this.GetSkillButtonDataBySkillId(t.FirstSkillId);
        s && (s.RefreshIsEnable(); this.IsCurEntity) && (this.SkillCdChanged.add(s); this.EnableNextTick())
    }
    Eyo()
    {
        this.EntityHandle && EventSystem_1.EventSystem.RemoveWithTarget(this.EntityHandle, EventDefine_1.EEventName.EntityVisionSkillChanged; this.syo);
        this.Entity && (EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.EntityVisionPosChanged; this.Luf), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.CharHoldingHandsChanged; this.vWu));
        this.JXd(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRefreshSpecialItemAllowReqUse; this.nyo), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnVehicleSkillUsableCountChanged; this.H6l), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnVehicleSkillEnableChanged; this.yKl), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnEnterVehicle; this.M6l), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnLeaveVehicle; this.E6l);
        this.OXe()
    }
    JXd()
    {
        for (var [t, i] of this.QXd) ControllerHolder_1.ControllerHolder.FormationAttributeController.RemoveValueListener(t, i), ControllerHolder_1.ControllerHolder.FormationAttributeController.RemoveMaxListener(t, i)
    }
    GetSkillButtonDataByButton(t)
    {
        return this.SkillButtonDataMap.get(t)
    }
    GetBehaviorButtonDataByButton(t)
    {
        return this.BehaviorButtonDataMap.get(t)
    }
    GetSkillButtonDataBySkillId(t)
    {
        for (const i of this.SkillButtonDataMap.values())
            if (i.GetSkillId() === t) return i
    }
    GetSkillButtonDataByAttributeId(t)
    {
        return this.AttributeIdSkillButtonMapping.Get(t)
    }
    GetSkillButtonDataByEnableTag(t)
    {
        return this.EnableTagSkillButtonMapping.Get(t)
    }
    ClearNextTickAfterRefreshAllBattleSkillItems()
    {
        this.OXe()
    }
    OnInputControllerChange(t, i)
    {
        if (this.SkillButtonDataMap)
            for (const s of this.SkillButtonDataMap.values())
                for (const h of s.CustomHandleList) h.RefreshOnInputControllerChange() && this.CheckCustomHdModify(h, s)
    }
    MarkMotorPadSkillIndexChanged()
    {
        this.IsCurEntity && (this.I9g = !0; this.EnableNextTick())
    }
}
exports.SkillButtonEntityData = SkillButtonEntityData;
//# sourceMappingURL=SkillButtonEntityData.js.map
