"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SpecialItemSummonUiModelUtil = void 0;
const Log_1 = require("../../../../Core/Common/Log");
FNameUtil_1 = require("../../../../Core/Utils/FNameUtil");
UiSceneManager_1 = require("../../UiComponent/UiSceneManager");
UiModelUtil_1 = require("../../UiModel/UiModelUtil");
class SpecialItemSummonUiModelUtil
{
    static CreateSummon()
    {
        UiSceneManager_1.UiSceneManager.InitSpecialItemSummonSkeletalHandle()
    }
    static DestroySummon()
    {
        UiSceneManager_1.UiSceneManager.DestroySpecialItemSummonSkeletalHandle()
    }
    static GetSummonModel()
    {
        return UiSceneManager_1.UiSceneManager.GetSpecialItemSummonSkeletalHandle()?.Model
    }
    static ShowSummon(e)
    {
        var t = this.GetSummonModel();
        t && UiModelUtil_1.UiModelUtil.SetVisible(t, e)
    }
    static SetTransform(e)
    {
        var t = this.GetSummonModel();
        t && t.CheckGetComponent(1)?.SetTransformByTag(e)
    }
    static PlayDisplayMontage(e, t)
    {
        var i;
        o = this.GetSummonModel();
        o ? (o = o.CheckGetComponent(10)) ? (i = this.GetLoadedMontage(e)) ? (o.PlayMontage(i), (t = FNameUtil_1.FNameUtil.GetDynamicFName(t)) && o.JumpToSection(t, i)) : Log_1.Log.CheckError() && Log_1.Log.Error("UiCommon", 96, "[SpecialItemSummon] 展示蒙太奇未预加载", ["montagePath", e]) : Log_1.Log.CheckError() && Log_1.Log.Error("UiCommon", 96, "[SpecialItemSummon] PlayDisplayMontage 动画组件为空") : Log_1.Log.CheckError() && Log_1.Log.Error("UiCommon", 96, "[SpecialItemSummon] PlayDisplayMontage model为空")
    }
    static JumpToDisplaySection(e, t)
    {
        var i = this.GetSummonModel()?.CheckGetComponent(10);
        e = this.GetLoadedMontage(e);
        i && e && (t = FNameUtil_1.FNameUtil.GetDynamicFName(t)) && i.JumpToSection(t, e)
    }
    static GetCurrentDisplaySection()
    {
        return this.GetSummonModel()?.CheckGetComponent(10)?.GetCurrentSection()
    }
    static GetLoadedMontage(e)
    {
        return this.GetSummonModel()?.CheckGetComponent(2)?.GetLoadedResource(e)
    }
    static StopDisplayMontage()
    {
        this.GetSummonModel()?.CheckGetComponent(10)?.StopMontage()
    }
    static LoadSummon(e; t = "", i)
    {
        var o;
        a = this.GetSummonModel();
        a ? (a = a.CheckGetComponent(2); o = [], "" !== t && o.push(t), a.LoadModelByModelId(e, !0, () =>
        {
            var e = this.GetSummonModel();
            e && (UiModelUtil_1.UiModelUtil.SetVisible(e, !0), i?.())
        }, o)) : Log_1.Log.CheckError() && Log_1.Log.Error("UiCommon", 96, "[SpecialItemSummon] LoadSummon model为空")
    }
}
exports.SpecialItemSummonUiModelUtil = SpecialItemSummonUiModelUtil;
//# sourceMappingURL=SpecialItemSummonUiModelUtil.js.map
