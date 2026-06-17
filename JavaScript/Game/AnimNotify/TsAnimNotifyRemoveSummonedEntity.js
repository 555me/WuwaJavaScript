"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const TsAnimNotifyBase_1 = require("./TsAnimNotifyBase"),
    Log_1 = require("../../Core/Common/Log"),
    TsBaseCharacter_1 = require("../Character/TsBaseCharacter"),
    ControllerHolder_1 = require("../Manager/ControllerHolder"),
    ModelManager_1 = require("../Manager/ModelManager");
class TsAnimNotifyRemoveSummonedEntity extends TsAnimNotifyBase_1.default {
    constructor() {
        super(...arguments), this.技能ID = -1, this.是否用当前Montage对应的技能ID = !1, this.召唤者实体ID = -1, this
            .是否把当前播放动画的角色实体作为召唤者 = !1, this.要删除的实体ID = -1, this.删除所有召唤者通过SkillId生成的实体 = !1
    }
    Constructor() {
        super.Constructor()
    }
    K2_Notify(e, t) {
        var e = e.GetOwner();
        let r = this.技能ID,
            s = this.召唤者实体ID,
            o = [];
        if (e instanceof TsBaseCharacter_1.default && (e = e.CharacterActorComponent?.Entity)
            ?.Valid && (this.是否把当前播放动画的角色实体作为召唤者 && (s = e.Id), this.是否用当前Montage对应的技能ID) && (e = e
                .CheckGetComponent(45)) && (r = e.GetCurrentMontageCorrespondingSkillId()), !ModelManager_1
            .ModelManager.CreatureModel.GetServerEntityId(s)) return this.LogInternal("不存在召唤者实体" + s), !1;
        this.删除所有召唤者通过SkillId生成的实体 ? o = ModelManager_1.ModelManager.BulletModel.GetSummonEntityIds(s) : o.push(
            this.要删除的实体ID);
        for (const i of o) ModelManager_1.ModelManager.CreatureModel.GetServerEntityId(i) ? ControllerHolder_1
            .ControllerHolder.CreatureController.RemoveSummonEntityRequest(r, s, i) : this.LogInternal(
                "不存在要删除的实体");
        return !0
    }
    GetNotifyName() {
        return "删除技能召唤的实体"
    }
    LogInternal(e) {
        Log_1.Log.CheckWarn() && Log_1.Log.Warn("Entity", 72, "[TsAnimNotifyRemoveSummonEntity]" + e, [
            "this.技能ID", this.技能ID
        ], ["this.召唤者实体ID", this.召唤者实体ID], ["this.要删除的实体ID", this.要删除的实体ID])
    }
}
exports.default = TsAnimNotifyRemoveSummonedEntity;
//# sourceMappingURL=TsAnimNotifyRemoveSummonedEntity.js.map
