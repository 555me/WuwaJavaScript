"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const Log_1 = require("../../../../Core/Common/Log"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    GlobalData_1 = require("../../../GlobalData"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    AiContollerLibrary_1 = require("../../Controller/AiContollerLibrary"),
    TsTaskAbortImmediatelyBase_1 = require("./TsTaskAbortImmediatelyBase"),
    visionMark2VisionDisplayTargetMap = new Map([
        [0, "MechanicalDeer"],
        [1, "MechanicalDeerSunSpirit"],
        [2, "RockSpider"],
        [3, "PiPapa"],
        [4, "MammothCollision"],
        [5, "MammothSlide"],
        [6, "MammothSmashDown"],
        [7, "Moth"]
    ]);
class TsTaskLookForVisionDisplayTarget extends TsTaskAbortImmediatelyBase_1.default {
    constructor() {
        super(...arguments), this.OutLocationBlackboardKey = "MoveToLocation", this.OutEntityIdBlackboardKey =
            "LookForVisionDisplayTargetEntityId", this.DetectDistance = 1e3, this.NavigationOn = !0, this
            .InteractVisionMarkType = 0, this.IsInitTsVariables = !1, this.TsOutLocationBlackboardKey = "", this
            .TsOutEntityIdBlackboardKey = "", this.TsDetectDistance = 0, this.TsNavigationOn = !1, this
            .TsInteractVisionDisplayType = "MechanicalDeer", this.TmpHandles = []
    }
    Constructor() {
        super.Constructor(), this.IsInitTsVariables = !1, this.TsOutLocationBlackboardKey = "", this
            .TsOutEntityIdBlackboardKey = "", this.TsDetectDistance = 0, this.TsNavigationOn = !1, this
            .TsInteractVisionDisplayType = "MechanicalDeer", this.TmpHandles = []
    }
    InitTsVariables() {
        this.IsInitTsVariables && !GlobalData_1.GlobalData.IsPlayInEditor || (this.IsInitTsVariables = !0, this
            .TsOutLocationBlackboardKey = this.OutLocationBlackboardKey, this.TsOutEntityIdBlackboardKey =
            this.OutEntityIdBlackboardKey, this.TsDetectDistance = this.DetectDistance, this
            .TsNavigationOn = this.NavigationOn, this.TsInteractVisionDisplayType =
            visionMark2VisionDisplayTargetMap.get(this.InteractVisionMarkType), this.TmpHandles = [])
    }
    ReceiveTickAI(e, i, t) {
        this.InitTsVariables();
        var s = e.AiController;
        if (s)
            if (this.TsOutEntityIdBlackboardKey && this.TsOutLocationBlackboardKey) {
                var r = s.CharActorComp.ActorLocationProxy;
                ModelManager_1.ModelManager.CreatureModel.GetEntitiesInRangeWithLocation(r, this
                    .TsDetectDistance, 15, this.TmpHandles);
                let i = MathUtils_1.MathUtils.Square(this.TsDetectDistance),
                    t = void 0;
                var o, a, l, h = Vector_1.Vector.Create(0, 0, 0);
                for (const n of this.TmpHandles) n.Entity?.Activate && (o = n.Entity.GetComponent(150)) && o
                    .IsVisionDisplayType && o.VisionDisplayIsCanBeLookFor() && (!(a = o.GetMoveTargetPos()) || !
                        (l = o.GetVisionDisplayType()) || l !== this.TsInteractVisionDisplayType || !o
                        .CheckOnVisionDisplayType() || (l = Vector_1.Vector.DistSquared(r, a)) > i || this
                        .TsNavigationOn && !AiContollerLibrary_1.AiControllerLibrary.NavigationFindPath(e, r
                            .ToUeVector(), a.ToUeVector()) || (i = l, t = n, h.DeepCopy(a)));
                s = s.CharActorComp.Entity.Id;
                t ? (ControllerHolder_1.ControllerHolder.BlackboardController.SetEntityIdByEntity(s, this
                        .TsOutEntityIdBlackboardKey, t.Entity.Id), ControllerHolder_1.ControllerHolder
                    .BlackboardController.SetVectorValueByEntity(s, this.TsOutLocationBlackboardKey, h.X, h
                        .Y, h.Z), this.FinishExecute(!0)) : (ControllerHolder_1.ControllerHolder
                    .BlackboardController.RemoveValueByEntity(s, this.TsOutLocationBlackboardKey),
                    ControllerHolder_1.ControllerHolder.BlackboardController.RemoveValueByEntity(s, this
                        .TsOutEntityIdBlackboardKey), this.FinishExecute(!1))
            } else this.FinishExecute(!1);
        else Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 31, "错误的Controller类型", ["Type", e
            .GetClass()
            .GetName()
        ]), this.FinishExecute(!1)
    }
}
exports.default = TsTaskLookForVisionDisplayTarget;
//# sourceMappingURL=TsTaskLookForVisionDisplayTarget.js.map
