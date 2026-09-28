"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LguiUtil = exports.TableTextArgNew = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
CustomPromise_1 = require("../../../Core/Common/CustomPromise");
Info_1 = require("../../../Core/Common/Info");
Log_1 = require("../../../Core/Common/Log");
Stats_1 = require("../../../Core/Common/Stats");
ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem");
FNameUtil_1 = require("../../../Core/Utils/FNameUtil");
MathCommon_1 = require("../../../Core/Utils/Math/MathCommon");
Vector_1 = require("../../../Core/Utils/Math/Vector");
Vector2D_1 = require("../../../Core/Utils/Math/Vector2D");
StringBuilder_1 = require("../../../Core/Utils/StringBuilder");
StringUtils_1 = require("../../../Core/Utils/StringUtils");
IAction_1 = require("../../../UniverseEditor/Interface/IAction");
Global_1 = require("../../Global");
GlobalData_1 = require("../../GlobalData");
InputKeyUtils_1 = require("../../InputSettings/InputKeyUtils");
InputSettingsManager_1 = require("../../InputSettings/InputSettingsManager");
ConfigManager_1 = require("../../Manager/ConfigManager");
ModelManager_1 = require("../../Manager/ModelManager");
UiLayer_1 = require("../../Ui/UiLayer");
PC_KEY_ID = "PcKeyId=";
GAMEPAD_KEY_ID = "GamepadKeyId=";
ACTION_ID_KEY = "ActionId=";
SKILL_ID_KEY = "SkillId=";
ROLE_ID_KEY = "RoleId=";
EXPLORE_ID_KEY = "ExploreId=";
PHANTOM_ID_KEY = "PhantomId=";
ICON_ID_KEY = "IconId=";
PC_KEY_ID_MATCH = PC_KEY_ID + "[0-9]+";
GAMEPAD_KEY_ID_MATCH = GAMEPAD_KEY_ID + "[0-9]+";
ACTION_ID_MATCH = ACTION_ID_KEY + "[0-9]+";
SKILL_ID_MATCH = SKILL_ID_KEY + "[0-9]+";
ROLE_ID_MATCH = ROLE_ID_KEY + "[0-9]+";
EXPLORE_ID_MATCH = EXPLORE_ID_KEY + "[0-9]+";
PHANTOM_ID_MATCH = PHANTOM_ID_KEY + "[0-9]+";
ICON_ID_MATCH = ICON_ID_KEY + "[0-9]+";
pcKeyFormatRegex = new RegExp(`{<${PC_KEY_ID_MATCH}>}`, "g");
gamepadFormatRegex = new RegExp(`{<${GAMEPAD_KEY_ID_MATCH}>}`, "g");
actionFormatRegex = new RegExp(`{<${ACTION_ID_MATCH}>}`, "g");
skillFormatRegex = new RegExp(`{<${ACTION_ID_MATCH}><${SKILL_ID_MATCH}>}`, "g");
dtSkillFormatRegex = new RegExp(`{<${ACTION_ID_MATCH}><${ROLE_ID_MATCH}><${SKILL_ID_MATCH}>}`, "g");
exploreFormatRegex = new RegExp(`{<${ACTION_ID_MATCH}><${EXPLORE_ID_MATCH}>}`, "g");
phantomFormatRegex = new RegExp(`{<${ACTION_ID_MATCH}><${PHANTOM_ID_MATCH}>}`, "g");
iconFormatRegex = new RegExp(`{<${ICON_ID_MATCH}>}`, "g");
pcKeyIdFormatRegex = new RegExp("" + PC_KEY_ID_MATCH, "g");
gamepadIdFormatRegex = new RegExp("" + GAMEPAD_KEY_ID_MATCH, "g");
actionIdFormatRegex = new RegExp("" + ACTION_ID_MATCH, "g");
skillIdFormatRegex = new RegExp("" + SKILL_ID_MATCH, "g");
exploreIdFormatRegex = new RegExp("" + EXPLORE_ID_MATCH, "g");
phantomIdFormatRegex = new RegExp("" + PHANTOM_ID_MATCH, "g");
iconIdFormatRegex = new RegExp("" + ICON_ID_MATCH, "g");
class TableTextArgNew
{
    constructor(t, ...e)
    {
        this.TextKey = t;
        this.Params = e
    }
}
exports.TableTextArgNew = TableTextArgNew;
class LguiUtil
{
    static async LoadPrefabByResourceIdAsync(t, e; i = GlobalData_1.GlobalData.World; r = 100; o = "js_undefined")
    {
        t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(t);
        return LguiUtil.LoadPrefabByAsync(t, e, i, r, o)
    }
    static async LoadPrefabByAsync(t, i; r = GlobalData_1.GlobalData.World; e = 100; o = "js_undefined")
    {
        const a = LguiUtil.GetRootActorMemoryTag(i, o);
        n = new CustomPromise_1.CustomPromise;
        _ = void 0 !== i;
        return ResourceSystem_1.ResourceSystem.LoadAsync(t, UE.PrefabAsset, (t, e) =>
        {
            _ && !i.IsValid() ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("LguiUtil", 44, "加载预制体回来后父节点已销毁", ["path", e]); n.SetResult(void 0)) : (e = UE.LGUIBPLibrary.LoadPrefabWithAsset(r, t, i); LguiUtil.SetRootActorMemoryTag(e, a); n.SetResult(e))
        }, e, a), n.Promise
    }
    static CopyItem(t, e)
    {
        return this.DuplicateActor(t.GetOwner(), e).GetComponentByClass(UE.UIItem.StaticClass())
    }
    static DuplicateActor(t, e)
    {
        var i, r;
        return Stats_1.Stat.Enable ? ((i = Stats_1.Stat.CreateNoFlameGraph("LGUI DuplicateActor " + LguiUtil.GetActorFullPath(t))).Start(); r = UE.LGUIBPLibrary.DuplicateActor(t, e), i.Stop(), r) : UE.LGUIBPLibrary.DuplicateActor(t, e)
    }
    static SetLocalText(t, e, ...i)
    {
        e = ConfigManager_1.ConfigManager.TextConfig.GetTextContentIdById(e);
        this.SetLocalTextNew(t, e, ...i)
    }
    static SetLocalTextNew(e, t, ...i)
    {
        e && (e.Clear(), i.forEach(t =>
        {
            "number" == typeof t ? Number.isInteger(t) ? e.AddIntArgs(t) : e.AddFloatArgs(t) : t instanceof TableTextArgNew ? e.AddFormatTableInfoNew(t.TextKey) : e.AddStringArgs(t)
        }); e.ShowTextNew(t))
    }
    static TrySetLocalTextNew(t, e, ...i)
    {
        StringUtils_1.StringUtils.IsEmpty(e) ? t?.SetUIActive(!1) : (t?.SetUIActive(!0); this.SetLocalTextNew(t, e, ...i))
    }
    static ReplaceWildCard(t)
    {
        var e;
        t?.IsValid() ? t.GetRichText() ? (e = t.GetText(); e = LguiUtil.ConvertToPcKeyIconRichText(e); e = LguiUtil.ConvertToGamepadKeyIconRichText(e); e = LguiUtil.ConvertToActionIconRichText(e); e = LguiUtil.ConvertToDataTableSkillIconRichText(e); e = LguiUtil.ConvertToSkillIconRichText(e); e = LguiUtil.ConvertToToExploreIconRichText(e); e = LguiUtil.ConvertToToPhantomIconRichText(e); e = LguiUtil.ConvertToToPlatformIconRichText(e); t.SetText(e)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("LguiUtil", 10, "替换富文本图标失败，因为此文本不是富文本", ["uiText";
t.GetText()]) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("LguiUtil", 10, "替换富文本时，UiText已经失效")
    }
    static ConvertToPcKeyIconRichText(t)
    {
        var e = t.match(pcKeyFormatRegex);
        if (!e) return t;
        let i = t;
        for (const o of e)
        {
            var r = this.qGo(o, pcKeyIdFormatRegex);
            i = this.GGo(i, o, r)
        }
        return i
    }
    static ConvertToGamepadKeyIconRichText(t)
    {
        var e = t.match(gamepadFormatRegex);
        if (!e) return t;
        let i = t;
        for (const o of e)
        {
            var r = this.qGo(o, gamepadIdFormatRegex);
            i = this.NGo(t, o, r)
        }
        return i
    }
    static ConvertToActionIconRichText(t)
    {
        var e = t.match(actionFormatRegex);
        if (!e) return t;
        let i = t;
        for (const a of e)
        {
            var r = this.qGo(a, actionIdFormatRegex);
            o = `{<${ACTION_ID_KEY}${r}>}`;
            i = this.OGo(i, o, r)
        }
        return i
    }
    static ConvertToDataTableSkillIconRichText(t)
    {
        var e = t.match(dtSkillFormatRegex);
        if (!e) return t;
        var i = Info_1.Info.IsInTouch();
        let r = t;
        for (const a of e)
        {
            var o = this.qGo(a, actionIdFormatRegex);
            i || (r = this.OGo(r, a, o))
        }
        return r
    }
    static ConvertToSkillIconRichText(t)
    {
        var e = t.match(skillFormatRegex);
        if (!e) return t;
        var i = Info_1.Info.IsInTouch();
        let r = t;
        for (const n of e)
        {
            var o = this.qGo(n, actionIdFormatRegex);
            a = this.qGo(n, skillIdFormatRegex);
            r = i ? this.kGo(r, n, a) : this.OGo(r, n, o)
        }
        return r
    }
    static ConvertToToExploreIconRichText(t)
    {
        var e = t.match(exploreFormatRegex);
        if (!e) return t;
        var i = Info_1.Info.IsInTouch();
        let r = t;
        for (const n of e)
        {
            var o = this.qGo(n, actionIdFormatRegex);
            a = this.qGo(n, exploreIdFormatRegex);
            r = i ? this.FGo(r, n, a) : this.OGo(r, n, o)
        }
        return r
    }
    static ConvertToToPhantomIconRichText(t)
    {
        var e = t.match(phantomFormatRegex);
        if (!e) return t;
        var i = Info_1.Info.IsInTouch();
        let r = t;
        for (const n of e)
        {
            var o = this.qGo(n, actionIdFormatRegex);
            a = this.qGo(n, phantomIdFormatRegex);
            r = i ? this.VGo(r, n, a) : this.OGo(r, n, o)
        }
        return r
    }
    static ConvertToToPlatformIconRichText(t)
    {
        var e = t.match(iconFormatRegex);
        if (!e) return t;
        let i = t;
        for (const o of e)
        {
            var r = this.qGo(o, iconIdFormatRegex);
            i = this.HGo(i, o, r)
        }
        return i
    }
    static GGo(t, e, i)
    {
        var r = ConfigManager_1.ConfigManager.InputSettingsConfig.GetPcKeyConfigById(i);
        if (r)
        {
            r = InputKeyUtils_1.InputKeyUtils.GetPcKeyIconPathByCurrentPlatform(r.KeyName);
            if (!StringUtils_1.StringUtils.IsEmpty(r)) return t.replace(e, `<texture=${r}>`);
            Log_1.Log.CheckWarn() && Log_1.Log.Warn("LguiUtil", 10, "按键配置了空的图标路径", ["pcKeyId", i])
        }
        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("LguiUtil", 10, "找不到对应Pc按键配置", ["pcKeyId", i])
    }
    static NGo(t, e, i)
    {
        var r = ConfigManager_1.ConfigManager.InputSettingsConfig.GetGamepadKeyConfigById(i);
        if (r)
        {
            r = r.KeyIconPath;
            if (!StringUtils_1.StringUtils.IsEmpty(r)) return t.replace(e, `<texture=${r}>`);
            Log_1.Log.CheckWarn() && Log_1.Log.Warn("LguiUtil", 10, "按键配置了空的图标路径", ["gamepadKeyId", i])
        }
        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("LguiUtil", 10, "找不到对应Gamepad按键配置", ["pcKeyId", i])
    }
    static kGo(t, e, i)
    {
        var r = ConfigManager_1.ConfigManager.RoleSkillConfig.GetSkillConfigById(i);
        if (r)
        {
            var r = r.Icon;
            o = `<texture=${r}>`;
            if (!StringUtils_1.StringUtils.IsEmpty(r)) return t.replace(e, o);
            Log_1.Log.CheckWarn() && Log_1.Log.Warn("LguiUtil", 10, "技能配置了空的图标路径", ["skillId", i])
        }
        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("LguiUtil", 10, "找不到对应技能", ["skillId", i])
    }
    static OGo(t, e, i)
    {
        var r = InputSettingsManager_1.InputSettingsManager.GetActionBindingByConfigId(i);
        if (r)
        {
            r = InputSettingsManager_1.InputSettingsManager.CheckGetActionKeyIconPath(r);
            if (!StringUtils_1.StringUtils.IsEmpty(r)) return t.replace(e, `<texture=${r}>`);
            Log_1.Log.CheckWarn() && Log_1.Log.Warn("LguiUtil", 10, "Action配置了空的图标路径", ["actionId", i])
        }
        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("LguiUtil", 10, "找不到对应ActionBinding", ["actionId", i])
    }
    static FGo(t, e, i)
    {
        var r = ModelManager_1.ModelManager.RouletteModel.GetExploreDataBySkillId(i);
        if (r)
        {
            r = r.BattleViewIcon;
            if (!StringUtils_1.StringUtils.IsEmpty(r)) return t.replace(e, `<texture=${r}>`);
            Log_1.Log.CheckWarn() && Log_1.Log.Warn("LguiUtil", 10, "探索幻象图标路径为空", ["phantomId", i])
        }
        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("LguiUtil", 10, "找不到对应探索幻象", ["phantomId", i])
    }
    static VGo(t, e, i)
    {
        var r = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomInstanceByItemId(i);
        if (r)
        {
            r = r.GetPhantomSkillInfoByLevel();
            if (r)
            {
                r = r.BattleViewIcon;
                if (!StringUtils_1.StringUtils.IsEmpty(r)) return t.replace(e, `<texture=${r}>`);
                Log_1.Log.CheckWarn() && Log_1.Log.Warn("LguiUtil", 10, "战斗幻象图标路径为空", ["phantomId", i])
            }
            else Log_1.Log.CheckWarn() && Log_1.Log.Warn("LguiUtil", 10, "找不到对应战斗幻象技能", ["phantomId", i])
        }
        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("LguiUtil", 10, "找不到对应战斗幻象", ["phantomId", i])
    }
    static HGo(e, i, r)
    {
        var o = ConfigManager_1.ConfigManager.InputSettingsConfig.GetPlatformIconConfig(r);
        if (o)
        {
            let t = o.IconPath;
            if (Info_1.Info.IsInTouch() && (t = o.MobileIconPath), !StringUtils_1.StringUtils.IsEmpty(t)) return o = `<texture=${t}>`, e.replace(i, o);
            Log_1.Log.CheckWarn() && Log_1.Log.Warn("LguiUtil", 10, "多端图标路径为空", ["iconId", r])
        }
        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("LguiUtil", 10, "找不到对应多端平台图标配置", ["iconId", r])
    }
    static qGo(t, e)
    {
        t = t.match(e)[0];
        if (t) return e = t.split("=")[1], Number(e)
    }
    static GetActorFullPath(t)
    {
        var e = (0, puerts_1.$ref)("");
        return UE.LGUIBPLibrary.GetFullPathOfActor(GlobalData_1.GlobalData.World, t, e), (0, puerts_1.$unref)(e)
    }
    static ScreenShot(t, e)
    {
        return UE.BlueprintPathsLibrary.ProjectUserDir() + t
    }
    static ResetShot()
    {}
    static ClearAttachChildren(e)
    {
        for (let t = e.AttachChildren.Num() - 1; 0 <= t; t--) UE.LGUIBPLibrary.DeleteActor(e.AttachChildren.Get(t).GetOwner())
    }
    static LoadAndSetText(o, a, n, _; e = "js_undefined")
    {
        LguiUtil.ClearAttachChildren(o);
        const g = new Array(n.length);
        s = new Array(n.length);
        let l = 0;
        n.forEach((t, i) =>
        {
            const r = LguiUtil.GetRootActorMemoryTag(o, e);
            ResourceSystem_1.ResourceSystem.LoadAsync(t, UE.PrefabAsset, (t, e) =>
            {
                s[i] = t, (++l >= n.length || l >= n.length) && (o.IsValid() ? (s.forEach((t, e) =>
                {
                    var t = UE.LGUIBPLibrary.LoadPrefabWithAsset(GlobalData_1.GlobalData.World, t, o);
                    i = (LguiUtil.SetRootActorMemoryTag(t, r); t.GetComponentByClass(UE.UIItem.StaticClass()));
                    i && (i.SetPivot(Vector2D_1.Vector2D.ZeroVector), g[e] = t)
                }); o.SetText(a), _ && _(g)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("LguiUtil", 44, "加载预制体回来后text节点已销毁", ["prefabs", n.join(",")]))
            }, 100, r)
        })
    }
    static SetActorIsPermanent(t, e, i)
    {
        t ? t.IsValid() ? UE.KuroStaticLibrary.SetActorPermanent(t, e, i) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("LguiUtil", 10, "无缝切换传入Actor异常,Actor IsValid") : Log_1.Log.CheckWarn() && Log_1.Log.Warn("LguiUtil", 10, "无缝切换传入Actor异常,Actor为空")
    }
    static GetChildActorByHierarchyIndex(t; e = 0)
    {
        t = t.GetUIItem();
        if (t) return t.GetAttachUIChild(e)?.GetOwner()
    }
    static GetComponentsRegistry(t)
    {
        return t?.GetComponentByClass(UE.LGUIComponentsRegistry.StaticClass())
    }
    static GetRootActorMemoryTag(t; e = "js_undefined")
    {
        let i = e;
        var r;
        return ResourceSystem_1.ResourceSystem.IsMemoryTagOpen() && t && (t = UE.LGUIBPLibrary.GetRootActorMemoryTag(t).toString(), StringUtils_1.StringUtils.IsBlank(t) || (r = t.split("."); i = 0 < r.length && r[r.length - 1] === e ? t : (this.__m.Clear(); this.__m.Append(t); this.__m.Append("."); this.__m.Append(e); this.__m.ToString()))), i
    }
    static SetRootActorMemoryTag(t, e)
    {
        t && ResourceSystem_1.ResourceSystem.IsMemoryTagOpen() && t.IsA(UE.UIBaseActor.StaticClass()) && (e = FNameUtil_1.FNameUtil.GetDynamicFName(e); t = t, UE.LGUIBPLibrary.SetRootActorMemoryTag(t.GetUIItem(), e))
    }
    static ConvertPointerPositionToLguiCenterPosition(t, e)
    {
        var i, r;
        o = UiLayer_1.UiLayer.UiRootItem.GetCanvasScaler();
        o && (i = UiLayer_1.UiLayer.UiRootItem.GetWidth(); r = UiLayer_1.UiLayer.UiRootItem.GetHeight(); e.Set(t.X, t.Y); t = o.ConvertPositionFromViewportToLGUICanvas(e.ToUeVector2D()), e.FromUeVector2D(t); e.X = MathCommon_1.MathCommon.Clamp(e.X, 0, i); e.Y = MathCommon_1.MathCommon.Clamp(e.Y, 0, r), e.X -= i / 2, e.Y -= r / 2)
    }
    static ConvertPointerPositionToLguiPosition(t, e)
    {
        var i, r;
        o = UiLayer_1.UiLayer.UiRootItem.GetCanvasScaler();
        o && (i = UiLayer_1.UiLayer.UiRootItem.GetWidth(); r = UiLayer_1.UiLayer.UiRootItem.GetHeight(); e.Set(t.X, t.Y); t = o.ConvertPositionFromViewportToLGUICanvas(e.ToUeVector2D()), e.FromUeVector2D(t); e.X = MathCommon_1.MathCommon.Clamp(e.X, 0, i); e.Y = MathCommon_1.MathCommon.Clamp(e.Y, 0, r))
    }
    static ConvertSceneActorPositionToLguiPosition(t, e)
    {
        this.ConvertWorldPositionToLguiPosition(t.D_K2_GetActorLocation(), e)
    }
    static ConvertWorldPositionToLguiPosition(t, e)
    {
        var i, r;
        o = UiLayer_1.UiLayer.UiRootItem.GetCanvasScaler();
        o && (r = (0, puerts_1.$ref)(void 0); i = Global_1.Global.CharacterController, UE.GameplayStatics.D_ProjectWorldToScreen(i, t, r, !1)) && (i = (0, puerts_1.$unref)(r); t = o.ConvertPositionFromViewportToLGUICanvas(i); r = UiLayer_1.UiLayer.UiRootItem.GetWidth(); o = UiLayer_1.UiLayer.UiRootItem.GetHeight(), t.X -= r / 2, t.Y -= o / 2; e.Set(t.X, 0, t.Y))
    }
    static GetAdaptiveTipsPosition(t, e; i = 0)
    {
        return this.GetAdaptiveTipsPositionByParam(t, e,
        {
            RealWidth: i
        })
    }
    static GetAdaptiveTipsPositionByParam(t, e, i)
    {
        var r = i?.RealWidth ?? 0;
        o = i?.RealHeight ?? 0;
        a = i?.LeftOffset ?? 0;
        n = i?.TopOffset ?? 0;
        _ = i?.RightOffset ?? 0;
        i = i?.BottomOffset ?? 0;
        g = t.GetUIWorldPosition();
        s = e.GetUIWorldPosition();
        r = 0 === r ? e.Width : r;
        e = 0 === o ? e.Height : o;
        o = UE.WidgetLayoutLibrary.GetViewportSize(GlobalData_1.GlobalData.World);
        l = UE.WidgetLayoutLibrary.GetViewportScale(GlobalData_1.GlobalData.World);
        c = o.X / l;
        o = o.Y / l / 2;
        l = g.X + t.Width / 2;
        u = g.Z;
        let I = 0;
        L = 0;
        return I = l + r < c / 2 ? l + r / 2 + _ : g.X - t.Width / 2 - r / 2 + a;
        L = 10 - o < u - e ? u + n : -o + e + i, Vector_1.Vector.Create(I, s.Y, L)
    }
    static CoverEaseTypeToTweenEase(t)
    {
        switch (t)
        {
            case IAction_1.EEaseType.Linear:
                return 0;
            case IAction_1.EEaseType.InOutCubic:
                return 6;
            case IAction_1.EEaseType.OutSine:
                return 11;
            case IAction_1.EEaseType.OutQuart:
                return 8
        }
        return 0
    }
    static AdaptFieldOfViewByViewport(t, e)
    {
        var i = UiLayer_1.UiLayer.GetViewportSize();
        t = MathCommon_1.MathCommon.DegreeToRadian(t);
        i = i.X / i.Y;
        e = 2 * Math.atan(e / i * Math.tan(t / 2));
        return MathCommon_1.MathCommon.RadianToDegree(e)
    }
}(exports.LguiUtil = LguiUtil).__m = new StringBuilder_1.StringBuilder;
//# sourceMappingURL=LguiUtil.js.map
