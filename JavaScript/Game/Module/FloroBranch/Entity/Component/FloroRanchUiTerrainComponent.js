"use strict";
var __decorate = this && this.__decorate || function (e, o, t, n) {
    var i, r = arguments.length,
        a = r < 3 ? o : null === n ? n = Object.getOwnPropertyDescriptor(o, t) : n;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(e, o, t, n);
    else
        for (var s = e.length - 1; 0 <= s; s--)(i = e[s]) && (a = (r < 3 ? i(a) : 3 < r ? i(o, t, a) : i(o, t)) ||
            a);
    return 3 < r && a && Object.defineProperty(o, t, a), a
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchUiTerrainComponent = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    FloroRanchComponentDefine_1 = require("../FloroRanchComponentDefine"),
    FloroRanchUiItemBaseComponent_1 = require("./FloroRanchUiItemBaseComponent");
let FloroRanchUiTerrainComponent = class FloroRanchUiTerrainComponent extends FloroRanchUiItemBaseComponent_1
    .FloroRanchUiItemBaseComponent {
        constructor() {
            super(...arguments), this.Apu = void 0
        }
        async PlayShowAnim() {
            if (this.Apu = await this.CreateUiItem(), this.Apu) return await this.Apu.PlayShowAnim(), this.Apu
        }
        async CreateUiItem() {
            var e = UiManager_1.UiManager.GetViewByName("FloroRanchGamePlayView");
            if (e) return e.BindTerrainItem(this.OwnerEntity)
        }
        async PlayHideAnim() {
            this.Apu && (await this.Apu.PlayHideAnim(), this.Apu.UnbindData(), this.Apu = void 0)
        }
        async PlayNormalAnim() {
            this.Apu && await this.Apu.PlayNormalAnim()
        }
        GetUiItem() {
            return this.Apu || Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanchGamePlay", 78,
                    "FloroRanchUiTerrainComponent GetUiItem 实体不存在", ["entityId", this.OwnerEntity.EntityId]), this
                .Apu
        }
    };
FloroRanchUiTerrainComponent = __decorate([(0, FloroRanchComponentDefine_1.RegisterFloroRanchEntityComponent)(7)],
    FloroRanchUiTerrainComponent), exports.FloroRanchUiTerrainComponent = FloroRanchUiTerrainComponent;
//# sourceMappingURL=FloroRanchUiTerrainComponent.js.map
