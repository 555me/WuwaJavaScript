"use strict";
var __decorate = this && this.__decorate || function (e, t, n, o) {
    var i, r = arguments.length,
        f = r < 3 ? t : null === o ? o = Object.getOwnPropertyDescriptor(t, n) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) f = Reflect.decorate(e, t, n, o);
    else
        for (var s = e.length - 1; 0 <= s; s--)(i = e[s]) && (f = (r < 3 ? i(f) : 3 < r ? i(t, n, f) : i(t, n)) ||
            f);
    return 3 < r && f && Object.defineProperty(t, n, f), f
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.UiRoleBuffPreviewComponent = void 0;
const EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiModelComponentDefine_1 = require("../../Define/UiModelComponentDefine"),
    UiModelBuffComponent_1 = require("../Common/UiModelBuffComponent");
let UiRoleBuffPreviewComponent = class UiRoleBuffPreviewComponent extends UiModelBuffComponent_1.UiModelBuffComponent {
    constructor() {
        super(...arguments), this.X8c = () => {
            this.RemoveAllBuffId()
        }, this.r6l = () => {
            var e = ModelManager_1.ModelManager.BuffItemModel.GetCurrentPreviewItemBuffList();
            if (e && 0 !== e.length)
                for (const t of e) this.AddBuffByBuffId(t)
        }
    }
    OnStart() {
        super.OnStart(), EventSystem_1.EventSystem.AddWithTarget(this.Owner, EventDefine_1.EEventName
            .OnUiModelLoadComplete, this.r6l), EventSystem_1.EventSystem.AddWithTarget(this.Owner,
            EventDefine_1.EEventName.BeforeUiModelLoadStart, this.X8c)
    }
    OnEnd() {
        EventSystem_1.EventSystem.RemoveWithTarget(this.Owner, EventDefine_1.EEventName.OnUiModelLoadComplete,
            this.r6l), EventSystem_1.EventSystem.RemoveWithTarget(this.Owner, EventDefine_1.EEventName
            .BeforeUiModelLoadStart, this.X8c), super.OnEnd()
    }
};
UiRoleBuffPreviewComponent = __decorate([(0, UiModelComponentDefine_1.RegisterUiModelComponent)(39)],
    UiRoleBuffPreviewComponent), exports.UiRoleBuffPreviewComponent = UiRoleBuffPreviewComponent;
//# sourceMappingURL=UiRoleBuffPreviewComponent.js.map
