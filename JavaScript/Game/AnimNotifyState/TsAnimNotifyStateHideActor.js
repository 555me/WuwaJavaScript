"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const UE = require("ue"),
    TsBaseCharacter_1 = require("../Character/TsBaseCharacter"),
    disableActorHandleMap = new Map;
class TsAnimNotifyStateHideActor extends UE.KuroAnimNotifyState {
    Constructor() {}
    K2_NotifyBegin(e, t, a) {
        var r, e = e.GetOwner();
        return !!e && (e instanceof TsBaseCharacter_1.default && e.CharacterActorComponent && (r = e.CharacterActorComponent.DisableActor("TsAnimNotifyStateHideActor"), disableActorHandleMap.set(e.CharacterActorComponent.Entity.Id, r)), !0)
    }
    K2_NotifyEnd(e, t) {
        var a, r, e = e.GetOwner();
        return !!e && (e instanceof TsBaseCharacter_1.default && e.CharacterActorComponent && (a = e.CharacterActorComponent.Entity.Id, void 0 !== (r = disableActorHandleMap.get(a))) && (e.CharacterActorComponent.EnableActor(r), disableActorHandleMap.delete(a)), !0)
    }
    GetNotifyName() {
        return "隐藏Actor"
    }
}
exports.default = TsAnimNotifyStateHideActor;
//# sourceMappingURL=TsAnimNotifyStateHideActor.js.map