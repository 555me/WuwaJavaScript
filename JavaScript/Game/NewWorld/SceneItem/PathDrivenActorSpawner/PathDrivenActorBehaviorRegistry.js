"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CreatePathDrivenActorBehavior = exports.RegisterPathDrivenActorBehavior = void 0;
const UE = require("ue");
FNameUtil_1 = require("../../../../Core/Utils/FNameUtil");
PathDrivenActorBehaviorEntries = [];

function RegisterPathDrivenActorBehavior(e, r)
{
    PathDrivenActorBehaviorEntries.push(
    {
        BehaviorTag: e,
        CreateBehavior: r
    })
}

function CreatePathDrivenActorBehavior(e, r)
{
    var t = UE.KuroStaticLibrary.GetDefaultObject(e.GetClass());
    if (t?.IsValid())
        for (const i of PathDrivenActorBehaviorEntries)
            if (t.ActorHasTag(FNameUtil_1.FNameUtil.GetDynamicFName(i.BehaviorTag))) return i.CreateBehavior(r)
}
exports.RegisterPathDrivenActorBehavior = RegisterPathDrivenActorBehavior;
exports.CreatePathDrivenActorBehavior = CreatePathDrivenActorBehavior;
//# sourceMappingURL=PathDrivenActorBehaviorRegistry.js.map
