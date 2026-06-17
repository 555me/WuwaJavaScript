"use strict";
var __decorate = this && this.__decorate || function (e, t, i, n) {
    var s, o = arguments.length,
        r = o < 3 ? t : null === n ? n = Object.getOwnPropertyDescriptor(t, i) : n;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(e, t, i, n);
    else
        for (var h = e.length - 1; 0 <= h; h--)(s = e[h]) && (r = (o < 3 ? s(r) : 3 < o ? s(t, i, r) : s(t, i)) ||
            r);
    return 3 < o && r && Object.defineProperty(t, i, r), r
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.UiMotorSoarWingComponent = void 0;
const EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    SkeletalObserverManager_1 = require("../../../SkeletalObserver/SkeletalObserverManager"),
    UiModelComponentDefine_1 = require("../../Define/UiModelComponentDefine"),
    UiModelComponentBase_1 = require("../UiModelComponentBase");
let UiMotorSoarWingComponent = class UiMotorSoarWingComponent extends UiModelComponentBase_1.UiModelComponentBase {
    constructor() {
        super(...arguments), this.ywr = void 0, this.n$t = void 0, this.IO0 = void 0, this._ii = 0, this.TO0 =
            0, this.RO0 = !1, this.LO0 = () => {
                this.TrySetActive(!0)
            }, this.wO0 = () => {
                this.SetActive(!1), this.RefreshSoarWing(this.TO0)
            }
    }
    OnInit() {
        this.ywr = this.Owner.CheckGetComponent(0), this.n$t = this.Owner.CheckGetComponent(1), this.IO0 =
            SkeletalObserverManager_1.SkeletalObserverManager.NewSkeletalObserver(26), this.SetActive(!1)
    }
    OnStart() {
        EventSystem_1.EventSystem.AddWithTarget(this.Owner, EventDefine_1.EEventName.OnUiModelLoadComplete, this
            .LO0), EventSystem_1.EventSystem.AddWithTarget(this.Owner, EventDefine_1.EEventName
            .BeforeUiModelLoadStart, this.wO0)
    }
    OnEnd() {
        EventSystem_1.EventSystem.RemoveWithTarget(this.Owner, EventDefine_1.EEventName.OnUiModelLoadComplete,
                this.LO0), EventSystem_1.EventSystem.RemoveWithTarget(this.Owner, EventDefine_1.EEventName
                .BeforeUiModelLoadStart, this.wO0), SkeletalObserverManager_1.SkeletalObserverManager
            .DestroySkeletalObserver(this.IO0)
    }
    bO0() {
        return 2 === this.ywr.GetModelLoadState()
    }
    TrySetActive(e) {
        (!e || this.bO0() && this.RO0) && this.SetActive(e)
    }
    SetActive(e) {
        e && 2 === this._ii || !e && 1 === this._ii || ((this.IO0?.Model?.CheckGetComponent(0))
            ?.SetVisible(e), this._ii = e ? 2 : 1)
    }
    SetSoarWingId(e) {
        this.TO0 = e
    }
    SetCanShowSoarWing(e) {
        this.RO0 = e
    }
    RefreshSoarWing(e) {
        var t = (this.IO0?.Model)
            ?.CheckGetComponent(42);
        t?.SetAttachActorComponent(this.n$t), t?.LoadModelByModelId(e, 0, !1, () => {
            this.TrySetActive(!0)
        })
    }
    RefreshCurSoarWing() {
        this.RefreshSoarWing(this.TO0)
    }
};
UiMotorSoarWingComponent = __decorate([(0, UiModelComponentDefine_1.RegisterUiModelComponent)(45)],
    UiMotorSoarWingComponent), exports.UiMotorSoarWingComponent = UiMotorSoarWingComponent;
//# sourceMappingURL=UiMotorSoarWingComponent.js.map
