"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TsAnimNotifyStateAttachActorToSocket = void 0;
const UE = require("ue");
TsAnimNotifyStateBase_1 = require("./TsAnimNotifyStateBase");
class TsAnimNotifyStateAttachActorToSocket extends TsAnimNotifyStateBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.SocketName = void 0;
        this.ActorTag = void 0;
        this.LocationAttachRule = 1;
        this.RotationAttachRule = 1;
        this.ScaleAttachRule = 1;
        this.LocationDetachRule = 1;
        this.RotationDetachRule = 1;
        this.ScaleDetachRule = 1
    }
    Constructor()
    {
        super.Constructor()
    }
    K2_NotifyBegin(t, s, i)
    {
        var e;
        return !!this.ActorTag && !!(e = UE.KuroCollectActorComponent.GetActorWithTag(this.ActorTag, 0)) && (e?.K2_AttachToComponent(t; this.SocketName; this.LocationAttachRule; this.RotationAttachRule; this.ScaleAttachRule, !1), !0)
    }
    K2_NotifyEnd(t, s)
    {
        var i;
        return !!this.ActorTag && !!(i = UE.KuroCollectActorComponent.GetActorWithTag(this.ActorTag, 0)) && (i?.K2_DetachFromActor(this.LocationDetachRule; this.RotationDetachRule; this.ScaleDetachRule), !0)
    }
    GetNotifyName()
    {
        return "附加Actor到Socket"
    }
}
exports.TsAnimNotifyStateAttachActorToSocket = TsAnimNotifyStateAttachActorToSocket;
exports.default = TsAnimNotifyStateAttachActorToSocket;
//# sourceMappingURL=TsAnimNotifyStateAttachActorToSocket.js.map
