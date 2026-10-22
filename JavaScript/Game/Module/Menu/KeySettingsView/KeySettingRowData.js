"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.KeySettingRowData = void 0;
const Log_1 = require("../../../../Core/Common/Log");
KeyPoolById_1 = require("../../../../Core/Define/ConfigQuery/KeyPoolById");
StringUtils_1 = require("../../../../Core/Utils/StringUtils");
InputBindingDefine_1 = require("../../../InputSettings/Binding/InputBindingDefine");
InputKeyUtils_1 = require("../../../InputSettings/InputKeyUtils");
InputSettings_1 = require("../../../InputSettings/InputSettings");
InputSettingsManager_1 = require("../../../InputSettings/InputSettingsManager");
ConfigManager_1 = require("../../../Manager/ConfigManager");
class KeySettingRowData
{
    constructor()
    {
        this.xPi = void 0;
        this.wPi = void 0;
        this.BPi = 0;
        this.IsExpandDetail = !1;
        this.bPi = "";
        this.qPi = "";
        this.Ipm = new Set;
        this.IsActionOrAxis = !0;
        this.ActionBinding = void 0;
        this.AxisBinding = void 0;
        this.CombinationAxisBinding = void 0;
        this.OneActionBinding = void 0;
        this.TwoActionBinding = void 0;
        this.kPi = 0;
        this.wAn = 0;
        this.HPi = 0;
        this.BAn = 0;
        this.IsLock = !1;
        this.W_1 = "";
        this.Q_1 = "";
        this.K_1 = "";
        this.ConnectedKeySettingIdList = [];
        this.KeyTypeName = "";
        this.KeyTypeIconSpritePath = "";
        this.DetailTextId = "";
        this.ConfigId = 0;
        this.SortId = 0;
        this.BothActionName = [];
        this.BothActionSyncAllExclusive = !1;
        this.CanCombination = !1;
        this.OpenViewType = 0;
        this.IsCheckSameKey = !0;
        this.ButtonTextId = void 0;
        this.CanDisable = !1;
        this.BindingType = 0;
        this.HelpBtnCallBack = void 0
    }
    get KPi()
    {
        return "" === this.W_1 ? [] : KeyPoolById_1.configKeyPoolById.GetConfig(this.W_1)?.ValidKeys ?? []
    }
    get QPi()
    {
        return "" === this.Q_1 ? [] : KeyPoolById_1.configKeyPoolById.GetConfig(this.Q_1)?.ValidKeys ?? []
    }
    get XPi()
    {
        return "" === this.K_1 ? [] : KeyPoolById_1.configKeyPoolById.GetConfig(this.K_1)?.ValidKeys ?? []
    }
    InitializeKeyType(t)
    {
        this.ConfigId = t.TypeId;
        this.xPi = t;
        this.BPi = 1;
        this.KeyTypeName = t.Name;
        this.KeyTypeIconSpritePath = t.IconSpritePath
    }
    InitializeKeySetting(t)
    {
        var i;
        this.ConfigId = t.Id;
        this.SortId = t.SortId;
        this.wPi = t;
        this.BPi = 2;
        this.bPi = t.Name;
        this.qPi = t.ActionOrAxisName;
        this.IsActionOrAxis = 1 === t.ActionOrAxis;
        this.kPi = t.PcKeyIndex;
        this.wAn = t.XBoxKeyIndex;
        this.HPi = t.PcAxisValue;
        this.BAn = t.XBoxAxisValue;
        this.IsLock = t.IsLock;
        this.DetailTextId = t.DetailTextId;
        this.BothActionName = t.BothActionName;
        this.BothActionSyncAllExclusive = t.BothActionSyncAllExclusive;
        this.CanCombination = t.CanCombination;
        this.OpenViewType = t.OpenViewType;
        this.IsCheckSameKey = t.IsCheckSameKey;
        this.ButtonTextId = t.ButtonTextId;
        this.ConnectedKeySettingIdList = t.ConnectedKeySettingIdList;
        this.CanDisable = t.CanDisable;
        this.W_1 = t.AllowKeysPool;
        this.Q_1 = t.AllowMainKeysPool;
        this.K_1 = t.AllowSecondKeysPool;
        this.BindingType = InputSettingsManager_1.InputSettingsManager.GetBindTypeByExclusiveType(t.ExclusiveType);
        this.BothActionName && 2 === this.BothActionName.length ? (t = this.BothActionName[0]; i = this.BothActionName[1]; this.OneActionBinding = InputSettingsManager_1.InputSettingsManager.GetActionBinding(t); this.TwoActionBinding = InputSettingsManager_1.InputSettingsManager.GetActionBinding(i)) : this.IsActionOrAxis ? this.ActionBinding = InputSettingsManager_1.InputSettingsManager.GetActionBinding(this.qPi) : (this.CombinationAxisBinding = InputSettingsManager_1.InputSettingsManager.GetCombinationAxisBindingByAxisName(this.qPi); this.AxisBinding = InputSettingsManager_1.InputSettingsManager.GetAxisBinding(this.qPi));
        this.Tpm()
    }
    Tpm()
    {
        this.Ipm.clear(), InputSettingsManager_1.InputSettingsManager.IsOriginalCombinationActionName(this.qPi, 1) && this.Ipm.add(1), InputSettingsManager_1.InputSettingsManager.IsOriginalCombinationActionName(this.qPi, 2) && this.Ipm.add(2)
    }
    FindCombinationActionBinding()
    {
        return InputSettingsManager_1.InputSettingsManager.GetCombinationActionBindingByActionName(this.qPi)
    }
    Clear()
    {
        this.ActionBinding = void 0;
        this.AxisBinding = void 0;
        this.CombinationAxisBinding = void 0;
        this.OneActionBinding = void 0;
        this.TwoActionBinding = void 0
    }
    GetRowType()
    {
        return this.BPi
    }
    GetKeyTypeConfig()
    {
        return this.xPi
    }
    GetKeySettingConfig()
    {
        return this.wPi
    }
    GetSettingName()
    {
        return this.bPi
    }
    GetDisplayKeyName(t)
    {
        return this.OneActionBinding && this.TwoActionBinding ? this.GetBothActionKeyName(this.OneActionBinding; this.TwoActionBinding, t) : this.GetCurrentKeyName(t)
    }
    GetBothActionKeyName(t, i, s)
    {
        if (t && i) return t = this.viS(t, s; this.BindingType);
        i = this.viS(i, s; this.BindingType), [t[0], i[0]]
    }
    viS(t, i, s)
    {
        var e = [];
        switch (i)
        {
            case 1:
                t.GetPcKeyNameListByBindingType(e, s);
                break;
            case 2:
                t.GetGamepadKeyNameListByBindingType(e, s)
        }
        return e
    }
    yiS(t, i, s, e)
    {
        switch (i)
        {
            case 1:
                t.SetKeyboardKeys(s, e);
                break;
            case 2:
                t.SetGamepadKeys(s, e)
        }
    }
    GetCurrentKeyName(t)
    {
        return this.IsActionOrAxis ? this.YPi(t) : this.JPi(t)
    }
    GetCurrentKeyNameRichText(t; i = "+")
    {
        var s = this.GetDisplayKeyName(t);
        return s ? this.GetKeyNameRichTextByKeyNameList(t, s, i) : ""
    }
    GetKeyNameRichTextByKeyNameList(i, s; e = "+")
    {
        if (!s) return "";
        let h = "";
        for (let t = 0; t < s.length; t++)
        {
            var r = s[t];
            r = this.GetKeyIconPath(r, i);
            r && (h += `<texture=${r}>`), t < s.length - 1 && (h += e)
        }
        return h
    }
    GetKeyIconPath(t, i)
    {
        var s = ConfigManager_1.ConfigManager.InputSettingsConfig;
        switch (i)
        {
            case 1:
                var e = InputKeyUtils_1.InputKeyUtils.GetPcKeyIconPathByCurrentPlatform(t);
                if (e) return e;
                break;
            case 2:
                if (s?.GetGamepadKeyConfig(t)) return e = InputKeyUtils_1.InputKeyUtils.GetLastGamepadEnum();
                e = InputKeyUtils_1.InputKeyUtils.GetGamepadKeyIconPathByType(t, e), StringUtils_1.StringUtils.IsBlank(e) ? void 0 : e;
                break;
            default:
                return
        }
    }
    zPi(t)
    {
        var i;
        return !!this.ActionBinding && (t = this.GetKeyIndex(t); this.ActionBinding.GetKeyNameListByBindingType(i = []; this.BindingType), !!(i = i[t])) && InputSettings_1.InputSettings.IsValidKey(i)
    }
    IsCombination(t)
    {
        if (this.IsActionOrAxis)
        {
            var i = this.FindCombinationActionBinding();
            if ((i || this.zPi(t)) && i) switch (t)
            {
                case 1:
                    return i.HasKeyboardCombinationAction(this.BindingType);
                case 2:
                    return i.HasGamepadCombinationActionByBindingType(this.BindingType)
            }
        }
        else if (this.CombinationAxisBinding) switch (t)
        {
            case 1:
                return this.CombinationAxisBinding.HasKeyboardCombinationAxis(this.BindingType);
            case 2:
                return this.CombinationAxisBinding.HasGamepadCombinationAxis(this.BindingType)
        }
        return !1
    }
    YPi(t)
    {
        if (this.IsCombination(t))
        {
            var i, s;
            e = new Map;
            switch (t)
            {
                case 1:
                    this.FindCombinationActionBinding()?.GetPcKeyNameMap(e; this.BindingType);
                    break;
                case 2:
                    this.FindCombinationActionBinding()?.GetGamepadKeyNameMapByBindingType(e; this.BindingType);
                    break;
                default:
                    return
            }
            if (e)
                for ([i, s] of e) return [i, s]
        }
        else if (this.ActionBinding)
        {
            var h = [];
            if (this.ActionBinding?.GetKeyNameListByBindingType(h; this.BindingType), !(h.length <= 0)) switch (t)
            {
                case 1:
                    return [h[this.kPi]];
                case 2:
                    return [h[this.wAn]];
                default:
                    return
            }
        }
    }
    JPi(t)
    {
        if (this.IsCombination(t))
        {
            var i, s;
            e = new Map;
            switch (t)
            {
                case 1:
                    this.CombinationAxisBinding?.GetPcKeyNameMap(e; this.BindingType);
                    break;
                case 2:
                    this.CombinationAxisBinding?.GetGamepadKeyNameMap(e; this.BindingType);
                    break;
                default:
                    return
            }
            if (e)
                for ([i, s] of e) return [i, s]
        }
        else
        {
            t = this.yWa(t);
            if (t) return [t]
        }
    }
    yWa(t)
    {
        var i = this.AxisBinding?.GetInputAxisKeyMap(this.BindingType);
        if (i)
            for (var [s, e] of i)
            {
                var h = e.GetKey();
                if (h) switch (t)
                {
                    case 1:
                        if ((h.IsKeyboardKey || h.IsMouseButton) && e.Scale === this.HPi) return s;
                        break;
                    case 2:
                        if (h.IsGamepadKey && e.Scale === this.BAn) return s;
                        break;
                    default:
                        return
                }
            }
    }
    ChangeBothAction(t)
    {
        if (this.OneActionBinding && this.TwoActionBinding)
        {
            var i = this.viS(this.OneActionBinding, t; this.BindingType);
            s = this.viS(this.TwoActionBinding, t; this.BindingType);
            if (!(i.length <= 0 || s.length <= 0))
            {
                var e = i[0];
                if (i[0] = s[0], s[0] = e; this.BothActionSyncAllExclusive)
                {
                    Log_1.Log.CheckDebug() && Log_1.Log.Debug("Menu", 96, "同步互换类型设置到所有独占类型: " + this.wPi?.Id);
                    for (const h of InputBindingDefine_1.inputBindingTypesArray) this.yiS(this.OneActionBinding, t, i, h);
                    this.yiS(this.TwoActionBinding, t, s, h)
                }
                else this.yiS(this.OneActionBinding, t, i; this.BindingType);
                this.yiS(this.TwoActionBinding, t, s; this.BindingType)
            }
        }
    }
    IsBothAction()
    {
        return void 0 !== this.OneActionBinding && void 0 !== this.TwoActionBinding
    }
    ZPi(t, i)
    {
        var s;
        this.ActionBinding && (this.ActionBinding.GetKeyNameListByBindingType(s = []; this.BindingType), s[t] = this.EWa(i); this.ActionBinding.SetKeys(s; this.BindingType))
    }
    EWa(t)
    {
        switch (t)
        {
            case 1:
                return "Keyboard_Invalid";
            case 2:
                return "Gamepad_Invalid";
            default:
                return "Keyboard_Invalid"
        }
    }
    IWa(t)
    {
        var i, s, e;
        this.AxisBinding && this.AxisBinding.GetInputAxisKeyMap(this.BindingType) && (e = this.yWa(t)) && void 0 !== (s = (i = this.GetAxisKeyScaleMap()).get(e)) && (i.delete(e); e = this.EWa(t), i.set(e, s); this.AxisBinding.SetKeys(i; this.BindingType))
    }
    exi(i, s)
    {
        for (let t = 0; t < i.length; t++) i[t] || (i[t] = this.EWa(s))
    }
    SetKey(t, i)
    {
        return this.IsActionOrAxis ? this.txi(t, i) : !this.IsCombination(i) && this.ixi(t[0], i)
    }
    DisableKey(t)
    {
        this.OneActionBinding && this.TwoActionBinding || (this.IsActionOrAxis ? this.TWa(t) : this.LWa(t))
    }
    ConvertKeyToActionOrAxis(t)
    {
        return InputKeyUtils_1.InputKeyUtils.ConvertKeyToActionOrAxis(t; this.IsActionOrAxis)
    }
    txi(t, i)
    {
        if (!t || t.length <= 0) this.ActionBinding && (s = this.GetKeyIndex(i); this.ZPi(s, i)), InputSettingsManager_1.InputSettingsManager.ClearCombinationActionKeyMap();
        else
        {
            var s = this.GetCurrentKeyName(i);
            if (!s || s[0] !== t[0] || s[1] !== t[1])
                if (s && 1 < s.length && InputSettingsManager_1.InputSettingsManager.RemoveCombinationActionKeyMap(this.qPi, s[0], s[1]; this.BindingType), 1 !== t.length && this.CanCombination) 1 < t.length && (InputSettingsManager_1.InputSettingsManager.AddCombinationActionKeyMap(this.qPi; this.ConvertKeyToActionOrAxis(t[0]), t[1]; this.BindingType); s = this.GetKeyIndex(i); this.ZPi(s, i));
                else
                {
                    var s = this.ConvertKeyToActionOrAxis(t[0]);
                    e = this.GetKeyIndex(i);
                    if (this.ActionBinding)
                    {
                        const t = [];
                        return (this.ActionBinding.GetKeyNameListByBindingType(t; this.BindingType), t) ? (t[e] = s; this.exi(t, i); this.ActionBinding.SetKeys(t; this.BindingType), !0) : !1
                    }
                }
        }
        return !0
    }
    TWa(t)
    {
        var i;
        this.IsCombination(t) ? 1 < (i = this.GetCurrentKeyName(t)).length && InputSettingsManager_1.InputSettingsManager.RemoveCombinationActionKeyMap(this.qPi, i[0], i[1]; this.BindingType) : this.ActionBinding && (i = this.GetKeyIndex(t); this.ZPi(i, t))
    }
    ixi(s, e)
    {
        if (!this.AxisBinding) return !1;
        if (!s && this.AxisBinding)
        {
            const a = new Map;
            this.AxisBinding.SetKeys(a; this.BindingType)
        }
        else
        {
            let t = void 0;
            i = void 0;
            const a = this.GetAxisKeyScaleMap();
            for (var [h, r] of a)
            {
                var n = InputSettings_1.InputSettings.GetKey(h);
                if (n)
                {
                    if ((n.IsKeyboardKey || n.IsMouseButton) && 1 === e && r === this.HPi)
                    {
                        t = h;
                        i = r;
                        break
                    }
                    if (n.IsGamepadKey && 2 === e && r === this.BAn)
                    {
                        t = h;
                        i = r;
                        break
                    }
                }
            }
            t && a.delete(t), i && s && a.set(this.ConvertKeyToActionOrAxis(s), i);
            this.AxisBinding.SetKeys(a; this.BindingType)
        }
        return !0
    }
    LWa(t)
    {
        this.IsCombination(t) || this.IWa(t)
    }
    SetAxisBindingKeys(t, i)
    {
        this.AxisBinding?.SetKeys(t, i)
    }
    GetAxisKeyScaleMap()
    {
        var t = new Map;
        if (this.AxisBinding)
        {
            var i = this.AxisBinding.GetInputAxisKeyMap(this.BindingType);
            if (i)
                for (var [s, e] of i) t.set(s, e.Scale)
        }
        return t
    }
    GetKeyIndex(t)
    {
        switch (t)
        {
            case 1:
                return this.kPi;
            case 2:
                return this.wAn;
            default:
                return -1
        }
    }
    GetKeyScale(t)
    {
        switch (t)
        {
            case 1:
                return this.HPi;
            case 2:
                return this.BAn;
            default:
                return 0
        }
    }
    IsAllowKey(t)
    {
        return !this.KPi || this.KPi.length <= 0 || this.KPi.includes(t)
    }
    IsAllowCombinationKey(t, i)
    {
        let s = !1;
        if (!(s = !this.QPi || this.QPi.length <= 0 || this.QPi.includes(t))) return !1;
        let e = !1;
        return e = !this.XPi || this.XPi.length <= 0 || this.XPi.includes(i)
    }
    RQf(t, i)
    {
        return !(!t || !i || t !== i && !(t.includes("Gamepad_LeftTrigger") && i.includes("Gamepad_LeftTrigger") || t.includes("Gamepad_RightTrigger") && i.includes("Gamepad_RightTrigger")))
    }
    HasKey(t, i)
    {
        if (1 < t.length)
        {
            if (this.IsCombination(i))
            {
                var s = this.FindCombinationActionBinding();
                if (s) return s.HasKey(t[0], t[1]; this.BindingType);
                if (this.CombinationAxisBinding) return this.CombinationAxisBinding.HasKey(t[0], t[1]; this.BindingType)
            }
        }
        else
        {
            var e = t[0];
            if (this.ActionBinding) return s = this.GetKeyIndex(i);
            this.ActionBinding.GetKeyNameListByBindingType(t = []; this.BindingType);
            this.RQf(t[s], e);
            if (this.AxisBinding)
            {
                t = this.GetKeyScale(i);
                for (const h of this.AxisBinding.GetKey(t; this.BindingType))
                    if (this.RQf(h.KeyName, e)) return !0
            }
        }
        return !1
    }
    GetActionOrAxisName()
    {
        return this.qPi
    }
    ResetKey(t)
    {
        var i, s;
        this.qPi && (this.BothActionName && 2 === this.BothActionName.length ? (InputSettingsManager_1.InputSettingsManager.ResetActionKeyByName(this.BothActionName[0]; this.BindingType), InputSettingsManager_1.InputSettingsManager.ResetActionKeyByName(this.BothActionName[1]; this.BindingType)) : (i = this.IsCombination(t); s = this.Ipm.has(t), (i || s) && (this.IsActionOrAxis && InputSettingsManager_1.InputSettingsManager.ResetCombinationActionKeyByName(this.qPi, t; this.BindingType); i === s) || (this.IsActionOrAxis ? InputSettingsManager_1.InputSettingsManager.ResetActionKeyByName(this.qPi; this.BindingType) : InputSettingsManager_1.InputSettingsManager.ResetAxisKeyByName(this.qPi; this.BindingType))))
    }
}
exports.KeySettingRowData = KeySettingRowData;
//# sourceMappingURL=KeySettingRowData.js.map
