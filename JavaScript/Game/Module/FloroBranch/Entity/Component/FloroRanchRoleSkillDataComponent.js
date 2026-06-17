"use strict";
var __decorate = this && this.__decorate || function (e, o, t, n) {
    var a, r = arguments.length,
        l = r < 3 ? o : null === n ? n = Object.getOwnPropertyDescriptor(o, t) : n;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) l = Reflect.decorate(e, o, t, n);
    else
        for (var i = e.length - 1; 0 <= i; i--)(a = e[i]) && (l = (r < 3 ? a(l) : 3 < r ? a(o, t, l) : a(o, t)) ||
            l);
    return 3 < r && l && Object.defineProperty(o, t, l), l
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchRoleSkillDataComponent = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    FloroRanchComponentDefine_1 = require("../FloroRanchComponentDefine"),
    FloroRanchEntityDataBaseComponent_1 = require("./FloroRanchEntityDataBaseComponent");
let FloroRanchRoleSkillDataComponent =
    class FloroRanchRoleSkillDataComponent extends FloroRanchEntityDataBaseComponent_1
    .FloroRanchEntityDataBaseComponent {
        constructor() {
            super(...arguments), this.SkillData = void 0, this.CanUseCount = 0, this.CurDayCanUseNum = 0
        }
        RefreshEntityData(e) {
            e.Y2u ? (this.SkillData = ModelManager_1.ModelManager.FloroRanchModel.GetFloroRanchSkillData(e.Y2u.r5n),
                    this.CanUseCount = e.Y2u.K2u, this.CurDayCanUseNum = e.Y2u.X2u) : Log_1.Log.CheckError() &&
                Log_1.Log.Error("FloroRanchGamePlay", 58, this.constructor.name +
                    " RefreshEntityData failed, Proto_SkillData is undefined")
        }
        CanUseSkill() {
            return 0 < this.CanUseCount && 0 < this.CurDayCanUseNum
        }
        Info() {
            return `SkillId: ${this.SkillData.Id}, SkillName: ` + this.SkillData.GetRealName()
        }
        DebugInfo() {
            return this.SkillData.GetRealName()
        }
    };
FloroRanchRoleSkillDataComponent = __decorate([(0, FloroRanchComponentDefine_1.RegisterFloroRanchEntityComponent)(4)],
    FloroRanchRoleSkillDataComponent), exports.FloroRanchRoleSkillDataComponent = FloroRanchRoleSkillDataComponent;
//# sourceMappingURL=FloroRanchRoleSkillDataComponent.js.map
