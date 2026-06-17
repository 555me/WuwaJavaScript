"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DetectStateBox = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Log_1 = require("../../Core/Common/Log"),
    Vector_1 = require("../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../Core/Utils/MathUtils"),
    TraceElementCommon_1 = require("../../Core/Utils/TraceElementCommon"),
    TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
class DetectStateBox {
    constructor(t) {
        this.BoxElement = t, this.Offset = Vector_1.Vector.Create(), this.CurrentPosition = Vector_1.Vector
        .Create(), this.LastFramePosition = Vector_1.Vector.Create()
    }
}
exports.DetectStateBox = DetectStateBox;
const detectStateMap = new Map;
class TsAnimNotifyStateDetectBox extends UE.KuroAnimNotifyState {
    constructor() {
        super(...arguments), this.BoxHalfSizeX = 0, this.BoxHalfSizeY = 0, this.BoxHalfSizeZ = 0, this.OffsetX =
            10, this.OffsetY = 0, this.OffsetZ = 0, this.ObjectTypes = void 0, this.TagOnHit = void 0, this
            .SendGamePlayEvent = !0, this.DebugDraw = !1
    }
    Constructor() {}
    GetNotifyName() {
        return "盒体检测碰撞"
    }
    K2_NotifyBegin(e, t, i) {
        e = e.GetOwner();
        if (e instanceof TsBaseCharacter_1.default && e.CharacterActorComponent) {
            var r = e.GetEntityIdNoBlueprint();
            let t = detectStateMap.get(r);
            t || (t = new DetectStateBox(new UE.TraceBoxElement), detectStateMap.set(r, t));
            r = e.CharacterActorComponent;
            t.LastFramePosition.FromUeVector(r.ActorLocationProxy), t.BoxElement.WorldContextObject = e
                .GetWorld(), t.BoxElement.SetObjectTypesQuery((0, puerts_1.$ref)(this.ObjectTypes)), t
                .BoxElement.SetBoxHalfSize(this.BoxHalfSizeX, this.BoxHalfSizeY, this.BoxHalfSizeZ), this
                .DebugDraw && (t.BoxElement.SetDrawDebugTrace(2), t.BoxElement.DrawTime = 1), t.BoxElement
                .bIsSingle = !0, t.Offset.Set(this.OffsetX, this.OffsetY, this.OffsetZ)
        }
        return !0
    }
    K2_NotifyTick(t, e, i) {
        t = t.GetOwner();
        if (t instanceof TsBaseCharacter_1.default && t.CharacterActorComponent) {
            var r = detectStateMap.get(t.GetEntityIdNoBlueprint()),
                t = t.CharacterActorComponent;
            if (!r) return Log_1.Log.CheckError() && Log_1.Log.Error("AnimNotify", 20, "获取不到状态", ["Owner", t
                .Owner?.GetName()
            ], ["蒙太奇路径", UE.KismetSystemLibrary.GetPathName(e)]), !1;
            if (r.BoxElement.SetBoxOrientation(t.ActorRotationProxy.Pitch, t.ActorRotationProxy.Yaw, t
                    .ActorRotationProxy.Roll), r.BoxElement.SetStartLocation(r.LastFramePosition.X, r
                    .LastFramePosition.Y, r.LastFramePosition.Z), MathUtils_1.MathUtils.TransformPosition(t
                    .ActorLocationProxy, t.ActorRotationProxy, t.ActorScaleProxy, r.Offset, r.CurrentPosition),
                r.BoxElement.SetEndLocation(r.CurrentPosition.X, r.CurrentPosition.Y, r.CurrentPosition.Z), r
                .LastFramePosition.FromUeVector(r.CurrentPosition), TraceElementCommon_1.TraceElementCommon
                .BoxTrace(r.BoxElement, "ANS_DetectBox"))
                if (this.SendGamePlayEvent) {
                    r = t.Entity.GetComponent(19);
                    if (!r) return Log_1.Log.CheckError() && Log_1.Log.Error("AnimNotify", 20,
                        "使用DetectBoxANS的角色没有AbilityComponent", ["Owner", t.Owner?.GetName()], ["蒙太奇路径",
                            UE.KismetSystemLibrary.GetPathName(e)
                        ]), !1;
                    r.SendGameplayEventToActor(this.TagOnHit)
                } else {
                    r = t.Entity.GetComponent(221);
                    if (!r) return Log_1.Log.CheckError() && Log_1.Log.Error("AnimNotify", 20,
                        "使用DetectBoxANS的角色没有BaseTagComponent", ["Owner", t.Owner?.GetName()], ["蒙太奇路径",
                            UE.KismetSystemLibrary.GetPathName(e)
                        ]), !1;
                    r.AddTag(this.TagOnHit?.TagId)
                }
        }
        return !0
    }
    K2_NotifyEnd(t, e) {
        t = t.GetOwner();
        if (t instanceof TsBaseCharacter_1.default && t.CharacterActorComponent) {
            var i = t.GetEntityIdNoBlueprint(),
                r = detectStateMap.get(i),
                t = t.CharacterActorComponent;
            if (!r) return Log_1.Log.CheckError() && Log_1.Log.Error("AnimNotify", 20, "获取不到状态", ["Owner", t
                .Owner?.GetName()
            ], ["蒙太奇路径", UE.KismetSystemLibrary.GetPathName(e)]), !1;
            if (r.BoxElement.Dispose(), detectStateMap.delete(i), t && !this.SendGamePlayEvent) {
                r = t.Entity.GetComponent(221);
                if (!r) return Log_1.Log.CheckError() && Log_1.Log.Error("AnimNotify", 20,
                    "使用DetectSphereANS的角色没有BaseTagComponent", ["Owner", t.Owner?.GetName()], ["蒙太奇路径",
                        UE.KismetSystemLibrary.GetPathName(e)
                    ]), !1;
                r.RemoveTag(this.TagOnHit?.TagId)
            }
        }
        return !0
    }
}
exports.default = TsAnimNotifyStateDetectBox;
//# sourceMappingURL=TsAnimNotifyStateDetectBox.js.map
