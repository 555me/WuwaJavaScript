"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SkillButtonVehicleEntityData = void 0;
const Stats_1 = require("../../../Core/Common/Stats"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    GameplayTagUtils_1 = require("../../../Core/Utils/GameplayTagUtils"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    SkillButtonData_1 = require("./SkillButtonData"),
    SkillButtonMapping_1 = require("./SkillButtonMapping");
class SkillButtonVehicleEntityData {
    constructor() {
        this.EntityHandle = void 0, this.AttributeComponent = void 0, this.TagComponent = void 0, this
            .SkillComponent = void 0, this.SkillButtonConfigList = void 0, this.SkillButtonDataMap = new Map, this
            .AttributeIdSkillButtonMapping = new SkillButtonMapping_1.SkillButtonMapping, this
            .AttributeIdTagSkillButtonMapping = new SkillButtonMapping_1.SkillButtonMapping, this
            .EnableTagSkillButtonMapping = new SkillButtonMapping_1.SkillButtonMapping, this
            .DisableTagSkillButtonMapping = new SkillButtonMapping_1.SkillButtonMapping, this
            .DisableSkillIdTagSkillButtonMapping = new SkillButtonMapping_1.SkillButtonMapping, this
            .CustomHandleSkillButtonMapping = new SkillButtonMapping_1.SkillButtonMapping, this
            .ShowLongPressTagSkillButtonMapping = new SkillButtonMapping_1.SkillButtonMapping, this
            .DynamicEffectTagSkillButtonMapping = new SkillButtonMapping_1.SkillButtonMapping, this
            .SkillIconTagSkillButtonMapping = new SkillButtonMapping_1.SkillButtonMapping, this
            .SkillIdTagSkillButtonMapping = new SkillButtonMapping_1.SkillButtonMapping, this.XSo = new Set, this
            .GYe = new Map, this.wXe = void 0, this.$So = new Set, this.YSo = new Set, this.JSo = new Set, this
            .zSo = new Set, this.ZSo = new Set, this.w6g = new Set, this.Vvp = new Set, this.tyo = new Set, this
            .pdt = new Set, this.oyo = !1, this.ryo = 5, this.GXe = () => {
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
                for (const o of this.ZSo) EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                    .OnSkillButtonDynamicEffectRefresh, o.GetButtonType());
                this.ZSo.clear();
                for (const e of this.w6g) EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                    .OnSkillButtonCustomRefresh, e[0].GetButtonType(), e[1] ?? -1, e[2] ?? 0);
                this.w6g.clear();
                for (const n of this.Vvp) EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                    .OnSkillButtonCustomRefresh, n.GetButtonType(), 101);
                this.Vvp.clear();
                for (const r of this.tyo) EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                    .OnSkillButtonCdRefresh, r.GetButtonType());
                this.tyo.clear();
                for (const f of this.pdt) EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                    .OnSkillButtonAttributeRefresh, f.GetButtonType());
                this.pdt.clear(), this.oyo && (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                    .OnSkillButtonDataRefresh, this.ryo), this.oyo = !1)
            }, this.hyo = (t, i) => {
                t = this.AttributeIdTagSkillButtonMapping.Get(t);
                if (t)
                    for (const n of t) {
                        var s = n.AttributeId,
                            h = n.MaxAttributeId,
                            o = (n.RefreshAttributeId(), n.AttributeId),
                            e = n.MaxAttributeId;
                        s === o && h === e || (n.RefreshFrameSpriteColor(), this.AttributeIdSkillButtonMapping
                            .RemoveSingle(s, n), this.AttributeIdSkillButtonMapping.RemoveSingle(h, n), 0 < o &&
                            (this.AttributeIdSkillButtonMapping.AddSingle(o, n), this
                                .AttributeIdSkillButtonMapping.AddSingle(e, n), this.lyo(o), this.lyo(e)), s = n
                            .IsEnable(), n.RefreshIsEnable(), this.pdt.add(n), s !== n.IsEnable() && this.$So
                            .add(n), this.VXe())
                    }
            }, this.uyo = (t, i) => {
                t = this.GetSkillButtonDataByEnableTag(t);
                if (t)
                    for (const h of t) {
                        let t = !1;
                        var s = h.IsEnable();
                        s && i || (t = i ? (h.SetEnable(!0, 1), !0) : (h.RefreshIsEnable(), h.IsEnable() !== s)) &&
                            (this.$So.add(h), this.VXe())
                    }
            }, this.Sri = (t, i) => {
                t = this.GetSkillButtonDataByDisableTag(t);
                if (t)
                    for (const h of t) {
                        let t = !1;
                        var s = h.IsEnable();
                        s === i && (t = i ? (h.SetEnable(!1, 4), !0) : (h.RefreshIsEnable(), h.IsEnable() !== s)) &&
                            (this.$So.add(h), this.VXe())
                    }
            }, this.cyo = (i, s) => {
                var t = this.GetSkillButtonDataByDisableSkillIdTag(i);
                if (t)
                    for (const e of t) {
                        let t = !1;
                        var h, o = e.IsEnable();
                        o === s && (s ? (h = e.GetSkillId()) && e.GetDisableSkillIdTagIds()
                            .get(i)
                            ?.has(h) && (e.SetEnable(!1, 5), t = !0) : (e.RefreshIsEnable(), t = e
                            .IsEnable() !== o), t) && (this.$So.add(e), this.VXe())
                    }
            }, this.myo = (t, i) => {
                var s = this.GetSkillButtonDataBySkillIdTag(t);
                if (s)
                    for (const e of s) {
                        var h = e.GetSkillId(),
                            o = (i ? e.RefreshSkillIdByTag(t) : e.RefreshSkillId(), e.GetSkillId());
                        h !== o && (e.RefreshSkillTexturePath(), e.RefreshIsEnable(), this.JSo.add(e), this.VXe())
                    }
            }, this.dyo = (t, i) => {
                var s = this.GetSkillButtonDataBySkillIconTag(t);
                if (s)
                    for (const e of s) {
                        var h = e.GetSkillTexturePath(),
                            o = (i ? e.RefreshSkillTexturePathBySkillIconTag(t) : e.RefreshSkillTexturePath(), e
                                .GetSkillTexturePath());
                        h !== o && (this.zSo.add(e), this.VXe())
                    }
            }, this.Cyo = (t, i) => {
                t = this.GetSkillButtonDataByDynamicEffectTag(t);
                if (t)
                    for (const s of t) s.RefreshDynamicEffect(), this.ZSo.add(s), this.VXe()
            }, this.Wpl = (h, o) => {
                var t = this.CustomHandleSkillButtonMapping?.Get(o);
                if (t) {
                    var i = (t, i) => {
                        var s;
                        t.RefreshByTagChanged(), t.SkillCdModifyMark && (this.tyo.add(i), this.VXe()), t
                            .EnableModifyMark && (s = i.IsEnable(), i.RefreshIsEnable(), s !== i.IsEnable()) &&
                            (this.$So.add(i), this.VXe()), t.CustomHdModifyMark && (7 === t.CustomHdMarkFrom &&
                                i.UpdateHoldRingFxRestoreTime(o, 0 < h), this.w6g.add([i, t.CustomHdMarkFrom,
                                    h]), this.VXe()), t.ClearModifyMark()
                    };
                    for (const s of t)
                        for (const e of s.CustomHandleList) i(e, s)
                }
            }, this.Hvp = (t, i) => {
                t = this.ShowLongPressTagSkillButtonMapping.Get(t);
                if (t) {
                    for (const s of t) s.RefreshConfigIsShowLongPress(), this.Vvp.add(s);
                    this.VXe()
                }
            }, this._yo = (t, i, s) => {
                this.RefreshSkillButtonEnableByAttributeId(t);
                t = this.GetSkillButtonDataByAttributeId(t);
                if (t) {
                    for (const h of t) this.pdt.add(h);
                    this.VXe()
                }
            }
    }
    Init(t) {
        var t = (this.EntityHandle = t)
            .Entity,
            i = t.GetComponent(0)
            .GetTemplateId();
        this.AttributeComponent = t.GetComponent(186), this.TagComponent = t.GetComponent(221), this
            .SkillComponent = t.GetComponent(45);
        t = ConfigManager_1.ConfigManager.SkillButtonConfig.GetAllSkillVehicleButtonConfig(i);
        if (this.SkillButtonConfigList = t)
            for (const o of t) {
                var s = o.ButtonType,
                    h = new SkillButtonData_1.SkillButtonData;
                this.SkillButtonDataMap.set(s, h), h.Refresh(this.EntityHandle, o, 2), this
                    .AttributeIdSkillButtonMapping.AddSingle(h.AttributeId, h), this.AttributeIdSkillButtonMapping
                    .AddSingle(h.MaxAttributeId, h);
                for (const e of h.AttributeIdTagMap.keys()) this.AttributeIdTagSkillButtonMapping.AddSingle(e, h);
                this.EnableTagSkillButtonMapping.Add(h.GetEnableTagIds(), h), this.DisableTagSkillButtonMapping.Add(
                        h.GetDisableTagIds(), h), this.DisableSkillIdTagSkillButtonMapping.Add(h
                        .GetDisableSkillIdTagIds()
                        .keys(), h), this.DynamicEffectTagSkillButtonMapping.Add(h.DynamicEffectTagIdMap.keys(), h),
                    this.SkillIconTagSkillButtonMapping.Add(h.SkillIconTagIds, h);
                for (const n of h.SkillIdTagMap.keys()) this.SkillIdTagSkillButtonMapping.AddSingle(n, h);
                for (const r of h.CustomHandleList) 0 < r.TagIds.length && this.CustomHandleSkillButtonMapping.Add(r
                    .TagIds, h);
                h.ConfigShowLongPressTagIds && 0 < h.ConfigShowLongPressTagIds.length && this
                    .ShowLongPressTagSkillButtonMapping.Add(h.ConfigShowLongPressTagIds, h), h
                    .ConfigHideLongPressTagIds && 0 < h.ConfigHideLongPressTagIds.length && this
                    .ShowLongPressTagSkillButtonMapping.Add(h.ConfigHideLongPressTagIds, h)
            }
        if (this.yyo(), this.Iyo(), this.SkillButtonDataMap) {
            this.VXe();
            for (const f of this.SkillButtonDataMap.values()) this.JSo.add(f)
        }
    }
    yyo() {
        for (const t of this.SkillButtonDataMap.values())
            if (t.GetEntityHandle()) {
                for (const i of t.AttributeIdTagMap.keys()) this.Tyo(i, this.hyo);
                for (const s of t.GetEnableTagIds()) this.Tyo(s, this.uyo);
                for (const h of t.GetDisableTagIds()) this.Tyo(h, this.Sri);
                for (const o of t.GetDisableSkillIdTagIds()
                        .keys()) this.Tyo(o, this.cyo);
                for (const e of t.SkillIdTagMap.keys()) this.Tyo(e, this.myo);
                for (const n of t.SkillIconTagIds) this.Tyo(n, this.dyo);
                for (const r of t.DynamicEffectTagIdMap.keys()) this.Tyo(r, this.Cyo);
                for (const f of t.CustomHandleList)
                    for (const a of f.TagIds) this.Qpl(a, this.Wpl, !0);
                for (const l of t.ConfigShowLongPressTagIds) this.Tyo(l, this.Hvp);
                for (const v of t.ConfigHideLongPressTagIds) this.Tyo(v, this.Hvp)
            }
    }
    Iyo() {
        for (const s of this.SkillButtonDataMap.values()) {
            var t, i;
            s.GetEntityHandle() && (t = s.AttributeId, i = s.MaxAttributeId, !t || t <= 0 || !i || i <= 0 || (this
                .lyo(t), this.lyo(i)))
        }
    }
    Tyo(t, i) {
        let s = void 0;
        (s = "string" == typeof t ? GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(t) : t) && (t = this
            .TagComponent.ListenForTagAddOrRemove(s, i)) && this.XSo.add(t)
    }
    Qpl(t, i, s = !1) {
        var h;
        t && ((h = this.TagComponent.ListenForTagAnyCountChanged(t, i)) && this.XSo.add(h), s) && 0 < (h = this
            .TagComponent.GetTagCount(t)) && i(h, t)
    }
    lyo(t) {
        this.GYe.has(t) || (this.AttributeComponent.AddListener(t, this._yo, "SkillButtonUiController"), this.GYe
            .set(t, this._yo))
    }
    Clear() {
        if (this.EntityHandle?.Valid) {
            this.OXe();
            for (const s of this.XSo) s?.EndTask();
            this.XSo.clear();
            for (var [t, i] of this.GYe) this.AttributeComponent.RemoveListener(t, i)
        }
        for (const h of this.SkillButtonDataMap.values()) h.Reset();
        this.SkillButtonDataMap = void 0, this.AttributeIdSkillButtonMapping = void 0, this
            .AttributeIdTagSkillButtonMapping = void 0, this.DisableTagSkillButtonMapping = void 0, this
            .DisableSkillIdTagSkillButtonMapping = void 0, this.DynamicEffectTagSkillButtonMapping = void 0, this
            .SkillIconTagSkillButtonMapping = void 0, this.SkillIdTagSkillButtonMapping = void 0;
        for (const o of this.XSo) o?.EndTask();
        this.XSo = void 0, this.GYe = void 0, this.CustomHandleSkillButtonMapping = void 0, this
            .ShowLongPressTagSkillButtonMapping = void 0, this.EntityHandle = void 0, this.AttributeComponent =
            void 0, this.TagComponent = void 0, this.SkillComponent = void 0, this.SkillButtonConfigList = void 0
    }
    VXe() {
        this.wXe || (this.wXe = TimerSystem_1.TimerSystem.Next(this.GXe, SkillButtonVehicleEntityData.jXe))
    }
    OXe() {
        this.wXe || (TimerSystem_1.TimerSystem.Has(this.wXe) && TimerSystem_1.TimerSystem.Remove(this.wXe), this
            .wXe = void 0, this.$So.clear(), this.w6g.clear(), this.Vvp.clear(), this.YSo.clear(), this.JSo
            .clear(), this.zSo.clear(), this.ZSo.clear(), this.tyo.clear(), this.pdt.clear())
    }
    RefreshSkillButtonEnableByAttributeId(t) {
        t = this.GetSkillButtonDataByAttributeId(t);
        if (t)
            for (const h of t) {
                var i = h.IsEnable(),
                    s = (h.RefreshIsEnable(), h.IsEnable());
                i !== s && (this.$So.add(h), this.VXe())
            }
    }
    RefreshSkillCd(t) {
        for (const i of this.SkillButtonDataMap.values()) i.GetSkillId() === t && (i.RefreshIsEnable(), this.tyo
            .add(i), this.VXe())
    }
    RefreshSkillButtonExplorePhantomSkillId(t) {
        var i, t = this.GetSkillButtonDataByButton(t);
        t && (i = t.GetSkillId(), t.RefreshSkillId(), t.RefreshSkillTexturePath(), t.RefreshIsEnable(), i !== t
            .GetSkillId()) && (this.JSo.add(t), this.VXe())
    }
    RefreshEnableByInputEvent(t, i) {
        for (const h of this.SkillButtonDataMap.values()) {
            var s;
            h.GetActionType() === t && (s = h.IsEnable(), h.RefreshIsEnable(), s !== h.IsEnable()) && (this.$So.add(
                h), this.VXe())
        }
    }
    RefreshVisibleByInputEvent(t, i) {
        for (const h of this.SkillButtonDataMap.values()) {
            var s;
            h.GetActionType() === t && (s = h.IsVisible(), i ? h.RefreshIsVisible() : h.SetInvisible(), s !== h
                .IsVisible()) && (this.YSo.add(h), this.VXe())
        }
    }
    RefreshEnableByButtonType(t) {
        var i, t = this.GetSkillButtonDataByButton(t);
        t && (i = t.IsEnable(), t.RefreshIsEnable(), i !== t.IsEnable()) && (this.$So.add(t), this.VXe())
    }
    RefreshVisibleByButtonType(t) {
        var i, t = this.GetSkillButtonDataByButton(t);
        t && (i = t.IsVisible(), t.RefreshIsVisible(), i !== t.IsVisible()) && (this.YSo.add(t), this.VXe())
    }
    GetSkillButtonDataByButton(t) {
        return this.SkillButtonDataMap.get(t)
    }
    GetBehaviorButtonDataByButton(t) {}
    GetSkillButtonDataBySkillId(t) {
        for (const i of this.SkillButtonDataMap.values())
            if (i.GetSkillId() === t) return i
    }
    GetSkillButtonDataByEnableTag(t) {
        return this.EnableTagSkillButtonMapping.Get(t)
    }
    GetSkillButtonDataByDisableTag(t) {
        return this.DisableTagSkillButtonMapping.Get(t)
    }
    GetSkillButtonDataByDisableSkillIdTag(t) {
        return this.DisableSkillIdTagSkillButtonMapping.Get(t)
    }
    GetSkillButtonDataBySkillIdTag(t) {
        return this.SkillIdTagSkillButtonMapping.Get(t)
    }
    GetSkillButtonDataBySkillIconTag(t) {
        return this.SkillIconTagSkillButtonMapping.Get(t)
    }
    GetSkillButtonDataByDynamicEffectTag(t) {
        return this.DynamicEffectTagSkillButtonMapping.Get(t)
    }
    GetSkillButtonDataByAttributeId(t) {
        return this.AttributeIdSkillButtonMapping.Get(t)
    }
}(exports.SkillButtonVehicleEntityData = SkillButtonVehicleEntityData)
.jXe = Stats_1.Stat.Create("SkillButtonEntityDataNextTick");
//# sourceMappingURL=SkillButtonVehicleEntityData.js.map
