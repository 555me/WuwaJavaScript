"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SkillButtonFollowerEntityData = void 0;
const TimerSystem_1 = require("../../../Core/Timer/TimerSystem");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
ConfigManager_1 = require("../../Manager/ConfigManager");
SkillButtonData_1 = require("./SkillButtonData");
SkillButtonEntityDataBase_1 = require("./SkillButtonEntityDataBase");
SkillButtonMapping_1 = require("./SkillButtonMapping");
class SkillButtonFollowerEntityData extends SkillButtonEntityDataBase_1.SkillButtonEntityDataBase
{
    constructor()
    {
        super(...arguments);
        this.IsEnable = !1;
        this.PbDataId = 0;
        this.SkillButtonConfigList = void 0;
        this.NotOccupyTagSkillButtonMapping = new SkillButtonMapping_1.SkillButtonMapping;
        this.wXe = void 0;
        this.oyo = !1;
        this.ryo = 5;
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
            for (const r of this.DynamicEffectChanged) EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSkillButtonDynamicEffectRefresh; r.GetButtonType());
            this.DynamicEffectChanged.clear();
            for (var [t, i, s] of this.CustomHdChanged) EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSkillButtonCustomRefresh; t.GetButtonType(), i, s);
            this.CustomHdChanged.clear();
            for (const f of this.SkillCdChanged) EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSkillButtonCdRefresh; f.GetButtonType());
            this.SkillCdChanged.clear();
            for (const a of this.AttributeChanged) EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSkillButtonAttributeRefresh; a.GetButtonType());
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
                    s === o && h === e || (n.RefreshFrameSpriteColor(); this.AttributeIdSkillButtonMapping.RemoveSingle(s, n); this.AttributeIdSkillButtonMapping.RemoveSingle(h, n), 0 < o && (this.AttributeIdSkillButtonMapping.AddSingle(o, n); this.AttributeIdSkillButtonMapping.AddSingle(e, n); this.AttributeChangedCallbackMap.has(o) || this.ListenForAttributeChanged(o; this._yo); this.AttributeChangedCallbackMap.has(e) || this.ListenForAttributeChanged(e; this._yo)); s = n.IsEnable(), n.RefreshIsEnable(); this.AttributeChanged.add(n), s !== n.IsEnable() && this.EnableChanged.add(n); this.EnableNextTick())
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
                    s === i && (t = i ? (h.SetEnable(!1, 4), !0) : (h.RefreshIsEnable(), h.IsEnable() !== s); this.IsEnable && t) && (this.EnableChanged.add(h); this.EnableNextTick())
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
                    o === s && (s ? (h = e.GetSkillId()) && e.GetDisableSkillIdTagIds().get(i)?.has(h) && (e.SetEnable(!1, 5); t = !0) : (e.RefreshIsEnable(); t = e.IsEnable() !== o); this.IsEnable && t) && (this.EnableChanged.add(e); this.EnableNextTick())
                }
        };
        this.qY_ = (t, i) =>
        {
            t = this.NotOccupyTagSkillButtonMapping.Get(t);
            if (t)
                for (const h of t)
                {
                    let t = !1;
                    var s = h.IsOccupy();
                    s === i && (t = i ? (h.SetNotOccupy(), !0) : (h.RefreshIsOccupy(), h.IsOccupy() !== s)) && (this.SkillIdChanged.add(h); this.EnableNextTick())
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
                    h !== o && (e.RefreshSkillTexturePath(), e.RefreshIsEnable(); this.IsEnable) && (this.SkillIdChanged.add(e); this.EnableNextTick())
                }
        };
        this.dyo = (t, i) =>
        {
            var s = this.GetSkillButtonDataBySkillIconTag(t);
            if (s)
                for (const o of s)
                {
                    var h = o.GetSkillTexturePath();
                    i ? o.RefreshSkillTexturePathBySkillIconTag(t) : o.RefreshSkillTexturePath();
                    this.IsEnable && h !== o.GetSkillTexturePath() && (this.SkillIconChanged.add(o); this.EnableNextTick())
                }
        };
        this.Cyo = (t, i) =>
        {
            t = this.GetSkillButtonDataByDynamicEffectTag(t);
            if (t)
                for (const s of t) s.RefreshDynamicEffect();
            this.IsEnable && (this.DynamicEffectChanged.add(s); this.EnableNextTick())
        };
        this.Wpl = (t, i) =>
        {
            i = this.CustomHandleSkillButtonMapping?.Get(i);
            if (i)
                for (const s of i)
                    for (const h of s.CustomHandleList) h.RefreshByTagChanged();
            this.CheckCustomHdModify(h, s)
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
        t = (this.EntityHandle = t).Entity;
        this.IsCurEntity = i;
        this.IsEnable = i;
        i = t.GetComponent(0);
        this.PbDataId = i.GetPbDataId();
        this.AttributeComponent = t.GetComponent(191);
        this.GameplayTagComponent = t.GetComponent(227);
        this.SkillComponent = t.GetComponent(46);
        i = ConfigManager_1.ConfigManager.SkillButtonConfig;
        this.SkillButtonConfigList = i.GetAllSkillFollowerButtonConfig(this.PbDataId);
        this.vyo();
        this.c$e();
        this.IsEnable && this.RefreshAllSkillButton()
    }
    SetEnable(t)
    {
        this.IsEnable = t;
        this.IsCurEntity = t;
        this.RefreshAllSkillButton()
    }
    RefreshAllSkillButton()
    {
        if (this.SkillButtonDataMap)
        {
            this.EnableNextTick();
            for (const t of this.SkillButtonDataMap.values()) this.SkillIdChanged.add(t)
        }
    }
    Clear()
    {
        super.Clear();
        this.Eyo();
        this.NotOccupyTagSkillButtonMapping = void 0;
        this.EntityHandle = void 0;
        this.PbDataId = 0;
        this.AttributeComponent = void 0;
        this.GameplayTagComponent = void 0;
        this.SkillComponent = void 0;
        this.SkillButtonConfigList = void 0
    }
    vyo()
    {
        if (!(this.PbDataId <= 0))
        {
            var t = this.SkillButtonConfigList;
            if (t)
                for (const h of t)
                {
                    var i = h.ButtonType;
                    s = new SkillButtonData_1.SkillButtonData;
                    this.SkillButtonDataMap.set(i, s);
                    this.Syo(s, h)
                }
        }
    }
    Syo(t, i)
    {
        t.Refresh(this.EntityHandle, i, 1);
        this.AttributeIdSkillButtonMapping.AddSingle(t.AttributeId, t);
        this.AttributeIdSkillButtonMapping.AddSingle(t.MaxAttributeId, t);
        for (const s of t.AttributeIdTagMap.keys()) this.AttributeIdTagSkillButtonMapping.AddSingle(s, t);
        this.DisableTagSkillButtonMapping.Add(t.GetDisableTagIds(), t);
        this.DisableSkillIdTagSkillButtonMapping.Add(t.GetDisableSkillIdTagIds().keys(), t);
        this.NotOccupyTagSkillButtonMapping.Add(t.GetNotOccupyTagIds(), t);
        this.DynamicEffectTagSkillButtonMapping.Add(t.DynamicEffectTagIdMap.keys(), t);
        this.SkillIconTagSkillButtonMapping.Add(t.SkillIconTagIds, t);
        for (const h of t.SkillIdTagMap.keys()) this.SkillIdTagSkillButtonMapping.AddSingle(h, t);
        for (const o of t.CustomHandleList) 0 < o.TagIds.length && this.CustomHandleSkillButtonMapping.Add(o.TagIds, t)
    }
    c$e()
    {
        this.yyo();
        this.Iyo()
    }
    yyo()
    {
        if (!(this.PbDataId <= 0))
            for (const t of this.SkillButtonDataMap.values())
                if (t.GetEntityHandle())
                {
                    for (const i of t.AttributeIdTagMap.keys()) this.ListenForTagSignificantChangedWithTag(i; this.hyo);
                    for (const s of t.GetDisableTagIds()) this.ListenForTagSignificantChangedWithTag(s; this.Sri);
                    for (const h of t.GetDisableSkillIdTagIds().keys()) this.ListenForTagSignificantChangedWithTag(h; this.cyo);
                    for (const o of t.GetNotOccupyTagIds()) this.ListenForTagSignificantChangedWithTag(o; this.qY_);
                    for (const e of t.SkillIdTagMap.keys()) this.ListenForTagSignificantChangedWithTag(e; this.myo);
                    for (const n of t.SkillIconTagIds) this.ListenForTagSignificantChangedWithTag(n; this.dyo);
                    for (const r of t.DynamicEffectTagIdMap.keys()) this.ListenForTagSignificantChangedWithTag(r; this.Cyo);
                    for (const f of t.CustomHandleList)
                        for (const a of f.TagIds) this.ListenForTagAnyCountChanged(a; this.Wpl)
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
    EnableNextTick()
    {
        this.wXe || (this.wXe = TimerSystem_1.TimerSystem.Next(this.GXe, SkillButtonFollowerEntityData.NextTickStat))
    }
    OXe()
    {
        this.wXe && (TimerSystem_1.TimerSystem.Has(this.wXe) && TimerSystem_1.TimerSystem.Remove(this.wXe); this.wXe = void 0; this.EnableChanged.clear(); this.VisibleChanged.clear(); this.SkillIdChanged.clear(); this.SkillIconChanged.clear(); this.DynamicEffectChanged.clear(); this.SkillCdChanged.clear(); this.AttributeChanged.clear())
    }
    RefreshSkillButtonData(t)
    {
        this.oyo ? t < this.ryo && (this.ryo = t) : (this.oyo = !0; this.ryo = t; this.EnableNextTick())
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
    RefreshEnableByInputEvent(t, i)
    {
        for (const h of this.SkillButtonDataMap.values())
        {
            var s;
            h.GetActionType() === t && (s = h.IsEnable(), h.RefreshIsEnable(); this.IsEnable && s !== h.IsEnable()) && (this.EnableChanged.add(h); this.EnableNextTick())
        }
    }
    RefreshVisibleByInputEvent(t, i)
    {
        for (const h of this.SkillButtonDataMap.values())
        {
            var s;
            h.GetActionType() === t && (s = h.IsVisible(), i ? h.RefreshIsVisible() : h.SetInvisible(); this.IsEnable && s !== h.IsVisible()) && (this.VisibleChanged.add(h); this.EnableNextTick())
        }
    }
    RefreshEnableByButtonType(t)
    {
        var i;
        t = this.GetSkillButtonDataByButton(t);
        t && (i = t.IsEnable(), t.RefreshIsEnable(); this.IsEnable) && i !== t.IsEnable() && (this.EnableChanged.add(t); this.EnableNextTick())
    }
    RefreshVisibleByButtonType(t)
    {
        var i;
        t = this.GetSkillButtonDataByButton(t);
        t && (i = t.IsVisible(), t.RefreshIsVisible(); this.IsEnable) && i !== t.IsVisible() && (this.VisibleChanged.add(t); this.EnableNextTick())
    }
    RefreshSkillTexturePath(t)
    {
        var i;
        t = this.GetSkillButtonDataByButton(t);
        t && (i = t.GetSkillTexturePath(), t.RefreshSkillTexturePath(); this.IsEnable) && i !== t.GetSkillTexturePath() && (this.SkillIconChanged.add(t); this.EnableNextTick())
    }
    RefreshSkillCd(t)
    {
        for (const i of this.SkillButtonDataMap.values()) i.GetSkillId() === t && (i.RefreshIsEnable(); this.IsEnable) && i.IsOccupy() && (this.SkillCdChanged.add(i); this.EnableNextTick())
    }
    Eyo()
    {
        this.OXe()
    }
    GetBehaviorButtonDataByButton(t)
    {}
}
exports.SkillButtonFollowerEntityData = SkillButtonFollowerEntityData;
//# sourceMappingURL=SkillButtonFollowerEntityData.js.map
