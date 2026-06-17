"use strict";
var __decorate = this && this.__decorate || function (e, t, o, n) {
    var i, r = arguments.length,
        s = r < 3 ? t : null === n ? n = Object.getOwnPropertyDescriptor(t, o) : n;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) s = Reflect.decorate(e, t, o, n);
    else
        for (var a = e.length - 1; 0 <= a; a--)(i = e[a]) && (s = (r < 3 ? i(s) : 3 < r ? i(t, o, s) : i(t, o)) ||
            s);
    return 3 < r && s && Object.defineProperty(t, o, s), s
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.UiMotorDecorationComponent = void 0;
const EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    SkeletalObserverManager_1 = require("../../../SkeletalObserver/SkeletalObserverManager"),
    UiModelComponentDefine_1 = require("../../Define/UiModelComponentDefine"),
    UiModelUtil_1 = require("../../UiModelUtil"),
    UiModelComponentBase_1 = require("../UiModelComponentBase");
let UiMotorDecorationComponent = class UiMotorDecorationComponent extends UiModelComponentBase_1.UiModelComponentBase {
    constructor() {
        super(...arguments), this.HGg = new Map, this.ywr = void 0, this.Ixp = () => {
            this.ShowAllDecoration(!1)
        }, this.Txp = () => {
            this.ShowAllDecoration(!0)
        }
    }
    OnInit() {
        this.ywr = this.Owner.CheckGetComponent(0)
    }
    OnStart() {
        EventSystem_1.EventSystem.AddWithTarget(this.Owner, EventDefine_1.EEventName.BeforeUiModelLoadStart,
            this.Ixp), EventSystem_1.EventSystem.AddWithTarget(this.Owner, EventDefine_1.EEventName
            .OnUiModelLoadComplete, this.Txp)
    }
    OnEnd() {
        EventSystem_1.EventSystem.RemoveWithTarget(this.Owner, EventDefine_1.EEventName.BeforeUiModelLoadStart,
            this.Ixp), EventSystem_1.EventSystem.RemoveWithTarget(this.Owner, EventDefine_1.EEventName
            .OnUiModelLoadComplete, this.Txp), this.RemoveAllDecorationHandle()
    }
    IsMotorModelLoaded() {
        return 2 === this.ywr.GetModelLoadState()
    }
    GetDecorationHandle(e, t) {
        e = this.HGg.get(e);
        if (e) return e.get(t)
    }
    RemoveAllDecorationHandle() {
        for (const e of this.HGg.values())
            for (const t of e.values()) SkeletalObserverManager_1.SkeletalObserverManager
                .DestroySkeletalObserver(t);
        this.HGg.clear()
    }
    RemoveDecorationHandle(e, t) {
        var o = this.HGg.get(e);
        if (o)
            if (void 0 !== t) {
                var n = o.get(t);
                void 0 !== n && SkeletalObserverManager_1.SkeletalObserverManager.DestroySkeletalObserver(n), o
                    .delete(t)
            } else {
                for (const i of o.values()) SkeletalObserverManager_1.SkeletalObserverManager
                    .DestroySkeletalObserver(i);
                this.HGg.delete(e)
            }
    }
    AddDecorationHandle(e, t) {
        var o = SkeletalObserverManager_1.SkeletalObserverManager.NewSkeletalObserver(19);
        let n = this.HGg.get(e);
        return (n = n || new Map)
            .set(t, o), this.HGg.set(e, n), o
    }
    ShowAllDecoration(e) {
        if (!e || this.IsMotorModelLoaded())
            for (const t of this.HGg.values())
                for (const o of t.values()) o && o.Model && UiModelUtil_1.UiModelUtil.SetVisible(o.Model, e)
    }
};
UiMotorDecorationComponent = __decorate([(0, UiModelComponentDefine_1.RegisterUiModelComponent)(41)],
    UiMotorDecorationComponent), exports.UiMotorDecorationComponent = UiMotorDecorationComponent;
//# sourceMappingURL=UiMotorDecorationComponent.js.map
