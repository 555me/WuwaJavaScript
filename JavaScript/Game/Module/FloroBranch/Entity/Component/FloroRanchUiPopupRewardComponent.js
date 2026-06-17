"use strict";
var __decorate = this && this.__decorate || function (e, o, n, t) {
    var a, r = arguments.length,
        i = r < 3 ? o : null === t ? t = Object.getOwnPropertyDescriptor(o, n) : t;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) i = Reflect.decorate(e, o, n, t);
    else
        for (var c = e.length - 1; 0 <= c; c--)(a = e[c]) && (i = (r < 3 ? a(i) : 3 < r ? a(o, n, i) : a(o, n)) ||
            i);
    return 3 < r && i && Object.defineProperty(o, n, i), i
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchUiPopupRewardComponent = void 0;
const UiManager_1 = require("../../../../Ui/UiManager"),
    FloroRanchComponentDefine_1 = require("../FloroRanchComponentDefine"),
    FloroRanchEntityComponentBase_1 = require("./FloroRanchEntityComponentBase");
let FloroRanchUiPopupRewardComponent = class FloroRanchUiPopupRewardComponent extends FloroRanchEntityComponentBase_1
    .FloroRanchEntityComponentBase {
        async ShowPopupReward(e, o) {
            var n = this.OwnerEntity.GetUiItemComponent(),
                t = UiManager_1.UiManager.GetViewByName("FloroRanchGamePlayView");
            t && (n = n.GetUiItem()) && await t.ShowPopupReward(n, e, o)
        }
    };
FloroRanchUiPopupRewardComponent = __decorate([(0, FloroRanchComponentDefine_1.RegisterFloroRanchEntityComponent)(6)],
    FloroRanchUiPopupRewardComponent), exports.FloroRanchUiPopupRewardComponent = FloroRanchUiPopupRewardComponent;
//# sourceMappingURL=FloroRanchUiPopupRewardComponent.js.map
