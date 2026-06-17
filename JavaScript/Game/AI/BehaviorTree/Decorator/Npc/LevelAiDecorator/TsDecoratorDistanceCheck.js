"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const UE = require("ue"),
    Log_1 = require("../../../../../../Core/Common/Log"),
    Vector_1 = require("../../../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../../../Core/Utils/MathUtils"),
    Global_1 = require("../../../../../Global"),
    GlobalData_1 = require("../../../../../GlobalData"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    SELF_TOKEN_ID = -1,
    PLAYER_TOKEN_ID = -2,
    DEFAULT_TOLERANCE = 20;
class TsDecoratorDistanceCheck extends UE.BTDecorator_BlueprintBase {
    constructor() {
        super(...arguments), this.CheckType = 0, this.SourcePbDataId = 0, this.TargetPbDataId = 0, this
            .Distance = 0, this.IgnoreZ = !1, this.Tolerance = DEFAULT_TOLERANCE, this.IsInitTsVariables = !1,
            this.TsCheckType = 0, this.TsSourcePbDataId = 0, this.TsTargetPbDataId = 0, this.TsDistance = 0,
            this.TsIgnoreZ = !1, this.TsTolerance = DEFAULT_TOLERANCE, this.NeedBias = !1
    }
    Constructor() {
        this.IsInitTsVariables = !1, this.TsCheckType = 0, this.TsSourcePbDataId = 0, this.TsTargetPbDataId = 0,
            this.TsDistance = 0, this.TsIgnoreZ = !1, this.TsTolerance = DEFAULT_TOLERANCE, this.NeedBias = !1
    }
    InitTsVariables() {
        this.IsInitTsVariables && !GlobalData_1.GlobalData.IsPlayInEditor || (this.IsInitTsVariables = !0, this
            .TsCheckType = this.CheckType, this.TsSourcePbDataId = this.SourcePbDataId, this
            .TsTargetPbDataId = this.TargetPbDataId, this.TsDistance = this.Distance, this.TsIgnoreZ = this
            .IgnoreZ, this.TsTolerance = this.Tolerance)
    }
    PerformConditionCheckAI(t, s) {
        var i = t.AiController;
        if (!i) return Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 6, "错误的Controller类型", ["Type",
            t.GetClass()
            .GetName()
        ]), !1;
        this.InitTsVariables();
        t = this.GetActorCompByConfig(this.TsSourcePbDataId, i), i = this.GetActorCompByConfig(this
            .TsTargetPbDataId, i);
        if (!t || !i) return !1;
        var e = this.NeedBias ? this.TsTolerance : MathUtils_1.MathUtils.KindaSmallNumber,
            r = this.TsIgnoreZ ? Vector_1.Vector.Dist2D(t.ActorLocationProxy, i.ActorLocationProxy) : Vector_1
            .Vector.Dist(t.ActorLocationProxy, i.ActorLocationProxy);
        let h = !1;
        switch (this.TsCheckType) {
            case 0:
                h = Math.abs(this.TsDistance - r) <= e;
                break;
            case 1:
                h = Math.abs(this.TsDistance - r) > e;
                break;
            case 2:
                h = r < this.TsDistance + e;
                break;
            case 3:
                h = r <= this.TsDistance + e;
                break;
            case 4:
                h = r > this.TsDistance - e;
                break;
            case 5:
                h = r >= this.TsDistance - e
        }
        return this.NeedBias = h
    }
    GetActorCompByConfig(t, s) {
        switch (t) {
            case 0:
                return;
            case SELF_TOKEN_ID:
                return s?.CharActorComp;
            case PLAYER_TOKEN_ID:
                return Global_1.Global.BaseCharacter?.CharacterActorComponent;
            default:
                return (ModelManager_1.ModelManager.CreatureModel?.GetEntityByPbDataId(this.TsTargetPbDataId)
                        ?.Entity)
                    ?.GetComponent(1)
        }
    }
}
exports.default = TsDecoratorDistanceCheck;
//# sourceMappingURL=TsDecoratorDistanceCheck.js.map
