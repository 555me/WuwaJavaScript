"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const UE = require("ue"),
    Log_1 = require("../../Core/Common/Log"),
    TsBaseCharacter_1 = require("../Character/TsBaseCharacter"),
    disableActorHandleMap = new Map;
class TsAnimNotifyStateHideActor extends UE.KuroAnimNotifyState {
    Constructor() {}
    K2_NotifyBegin(t, e, o) {
        var r, t = t.GetOwner();
        return !!t && (t instanceof TsBaseCharacter_1.default ? t.CharacterActorComponent ? (r = t
            .CharacterActorComponent.DisableActor("TsAnimNotifyStateHideActor"), disableActorHandleMap
            .set(t.CharacterActorComponent.Entity.Id, r)) : Log_1.Log.CheckDebug() && Log_1.Log.Debug(
            "Battle", 67, "TsAnimNotifyStateHideActor.K2_NotifyBegin, No CharacterActorComponent", [
                "Owner", t
            ]) : (t.SetActorHiddenInGame(!0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 67,
            "TsAnimNotifyStateHideActor.K2_NotifyBegin, No TsBaseCharacter", ["Owner", t])), !0)
    }
    K2_NotifyEnd(t, e) {
        var o, r, t = t.GetOwner();
        return !!t && (t instanceof TsBaseCharacter_1.default ? t.CharacterActorComponent ? (o = t
                .CharacterActorComponent.Entity.Id, void 0 !== (r = disableActorHandleMap.get(o)) && (t
                    .CharacterActorComponent.EnableActor(r), disableActorHandleMap.delete(o))) : Log_1.Log
            .CheckDebug() && Log_1.Log.Debug("Battle", 67,
                "TsAnimNotifyStateHideActor.K2_NotifyEnd, No CharacterActorComponent", ["Owner", t]) : (t
                .SetActorHiddenInGame(!1), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 67,
                    "TsAnimNotifyStateHideActor.K2_NotifyEnd, No TsBaseCharacter", ["Owner", t])), !0)
    }
    GetNotifyName() {
        return "隐藏Actor"
    }
}
exports.default = TsAnimNotifyStateHideActor;
//# sourceMappingURL=TsAnimNotifyStateHideActor.js.map
