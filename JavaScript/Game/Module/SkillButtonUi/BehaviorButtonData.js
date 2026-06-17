"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.BehaviorButtonData = void 0;
const FNameUtil_1 = require("../../../Core/Utils/FNameUtil");
StringUtils_1 = require("../../../Core/Utils/StringUtils");
InputEnums_1 = require("../../Input/InputEnums");
ConfigManager_1 = require("../../Manager/ConfigManager");
ModelManager_1 = require("../../Manager/ModelManager");
InputMappingsDefine_1 = require("../../Ui/InputDistribute/InputMappingsDefine");
class BehaviorButtonData
{

    constructor()
    {

        this.EntityHandle = void 0;
        this.Config = void 0;
        this.u1t = void 0;
        this.Kst = void 0;
        this.TSo = void 0;
        this.IsCurEntity = !1;
        this.ButtonType = 0;
        this.ActionName = "";
        this.InputAction = InputEnums_1.EInputAction.None;
        this.RoleConfig = void 0;
        this.ESo = void 0;
        this.SkillId = 0;
        this.DefaultSkillId = 0;
        this.SkillIdTagMap = new Map;
        this.E9_ = 0;
        this.SkillIconTagIds = void 0;
        this.I9_ = 0;
        this.SkillTexturePath = "";
        this.SkillIconName = "";
        this.DynamicEffectTagIdMap = new Map;
        this.DynamicEffectId = 0;
        this.State = 0;
        this.SkillIconPathList = void 0;
        this.DisableTagIds = [];
        this.DisableSkillIdTagIds = new Map;
        this.VisibleTagIds = [];
        this.HiddenTagIds = [];
        this.IsEnableInternal = !1;
        this.IsVisibleInternal = !1
    }
    Refresh(t, i)
    {

        this.EntityHandle = t;
        this.Config = i;
        t = t.Entity;
        if (this.InputAction = i.ActionType; this.ButtonType = i.ButtonType; this.ActionName = InputEnums_1.EInputAction[this.InputAction]; this.DefaultSkillId = i.SkillId; this.Kst = t.GetComponent(220); this.u1t = t.GetComponent(0); this.TSo = t.GetComponent(44); this.State = 0; this.SkillIconPathList = [], i.SkillIcons)
            for (const s of i.SkillIcons) this.SkillIconPathList.push(s);
        this.RoleConfig = this.u1t?.GetRoleConfig();
        this.qSo();
        this.RefreshSkillId();
        this.RefreshDynamicEffect();
        this.RefreshIsEnable();
        this.RefreshIsVisible();
        this.RefreshSkillTexturePath()
    }
    qSo()
    {

        this.DisableTagIds.length = 0;
        this.DisableSkillIdTagIds.clear();
        this.VisibleTagIds.length = 0;
        this.HiddenTagIds.length = 0;
        for (const n of this.Config.HiddenTags) this.HiddenTagIds.push(n);
        for (const o of this.Config.VisibleTags) this.VisibleTagIds.push(o);
        for (const a of this.Config.DisableTags) this.DisableTagIds.push(a);
        for (var [i, s] of this.Config.DisableSkillIdTags)
            if (s)
            {

                let t = this.DisableSkillIdTagIds.get(i);
                t || (t = new Set; this.DisableSkillIdTagIds.set(i, t));
                for (const f of s.ArrayInt) t.add(f)
            } this.SkillIconTagIds = [];
        for (const u of this.Config.SkillIconTags) this.SkillIconTagIds.push(u);
        this.SkillIdTagMap.clear();
        for (var [t, h] of this.Config.SkillIdTagMap) this.SkillIdTagMap.set(t, h);
        this.DynamicEffectTagIdMap.clear();
        for (var [e, r] of this.Config.DynamicEffectTagMap) this.DynamicEffectTagIdMap.set(e, r)
    }
    RefreshSkillId()
    {

        var t, i;
        s = this.SkillId;
        this.SkillId = this.DefaultSkillId;
        this.E9_ = 0;
        for ([t, i] of this.SkillIdTagMap)
            if (this.mSo(t))
            {

                this.SkillId = i;
                this.E9_ = t;
                break
            } s !== this.SkillId && this.Jlo()
    }
    Jlo()
    {

        this.SkillId ? this.ESo = this.TSo.GetSkillInfo(this.SkillId) : this.ESo = void 0
    }
    RefreshIsEnable()
    {

        for (const s of this.DisableTagIds)
            if (this.mSo(s)) return void(this.IsEnableInternal = !1);
        if (this.SkillId)
            for (var [t, i] of this.DisableSkillIdTagIds)
                if (this.mSo(t) && i.has(this.SkillId)) return void(this.IsEnableInternal = !1);
        this.IsEnableInternal = !0
    }
    RefreshIsVisible()
    {

        if (0 < this.VisibleTagIds.length)
            for (const t of this.VisibleTagIds)
                if (this.mSo(t)) return void(this.IsVisibleInternal = !0);
        if (101 !== this.ButtonType || this.RoleConfig?.IsAim || ModelManager_1.ModelManager.BattleUiModel.MotorcycleData?.IsDriving)
        {

            for (const i of this.HiddenTagIds)
                if (this.mSo(i)) return void(this.IsVisibleInternal = !1);
            this.IsVisibleInternal = !0
        }
        else this.IsVisibleInternal = !1
    }
    RefreshSkillTexturePath()
    {

        if (this.I9_ = 0; this.SkillIconTagIds && 0 < this.SkillIconTagIds.length)
            for (const i of this.SkillIconTagIds)
                if (this.mSo(i) && this.T9_(i)) return;
        var t;
        this.SkillIconName = void 0;
        0 === this.SkillId && this.SkillIconPathList ? this.SkillTexturePath = this.SkillIconPathList[this.State] : !(t = this.ESo) || !(t = t.SkillIcon) || (t = t.AssetPathName, FNameUtil_1.FNameUtil.IsNothing(t)) ? this.SkillTexturePath = void 0 : this.SkillTexturePath = t.toString()
    }
    RefreshDynamicEffect()
    {

        for (var [t, i] of this.DynamicEffectTagIdMap)
            if (this.mSo(t)) return void(this.DynamicEffectId = i);
        this.DynamicEffectId = 0
    }
    mSo(t)
    {

        return !!this.Kst && this.Kst.HasTag(t)
    }
    RefreshSkillTexturePathBySkillIconTag(t)
    {

        0 !== this.I9_ ? this.RefreshSkillTexturePath() : this.T9_(t)
    }
    T9_(t)
    {

        var i;
        s = ConfigManager_1.ConfigManager.SkillButtonConfig.GetSkillIconConfigByTag(t);
        return !!s && (i = s.IconPath; this.SkillIconName = s.Name, !StringUtils_1.StringUtils.IsEmpty(i)) && (this.SkillTexturePath = i; this.I9_ = t, !0)
    }
    IsEnable()
    {

        return this.IsEnableInternal
    }
    GetSkillId()
    {

        return this.SkillId
    }
    GetDisableSkillIdTagIds()
    {

        return this.DisableSkillIdTagIds
    }
    SetEnable(t)
    {

        this.IsEnableInternal = t
    }
    GetButtonType()
    {

        return this.ButtonType
    }
    IsVisible()
    {

        return this.IsVisibleInternal
    }
    GetSkillTexturePath()
    {

        return this.SkillTexturePath
    }
    IsSkillIdChangeByTag()
    {

        return 0 !== this.E9_
    }
    GetDynamicEffectConfig()
    {

        if (0 !== this.DynamicEffectId) return ConfigManager_1.ConfigManager.SkillButtonConfig.GetSkillButtonEffectConfig(this.DynamicEffectId)
    }
    GetActionName()
    {

        if (ModelManager_1.ModelManager.BattleUiModel.MotorcycleData.IsDriving)
        {

            var t = BehaviorButtonData.mXf.get(this.ButtonType);
            if (t) return t
        }
        return this.ActionName
    }
}(exports.BehaviorButtonData = BehaviorButtonData).mXf = new Map([[101, InputMappingsDefine_1.actionMappings.载具视角切换], [102, InputMappingsDefine_1.actionMappings.载具锁定目标]]);
//# sourceMappingURL=BehaviorButtonData.js.map
