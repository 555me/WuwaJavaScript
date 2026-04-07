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
        this.EntityHandle = void 0, this.AttributeComponent = void 0, this.TagComponent = void 0, this.SkillComponent = void 0, this.SkillButtonConfigList = void 0, this.SkillButtonDataMap = new Map, this.AttributeIdSkillButtonMapping = new SkillButtonMapping_1.SkillButtonMapping, this.AttributeIdTagSkillButtonMapping = new SkillButtonMapping_1.SkillButtonMapping, this.EnableTagSkillButtonMapping = new SkillButtonMapping_1.SkillButtonMapping, this.DisableTagSkillButtonMapping = new SkillButtonMapping_1.SkillButtonMapping, this.DisableSkillIdTagSkillButtonMapping = new SkillButtonMapping_1.SkillButtonMapping, this.CustomHandleSkillButtonMapping = new SkillButtonMapping_1.SkillButtonMapping, this.DynamicEffectTagSkillButtonMapping = new SkillButtonMapping_1.SkillButtonMapping, this.SkillIconTagSkillButtonMapping = new SkillButtonMapping_1.SkillButtonMapping, this.SkillIdTagSkillButtonMapping = new SkillButtonMapping_1.SkillButtonMapping, this.XSo = new Set, this.GYe = new Map, this.wXe = void 0, this.$So = new Set, this.YSo = new Set, this.JSo = new Set, this.zSo = new Set, this.ZSo = new Set, this.w6g = new Set, this.tyo = new Set, this.pdt = new Set, this.oyo = !1, this.ryo = 5, this.GXe = () => {
            this.wXe = void 0;
            for (const t of this.$So) EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSkillButtonEnableRefresh, t.GetButtonType(), -1);
            this.$So.clear();
            for (const i of this.YSo) EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSkillButtonVisibleRefresh, i.GetButtonType());
            this.YSo.clear();
            for (const s of this.JSo) EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSkillButtonSkillIdRefresh, s.GetButtonType());
            this.JSo.clear();
            for (const h of this.zSo) EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSkillButtonIconPathRefresh, h.GetButtonType());
            this.zSo.clear();
            for (const e of this.ZSo) EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSkillButtonDynamicEffectRefresh, e.GetButtonType());
            this.ZSo.clear();
            for (const o of this.w6g) EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSkillButtonCustomRefresh, o.GetButtonType(), o.GetCustomHdMarkFrom());
            this.w6g.clear();
            for (const n of this.tyo) EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSkillButtonCdRefresh, n.GetButtonType());
            this.tyo.clear();
            for (const r of this.pdt) EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSkillButtonAttributeRefresh, r.GetButtonType());
            this.pdt.clear(), this.oyo && (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSkillButtonDataRefresh, this.ryo), this.oyo = !1)
        }, this.hyo = (t, i) => {
            t = this.AttributeIdTagSkillButtonMapping.Get(t);
            if (t)
                for (const n of t) {
                    var s = n.AttributeId,
                        h = n.MaxAttributeId,
                        e = (n.RefreshAttributeId(), n.AttributeId),
                        o = n.MaxAttributeId;
                    s === e && h === o || (n.RefreshFrameSpriteColor(), this.AttributeIdSkillButtonMapping.RemoveSingle(s, n), this.AttributeIdSkillButtonMapping.RemoveSingle(h, n), 0 < e && (this.AttributeIdSkillButtonMapping.AddSingle(e, n), this.AttributeIdSkillButtonMapping.AddSingle(o, n), this.lyo(e), this.lyo(o)), s = n.IsEnable(), n.RefreshIsEnable(), this.pdt.add(n), s !== n.IsEnable() && this.$So.add(n), this.VXe())
                }
        }, this.uyo = (t, i) => {
            t = this.GetSkillButtonDataByEnableTag(t);
            if (t)
                for (const h of t) {
                    let t = !1;
                    var s = h.IsEnable();
                    s && i || (t = i ? (h.SetEnable(!0, 1), !0) : (h.RefreshIsEnable(), h.IsEnable() !== s)) && (this.$So.add(h), this.VXe())
                }
        }, this.Sri = (t, i) => {
            t = this.GetSkillButtonDataByDisableTag(t);
            if (t)
                for (const h of t) {
                    let t = !1;
                    var s = h.IsEnable();
                    s === i && (t = i ? (h.SetEnable(!1, 4), !0) : (h.RefreshIsEnable(), h.IsEnable() !== s)) && (this.$So.add(h), this.VXe())
                }
        }, this.cyo = (i, s) => {
            var t = this.GetSkillButtonDataByDisableSkillIdTag(i);
            if (t)
                for (const o of t) {
                    let t = !1;
                    var h, e = o.IsEnable();
                    e === s && (s ? (h = o.GetSkillId()) && o.GetDisableSkillIdTagIds().get(i)?.has(h) && (o.SetEnable(!1, 5), t = !0) : (o.RefreshIsEnable(), t = o.IsEnable() !== e), t) && (this.$So.add(o), this.VXe())
                }
        }, this.myo = (t, i) => {
            var s = this.GetSkillButtonDataBySkillIdTag(t);
            if (s)
                for (const o of s) {
                    var h = o.GetSkillId(),
                        e = (i ? o.RefreshSkillIdByTag(t) : o.RefreshSkillId(), o.GetSkillId());
                    h !== e && (o.RefreshSkillTexturePath(), o.RefreshIsEnable(), this.JSo.add(o), this.VXe())
                }
        }, this.dyo = (t, i) => {
            var s = this.GetSkillButtonDataBySkillIconTag(t);
            if (s)
                for (const o of s) {
                    var h = o.GetSkillTexturePath(),
                        e = (i ? o.RefreshSkillTexturePathBySkillIconTag(t) : o.RefreshSkillTexturePath(), o.GetSkillTexturePath());
                    h !== e && (this.zSo.add(o), this.VXe())
                }
        }, this.Cyo = (t, i) => {
            t = this.GetSkillButtonDataByDynamicEffectTag(t);
            if (t)
                for (const s of t) s.RefreshDynamicEffect(), this.ZSo.add(s), this.VXe()
        }, this.Wpl = (t, i) => {
            var s, i = this.CustomHandleSkillButtonMapping?.Get(i);
            if (i)
                for (const h of i) h.CustomHandle && (h.CustomHandle.RefreshByTagChanged(), h.CustomHandle.SkillCdModifyMark && (this.tyo.add(h), this.VXe()), h.CustomHandle.EnableModifyMark && (s = h.IsEnable(), h.RefreshIsEnable(), s !== h.IsEnable()) && (this.$So.add(h), this.VXe()), h.CustomHandle.CustomHdModifyMark && (h.CustomHandle.CustomHdModifyMark = !1, this.w6g.add(h), this.VXe()), h.CustomHandle.ClearModifyMark())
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
        var t = (this.EntityHandle = t).Entity,
            i = t.GetComponent(0).GetTemplateId();
        this.AttributeComponent = t.GetComponent(185), this.TagComponent = t.GetComponent(220), this.SkillComponent = t.GetComponent(45);
        t = ConfigManager_1.ConfigManager.SkillButtonConfig.GetAllSkillVehicleButtonConfig(i);
        if (this.SkillButtonConfigList = t)
            for (const e of t) {
                var s = e.ButtonType,
                    h = new SkillButtonData_1.SkillButtonData;
                this.SkillButtonDataMap.set(s, h), h.Refresh(this.EntityHandle, e, 2), this.AttributeIdSkillButtonMapping.AddSingle(h.AttributeId, h), this.AttributeIdSkillButtonMapping.AddSingle(h.MaxAttributeId, h);
                for (const o of h.AttributeIdTagMap.keys()) this.AttributeIdTagSkillButtonMapping.AddSingle(o, h);
                this.EnableTagSkillButtonMapping.Add(h.GetEnableTagIds(), h), this.DisableTagSkillButtonMapping.Add(h.GetDisableTagIds(), h), this.DisableSkillIdTagSkillButtonMapping.Add(h.GetDisableSkillIdTagIds().keys(), h), this.DynamicEffectTagSkillButtonMapping.Add(h.DynamicEffectTagIdMap.keys(), h), this.SkillIconTagSkillButtonMapping.Add(h.SkillIconTagIds, h);
                for (const n of h.SkillIdTagMap.keys()) this.SkillIdTagSkillButtonMapping.AddSingle(n, h);
                h.CustomHandle && 0 < h.CustomHandle.TagIds.length && this.CustomHandleSkillButtonMapping.Add(h.CustomHandle.TagIds, h)
            }
        if (this.yyo(), this.Iyo(), this.SkillButtonDataMap) {
            this.VXe();
            for (const r of this.SkillButtonDataMap.values()) this.JSo.add(r)
        }
    }
    yyo() {
        for (const i of this.SkillButtonDataMap.values())
            if (i.GetEntityHandle()) {
                for (const s of i.AttributeIdTagMap.keys()) this.Tyo(s, this.hyo);
                for (const h of i.GetEnableTagIds()) this.Tyo(h, this.uyo);
                for (const e of i.GetDisableTagIds()) this.Tyo(e, this.Sri);
                for (const o of i.GetDisableSkillIdTagIds().keys()) this.Tyo(o, this.cyo);
                for (const n of i.SkillIdTagMap.keys()) this.Tyo(n, this.myo);
                for (const r of i.SkillIconTagIds) this.Tyo(r, this.dyo);
                for (const a of i.DynamicEffectTagIdMap.keys()) this.Tyo(a, this.Cyo);
                var t = i.CustomHandle?.TagIds;
                if (t)
                    for (const f of t) this.Qpl(f, this.Wpl)
            }
    }
    Iyo() {
        for (const s of this.SkillButtonDataMap.values()) {
            var t, i;
            s.GetEntityHandle() && (t = s.AttributeId, i = s.MaxAttributeId, !t || t <= 0 || !i || i <= 0 || (this.lyo(t), this.lyo(i)))
        }
    }
    Tyo(t, i) {
        let s = void 0;
        (s = "string" == typeof t ? GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(t) : t) && (t = this.TagComponent.ListenForTagAddOrRemove(s, i)) && this.XSo.add(t)
    }
    Qpl(t, i) {
        t && (t = this.TagComponent.ListenForTagAnyCountChanged(t, i)) && this.XSo.add(t)
    }
    lyo(t) {
        this.GYe.has(t) || (this.AttributeComponent.AddListener(t, this._yo, "SkillButtonUiController"), this.GYe.set(t, this._yo))
    }
    Clear() {
        if (this.EntityHandle?.Valid) {
            this.OXe();
            for (const s of this.XSo) s?.EndTask();
            this.XSo.clear();
            for (var [t, i] of this.GYe) this.AttributeComponent.RemoveListener(t, i)
        }
        for (const h of this.SkillButtonDataMap.values()) h.Reset();
        this.SkillButtonDataMap = void 0, this.AttributeIdSkillButtonMapping = void 0, this.AttributeIdTagSkillButtonMapping = void 0, this.DisableTagSkillButtonMapping = void 0, this.DisableSkillIdTagSkillButtonMapping = void 0, this.DynamicEffectTagSkillButtonMapping = void 0, this.SkillIconTagSkillButtonMapping = void 0, this.SkillIdTagSkillButtonMapping = void 0;
        for (const e of this.XSo) e?.EndTask();
        this.XSo = void 0, this.GYe = void 0, this.CustomHandleSkillButtonMapping = void 0, this.EntityHandle = void 0, this.AttributeComponent = void 0, this.TagComponent = void 0, this.SkillComponent = void 0, this.SkillButtonConfigList = void 0
    }
    VXe() {
        this.wXe || (this.wXe = TimerSystem_1.TimerSystem.Next(this.GXe, SkillButtonVehicleEntityData.jXe))
    }
    OXe() {
        this.wXe || (TimerSystem_1.TimerSystem.Has(this.wXe) && TimerSystem_1.TimerSystem.Remove(this.wXe), this.wXe = void 0, this.$So.clear(), this.w6g.clear(), this.YSo.clear(), this.JSo.clear(), this.zSo.clear(), this.ZSo.clear(), this.tyo.clear(), this.pdt.clear())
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
        for (const i of this.SkillButtonDataMap.values()) i.GetSkillId() === t && (i.RefreshIsEnable(), this.tyo.add(i), this.VXe())
    }
    RefreshSkillButtonExplorePhantomSkillId(t) {
        var i, t = this.GetSkillButtonDataByButton(t);
        t && (i = t.GetSkillId(), t.RefreshSkillId(), t.RefreshSkillTexturePath(), t.RefreshIsEnable(), i !== t.GetSkillId()) && (this.JSo.add(t), this.VXe())
    }
    RefreshEnableByInputEvent(t, i) {
        for (const h of this.SkillButtonDataMap.values()) {
            var s;
            h.GetActionType() === t && (s = h.IsEnable(), h.RefreshIsEnable(), s !== h.IsEnable()) && (this.$So.add(h), this.VXe())
        }
    }
    RefreshVisibleByInputEvent(t, i) {
        for (const h of this.SkillButtonDataMap.values()) {
            var s;
            h.GetActionType() === t && (s = h.IsVisible(), i ? h.RefreshIsVisible() : h.SetInvisible(), s !== h.IsVisible()) && (this.YSo.add(h), this.VXe())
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
}(exports.SkillButtonVehicleEntityData = SkillButtonVehicleEntityData).jXe = Stats_1.Stat.Create("SkillButtonEntityDataNextTick");
//# sourceMappingURL=SkillButtonVehicleEntityData.js.map