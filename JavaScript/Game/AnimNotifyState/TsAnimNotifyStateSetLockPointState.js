"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const UE = require("ue"),
    Log_1 = require("../../Core/Common/Log"),
    TsBaseCharacter_1 = require("../Character/TsBaseCharacter"),
    Global_1 = require("../Global"),
    ModelManager_1 = require("../Manager/ModelManager");
class TsAnimNotifyStateSetLockPointState extends UE.KuroAnimNotifyState {
    constructor() {
        super(...arguments), this.BoneName = "", this.SoftLockValid = !1, this.HardLockValid = !1, this
            .OldSoftLockValid = !1, this.OldHardLockValid = !1
    }
    Constructor() {
        this.OldSoftLockValid = !1, this.OldHardLockValid = !1
    }
    K2_NotifyBegin(t, e, i) {
        var s, t = t.GetOwner();
        return t instanceof TsBaseCharacter_1.default && (t.CharacterActorComponent.LockOnParts.has(this
            .BoneName) ? (s = t.CharacterActorComponent.LockOnParts.get(this.BoneName), this
            .OldSoftLockValid = s.SoftLockValid, this.OldHardLockValid = s.HardLockValid, s
            .SoftLockValid = this.SoftLockValid, s.HardLockValid = this.HardLockValid, (Global_1.Global
                .BaseCharacter?.CharacterActorComponent?.Entity?.GetComponent(36))
            ?.RefreshCurrentLockState(ModelManager_1.ModelManager.CharacterModel.GetHandleByEntity(t
                .CharacterActorComponent.Entity), this.BoneName), !0) : (Log_1.Log.CheckError() && Log_1
            .Log.Error("Character", 57,
                `[TsAnimNotifyStateSetLockPointState.NotifyBegin]: 角色'${t.GetName()}'未找到锁定点'${this.BoneName}'`
                ), !1))
    }
    K2_NotifyEnd(t, e) {
        var i, t = t.GetOwner();
        return t instanceof TsBaseCharacter_1.default && (t.CharacterActorComponent.LockOnParts.has(this
            .BoneName) ? ((i = t.CharacterActorComponent.LockOnParts.get(this.BoneName))
            .SoftLockValid = this.OldSoftLockValid, i.HardLockValid = this.OldHardLockValid, !0) : (
            Log_1.Log.CheckError() && Log_1.Log.Error("Character", 57,
                `[TsAnimNotifyStateSetLockPointState.NotifyEnd]: 角色'${t.GetName()}'未找到锁定点'${this.BoneName}'`
                ), !1))
    }
    GetNotifyName() {
        return "设置部位软硬锁是否启用"
    }
}
exports.default = TsAnimNotifyStateSetLockPointState;
//# sourceMappingURL=TsAnimNotifyStateSetLockPointState.js.map
