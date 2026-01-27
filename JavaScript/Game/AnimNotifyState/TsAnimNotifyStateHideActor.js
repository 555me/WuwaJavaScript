"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const UE = require("ue"),
    CharacterUtils_1 = require("../NewWorld/Character/CharacterUtils");
class TsAnimNotifyStateHideActor extends UE.KuroAnimNotifyState {
    Constructor() {}
    K2_NotifyBegin(t, e, r) {
        t = t.GetOwner();
        return !!t && (CharacterUtils_1.CharacterUtils.SetActorHiddenInGame(t, !0, 0), !0)
    }
    K2_NotifyEnd(t, e) {
        t = t.GetOwner();
        return !!t && (CharacterUtils_1.CharacterUtils.SetActorHiddenInGame(t, !1, 0), !0)
    }
    GetNotifyName() {
        return "隐藏Actor"
    }
}
exports.default = TsAnimNotifyStateHideActor;
//# sourceMappingURL=TsAnimNotifyStateHideActor.js.map