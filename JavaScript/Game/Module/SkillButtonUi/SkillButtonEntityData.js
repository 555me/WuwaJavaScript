"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SkillButtonEntityData = void 0;
const Info_1 = require("../../../Core/Common/Info"),
    Stats_1 = require("../../../Core/Common/Stats"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    GameplayTagUtils_1 = require("../../../Core/Utils/GameplayTagUtils"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    InputEnums_1 = require("../../Input/InputEnums"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    CombatLog_1 = require("../../Utils/CombatLog"),
    BehaviorButtonData_1 = require("./BehaviorButtonData"),
    BehaviorButtonMapping_1 = require("./BehaviorButtonMapping"),
    SkillButtonData_1 = require("./SkillButtonData"),
    SkillButtonMapping_1 = require("./SkillButtonMapping"),
    SkillButtonUiController_1 = require("./SkillButtonUiController"),
    SkillButtonUiDefine_1 = require("./SkillButtonUiDefine"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    CharacterUnifiedStateTypes_1 = require(
        "../../NewWorld/Character/Common/Component/Abilities/CharacterUnifiedStateTypes"),
    commonRoleSkillButtonTypes = new Set([4, 6, 8, 11]);
class SkillButtonEntityData {
    constructor() {
        this.IsCurEntity = !1, this.EntityHandle = void 0, this.RoleId = 0, this.RoleConfig = void 0, this
            .AttributeComponent = void 0, this.GameplayTagComponent = void 0, this.SkillComponent = void 0, this
            .CharacterSkillCdComponent = void 0, this.Cvl = void 0, this.SkillButtonConfigList = void 0, this
            .SkillCommonButtonConfigList = void 0, this.SkillButtonIndexConfig = void 0, this.SkillButtonDataMap =
            new Map, this.BehaviorButtonDataMap = new Map, this.AttributeIdSkillButtonMapping =
            new SkillButtonMapping_1.SkillButtonMapping, this.AttributeIdTagSkillButtonMapping =
            new SkillButtonMapping_1.SkillButtonMapping, this.FormationAttrIdSkillButtonMapping =
            new SkillButtonMapping_1.SkillButtonMapping, this.FormationAttrIdTagSkillButtonMapping =
            new SkillButtonMapping_1.SkillButtonMapping, this.EnableTagSkillButtonMapping = new SkillButtonMapping_1
            .SkillButtonMapping, this.DisableTagSkillButtonMapping = new SkillButtonMapping_1.SkillButtonMapping,
            this.DisableSkillIdTagSkillButtonMapping = new SkillButtonMapping_1.SkillButtonMapping, this
            .VisibleTagSkillButtonMapping = new SkillButtonMapping_1.SkillButtonMapping, this
            .HiddenTagSkillButtonMapping = new SkillButtonMapping_1.SkillButtonMapping, this
            .DynamicEffectTagSkillButtonMapping = new SkillButtonMapping_1.SkillButtonMapping, this
            .ConfigShowLongPressTagSkillButtonMapping = new SkillButtonMapping_1.SkillButtonMapping, this
            .SkillIconTagSkillButtonMapping = new SkillButtonMapping_1.SkillButtonMapping, this
            .SkillIdTagSkillButtonMapping = new SkillButtonMapping_1.SkillButtonMapping, this
            .CustomHandleSkillButtonMapping = new SkillButtonMapping_1.SkillButtonMapping, this
            .EnableTagBehaviorButtonMapping = new BehaviorButtonMapping_1.BehaviorButtonMapping, this
            .DisableTagBehaviorButtonMapping = new BehaviorButtonMapping_1.BehaviorButtonMapping, this
            .DisableSkillIdTagBehaviorButtonMapping = new BehaviorButtonMapping_1.BehaviorButtonMapping, this.KSo =
            new BehaviorButtonMapping_1.BehaviorButtonMapping, this.QSo = new BehaviorButtonMapping_1
            .BehaviorButtonMapping, this.DynamicEffectTagBehaviorButtonMapping = new BehaviorButtonMapping_1
            .BehaviorButtonMapping, this.SkillIconTagBehaviorButtonMapping = new BehaviorButtonMapping_1
            .BehaviorButtonMapping, this.SkillIdTagBehaviorButtonMapping = new BehaviorButtonMapping_1
            .BehaviorButtonMapping, this.XSo = new Set, this.GYe = new Map, this.QXd = new Map, this.KXd = new Map,
            this.wXe = void 0, this.kxm = !1, this.$So = new Set, this.YSo = new Set, this.JSo = new Set, this.zSo =
            new Set, this.ZSo = new Set, this.w6g = new Set, this.cKm = new Set, this.eyo = new Set, this.dKm =
            new Set, this.mKm = new Set, this.fKm = new Set, this.tyo = new Set, this.pdt = new Set, this.vvl =
            new Set, this.COg = new Set, this.iyo = !1, this.I9g = !1, this.oyo = !1, this.ryo = 5, this.GXe =
        () => {
                if (this.kxm) this.kxm = !1, this.wXe = TimerSystem_1.TimerSystem.Next(this.GXe,
                    SkillButtonEntityData.jXe);
                else {
                    this.wXe = void 0;
                    for (const t of this.$So) EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                        .OnSkillButtonEnableRefresh, t.GetButtonType(), -1);
                    this.$So.clear();
                    for (const i of this.YSo) EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                        .OnSkillButtonVisibleRefresh, i.GetButtonType());
                    this.YSo.clear();
                    for (const s of this.JSo) EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                        .OnSkillButtonSkillIdRefresh, s.GetButtonType());
                    this.JSo.clear();
                    for (const h of this.zSo) EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                        .OnSkillButtonIconPathRefresh, h.GetButtonType());
                    this.zSo.clear();
                    for (const e of this.ZSo) EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                        .OnSkillButtonDynamicEffectRefresh, e.GetButtonType());
                    this.ZSo.clear();
                    for (const o of this.w6g) EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                        .OnSkillButtonCustomRefresh, o.GetButtonType(), o.GetCustomHdMarkFrom());
                    this.w6g.clear();
                    for (const n of this.tyo) EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                        .OnSkillButtonCdRefresh, n.GetButtonType());
                    this.tyo.clear();
                    for (const r of this.pdt) EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                        .OnSkillButtonAttributeRefresh, r.GetButtonType());
                    this.pdt.clear();
                    for (const f of this.cKm) EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                        .OnBehaviorButtonEnableRefresh, f.ButtonType);
                    this.cKm.clear();
                    for (const a of this.eyo) EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                        .OnBehaviorButtonVisibleRefresh, a.ButtonType);
                    this.eyo.clear();
                    for (const l of this.dKm) EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                        .OnBehaviorButtonSkillIdRefresh, l.ButtonType);
                    this.dKm.clear();
                    for (const v of this.mKm) EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                        .OnBehaviorButtonIconPathRefresh, v.ButtonType);
                    this.mKm.clear();
                    for (const _ of this.fKm) EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                        .OnBehaviorButtonDynamicEffectRefresh, _.ButtonType);
                    this.fKm.clear(), this.iyo && (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                            .OnSkillButtonIndexRefresh), this.iyo = !1), this.I9g && (EventSystem_1.EventSystem
                            .Emit(EventDefine_1.EEventName.OnMotorPadSkillButtonIndexRefresh), this.I9g = !1), this
                        .oyo && (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSkillButtonDataRefresh,
                            this.ryo), this.oyo = !1);
                    for (const u of this.vvl) EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                        .OnSkillButtonLongPressRefresh, u.GetButtonType());
                    this.vvl.clear();
                    for (const S of this.COg) EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                        .OnSkillButtonSlideControlRefresh, S.GetButtonType());
                    this.COg.clear()
                }
            }, this.nyo = (t, i) => {
                var s, h = this.SkillButtonDataMap.get(7);
                h && h.IsUseItem && (s = h.IsEnable(), h.RefreshIsEnable(), this.IsCurEntity) && (s !== h
                .IsEnable() && this.$So.add(h), this.VXe())
            }, this.syo = () => {
                var t, i, s, h, e = this.SkillButtonDataMap.get(9);
                e && (t = e.GetSkillId(), i = e.GetSkillTexturePath(), e.RefreshSkillId(), e
                        .RefreshSkillTexturePath(), s = e.GetSkillId(), h = e.GetSkillTexturePath(), t !== s && (e
                            .RefreshIsEnable(), this.IsCurEntity) && (this.JSo.add(e), this.VXe()), i !== h) && this
                    .IsCurEntity && (this.zSo.add(e), this.VXe())
            }, this.Luf = t => {
                this.syo()
            }, this.ayo = (t, i) => {
                var s, h = this.SkillButtonDataMap.get(9);
                h && !h.GetIsVisionEnableInAir() && (s = h.IsEnable(), h.RefreshIsEnable(), this.IsCurEntity && h
                    .IsEnable() !== s) && (this.$So.add(h), this.VXe())
            }, this.M6l = t => {
                t.IsRolePassenger(!0) && this.Ai_(!0, t)
            }, this.E6l = t => {
                t.IsRolePassenger(!0) && this.Ai_(!1, t)
            }, this.yKl = (t, i) => {
                i === InputEnums_1.EInputAction.跳跃 ? (this.RefreshEnableByButtonType(1), t || EventSystem_1
                        .EventSystem.Emit(EventDefine_1.EEventName.SkillLongPressEnd, InputEnums_1.EInputAction.跳跃)
                        ) : i === InputEnums_1.EInputAction.闪避 ? this.RefreshEnableByButtonType(5) : i ===
                    InputEnums_1.EInputAction.技能1 && this.RefreshEnableByButtonType(6)
            }, this.H6l = (t, i) => {
                var s = this.SkillButtonDataMap.get(5);
                s && (s.RemainingCountVehicleSkill = i, this.RefreshEnableByButtonType(5), this.IsCurEntity) && (
                    this.tyo.add(s), this.VXe())
            }, this.vWu = (t, i, s, h) => {
                var e, o = this.SkillButtonDataMap.get(6);
                o && (e = o.IsShowLongPress(), o.RefreshIsShowLongPress(), this.IsCurEntity) && o
                .IsShowLongPress() !== e && (this.vvl.add(o), this.VXe()), this.RefreshEnableByButtonType(6)
            }, this.hyo = (t, i) => {
                t = this.AttributeIdTagSkillButtonMapping.Get(t);
                if (t)
                    for (const n of t) {
                        var s = n.AttributeId,
                            h = n.MaxAttributeId,
                            e = (n.RefreshAttributeId(), n.AttributeId),
                            o = n.MaxAttributeId;
                        s === e && h === o || (n.RefreshFrameSpriteColor(), this.AttributeIdSkillButtonMapping
                            .RemoveSingle(s, n), this.AttributeIdSkillButtonMapping.RemoveSingle(h, n), 0 < e &&
                            (this.AttributeIdSkillButtonMapping.AddSingle(e, n), this
                                .AttributeIdSkillButtonMapping.AddSingle(o, n), this.lyo(e), this.lyo(o)), s = n
                            .IsEnable(), n.RefreshIsEnable(), this.IsCurEntity && (this.pdt.add(n), s !== n
                                .IsEnable() && this.$So.add(n), this.VXe()))
                    }
            }, this.XXd = (t, i) => {
                t = this.FormationAttrIdTagSkillButtonMapping.Get(t);
                if (t)
                    for (const e of t) {
                        var s = e.FormationAttributeId,
                            h = (e.RefreshFormationAttributeId(), e.FormationAttributeId);
                        s !== h && (e.RefreshFrameSpriteColor(), 0 < s && this.FormationAttrIdSkillButtonMapping
                            .RemoveSingle(s, e), 0 < h && (this.FormationAttrIdSkillButtonMapping.AddSingle(h,
                                e), this.YXd(h)), s = e.IsEnable(), e.RefreshIsEnable(), this.IsCurEntity) && (
                            this.pdt.add(e), s !== e.IsEnable() && this.$So.add(e), this.VXe())
                    }
            }, this.uyo = (t, i) => {
                t = this.GetSkillButtonDataByEnableTag(t);
                if (t)
                    for (const h of t) {
                        let t = !1;
                        var s = h.IsEnable();
                        s && i || (t = i ? (h.SetEnable(!0, 1), !0) : (h.RefreshIsEnable(), h.IsEnable() !== s),
                            this.IsCurEntity && t && (this.$So.add(h), this.VXe()))
                    }
            }, this.Sri = (t, i) => {
                t = this.DisableTagSkillButtonMapping.Get(t);
                if (t)
                    for (const h of t) {
                        var s = h.IsEnable();
                        s === i && (h.RefreshIsEnable(), s = h.IsEnable() !== s, this.IsCurEntity && s) && (this.$So
                            .add(h), this.VXe())
                    }
            }, this.cyo = (i, s) => {
                var t = this.DisableSkillIdTagSkillButtonMapping.Get(i);
                if (t)
                    for (const o of t) {
                        let t = !1;
                        var h, e = o.IsEnable();
                        e === s && (s ? (h = o.GetSkillId()) && o.GetDisableSkillIdTagIds()
                            .get(i)
                            ?.has(h) && (o.SetEnable(!1, 5), t = !0) : (o.RefreshIsEnable(), t = o
                            .IsEnable() !== e), this.IsCurEntity && t) && (this.$So.add(o), this.VXe())
                    }
            }, this.VGa = (t, i) => {
                t = this.VisibleTagSkillButtonMapping.Get(t);
                if (t)
                    for (const h of t) {
                        var s = h.IsVisible();
                        s !== i && (h.RefreshIsVisible(), s = h.IsVisible() !== s, this.IsCurEntity && s) && (this
                            .YSo.add(h), this.VXe())
                    }
            }, this.Jrt = (t, i) => {
                t = this.HiddenTagSkillButtonMapping.Get(t);
                if (t)
                    for (const h of t) {
                        let t = !1;
                        var s = h.IsVisible();
                        s === i && (t = !i || h.FormationData?.IgnoreHiddenTag || h.DefaultHidden ? (h
                                .RefreshIsVisible(), h.IsVisible() !== s) : (h.SetInvisible(), !0), this
                            .IsCurEntity && t) && (this.YSo.add(h), this.VXe())
                    }
            }, this.myo = (t, i) => {
                var s = this.SkillIdTagSkillButtonMapping.Get(t);
                if (s)
                    for (const o of s) {
                        var h = o.GetSkillId(),
                            e = (i ? o.RefreshSkillIdByTag(t) : o.RefreshSkillId(), o.GetSkillId());
                        h !== e && (o.RefreshSkillTexturePath(), o.RefreshIsEnable(), this.IsCurEntity) && (this.JSo
                            .add(o), this.VXe())
                    }
            }, this.dyo = (t, i) => {
                var s = this.SkillIconTagSkillButtonMapping.Get(t);
                if (s)
                    for (const e of s) {
                        var h = e.GetSkillTexturePath();
                        i ? e.RefreshSkillTexturePathBySkillIconTag(t) : e.RefreshSkillTexturePath(), this
                            .IsCurEntity && h !== e.GetSkillTexturePath() && (this.zSo.add(e), this.VXe())
                    }
            }, this.Cyo = (t, i) => {
                t = this.DynamicEffectTagSkillButtonMapping.Get(t);
                if (t)
                    for (const s of t) s.RefreshDynamicEffect(), this.IsCurEntity && (this.ZSo.add(s), this.VXe())
            }, this.YMc = (t, i) => {
                t = this.ConfigShowLongPressTagSkillButtonMapping?.Get(t);
                if (t)
                    for (const h of t) {
                        let t = !1;
                        var s = h.GetIsConfigShowLongPress();
                        if (i) {
                            if (s) continue;
                            h.SetIsConfigShowLongPress(!0), t = !0
                        } else h.RefreshConfigIsShowLongPress(), t = h.GetIsConfigShowLongPress() !== s;
                        this.IsCurEntity && t && (this.vvl.add(h), this.VXe())
                    }
            }, this.Wpl = (t, i) => {
                var s, h, e, o, i = this.CustomHandleSkillButtonMapping?.Get(i);
                if (i)
                    for (const n of i) n.CustomHandle && (s = n.IsEnableSlideControl, h = n.CustomSkillTexturePath,
                        e = n.CustomSkillIconName, n.CustomHandle.RefreshByTagChanged(), this.IsCurEntity ? (n
                            .CustomHandle.SkillCdModifyMark && (this.tyo.add(n), this.VXe()), n.CustomHandle
                            .EnableModifyMark && (o = n.IsEnable(), n.RefreshIsEnable(), o !== n.IsEnable()) &&
                            (this.$So.add(n), this.VXe()), n.CustomHandle.CustomHdModifyMark && (n.CustomHandle
                                .CustomHdModifyMark = !1, this.w6g.add(n), this.VXe()), n.CustomHandle
                            .ClearModifyMark(), s !== n.IsEnableSlideControl && (this.COg.add(n), this.VXe()),
                            h === n.CustomSkillTexturePath && e === n.CustomSkillIconName || (n
                                .RefreshSkillTexturePath(), this.zSo.add(n), this.VXe())) : (n.CustomHandle
                            .EnableModifyMark && n.RefreshIsEnable(), n.CustomHandle.ClearModifyMark()))
            }, this.iO_ = (t, i) => {
                var s, h = this.GetSkillButtonDataByButton(7);
                h && (s = h.IsExploreAsFight, h.RefreshIsExploreAsFight(), s !== h.IsExploreAsFight) && (s = h
                    .IsEnable(), h.RefreshIsEnable(), this.IsCurEntity) && s !== h.IsEnable() && (this.$So.add(
                    h), this.VXe())
            }, this.gyo = (t, i) => {
                this.IsCurEntity && (ModelManager_1.ModelManager.SkillButtonUiModel.RefreshSkillButtonIndexByTag(
                    this.SkillButtonIndexConfig, this.EntityHandle, t, i), this.iyo = !0, this.VXe())
            }, this.T9g = (t, i) => {
                this.IsCurEntity && (ModelManager_1.ModelManager.SkillButtonUiModel.RefreshMotorPadSkillButtonIndex(
                    this.SkillButtonIndexConfig, this.EntityHandle), this.I9g = !0, this.VXe())
            }, this._yo = (t, i, s) => {
                if (this.RefreshSkillButtonEnableByAttributeId(t), this.IsCurEntity) {
                    t = this.GetSkillButtonDataByAttributeId(t);
                    if (t) {
                        for (const h of t) this.pdt.add(h);
                        this.VXe()
                    }
                }
            }, this.zXd = (t, i, s) => {
                if (this.RefreshSkillButtonEnableByFormationAttrId(t), this.IsCurEntity) {
                    var h = this.FormationAttrIdSkillButtonMapping.Get(t);
                    if (h) {
                        for (const e of h) e.FormationAttributeId === t && this.pdt.add(e);
                        this.VXe()
                    }
                }
            }, this.gKm = (t, i) => {
                t = this.DisableTagBehaviorButtonMapping.Get(t);
                if (t)
                    for (const h of t) {
                        var s = h.IsEnable();
                        s === i && (h.RefreshIsEnable(), s = h.IsEnable() !== s, this.IsCurEntity && s) && (this.cKm
                            .add(h), this.VXe())
                    }
            }, this.CKm = (i, s) => {
                var t = this.DisableSkillIdTagBehaviorButtonMapping.Get(i);
                if (t)
                    for (const o of t) {
                        let t = !1;
                        var h, e = o.IsEnable();
                        e === s && (s ? (h = o.GetSkillId()) && o.GetDisableSkillIdTagIds()
                            .get(i)
                            ?.has(h) && (o.SetEnable(!1), t = !0) : (o.RefreshIsEnable(), t = o.IsEnable() !==
                                e), this.IsCurEntity && t) && (this.cKm.add(o), this.VXe())
                    }
            }, this.pyo = (t, i) => {
                t = this.KSo.Get(t);
                if (t)
                    for (const h of t) {
                        var s = h.IsVisible();
                        s !== i && (h.RefreshIsVisible(), s = h.IsVisible() !== s, this.IsCurEntity && s) && (this
                            .eyo.add(h), this.VXe())
                    }
            }, this.fyo = (t, i) => {
                t = this.QSo.Get(t);
                if (t)
                    for (const h of t) {
                        var s = h.IsVisible();
                        s === i && (h.RefreshIsVisible(), s = h.IsVisible() !== s, this.IsCurEntity && s) && (this
                            .eyo.add(h), this.VXe())
                    }
            }, this.pKm = (t, i) => {
                t = this.SkillIdTagBehaviorButtonMapping.Get(t);
                if (t)
                    for (const e of t) {
                        var s = e.GetSkillId(),
                            h = (e.RefreshSkillId(), e.GetSkillId());
                        s !== h && (e.RefreshSkillTexturePath(), e.RefreshIsEnable(), this.IsCurEntity) && (this.dKm
                            .add(e), this.VXe())
                    }
            }, this.vKm = (t, i) => {
                var s = this.SkillIconTagBehaviorButtonMapping.Get(t);
                if (s)
                    for (const e of s) {
                        var h = e.GetSkillTexturePath();
                        i ? e.RefreshSkillTexturePathBySkillIconTag(t) : e.RefreshSkillTexturePath(), this
                            .IsCurEntity && h !== e.GetSkillTexturePath() && (this.mKm.add(e), this.VXe())
                    }
            }, this.yKm = (t, i) => {
                t = this.DynamicEffectTagBehaviorButtonMapping.Get(t);
                if (t)
                    for (const s of t) s.RefreshDynamicEffect(), this.IsCurEntity && (this.fKm.add(s), this.VXe())
            }
    }
    Init(t, i) {
        t = (this.EntityHandle = t)
            .Entity, this.IsCurEntity = i, this.RoleId = SkillButtonUiController_1.SkillButtonUiController
            .GetRoleId(t), this.RoleConfig = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(this.RoleId),
            this.AttributeComponent = t.GetComponent(186), this.GameplayTagComponent = t.GetComponent(221), this
            .SkillComponent = t.GetComponent(45), this.CharacterSkillCdComponent = t.GetComponent(224), this.Cvl = t
            .GetComponent(246), i = ConfigManager_1.ConfigManager.SkillButtonConfig;
        this.SkillButtonConfigList = i.GetAllSkillButtonConfig(this.RoleId), this.SkillCommonButtonConfigList = i
            .GetAllSkillCommonButtonConfig(), 2 === this.RoleConfig.RoleType && (this.SkillButtonIndexConfig = i
                .GetSkillIndexConfig(this.RoleId), this.SkillButtonIndexConfig) || (this.SkillButtonIndexConfig = i
                .GetSkillIndexConfig(0)), this.vyo(), this.Myo(), this.c$e(), this.IsCurEntity && this
            .RefreshBehaviorButtonState()
    }
    OnChangeRole(t) {
        if (this.IsCurEntity = t) {
            for (const i of this.SkillButtonDataMap.values()) i.RefreshSkillTexturePath();
            this.RefreshBehaviorButtonState(), this.kxm = !0
        } else this.OXe()
    }
    Clear() {
        this.Eyo();
        for (const t of this.SkillButtonDataMap.values()) t.Reset();
        this.SkillButtonDataMap = void 0, this.BehaviorButtonDataMap.clear(), this.BehaviorButtonDataMap = void 0,
            this.AttributeIdSkillButtonMapping = void 0, this.AttributeIdTagSkillButtonMapping = void 0, this
            .FormationAttrIdSkillButtonMapping = void 0, this.FormationAttrIdTagSkillButtonMapping = void 0, this
            .EnableTagSkillButtonMapping = void 0, this.DisableTagSkillButtonMapping = void 0, this
            .DisableSkillIdTagSkillButtonMapping = void 0, this.VisibleTagSkillButtonMapping = void 0, this
            .HiddenTagSkillButtonMapping = void 0, this.DynamicEffectTagSkillButtonMapping = void 0, this
            .ConfigShowLongPressTagSkillButtonMapping = void 0, this.SkillIconTagSkillButtonMapping = void 0, this
            .SkillIdTagSkillButtonMapping = void 0;
        for (const i of this.XSo) i?.EndTask();
        this.XSo = void 0, this.KXd.clear(), this.GYe = void 0, this.QXd = void 0, this.KSo = void 0, this.QSo =
            void 0, this.CustomHandleSkillButtonMapping = void 0, this.EntityHandle = void 0, this.RoleId = void 0,
            this.AttributeComponent = void 0, this.GameplayTagComponent = void 0, this.SkillComponent = void 0, this
            .CharacterSkillCdComponent = void 0, this.SkillButtonConfigList = void 0, this
            .SkillCommonButtonConfigList = void 0, this.SkillButtonIndexConfig = void 0
    }
    vyo() {
        for (const a of SkillButtonUiDefine_1.skillButtonActionList) {
            var t = new SkillButtonData_1.SkillButtonData;
            this.SkillButtonDataMap.set(a, t)
        }
        if (!(this.RoleId <= 0)) {
            var i = 1 === this.RoleConfig.RoleType,
                s = this.SkillButtonConfigList,
                h = this.SkillCommonButtonConfigList,
                e = ModelManager_1.ModelManager.SkillButtonUiModel.SkillPriorityButtonConfigMap;
            if (s)
                for (const l of s) {
                    var o = l.ButtonType,
                        n = this.GetSkillButtonDataByButton(o);
                    i && !commonRoleSkillButtonTypes.has(o) ? CombatLog_1.CombatLog.Error("BattleUi", this
                        .EntityHandle?.Entity, "技能按钮配置错误，常规角色的不允许配置该技能类型", ["roleId", this.RoleId], [
                            "ButtonType", o
                        ]) : n && (o = e.get(o), this.Syo(n, l, o))
                }
            if (h)
                for (const v of h) {
                    var r = v.ButtonType,
                        f = this.GetSkillButtonDataByButton(r);
                    f && void 0 === f.Config && (this.Syo(f, v), 11 === r) && (f.SetDefaultHidden(!0), (r = this
                        .GetSkillButtonDataByButton(4)) && (f.DefaultSkillId = r.DefaultSkillId, f
                        .RefreshSkillId()), f.RefreshIsVisible(), f.RefreshIsEnable())
                }
        }
    }
    Syo(t, i, s) {
        t.Refresh(this.EntityHandle, i, 0, s), this.AttributeIdSkillButtonMapping.AddSingle(t.AttributeId, t), this
            .AttributeIdSkillButtonMapping.AddSingle(t.MaxAttributeId, t);
        for (const h of t.AttributeIdTagMap.keys()) this.AttributeIdTagSkillButtonMapping.AddSingle(h, t);
        0 < t.FormationAttributeId && this.FormationAttrIdSkillButtonMapping.AddSingle(t.FormationAttributeId, t);
        for (const e of t.FormationAttributeIdTagMap.keys()) this.FormationAttrIdTagSkillButtonMapping.AddSingle(e,
            t);
        this.EnableTagSkillButtonMapping.Add(t.GetEnableTagIds(), t), this.DisableTagSkillButtonMapping.Add(t
                .GetDisableTagIds(), t), this.DisableSkillIdTagSkillButtonMapping.Add(t.GetDisableSkillIdTagIds()
                .keys(), t), this.VisibleTagSkillButtonMapping.Add(t.GetVisibleTagIds(), t), this
            .HiddenTagSkillButtonMapping.Add(t.GetHiddenTagIds(), t), this.DynamicEffectTagSkillButtonMapping.Add(t
                .DynamicEffectTagIdMap.keys(), t), this.ConfigShowLongPressTagSkillButtonMapping.Add(t
                .ConfigShowLongPressTagIds, t), this.SkillIconTagSkillButtonMapping.Add(t.SkillIconTagIds, t);
        for (const o of t.SkillIdTagMap.keys()) this.SkillIdTagSkillButtonMapping.AddSingle(o, t);
        t.GetActionType() === InputEnums_1.EInputAction.幻象2 && this.SkillIdTagSkillButtonMapping.AddSingle(
                SkillButtonData_1.controlVisionTagId, t), t.CustomHandle && 0 < t.CustomHandle.TagIds.length && this
            .CustomHandleSkillButtonMapping.Add(t.CustomHandle.TagIds, t)
    }
    Myo() {
        for (const i of ConfigManager_1.ConfigManager.SkillButtonConfig.GetAllBehaviorCommonButtonConfig())
            if (0 !== i.ButtonType) {
                var t = new BehaviorButtonData_1.BehaviorButtonData;
                t.Refresh(this.EntityHandle, i), this.BehaviorButtonDataMap.set(t.ButtonType, t), this
                    .DisableTagBehaviorButtonMapping.Add(t.DisableTagIds, t), this
                    .DisableSkillIdTagBehaviorButtonMapping.Add(t.DisableSkillIdTagIds.keys(), t), this.KSo.Add(t
                        .VisibleTagIds, t), this.QSo.Add(t.HiddenTagIds, t), this
                    .DynamicEffectTagBehaviorButtonMapping.Add(t.DynamicEffectTagIdMap.keys(), t), this
                    .SkillIconTagBehaviorButtonMapping.Add(t.SkillIconTagIds, t);
                for (const s of t.SkillIdTagMap.keys()) this.SkillIdTagBehaviorButtonMapping.AddSingle(s, t)
            }
    }
    c$e() {
        this.yyo(), this.Iyo(), EventSystem_1.EventSystem.AddWithTarget(this.EntityHandle, EventDefine_1.EEventName
            .EntityVisionSkillChanged, this.syo), EventSystem_1.EventSystem.AddWithTarget(this.EntityHandle
            .Entity, EventDefine_1.EEventName.EntityVisionPosChanged, this.Luf), EventSystem_1.EventSystem.Add(
            EventDefine_1.EEventName.OnRefreshSpecialItemAllowReqUse, this.nyo), EventSystem_1.EventSystem.Add(
            EventDefine_1.EEventName.OnVehicleSkillUsableCountChanged, this.H6l), EventSystem_1.EventSystem.Add(
            EventDefine_1.EEventName.OnVehicleSkillEnableChanged, this.yKl), EventSystem_1.EventSystem.Add(
            EventDefine_1.EEventName.OnEnterVehicle, this.M6l), EventSystem_1.EventSystem.Add(EventDefine_1
            .EEventName.OnLeaveVehicle, this.E6l), EventSystem_1.EventSystem.AddWithTarget(this.EntityHandle
            .Entity, EventDefine_1.EEventName.CharHoldingHandsChanged, this.vWu)
    }
    yyo() {
        if (!(this.RoleId <= 0)) {
            for (const o of this.SkillButtonDataMap.values())
                if (o.GetEntityHandle()) {
                    for (const n of o.AttributeIdTagMap.keys()) this.Tyo(n, this.hyo);
                    for (const r of o.FormationAttributeIdTagMap.keys()) this.Tyo(r, this.XXd);
                    for (const f of o.GetEnableTagIds()) this.Tyo(f, this.uyo);
                    for (const a of o.GetDisableTagIds()) this.Tyo(a, this.Sri);
                    for (const l of o.GetDisableSkillIdTagIds()
                            .keys()) this.Tyo(l, this.cyo);
                    for (const v of o.GetVisibleTagIds()) this.Tyo(v, this.VGa);
                    for (const _ of o.GetHiddenTagIds()) this.Tyo(_, this.Jrt);
                    for (const u of o.SkillIdTagMap.keys()) this.Tyo(u, this.myo);
                    for (const S of o.SkillIconTagIds) this.Tyo(S, this.dyo);
                    for (const c of o.DynamicEffectTagIdMap.keys()) this.Tyo(c, this.Cyo);
                    for (const p of o.ConfigShowLongPressTagIds) this.Tyo(p, this.YMc);
                    var t = o.CustomHandle?.TagIds;
                    if (t)
                        for (const E of t) this.Qpl(E, this.Wpl);
                    if (7 === o.GetButtonType())
                        for (const B of o.ExploreAsFightTagIds) this.Tyo(B, this.iO_)
                } for (const m of this.BehaviorButtonDataMap.values())
                if (m.EntityHandle) {
                    for (const d of m.DisableTagIds) this.Tyo(d, this.gKm);
                    for (const y of m.DisableSkillIdTagIds.keys()) this.Tyo(y, this.CKm);
                    for (const g of m.VisibleTagIds) this.Tyo(g, this.pyo);
                    for (const D of m.HiddenTagIds) this.Tyo(D, this.fyo);
                    for (const k of m.SkillIdTagMap.keys()) this.Tyo(k, this.pKm);
                    for (const C of m.SkillIconTagIds) this.Tyo(C, this.vKm);
                    for (const M of m.DynamicEffectTagIdMap.keys()) this.Tyo(M, this.yKm)
                } this.Tyo(40422668, this.ayo), this.Tyo(SkillButtonData_1.controlVisionTagId, this.syo);
            var i = this.SkillButtonIndexConfig;
            if (i) {
                var s = new Set,
                    h = ModelManager_1.ModelManager.SkillButtonUiModel.DefaultSkillButtonIndexData;
                if (i.Id === h.ButtonIndexConfigId) {
                    for (const w of h.ButtonIndexTagIdSet) s.add(w);
                    for (const T of h.ButtonTypeTagMap.keys()) s.add(T)
                } else {
                    for (const b of i.TagList)
                        for (const I of b.ArrayString) {
                            var e = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(I);
                            e && s.add(e)
                        }
                    for (const U of (2 === Info_1.Info.OperationType ? i.DesktopButtonTypeMap : i.PadButtonTypeMap)
                            .keys()) s.add(U)
                }
                for (const A of s) this.Tyo(A, this.gyo);
                for (const q of i.MotorPadButtonTypeMap.keys()) this.Tyo(q, this.T9g)
            }
        }
    }
    Iyo() {
        if (!(this.RoleId <= 0))
            for (const s of this.SkillButtonDataMap.values()) {
                var t, i;
                s.GetEntityHandle() && (t = s.AttributeId, i = s.MaxAttributeId, !t || t <= 0 || !i || i <= 0 || (
                    this.lyo(t), this.lyo(i)))
            }
    }
    Tyo(i, s) {
        let h = void 0;
        if (h = "string" == typeof i ? GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(i) : i) {
            let t = this.KXd.get(h);
            if (t) {
                if (t.has(s)) return;
                t.add(s)
            } else(t = new Set)
                .add(s), this.KXd.set(h, t);
            i = this.GameplayTagComponent.ListenForTagAddOrRemove(h, s);
            i && this.XSo.add(i)
        }
    }
    Qpl(t, i) {
        t && (t = this.GameplayTagComponent.ListenForTagAnyCountChanged(t, i)) && this.XSo.add(t)
    }
    lyo(t) {
        this.GYe.has(t) || (this.AttributeComponent.AddListener(t, this._yo, "SkillButtonUiController"), this.GYe
            .set(t, this._yo))
    }
    YXd(t) {
        this.QXd.has(t) || (ControllerHolder_1.ControllerHolder.FormationAttributeController.AddValueListener(t,
            this.zXd), ControllerHolder_1.ControllerHolder.FormationAttributeController.AddMaxListener(t,
            this.zXd), this.QXd.set(t, this.zXd))
    }
    VXe() {
        if (this.wXe) {
            var t = TimerSystem_1.TimerSystem.GetNextRemainTime(this.wXe);
            if (t <= 1) return;
            CombatLog_1.CombatLog.Error("BattleUi", this.EntityHandle?.Entity, "技能按钮NextTimer异常", ["刷新时间", t]),
                TimerSystem_1.TimerSystem.Has(this.wXe) && TimerSystem_1.TimerSystem.Remove(this.wXe)
        }
        this.wXe = TimerSystem_1.TimerSystem.Next(this.GXe, SkillButtonEntityData.jXe)
    }
    OXe() {
        TimerSystem_1.TimerSystem.Has(this.wXe) ? TimerSystem_1.TimerSystem.Remove(this.wXe) : this.wXe &&
            CombatLog_1.CombatLog.Error("BattleUi", this.EntityHandle?.Entity,
                "技能按钮NextTimer异常, 计时器已经非法，但仍持有Handle"), this.wXe = void 0, this.kxm = !1, this.$So.clear(), this.YSo
            .clear(), this.JSo.clear(), this.zSo.clear(), this.ZSo.clear(), this.w6g.clear(), this.tyo.clear(), this
            .pdt.clear(), this.cKm.clear(), this.eyo.clear(), this.dKm.clear(), this.mKm.clear(), this.fKm.clear(),
            this.vvl.clear(), this.COg.clear(), this.iyo = !1, this.I9g = !1, this.oyo = !1
    }
    RefreshSkillButtonData(t) {
        CombatLog_1.CombatLog.Info("BattleUi", this.EntityHandle?.Entity, "整体刷新技能按钮", ["原因", t], ["多次调用", this
            .oyo]), this.oyo ? t < this.ryo && (this.ryo = t) : (this.oyo = !0, this.ryo = t, this.VXe())
    }
    RefreshBehaviorButtonState() {
        var t, i, s;
        this.EntityHandle?.Valid && (s = this.EntityHandle.Entity.GetComponent(189)
            .DirectionState, (i = this.GetBehaviorButtonDataByButton(101)) && (t = s ===
                CharacterUnifiedStateTypes_1.ECharDirectionState.AimDirection ? 1 : 0, i.State !== t) && (i
                .State = t, t = i.GetSkillTexturePath(), i.RefreshSkillTexturePath(), this.IsCurEntity) && t !==
            i.GetSkillTexturePath() && (this.mKm.add(i), this.VXe()), t = this.GetBehaviorButtonDataByButton(
                102)) && (i = s === CharacterUnifiedStateTypes_1.ECharDirectionState.LockDirection ? 1 : 0, t
            .State !== i) && (t.State = i, s = t.GetSkillTexturePath(), t.RefreshSkillTexturePath(), this
            .IsCurEntity) && s !== t.GetSkillTexturePath() && (this.mKm.add(t), this.VXe())
    }
    Ai_(t, i) {
        var s, h = this.SkillButtonDataMap.get(1);
        h && (s = h.IsShowLongPress(), h.RefreshIsShowLongPress(), this.IsCurEntity) && h.IsShowLongPress() !== s &&
            (this.vvl.add(h), this.VXe()), this.RefreshEnableByButtonType(1), this.Cvl?.IsVehicleType(
            "Gongduola") && (this.RefreshEnableByButtonType(7), this.RefreshEnableByButtonType(5), this
                .RefreshEnableByButtonType(6))
    }
    RefreshSkillButtonEnableByAttributeId(t) {
        t = this.GetSkillButtonDataByAttributeId(t);
        if (t)
            for (const s of t) {
                var i = s.IsEnable();
                s.RefreshIsEnable(), this.IsCurEntity && i !== s.IsEnable() && (this.$So.add(s), this.VXe())
            }
    }
    RefreshSkillButtonEnableByFormationAttrId(t) {
        t = this.FormationAttrIdSkillButtonMapping.Get(t);
        if (t)
            for (const s of t) {
                var i = s.IsEnable();
                s.RefreshIsEnable(), this.IsCurEntity && i !== s.IsEnable() && (this.$So.add(s), this.VXe())
            }
    }
    RefreshSkillButtonExplorePhantomSkillId(t) {
        var i, t = this.GetSkillButtonDataByButton(t);
        t && (i = t.GetSkillId(), t.RefreshSkillId(), t.RefreshSkillTexturePath(), t.RefreshIsEnable(), this
            .IsCurEntity ? i !== t.GetSkillId() && (this.JSo.add(t), this.VXe()) : t.SetExploreSkillChange(!1))
    }
    RefreshEnableByInputEvent(t, i) {
        for (const h of this.SkillButtonDataMap.values()) {
            var s;
            h.GetActionType() === t && (s = h.IsEnable(), h.RefreshIsEnable(), this.IsCurEntity && s !== h
            .IsEnable()) && (this.$So.add(h), this.VXe())
        }
    }
    RefreshVisibleByInputEvent(t, i) {
        for (const h of this.SkillButtonDataMap.values()) {
            var s;
            h.GetActionType() === t && (s = h.IsVisible(), i ? h.RefreshIsVisible() : h.SetInvisible(), this
                .IsCurEntity && s !== h.IsVisible()) && (this.YSo.add(h), this.VXe())
        }
    }
    RefreshEnableByButtonType(t) {
        var i, t = this.GetSkillButtonDataByButton(t);
        t && (i = t.IsEnable(), t.RefreshIsEnable(), this.IsCurEntity) && i !== t.IsEnable() && (this.$So.add(t),
            this.VXe())
    }
    RefreshVisibleByButtonType(t) {
        var i, t = this.GetSkillButtonDataByButton(t);
        t && (i = t.IsVisible(), t.RefreshIsVisible(), this.IsCurEntity) && i !== t.IsVisible() && (this.YSo.add(t),
            this.VXe())
    }
    RefreshVisibleByBehaviorType(t) {
        var i, t = this.GetBehaviorButtonDataByButton(t);
        t && (i = t.IsVisible(), t.RefreshIsVisible(), this.IsCurEntity) && i !== t.IsVisible() && (this.eyo.add(t),
            this.VXe())
    }
    RefreshSkillTexturePath(t) {
        var i, t = this.GetSkillButtonDataByButton(t);
        t && (i = t.GetSkillTexturePath(), t.RefreshSkillTexturePath(), this.IsCurEntity) && i !== t
            .GetSkillTexturePath() && (this.zSo.add(t), this.VXe())
    }
    RefreshSkillCd(t) {
        for (const i of this.SkillButtonDataMap.values()) i.GetSkillId() === t && (i.RefreshIsEnable(), this
            .IsCurEntity) && (this.tyo.add(i), this.VXe())
    }
    ExecuteMultiSkillIdChanged(t, i) {
        let s = void 0;
        if (0 !== i) {
            if (!(s = this.SkillButtonDataMap.get(9))
                ?.RefreshVisionMultiSkillInfo(t, i)) return
        } else s = this.GetSkillButtonDataBySkillId(t.FirstSkillId);
        s && (s.RefreshIsEnable(), this.IsCurEntity) && (this.tyo.add(s), this.zSo.add(s), this.VXe())
    }
    ExecuteMultiSkillEnable(t, i) {
        let s = void 0;
        if (0 !== i) {
            if (!(s = this.SkillButtonDataMap.get(9))
                ?.RefreshVisionMultiSkillInfo(t, i)) return
        } else s = this.GetSkillButtonDataBySkillId(t.FirstSkillId);
        s && (s.RefreshIsEnable(), this.IsCurEntity) && (this.tyo.add(s), this.VXe())
    }
    Eyo() {
        this.EntityHandle?.Valid && (EventSystem_1.EventSystem.RemoveWithTarget(this.EntityHandle, EventDefine_1
                    .EEventName.EntityVisionSkillChanged, this.syo), EventSystem_1.EventSystem.RemoveWithTarget(this
                    .EntityHandle.Entity, EventDefine_1.EEventName.EntityVisionPosChanged, this.Luf), EventSystem_1
                .EventSystem.RemoveWithTarget(this.EntityHandle.Entity, EventDefine_1.EEventName
                    .CharHoldingHandsChanged, this.vWu), this.Lyo(), this.Dyo()), this.JXd(), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.OnRefreshSpecialItemAllowReqUse, this.nyo), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.OnVehicleSkillUsableCountChanged, this.H6l), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.OnVehicleSkillEnableChanged, this.yKl), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.OnEnterVehicle, this.M6l), EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.OnLeaveVehicle, this.E6l), this.OXe()
    }
    Lyo() {
        for (const t of this.XSo) t?.EndTask();
        this.XSo.clear(), this.KXd.clear()
    }
    Dyo() {
        for (var [t, i] of this.GYe) this.AttributeComponent.RemoveListener(t, i)
    }
    JXd() {
        for (var [t, i] of this.QXd) ControllerHolder_1.ControllerHolder.FormationAttributeController
            .RemoveValueListener(t, i), ControllerHolder_1.ControllerHolder.FormationAttributeController
            .RemoveMaxListener(t, i)
    }
    GetSkillButtonDataByButton(t) {
        return this.SkillButtonDataMap.get(t)
    }
    GetBehaviorButtonDataByButton(t) {
        return this.BehaviorButtonDataMap.get(t)
    }
    GetSkillButtonDataBySkillId(t) {
        for (const i of this.SkillButtonDataMap.values())
            if (i.GetSkillId() === t) return i
    }
    GetSkillButtonDataByAttributeId(t) {
        return this.AttributeIdSkillButtonMapping.Get(t)
    }
    GetSkillButtonDataByEnableTag(t) {
        return this.EnableTagSkillButtonMapping.Get(t)
    }
    ClearNextTickAfterRefreshAllBattleSkillItems() {
        this.OXe()
    }
    OnInputControllerChange(t, i) {
        if (this.SkillButtonDataMap)
            for (const n of this.SkillButtonDataMap.values()) {
                var s, h, e, o;
                n.CustomHandle && (s = n.IsEnableSlideControl, h = n.CustomSkillTexturePath, e = n
                    .CustomSkillIconName, n.CustomHandle.RefreshOnInputControllerChange()) && (this
                    .IsCurEntity ? (n.CustomHandle.SkillCdModifyMark && (this.tyo.add(n), this.VXe()), n
                        .CustomHandle.EnableModifyMark && (o = n.IsEnable(), n.RefreshIsEnable(), o !== n
                            .IsEnable()) && (this.$So.add(n), this.VXe()), n.CustomHandle.CustomHdModifyMark &&
                        (n.CustomHandle.CustomHdModifyMark = !1, this.w6g.add(n), this.VXe()), n.CustomHandle
                        .ClearModifyMark(), s !== n.IsEnableSlideControl && (this.COg.add(n), this.VXe()), h ===
                        n.CustomSkillTexturePath && e === n.CustomSkillIconName || (n.RefreshSkillTexturePath(),
                            this.zSo.add(n), this.VXe())) : (n.CustomHandle.EnableModifyMark && n
                        .RefreshIsEnable(), n.CustomHandle.ClearModifyMark()))
            }
    }
    MarkMotorPadSkillIndexChanged() {
        this.IsCurEntity && (this.I9g = !0, this.VXe())
    }
}(exports.SkillButtonEntityData = SkillButtonEntityData)
.jXe = Stats_1.Stat.Create("SkillButtonEntityDataNextTick");
//# sourceMappingURL=SkillButtonEntityData.js.map
