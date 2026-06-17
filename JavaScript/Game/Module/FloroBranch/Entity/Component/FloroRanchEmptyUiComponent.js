"use strict";
var __decorate = this && this.__decorate || function (e, o, n, t) {
    var a, i = arguments.length,
        r = i < 3 ? o : null === t ? t = Object.getOwnPropertyDescriptor(o, n) : t;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(e, o, n, t);
    else
        for (var m = e.length - 1; 0 <= m; m--)(a = e[m]) && (r = (i < 3 ? a(r) : 3 < i ? a(o, n, r) : a(o, n)) ||
            r);
    return 3 < i && r && Object.defineProperty(o, n, r), r
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchEmptyUiComponent = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    FloroRanchComponentDefine_1 = require("../FloroRanchComponentDefine"),
    FloroRanchUiItemBaseComponent_1 = require("./FloroRanchUiItemBaseComponent");
let FloroRanchEmptyUiComponent = class FloroRanchEmptyUiComponent extends FloroRanchUiItemBaseComponent_1
    .FloroRanchUiItemBaseComponent {
        GetUiItem() {
            Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanchGamePlay", 78,
                "FloroRanchEmptyUiComponent GetUiItem 实体不存在", ["entityId", this.OwnerEntity.EntityId])
        }
        async PlayShowAnim() {
            await Promise.resolve()
        }
        async CreateUiItem() {
            await Promise.resolve()
        }
        async PlayHideAnim() {}
        async PlayNormalAnim() {}
        async ShowUiItem() {}
        async HideUiItem() {}
    };
FloroRanchEmptyUiComponent = __decorate([(0, FloroRanchComponentDefine_1.RegisterFloroRanchEntityComponent)(11)],
    FloroRanchEmptyUiComponent), exports.FloroRanchEmptyUiComponent = FloroRanchEmptyUiComponent;
//# sourceMappingURL=FloroRanchEmptyUiComponent.js.map
