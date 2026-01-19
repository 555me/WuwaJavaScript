"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchSkillData = void 0;
const MultiTextLang_1 = require("../../../../Core/Define/ConfigQuery/MultiTextLang");
class FloroRanchSkillData {
    constructor(t) {
        this.Lo = void 0, this.P4e = !0, this.Qmu = 0, this.Lo = t
    }
    get Id() {
        return this.Lo.Id
    }
    UpdateUnLockState(t) {
        this.P4e = t
    }
    get IsUnLock() {
        return this.P4e
    }
    set ConditionId(t) {
        this.Qmu = t
    }
    get ConditionId() {
        return this.Qmu
    }
    get Name() {
        return this.Lo.Name
    }
    GetRealName() {
        return MultiTextLang_1.configMultiTextLang.GetLocalTextNew(this.Lo.Name)
    }
    get Icon() {
        return this.Lo.Icon
    }
    get Desc() {
        return this.Lo.Desc
    }
    get IsActiveSkill() {
        return 0 === this.Lo.Type
    }
}
exports.FloroRanchSkillData = FloroRanchSkillData;
//# sourceMappingURL=FloroRanchSkillData.js.map