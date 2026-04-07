"use strict";
var __decorate = this && this.__decorate || function(e, o, t, r) {
    var n, i = arguments.length,
        a = i < 3 ? o : null === r ? r = Object.getOwnPropertyDescriptor(o, t) : r;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(e, o, t, r);
    else
        for (var l = e.length - 1; 0 <= l; l--)(n = e[l]) && (a = (i < 3 ? n(a) : 3 < i ? n(o, t, a) : n(o, t)) || a);
    return 3 < i && a && Object.defineProperty(o, t, a), a
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.UiMotorDecorationComponent = void 0;
const SkeletalObserverManager_1 = require("../../../SkeletalObserver/SkeletalObserverManager"),
    UiModelComponentDefine_1 = require("../../Define/UiModelComponentDefine"),
    UiModelUtil_1 = require("../../UiModelUtil"),
    UiModelComponentBase_1 = require("../UiModelComponentBase");
let UiMotorDecorationComponent = class UiMotorDecorationComponent extends UiModelComponentBase_1.UiModelComponentBase {
    constructor() {
        super(...arguments), this.HGg = new Map
    }
    OnEnd() {
        this.RemoveAllDecorationHandle()
    }
    GetDecorationHandle(e, o) {
        e = this.HGg.get(e);
        if (e) return e.get(o)
    }
    RemoveAllDecorationHandle() {
        for (const e of this.HGg.values())
            for (const o of e.values()) SkeletalObserverManager_1.SkeletalObserverManager.DestroySkeletalObserver(o);
        this.HGg.clear()
    }
    RemoveDecorationHandle(e, o) {
        var t = this.HGg.get(e);
        if (t)
            if (void 0 !== o) {
                var r = t.get(o);
                void 0 !== r && SkeletalObserverManager_1.SkeletalObserverManager.DestroySkeletalObserver(r), t.delete(o)
            } else {
                for (const n of t.values()) SkeletalObserverManager_1.SkeletalObserverManager.DestroySkeletalObserver(n);
                this.HGg.delete(e)
            }
    }
    AddDecorationHandle(e, o) {
        var t = SkeletalObserverManager_1.SkeletalObserverManager.NewSkeletalObserver(19);
        let r = this.HGg.get(e);
        return (r = r || new Map).set(o, t), this.HGg.set(e, r), t
    }
    ShowAllDecoration(e) {
        for (const o of this.HGg.values())
            for (const t of o.values()) t && t.Model && UiModelUtil_1.UiModelUtil.SetVisible(t.Model, e)
    }
};
UiMotorDecorationComponent = __decorate([(0, UiModelComponentDefine_1.RegisterUiModelComponent)(40)], UiMotorDecorationComponent), exports.UiMotorDecorationComponent = UiMotorDecorationComponent;
//# sourceMappingURL=UiMotorDecorationComponent.js.map