"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const Log_1 = require("../../Core/Common/Log");
TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
TsAnimNotifyStateBase_1 = require("./TsAnimNotifyStateBase");
disableActorHandleMap = new Map;
class TsAnimNotifyStateHideActor extends TsAnimNotifyStateBase_1.default
{
    Constructor()
    {
        super.Constructor()
    }
    K2_NotifyBegin(t, e, a)
    {
        var o;
        t = t.GetOwner();
        return !!t && (t instanceof TsBaseCharacter_1.default ? t.CharacterActorComponent ? (o = t.CharacterActorComponent.DisableActor("TsAnimNotifyStateHideActor"), disableActorHandleMap.set(t.CharacterActorComponent.Entity.Id, o)) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 68, "TsAnimNotifyStateHideActor.K2_NotifyBegin, No CharacterActorComponent", ["Owner", t]) : (t.SetActorHiddenInGame(!0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 68, "TsAnimNotifyStateHideActor.K2_NotifyBegin, No TsBaseCharacter", ["Owner", t])), !0)
    }
    K2_NotifyEnd(t, e)
    {
        var a, o;
        t = t.GetOwner();
        return !!t && (t instanceof TsBaseCharacter_1.default ? t.CharacterActorComponent ? (a = t.CharacterActorComponent.Entity.Id, void 0 !== (o = disableActorHandleMap.get(a)) && (t.CharacterActorComponent.EnableActor(o), disableActorHandleMap.delete(a))) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 68, "TsAnimNotifyStateHideActor.K2_NotifyEnd, No CharacterActorComponent", ["Owner", t]) : (t.SetActorHiddenInGame(!1), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 68, "TsAnimNotifyStateHideActor.K2_NotifyEnd, No TsBaseCharacter", ["Owner", t])), !0)
    }
    GetNotifyName()
    {
        return "隐藏Actor"
    }
}
exports.default = TsAnimNotifyStateHideActor;
//# sourceMappingURL=TsAnimNotifyStateHideActor.js.map
