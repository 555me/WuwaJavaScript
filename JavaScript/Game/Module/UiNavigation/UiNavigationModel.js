"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.UiNavigationModel = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    ModelBase_1 = require("../../../Core/Framework/ModelBase"),
    InputSettingsManager_1 = require("../../InputSettings/InputSettingsManager"),
    CursorData_1 = require("./Data/CursorData"),
    UiNavigationGlobalData_1 = require("./New/UiNavigationGlobalData");
class UiNavigationModel extends ModelBase_1.ModelBase {
    constructor() {
        super(...arguments), this.yBo = new CursorData_1.Cursor, this.IsOpenLog = !1, this.Nqo = new Map, this.Oqo = new Map, this.kqo = new Set, this.Fqo = void 0
    }
    InputControllerModeChange() {
        for (const t of this.Nqo.values())
            for (const e of t) e.RefreshMode();
        for (const i of this.Oqo.values())
            for (const r of i) r.RefreshMode();
        for (const o of this.kqo) o.ChangeAlpha()
    }
    OnClear() {
        return this.ClearCursor(), UiNavigationGlobalData_1.UiNavigationGlobalData.ClearBlockListener(), !0
    }
    SetCursorFollowItem(t) {
        this.yBo.SetFollowItem(t)
    }
    SetIsUseMouse(t) {
        this.yBo.SetIsUseMouse(t)
    }
    MarkMoveInstantly() {
        this.yBo.IsMoveInstantly = !0
    }
    SetCursorActiveDelayTime(t) {
        this.yBo.SetCursorActiveDelayTime(t)
    }
    TrySetCursorActive(t) {
        this.yBo.TrySetUseItemUiActive(t)
    }
    RefreshCursorActive() {
        this.yBo.RefreshCursorActive()
    }
    RepeatMove() {
        this.yBo.RepeatMove()
    }
    ClearCursor() {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("UiNavigation", 10, "清理光标"), this.yBo.Clear()
    }
    OnLeaveLevel() {
        return this.ClearCursor(), !0
    }
    Tick(t) {
        this.yBo.Tick(t)
    }
    AddActionHotKeyComponent(t, e) {
        this.Nqo.set(t, e)
    }
    GetActionHotKeyComponentSet(t) {
        return this.Nqo.get(t)
    }
    GetOrAddActionHotKeyComponentSet(t) {
        let e = this.Nqo.get(t);
        return e || (e = new Set, this.AddActionHotKeyComponent(t, e)), e
    }
    Vqo(t, e) {
        var i = new Set(e[0]),
            t = this.lWd(t);
        if (t) {
            e = e[1];
            if (e === t[1])
                if (e) {
                    var r = new Set;
                    for (const o of t[0]) i.has(o) && r.add(o);
                    if (r.size === i.size) return Array.from(r)
                } else
                    for (const s of t[0])
                        if (i.has(s)) return [s]
        }
    }
    rNa(t, e) {
        t = this.oNa(t);
        if (t)
            for (const i of t)
                if (e.has(i)) return i
    }
    lWd(t) {
        var e = InputSettingsManager_1.InputSettingsManager.GetCombinationActionBindingByActionName(t);
        if (e) {
            var i = [];
            if (e.GetCurrentPlatformKeyNameList(i), 0 < i.length) return [i, !0]
        }
        e = InputSettingsManager_1.InputSettingsManager.GetActionBinding(t);
        if (e) {
            i = [];
            if (e.GetCurrentPlatformKeyNameList(i), 0 < i.length) return [i, !1]
        }
    }
    oNa(t) {
        var t = InputSettingsManager_1.InputSettingsManager.GetAxisBinding(t);
        if (t) return t.GetCurrentPlatformKeyNameList(t = []), t
    }
    CheckActionNameListInNavigation(t) {
        var e = this.lWd(t);
        if (e)
            for (var [i, r] of this.Nqo)
                if (t !== i) {
                    var o = this.Vqo(i, e);
                    if (o)
                        for (const s of r)
                            if (s.IsHotKeyActive() && s.IsOccupancyFightInput()) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiNavigation", 10, "非导航输入被导航输入占用", ["非导航输入", t], ["导航输入", i], ["交集的KeyName", o]), !0
                } return !1
    }
    CheckAxisNameListInNavigation(t) {
        var e = this.oNa(t);
        if (e) {
            var i, r, o = new Set(e);
            for ([i, r] of this.Oqo)
                if (t !== i)
                    if (this.rNa(i, o))
                        for (const s of r)
                            if (s.IsHotKeyActive() && "ShowOnly" !== s.GetHotKeyFunctionType()) return !0
        }
        return !1
    }
    AddAxisHotKeyComponent(t, e) {
        this.Oqo.set(t, e)
    }
    GetAxisHotKeyComponentSet(t) {
        return this.Oqo.get(t)
    }
    GetOrAddAxisHotKeyComponentsSet(t) {
        let e = this.Oqo.get(t);
        return e || (e = new Set, this.AddAxisHotKeyComponent(t, e)), e
    }
    AddPlatformListener(t) {
        this.kqo.add(t)
    }
    RemovePlatformListener(t) {
        this.kqo.delete(t)
    }
    get GuideFocusListener() {
        return this.Fqo
    }
    SetGuideFocusListener(t) {
        this.Fqo = t
    }
    ResetGuideFocusListener() {
        this.Fqo = void 0
    }
}
exports.UiNavigationModel = UiNavigationModel;
//# sourceMappingURL=UiNavigationModel.js.map