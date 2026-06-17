"use strict";
var __decorate = this && this.__decorate || function (e, o, t, i) {
    var n, a = arguments.length,
        r = a < 3 ? o : null === i ? i = Object.getOwnPropertyDescriptor(o, t) : i;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(e, o, t, i);
    else
        for (var l = e.length - 1; 0 <= l; l--)(n = e[l]) && (r = (a < 3 ? n(r) : 3 < a ? n(o, t, r) : n(o, t)) ||
            r);
    return 3 < a && r && Object.defineProperty(o, t, r), r
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchUiRoleSkillComponent = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    FloroRanchComponentDefine_1 = require("../FloroRanchComponentDefine"),
    FloroRanchUiItemBaseComponent_1 = require("./FloroRanchUiItemBaseComponent");
let FloroRanchUiRoleSkillComponent = class FloroRanchUiRoleSkillComponent extends FloroRanchUiItemBaseComponent_1
    .FloroRanchUiItemBaseComponent {
        constructor() {
            super(...arguments), this.hqu = void 0
        }
        GetUiItem() {
            return this.hqu || Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanchGamePlay", 78,
                    "FloroRanchUiRoleSkillComponent GetUiItem 实体不存在", ["entityId", this.OwnerEntity.EntityId]), this
                .hqu
        }
        async PlayShowAnim() {
            return this.hqu || (this.hqu = await this.CreateUiItem()), await this.hqu.PlayShowAnim(), this.hqu
        }
        async CreateUiItem() {
            var e = UiManager_1.UiManager.GetViewByName("FloroRanchGamePlayView");
            if (e) return e.BindRoleSkillItem(this.OwnerEntity)
        }
        async PlayHideAnim() {
            this.hqu && (await this.hqu.PlayHideAnim(), this.hqu.UnbindData(), this.hqu = void 0)
        }
        async PlayNormalAnim() {
            this.hqu && await this.hqu.PlayNormalAnim()
        }
        async PlaySkillAnim() {
            this.hqu && await this.hqu.PlaySkillAnim()
        }
        Pause() {
            this.hqu && this.hqu.Pause()
        }
        Resume() {
            this.hqu && this.hqu.Resume()
        }
    };
FloroRanchUiRoleSkillComponent = __decorate([(0, FloroRanchComponentDefine_1.RegisterFloroRanchEntityComponent)(10)],
    FloroRanchUiRoleSkillComponent), exports.FloroRanchUiRoleSkillComponent = FloroRanchUiRoleSkillComponent;
//# sourceMappingURL=FloroRanchUiRoleSkillComponent.js.map
