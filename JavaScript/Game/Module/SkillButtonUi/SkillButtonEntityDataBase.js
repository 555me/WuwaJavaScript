"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SkillButtonEntityDataBase = void 0;
const Stats_1 = require("../../../Core/Common/Stats");
SkillButtonMapping_1 = require("./SkillButtonMapping");
class SkillButtonEntityDataBase
{
    constructor()
    {
        this.IsCurEntity = !1;
        this.EntityHandle = void 0;
        this.GameplayTagComponent = void 0;
        this.AttributeComponent = void 0;
        this.SkillComponent = void 0;
        this.SkillButtonDataMap = new Map;
        this.AttributeIdSkillButtonMapping = new SkillButtonMapping_1.SkillButtonMapping;
        this.AttributeIdTagSkillButtonMapping = new SkillButtonMapping_1.SkillButtonMapping;
        this.DisableTagSkillButtonMapping = new SkillButtonMapping_1.SkillButtonMapping;
        this.DisableSkillIdTagSkillButtonMapping = new SkillButtonMapping_1.SkillButtonMapping;
        this.DynamicEffectTagSkillButtonMapping = new SkillButtonMapping_1.SkillButtonMapping;
        this.SkillIconTagSkillButtonMapping = new SkillButtonMapping_1.SkillButtonMapping;
        this.SkillIdTagSkillButtonMapping = new SkillButtonMapping_1.SkillButtonMapping;
        this.CustomHandleSkillButtonMapping = new SkillButtonMapping_1.SkillButtonMapping;
        this.AttributeChangedCallbackMap = new Map;
        this.TagCallbackMap = new Map;
        this.TagSignificantChangedWithTagTasks = new Set;
        this.EnableChanged = new Set;
        this.VisibleChanged = new Set;
        this.SkillIdChanged = new Set;
        this.SkillIconChanged = new Set;
        this.DynamicEffectChanged = new Set;
        this.CustomHdChanged = new Set;
        this.SkillCdChanged = new Set;
        this.AttributeChanged = new Set;
        this.LongPressChanged = new Set;
        this.EnableSlideControlChanged = new Set
    }
    Clear()
    {
        this.ClearAllTagSignificantChangedWithTagTasks();
        this.ClearAllAttributeChanged();
        this.GameplayTagComponent = void 0;
        for (const t of this.SkillButtonDataMap.values()) t.Reset();
        this.SkillButtonDataMap = void 0;
        this.AttributeIdSkillButtonMapping = void 0;
        this.AttributeIdTagSkillButtonMapping = void 0;
        this.DisableTagSkillButtonMapping = void 0;
        this.DisableSkillIdTagSkillButtonMapping = void 0;
        this.DynamicEffectTagSkillButtonMapping = void 0;
        this.SkillIconTagSkillButtonMapping = void 0;
        this.SkillIdTagSkillButtonMapping = void 0;
        this.CustomHandleSkillButtonMapping = void 0;
        this.AttributeChangedCallbackMap = void 0
    }
    ListenForTagSignificantChangedWithTag(i, s)
    {
        if (0 !== i)
        {
            let t = this.TagCallbackMap.get(i);
            if (t)
            {
                if (t.has(s)) return;
                t.add(s)
            }
            else(t = new Set).add(s);
            this.TagCallbackMap.set(i, t);
            i = this.GameplayTagComponent.ListenForTagAddOrRemove(i, s);
            i && this.TagSignificantChangedWithTagTasks.add(i)
        }
    }
    ListenForTagAnyCountChanged(t, i; s = !1)
    {
        var e;
        0 !== t && ((e = this.GameplayTagComponent.ListenForTagAnyCountChanged(t, i)) && this.TagSignificantChangedWithTagTasks.add(e), s) && 0 < (e = this.GameplayTagComponent.GetTagCount(t)) && i(e, t, t, 0)
    }
    ClearAllTagSignificantChangedWithTagTasks()
    {
        for (const t of this.TagSignificantChangedWithTagTasks) t?.EndTask();
        this.TagSignificantChangedWithTagTasks.clear();
        this.TagCallbackMap.clear()
    }
    CheckCustomHdModify(t, i)
    {
        var s;
        this.IsCurEntity ? (t.SkillCdModifyMark && (this.SkillCdChanged.add(i); this.EnableNextTick()), t.EnableModifyMark && (s = i.IsEnable(), i.RefreshIsEnable(), s !== i.IsEnable()) && (this.EnableChanged.add(i); this.EnableNextTick()), t.CustomHdModifyMark && (t.CustomHdModifyMark = !1; this.CustomHdChanged.add([i, t.CustomHdMarkFrom, 0]); this.EnableNextTick()), t.EnableSlideControlModifyMark && (this.EnableSlideControlChanged.add(i); this.EnableNextTick()), (t.CustomSkillIconNameModifyMark || t.CustomSkillTexturePathModifyMark) && (i.RefreshSkillTexturePath(); this.SkillIconChanged.add(i); this.EnableNextTick())) : (t.EnableModifyMark && i.RefreshIsEnable(), (t.CustomSkillIconNameModifyMark || t.CustomSkillTexturePathModifyMark) && i.RefreshSkillTexturePath()), t.ClearModifyMark()
    }
    EnableNextTick()
    {}
    ListenForAttributeChanged(t, i)
    {
        this.AttributeChangedCallbackMap.has(t) || (this.AttributeComponent?.AddListener(t, i, "SkillButtonUiController"); this.AttributeChangedCallbackMap.set(t, i))
    }
    ClearAllAttributeChanged()
    {
        for (var [t, i] of this.AttributeChangedCallbackMap) this.AttributeComponent?.RemoveListener(t, i)
    }
    GetSkillButtonDataByButton(t)
    {
        return this.SkillButtonDataMap.get(t)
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
    GetSkillButtonDataByDisableTag(t)
    {
        return this.DisableTagSkillButtonMapping.Get(t)
    }
    GetSkillButtonDataByDisableSkillIdTag(t)
    {
        return this.DisableSkillIdTagSkillButtonMapping.Get(t)
    }
    GetSkillButtonDataBySkillIdTag(t)
    {
        return this.SkillIdTagSkillButtonMapping.Get(t)
    }
    GetSkillButtonDataBySkillIconTag(t)
    {
        return this.SkillIconTagSkillButtonMapping.Get(t)
    }
    GetSkillButtonDataByDynamicEffectTag(t)
    {
        return this.DynamicEffectTagSkillButtonMapping.Get(t)
    }
}(exports.SkillButtonEntityDataBase = SkillButtonEntityDataBase).NextTickStat = Stats_1.Stat.Create("SkillButtonEntityDataNextTick");
//# sourceMappingURL=SkillButtonEntityDataBase.js.map
