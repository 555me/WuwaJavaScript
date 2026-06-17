"use strict";
var __decorate = this && this.__decorate || function (e, o, t, n) {
    var i, a = arguments.length,
        r = a < 3 ? o : null === n ? n = Object.getOwnPropertyDescriptor(o, t) : n;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(e, o, t, n);
    else
        for (var s = e.length - 1; 0 <= s; s--)(i = e[s]) && (r = (a < 3 ? i(r) : 3 < a ? i(o, t, r) : i(o, t)) ||
            r);
    return 3 < a && r && Object.defineProperty(o, t, r), r
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchUiToyComponent = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    FloroRanchComponentDefine_1 = require("../FloroRanchComponentDefine"),
    FloroRanchUiItemBaseComponent_1 = require("./FloroRanchUiItemBaseComponent");
let FloroRanchUiToyComponent = class FloroRanchUiToyComponent extends FloroRanchUiItemBaseComponent_1
    .FloroRanchUiItemBaseComponent {
        constructor() {
            super(...arguments), this.Ppu = void 0
        }
        async PlayShowAnim() {
            if (this.Ppu = await this.CreateUiItem(), this.Ppu) return await this.Ppu.PlayShowAnim(), this.Ppu
        }
        async CreateUiItem() {
            var e = UiManager_1.UiManager.GetViewByName("FloroRanchGamePlayView");
            if (e) return e.BindToyItem(this.OwnerEntity)
        }
        async PlayHideAnim() {
            this.Ppu && (await this.Ppu.PlayHideAnim(), this.Ppu.UnbindData(), this.Ppu = void 0)
        }
        async PlayNormalAnim() {
            this.Ppu && await this.Ppu.PlayNormalAnim()
        }
        async PlayToyLevelUpAnim() {
            this.Ppu && await this.Ppu.PlayToyLevelUpAnim()
        }
        GetUiItem() {
            return this.Ppu || Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanchGamePlay", 78,
                "FloroRanchUiToyComponent GetUiItem 实体不存在", ["entityId", this.OwnerEntity.EntityId]), this.Ppu
        }
    };
FloroRanchUiToyComponent = __decorate([(0, FloroRanchComponentDefine_1.RegisterFloroRanchEntityComponent)(8)],
    FloroRanchUiToyComponent), exports.FloroRanchUiToyComponent = FloroRanchUiToyComponent;
//# sourceMappingURL=FloroRanchUiToyComponent.js.map
