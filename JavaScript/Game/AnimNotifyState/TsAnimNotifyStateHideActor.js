"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const UE = require("ue"),
    TsBaseCharacter_1 = require("../Character/TsBaseCharacter"),
    CharacterUtils_1 = require("../NewWorld/Character/CharacterUtils");
class TsAnimNotifyStateHideActor extends UE.KuroAnimNotifyState {
    Constructor() {}
    K2_NotifyBegin(r, e, t) {
        r = r.GetOwner();
        return !!r && (CharacterUtils_1.CharacterUtils.SetActorHiddenInGame(r, !0, 0), !0)
    }
    K2_NotifyEnd(r, e) {
        r = r.GetOwner();
        if (!r) return !1;
        if (r instanceof TsBaseCharacter_1.default) {
            var t = r.CharacterActorComponent?.DisableActorHandle;
            if (t && !t.Empty) return !1
        }
        return CharacterUtils_1.CharacterUtils.SetActorHiddenInGame(r, !1, 0), !0
    }
    GetNotifyName() {
        return "隐藏Actor"
    }
}
exports.default = TsAnimNotifyStateHideActor;
//# sourceMappingURL=TsAnimNotifyStateHideActor.js.map