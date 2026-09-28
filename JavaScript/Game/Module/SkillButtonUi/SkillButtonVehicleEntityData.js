"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SkillButtonVehicleEntityData = void 0;
const TimerSystem_1 = require("../../../Core/Timer/TimerSystem");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
ConfigManager_1 = require("../../Manager/ConfigManager");
SkillButtonData_1 = require("./SkillButtonData");
SkillButtonEntityDataBase_1 = require("./SkillButtonEntityDataBase");
SkillButtonMapping_1 = require("./SkillButtonMapping");
class SkillButtonVehicleEntityData extends SkillButtonEntityDataBase_1.SkillButtonEntityDataBase
{
    constructor()
    {
        super(...arguments);
        this.VehicleType = void 0;
        this.SkillButtonConfigList = void 0;
        this.EnableTagSkillButtonMapping = new SkillButtonMapping_1.SkillButtonMapping;
        this.ShowLongPressTagSkillButtonMapping = new SkillButtonMapping_1.SkillButtonMapping;
        this.wXe = void 0;
        this.Vvp = new Set;
        this.oyo = !1;
        this.ryo = 6;
        this.GXe = () =>
        {
            this.wXe = void 0;
            for (const h of this.EnableChanged) EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSkillButtonEnableRefresh; h.GetButtonType(), -1);
            this.EnableChanged.clear();
            for (const o of this.VisibleChanged) EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSkillButtonVisibleRefresh; o.GetButtonType());
            this.VisibleChanged.clear();
            for (const e of this.SkillIdChanged) EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSkillButtonSkillIdRefresh; e.GetButtonType());
            this.SkillIdChanged.clear();
            for (const n of this.SkillIconChanged) EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSkillButtonIconPathRefresh; n.GetButtonType());
            this.SkillIconChanged.clear();
            for (const f of this.DynamicEffectChanged) EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSkillButtonDynamicEffectRefresh; f.GetButtonType());
            this.DynamicEffectChanged.clear();
            for (var [t, i, s] of this.CustomHdChanged) EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSkillButtonCustomRefresh; t.GetButtonType(), i, s);
            this.CustomHdChanged.clear();
            for (const r of this.Vvp) EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSkillButtonCustomRefresh; r.GetButtonType(), 101, 0);
            this.Vvp.clear();
            for (const a of this.SkillCdChanged) EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSkillButtonCdRefresh; a.GetButtonType());
            this.SkillCdChanged.clear();
            for (const v of this.AttributeChanged) EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSkillButtonAttributeRefresh; v.GetButtonType());
            this.AttributeChanged.clear();
            this.oyo && (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSkillButtonDataRefresh; this.ryo); this.oyo = !1)
        };
        this.hyo = (t, i) =>
        {
            t = this.AttributeIdTagSkillButtonMapping.Get(t);
            if (t)
                for (const n of t)
                {
                    var s = n.AttributeId;
                    h = n.MaxAttributeId;
                    o = (n.RefreshAttributeId(), n.AttributeId);
                    e = n.MaxAttributeId;
                    s === o && h === e || (n.RefreshFrameSpriteColor(); this.AttributeIdSkillButtonMapping.RemoveSingle(s, n); this.AttributeIdSkillButtonMapping.RemoveSingle(h, n), 0 < o && (this.AttributeIdSkillButtonMapping.AddSingle(o, n); this.AttributeIdSkillButtonMapping.AddSingle(e, n); this.ListenForAttributeChanged(o; this._yo); this.ListenForAttributeChanged(e; this._yo)); s = n.IsEnable(), n.RefreshIsEnable(); this.AttributeChanged.add(n), s !== n.IsEnable() && this.EnableChanged.add(n); this.EnableNextTick())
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
                    s && i || (t = i ? (h.SetEnable(!0, 1), !0) : (h.RefreshIsEnable(), h.IsEnable() !== s)) && (this.EnableChanged.add(h); this.EnableNextTick())
                }
        };
        this.Sri = (t, i) =>
        {
            t = this.GetSkillButtonDataByDisableTag(t);
            if (t)
                for (const h of t)
                {
                    let t = !1;
                    var s = h.IsEnable();
                    s === i && (t = i ? (h.SetEnable(!1, 4), !0) : (h.RefreshIsEnable(), h.IsEnable() !== s)) && (this.EnableChanged.add(h); this.EnableNextTick())
                }
        };
        this.cyo = (i, s) =>
        {
            var t = this.GetSkillButtonDataByDisableSkillIdTag(i);
            if (t)
                for (const e of t)
                {
                    let t = !1;
                    var h;
                    o = e.IsEnable();
                    o === s && (s ? (h = e.GetSkillId()) && e.GetDisableSkillIdTagIds().get(i)?.has(h) && (e.SetEnable(!1, 5); t = !0) : (e.RefreshIsEnable(); t = e.IsEnable() !== o), t) && (this.EnableChanged.add(e); this.EnableNextTick())
                }
        };
        this.myo = (t, i) =>
        {
            var s = this.GetSkillButtonDataBySkillIdTag(t);
            if (s)
                for (const e of s)
                {
                    var h = e.GetSkillId();
                    o = (i ? e.RefreshSkillIdByTag(t) : e.RefreshSkillId(); e.GetSkillId());
                    h !== o && (e.RefreshSkillTexturePath(), e.RefreshIsEnable(); this.SkillIdChanged.add(e); this.EnableNextTick())
                }
        };
        this.dyo = (t, i) =>
        {
            var s = this.GetSkillButtonDataBySkillIconTag(t);
            if (s)
                for (const e of s)
                {
                    var h = e.GetSkillTexturePath();
                    o = (i ? e.RefreshSkillTexturePathBySkillIconTag(t) : e.RefreshSkillTexturePath(); e.GetSkillTexturePath());
                    h !== o && (this.SkillIconChanged.add(e); this.EnableNextTick())
                }
        };
        this.Cyo = (t, i) =>
        {
            t = this.GetSkillButtonDataByDynamicEffectTag(t);
            if (t)
                for (const s of t) s.RefreshDynamicEffect();
            this.DynamicEffectChanged.add(s);
            this.EnableNextTick()
        };
        this.Wpl = (t, i) =>
        {
            var s = this.CustomHandleSkillButtonMapping?.Get(i);
            if (s)
                for (const h of s)
                    for (const o of h.CustomHandleList) this.SoS(o, h, t, i)
        };
        this.Hvp = (t, i) =>
        {
            t = this.ShowLongPressTagSkillButtonMapping.Get(t);
            if (t)
            {
                for (const s of t) s.RefreshConfigIsShowLongPress();
                this.Vvp.add(s);
                this.EnableNextTick()
            }
        };
        this._yo = (t, i, s) =>
        {
            this.RefreshSkillButtonEnableByAttributeId(t);
            t = this.GetSkillButtonDataByAttributeId(t);
            if (t)
            {
                for (const h of t) this.AttributeChanged.add(h);
                this.EnableNextTick()
            }
        }
    }
    Init(t, i)
    {
        this.EntityHandle = t;
        this.VehicleType = i;
        this.IsCurEntity = !0;
        i = t.Entity;
        t = i.GetComponent(0).GetTemplateId();
        this.AttributeComponent = i.GetComponent(190);
        this.GameplayTagComponent = i.GetComponent(225);
        this.SkillComponent = i.GetComponent(45);
        i = ConfigManager_1.ConfigManager.SkillButtonConfig.GetAllSkillVehicleButtonConfig(t);
        if (this.SkillButtonConfigList = i)
            for (const o of i)
            {
                var s = o.ButtonType;
                h = new SkillButtonData_1.SkillButtonData;
                this.SkillButtonDataMap.set(s, h), h.Refresh(this.EntityHandle, o, 2);
                this.AttributeIdSkillButtonMapping.AddSingle(h.AttributeId, h);
                this.AttributeIdSkillButtonMapping.AddSingle(h.MaxAttributeId, h);
                for (const e of h.AttributeIdTagMap.keys()) this.AttributeIdTagSkillButtonMapping.AddSingle(e, h);
                this.EnableTagSkillButtonMapping.Add(h.GetEnableTagIds(), h);
                this.DisableTagSkillButtonMapping.Add(h.GetDisableTagIds(), h);
                this.DisableSkillIdTagSkillButtonMapping.Add(h.GetDisableSkillIdTagIds().keys(), h);
                this.DynamicEffectTagSkillButtonMapping.Add(h.DynamicEffectTagIdMap.keys(), h);
                this.SkillIconTagSkillButtonMapping.Add(h.SkillIconTagIds, h);
                for (const n of h.SkillIdTagMap.keys()) this.SkillIdTagSkillButtonMapping.AddSingle(n, h);
                for (const f of h.CustomHandleList) 0 < f.TagIds.length && this.CustomHandleSkillButtonMapping.Add(f.TagIds, h);
                h.ConfigShowLongPressTagIds && 0 < h.ConfigShowLongPressTagIds.length && this.ShowLongPressTagSkillButtonMapping.Add(h.ConfigShowLongPressTagIds, h), h.ConfigHideLongPressTagIds && 0 < h.ConfigHideLongPressTagIds.length && this.ShowLongPressTagSkillButtonMapping.Add(h.ConfigHideLongPressTagIds, h)
            }
        if (this.yyo(); this.Iyo(); this.SkillButtonDataMap)
        {
            this.EnableNextTick();
            for (const r of this.SkillButtonDataMap.values()) this.SkillIdChanged.add(r)
        }
    }
    yyo()
    {
        for (const t of this.SkillButtonDataMap.values())
            if (t.GetEntityHandle())
            {
                for (const i of t.AttributeIdTagMap.keys()) this.ListenForTagSignificantChangedWithTag(i; this.hyo);
                for (const s of t.GetEnableTagIds()) this.ListenForTagSignificantChangedWithTag(s; this.uyo);
                for (const h of t.GetDisableTagIds()) this.ListenForTagSignificantChangedWithTag(h; this.Sri);
                for (const o of t.GetDisableSkillIdTagIds().keys()) this.ListenForTagSignificantChangedWithTag(o; this.cyo);
                for (const e of t.SkillIdTagMap.keys()) this.ListenForTagSignificantChangedWithTag(e; this.myo);
                for (const n of t.SkillIconTagIds) this.ListenForTagSignificantChangedWithTag(n; this.dyo);
                for (const f of t.DynamicEffectTagIdMap.keys()) this.ListenForTagSignificantChangedWithTag(f; this.Cyo);
                for (const r of t.CustomHandleList)
                    for (const a of r.TagIds) this.ListenForTagAnyCountChanged(a; this.Wpl, !0);
                for (const v of t.ConfigShowLongPressTagIds) this.ListenForTagSignificantChangedWithTag(v; this.Hvp);
                for (const l of t.ConfigHideLongPressTagIds) this.ListenForTagSignificantChangedWithTag(l; this.Hvp)
            }
    }
    Iyo()
    {
        for (const s of this.SkillButtonDataMap.values())
        {
            var t, i;
            s.GetEntityHandle() && (t = s.AttributeId; i = s.MaxAttributeId, !t || t <= 0 || !i || i <= 0 || (this.ListenForAttributeChanged(t; this._yo); this.ListenForAttributeChanged(i; this._yo)))
        }
    }
    Clear()
    {
        super.Clear();
        this.OXe();
        this.AttributeIdSkillButtonMapping = void 0;
        this.AttributeIdTagSkillButtonMapping = void 0;
        this.ShowLongPressTagSkillButtonMapping = void 0;
        this.EntityHandle = void 0;
        this.VehicleType = void 0;
        this.AttributeComponent = void 0;
        this.SkillComponent = void 0;
        this.SkillButtonConfigList = void 0
    }
    EnableNextTick()
    {
        this.wXe || (this.wXe = TimerSystem_1.TimerSystem.Next(this.GXe, SkillButtonVehicleEntityData.NextTickStat))
    }
    OXe()
    {
        this.wXe && (TimerSystem_1.TimerSystem.Has(this.wXe) && TimerSystem_1.TimerSystem.Remove(this.wXe); this.wXe = void 0; this.EnableChanged.clear(); this.VisibleChanged.clear(); this.SkillIdChanged.clear(); this.SkillIconChanged.clear(); this.DynamicEffectChanged.clear(); this.CustomHdChanged.clear(); this.Vvp.clear(); this.SkillCdChanged.clear(); this.AttributeChanged.clear())
    }
    SoS(t, i, s, h)
    {
        var o;
        t.RefreshByTagChanged(), t.SkillCdModifyMark && (this.SkillCdChanged.add(i); this.EnableNextTick()), t.EnableModifyMark && (o = i.IsEnable(), i.RefreshIsEnable(), o !== i.IsEnable()) && (this.EnableChanged.add(i); this.EnableNextTick()), t.CustomHdModifyMark && (7 === t.CustomHdMarkFrom && i.UpdateHoldRingFxRestoreTime(h, 0 < s); this.CustomHdChanged.add([i, t.CustomHdMarkFrom, s]); this.EnableNextTick()), t.ClearModifyMark()
    }
    RefreshSkillButtonEnableByAttributeId(t)
    {
        t = this.GetSkillButtonDataByAttributeId(t);
        if (t)
            for (const h of t)
            {
                var i = h.IsEnable();
                s = (h.RefreshIsEnable(), h.IsEnable());
                i !== s && (this.EnableChanged.add(h); this.EnableNextTick())
            }
    }
    RefreshSkillCd(t)
    {
        for (const i of this.SkillButtonDataMap.values()) i.GetSkillId() === t && (i.RefreshIsEnable(); this.SkillCdChanged.add(i); this.EnableNextTick())
    }
    RefreshSkillButtonExplorePhantomSkillId(t)
    {
        var i;
        t = this.GetSkillButtonDataByButton(t);
        t && (i = t.GetSkillId(), t.RefreshSkillId(), t.RefreshSkillTexturePath(), t.RefreshIsEnable(), i !== t.GetSkillId()) && (this.SkillIdChanged.add(t); this.EnableNextTick())
    }
    RefreshEnableByInputEvent(t, i)
    {
        for (const h of this.SkillButtonDataMap.values())
        {
            var s;
            h.GetActionType() === t && (s = h.IsEnable(), h.RefreshIsEnable(), s !== h.IsEnable()) && (this.EnableChanged.add(h); this.EnableNextTick())
        }
    }
    RefreshVisibleByInputEvent(t, i)
    {
        for (const h of this.SkillButtonDataMap.values())
        {
            var s;
            h.GetActionType() === t && (s = h.IsVisible(), i ? h.RefreshIsVisible() : h.SetInvisible(), s !== h.IsVisible()) && (this.VisibleChanged.add(h); this.EnableNextTick())
        }
    }
    RefreshEnableByButtonType(t)
    {
        var i;
        t = this.GetSkillButtonDataByButton(t);
        t && (i = t.IsEnable(), t.RefreshIsEnable(), i !== t.IsEnable()) && (this.EnableChanged.add(t); this.EnableNextTick())
    }
    RefreshVisibleByButtonType(t)
    {
        var i;
        t = this.GetSkillButtonDataByButton(t);
        t && (i = t.IsVisible(), t.RefreshIsVisible(), i !== t.IsVisible()) && (this.VisibleChanged.add(t); this.EnableNextTick())
    }
    GetBehaviorButtonDataByButton(t)
    {}
    GetSkillButtonDataByEnableTag(t)
    {
        return this.EnableTagSkillButtonMapping.Get(t)
    }
}
exports.SkillButtonVehicleEntityData = SkillButtonVehicleEntityData;
//# sourceMappingURL=SkillButtonVehicleEntityData.js.map
