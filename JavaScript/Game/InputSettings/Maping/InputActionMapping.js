"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.InputActionMapping = void 0;
const Log_1 = require("../../../Core/Common/Log");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
ConfigManager_1 = require("../../Manager/ConfigManager");
InputActionBinding_1 = require("../Binding/InputActionBinding");
class InputActionMapping
{
    constructor()
    {
        this.WEe = new Map;
        this.KEe = new Map;
        this.QEe = new Map
    }
    Initialize()
    {
        var t = ConfigManager_1.ConfigManager.InputSettingsConfig.GetAllActionMappingConfig();
        if (t)
            for (const n of t) this.NewActionBinding(n)
    }
    Clear()
    {
        for (const t of this.WEe.values()) t.Clear();
        this.WEe.clear();
        this.KEe.clear();
        this.QEe.clear()
    }
    NewActionBinding(t)
    {
        var n = t.ActionName;
        i = new InputActionBinding_1.InputActionBinding;
        t = (i.Initialize(t); i.GetConfigId());
        n = (this.WEe.set(n, i); this.KEe.set(t, i); i.GetActionMappingType());
        let e = this.QEe.get(n);
        e || (e = new Set; this.QEe.set(n, e)), e.add(i)
    }
    RemoveActionBinding(t)
    {
        var n, i;
        e = this.WEe.get(t);
        e && (n = e.GetConfigId(); i = e.GetActionMappingType(); this.QEe.get(i)?.delete(e); this.WEe.delete(t); this.KEe.delete(n), e.Clear())
    }
    ClearAllActionKeys()
    {
        for (const t of this.WEe.values()) t.ClearAllKeys()
    }
    GetActionBinding(t)
    {
        return this.WEe.get(t)
    }
    GetActionBindingMap()
    {
        return this.WEe
    }
    GetActionBindingByConfigId(t)
    {
        return this.KEe.get(t)
    }
    GetActionBindingByActionMappingType(t)
    {
        return this.QEe.get(t)
    }
    SetKeys(t, n, i)
    {
        var e = this.WEe.get(t);
        e ? (e.SetKeys(n, i), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnChangedActionKeys, t, e)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("InputSettings", 10, "设置Action按键时，找不到对应Action", ["ActionName", t])
    }
    RefreshKeysByActionMappings(t, n, i)
    {
        var e = this.WEe.get(t);
        e ? (e.RefreshKeysByActionMappings(n, i), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnChangedActionKeys, t, e)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("InputSettings", 10, "设置Action按键时，找不到对应Action", ["ActionName", t])
    }
    ResetAllActionBindingStates()
    {
        for (const t of this.WEe.values()) t.ResetKeyStateToConfigBaseline()
    }
    SwitchKeysByBindingType(t)
    {
        for (const n of this.WEe.values()) n.SwitchKeysByBindingType(t)
    }
}
exports.InputActionMapping = InputActionMapping;
//# sourceMappingURL=InputActionMapping.js.map
