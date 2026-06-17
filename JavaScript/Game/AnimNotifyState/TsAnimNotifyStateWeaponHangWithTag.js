"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const UE = require("ue"),
    TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
class TsAnimNotifyStateWeaponHangWithTag extends UE.KuroAnimNotifyState {
    constructor() {
        super(...arguments), this.Id = 10, this.新的挂载点名 = void 0, this.挂载相对位置 = void 0, this.结束后状态 = 1, this
            .缓冲时间 = -0, this.ActivateTag = new UE.GameplayTag
    }
    Constructor() {}
    K2_NotifyBegin(t, i, e) {
        var s, t = t.GetOwner();
        return t instanceof TsBaseCharacter_1.default && !(!(s = t?.CharacterActorComponent?.Entity
            ?.GetComponent(221)) || !s.HasTag(this.ActivateTag.TagId) || ((t?.CharacterActorComponent
                ?.Entity?.GetComponent(88))
            ?.ChangeWeaponHangState(this.Id, this.新的挂载点名, this.挂载相对位置, this.缓冲时间,
                "TsAnimNotifyStateWeaponHangWithTag.NotifyBegin"), 0))
    }
    K2_NotifyEnd(t, i) {
        t = t.GetOwner();
        if (t instanceof TsBaseCharacter_1.default) {
            var e = t?.CharacterActorComponent?.Entity?.GetComponent(221);
            if (!e || !e.HasTag(this.ActivateTag.TagId)) return !1;
            e = t?.CharacterActorComponent?.Entity?.GetComponent(88);
            if (!e?.Valid) return !1;
            if (e._Pr === this.Id) return (0 === this.结束后状态 || 1 === this.结束后状态) && (e.ChangeWeaponHangState(
                this.结束后状态, UE.NewArray(UE.BuiltinName), UE.NewArray(UE.Transform), this.缓冲时间,
                "TsAnimNotifyStateWeaponHangWithTag.NotifyEnd"), !0)
        }
        return !1
    }
    GetNotifyName() {
        return "切换武器到挂点"
    }
}
exports.default = TsAnimNotifyStateWeaponHangWithTag;
//# sourceMappingURL=TsAnimNotifyStateWeaponHangWithTag.js.map
