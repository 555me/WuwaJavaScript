"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MenuData = void 0;
const UE = require("ue");
Log_1 = require("../../../Core/Common/Log");
StringUtils_1 = require("../../../Core/Utils/StringUtils");
GameSettingsDefine_1 = require("../../GameSettings/GameSettingsDefine");
GameSettingsDeviceRender_1 = require("../../GameSettings/GameSettingsDeviceRender");
GameSettingsManager_1 = require("../../GameSettings/GameSettingsManager");
ConfigManager_1 = require("../../Manager/ConfigManager");
ModelManager_1 = require("../../Manager/ModelManager");
MenuDefine_1 = require("./MenuDefine");
class MenuData
{
    constructor(e)
    {
        this.rSl = e;
        this.aHa = !1;
        this.gac = new Map
    }
    ouE()
    {
        if (this.FunctionId === GameSettingsDefine_1.EFunction.IMAGEQUALITY && GameSettingsManager_1.GameSettingsManager.IsEditorImageQualityUnlocked())
        {
            if (void 0 === this.nuE)
            {
                var e = ConfigManager_1.ConfigManager.MenuBaseConfig?.GetMenuConfigListByFunctionId(GameSettingsDefine_1.EFunction.IMAGEQUALITY);
                if (void 0 === e) return;
                const n = new Map;
                for (const r of e)
                {
                    var t = r.OptionsName;
                    i = r.OptionsValue;
                    for (let e = 0; e < i.length; e++) n.set(i[e], t[e])
                }
                e = [...n.keys()].sort((e, t) => e - t);
                this.nuE = {
                    Names: e.map(e => n.get(e)),
                    Values: e
                }
            }
            return this.nuE
        }
    }
    get ConfigId()
    {
        return this.rSl.Id
    }
    get SubType()
    {
        return this.rSl.SubType
    }
    get SubName()
    {
        return this.rSl.SubName
    }
    get FunctionName()
    {
        return this.rSl.Name
    }
    get FunctionSort()
    {
        return this.rSl.FunctionSort
    }
    get SubSort()
    {
        return this.rSl.SubSort
    }
    get FunctionId()
    {
        return this.rSl.FunctionId
    }
    get NeedScale()
    {
        return this.rSl.NeedScale
    }
    get SetType()
    {
        return this.rSl.SetType
    }
    get SliderRange()
    {
        return this.rSl.SliderRange
    }
    get SliderRangeDisplay()
    {
        return 0 < this.rSl.SliderRangeDisplay?.length ? this.rSl.SliderRangeDisplay : this.rSl.SliderRange
    }
    get SliderDefault()
    {
        return this.rSl.SliderDefault
    }
    get SliderDigits()
    {
        return this.rSl.Digits
    }
    get OptionsDefault()
    {
        return this.rSl.OptionsDefault
    }
    get BtnDisableTipsEnable()
    {
        return this.rSl.BtnDisableTipsEnable
    }
    get CanShowInLogin()
    {
        return this.rSl.CanShowInLogin
    }
    get OptionsNameListInternal()
    {
        return this.ouE()?.Names ?? this.QYS(this.rSl.OptionsName)
    }
    get OptionsValueListInternal()
    {
        return this.ouE()?.Values ?? this.QYS(this.rSl.OptionsValue)
    }
    QYS(e)
    {
        let i;
        if (this.FunctionId === GameSettingsDefine_1.EFunction.IMAGEQUALITY) i = GameSettingsManager_1.GameSettingsManager.GetMaxQualityLevelByResourceTier();
        else
        {
            if (this.FunctionId !== GameSettingsDefine_1.EFunction.IMAGEDETAIL) return e;
            i = GameSettingsManager_1.GameSettingsManager.GetMaxImageDetailByResourceTier()
        }
        if (void 0 === i) return e;
        const n = this.rSl.OptionsValue;
        return e.filter((e, t) => n[t] <= i)
    }
    get SubImage()
    {
        return this.rSl.SubImage
    }
    get FunctionImage()
    {
        return this.rSl.FunctionImage
    }
    get ButtonTextId()
    {
        return this.rSl.ButtonText
    }
    get ButtonViewName()
    {
        return this.rSl.OpenView
    }
    get RelationFuncIds()
    {
        return this.rSl.RelationFunction
    }
    get AffectedValue()
    {
        return this.rSl.AffectedValue
    }
    get AffectedFunction()
    {
        return this.rSl.AffectedFunction
    }
    get DisableValue()
    {
        return this.rSl.DisableValue
    }
    get DisableFunction()
    {
        return this.rSl.DisableFunction
    }
    get DisableOverrideText()
    {
        return this.rSl.DisableOverrideText
    }
    get BtnDisableTips()
    {
        return this.rSl.BtnDisableTips
    }
    get ValueTipsMap()
    {
        return this.rSl.ValueTipsMap
    }
    get ClickedTipsMap()
    {
        return this.rSl.ClickedTipsMap
    }
    get IsDataCache()
    {
        return this.rSl.IsDataCache
    }
    get ClickedTips()
    {
        return this.rSl.ClickedTips
    }
    get hHa()
    {
        return this.rSl.DetailText
    }
    get CanClickWhenDisable()
    {
        return this.rSl.CanDisableDetailShow
    }
    get CustomTitleArgs()
    {}
    GetEnable()
    {
        if (this.FunctionId === GameSettingsDefine_1.EFunction.MobileGamepadMode) return 1 === ModelManager_1.ModelManager.MenuModel?.GetDataCacheOrCurValue(GameSettingsDefine_1.EFunction.MobileGamepadMode);
        if (this.FunctionId === GameSettingsDefine_1.EFunction.Filter) return 1 === ModelManager_1.ModelManager.MenuModel?.GetDataCacheOrCurValue(GameSettingsDefine_1.EFunction.ImageDisplayMode);
        if (this.FunctionId === GameSettingsDefine_1.EFunction.EyeProtection) return 2 === ModelManager_1.ModelManager.MenuModel?.GetDataCacheOrCurValue(GameSettingsDefine_1.EFunction.ImageDisplayMode);
        if (this.FunctionId === GameSettingsDefine_1.EFunction.HDR) return UE.KuroGISystem.CheckWindowsSupportHDR();
        if (this.RHg()) return !1;
        for (var [e, t] of this.gac)
        {
            e = ModelManager_1.ModelManager.MenuModel?.GetDataCacheOrCurValue(e);
            if (void 0 !== e && t.includes(e)) return !1
        }
        return !0
    }
    RHg()
    {
        var e = ModelManager_1.ModelManager.CreatureModel.GetInstanceId();
        if (0 === e) return !1;
        e = ConfigManager_1.ConfigManager.InstanceDungeonConfig?.GetConfig(e);
        if (!e) return !1;
        let t = void 0;
        return !!(t = 12 !== e.InstSubType ? MenuDefine_1.disableSettingsInstMap.get(e.InstSubType) : MenuDefine_1.disableSettingsWorldInstMap.get(e.WorldDungeonSubType)) && t.includes(this.FunctionId)
    }
    get EnableRedDot()
    {
        return !1
    }
    OnRefresh()
    {}
    GetButtonEnable()
    {
        return !0
    }
    CacheDisableState(e, t)
    {
        this.gac.set(e, t)
    }
    ResetDisableStateCache()
    {
        this.gac.clear()
    }
    CanAffectedFunction(e)
    {
        return !!this.AffectedValue.includes(e) && 0 < this.AffectedFunction.size
    }
    HasDisableFunction()
    {
        return 0 < this.DisableFunction.length
    }
    GetDisableOverrideText()
    {
        if (!this.GetEnable())
            for (var [e, t] of this.gac)
            {
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Menu", 96, "检查禁用覆写文本", ["sourceFunctionId", e]);
                var i = ModelManager_1.ModelManager.MenuModel?.GetDataCacheOrCurValue(e);
                if (void 0 !== i && t.includes(i))
                {
                    t = ModelManager_1.ModelManager.MenuModel?.GetMenuDataByFunctionId(e);
                    if (void 0 !== t)
                    {
                        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Menu", 96, "检查禁用覆写文本-找到源菜单数据", ["sourceMenuData", t.FunctionId]);
                        i = t.DisableOverrideText?.get(this.FunctionId);
                        if (void 0 !== i) return i
                    }
                }
            }
    }
    get OptionsNameList()
    {
        return this.OptionsNameListInternal
    }
    get OptionsValueList()
    {
        return this.OptionsValueListInternal
    }
    HasDetailText()
    {
        var e = this.hHa;
        return !!e && !StringUtils_1.StringUtils.IsBlank(e)
    }
    GetDetailPopId()
    {
        return this.rSl.DetailPop
    }
    ShowHelpBtn()
    {
        return 0 < this.rSl.DetailPop || this.HasDetailText()
    }
    GetDetailTextId()
    {
        return this.hHa
    }
    SetDetailTextVisible(e)
    {
        this.aHa = e
    }
    GetIsDetailTextVisible()
    {
        return this.aHa
    }
    IsRecommendIndex(e)
    {
        var t;
        return this.FunctionId === GameSettingsDefine_1.EFunction.IMAGEQUALITY && !ModelManager_1.ModelManager.MenuModel.IsImageQualityCustom && void 0 !== (t = GameSettingsDeviceRender_1.GameSettingsDeviceRender.GetRecommendQualityLv()) && this.OptionsValueList.indexOf(t) === e
    }
    GetDetailSpritePath()
    {
        var e;
        let t = void 0;
        return e = 0 < this.GetDetailPopId() ? MenuDefine_1.MENU_DETAIL_SPRITE_POP : MenuDefine_1.MENU_DETAIL_SPRITE_TEXT;
        t = this.CanClickWhenDisable ? e : MenuDefine_1.MENU_DETAIL_SPRITE_LOCK, [(e ? ConfigManager_1.ConfigManager.UiResourceConfig?.GetResourcePath(e) : void 0) ?? "", (t ? ConfigManager_1.ConfigManager.UiResourceConfig?.GetResourcePath(t) : void 0) ?? ""]
    }
}
exports.MenuData = MenuData;
//# sourceMappingURL=MenuData.js.map
