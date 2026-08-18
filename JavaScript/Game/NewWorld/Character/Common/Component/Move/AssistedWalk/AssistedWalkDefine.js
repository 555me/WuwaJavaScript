"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AssistedWalkParams = exports.DEFAULT_ASSISTED_WALK_DA_PATH = void 0;
const Transform_1 = require("../../../../../../../Core/Utils/Math/Transform");
Vector2D_1 = require("../../../../../../../Core/Utils/Math/Vector2D");
AttachMoveDefine_1 = require("../AttachMove/AttachMoveDefine");
DEFAULT_BASE_MOVE_SPEED = 45;
DEFAULT_LEADER_TURN_SPEED = 30;
exports.DEFAULT_ASSISTED_WALK_DA_PATH = "/Game/Aki/Data/Level/AssistedWalk/DA_DefaultAssistedWalkConfig.DA_DefaultAssistedWalkConfig";
class AssistedWalkParams extends AttachMoveDefine_1.AttachMoveParams
{
    constructor(e)
    {
        if (super(e); this.LeaderGameplayTagList = []; this.BaseMoveSpeed = DEFAULT_BASE_MOVE_SPEED; this.LeaderTurnSpeed = DEFAULT_LEADER_TURN_SPEED; this.AnimSpeedRateRange = new Vector2D_1.Vector2D(1, 1); this.StartTransform = Transform_1.Transform.Create(), void 0 !== e)
        {
            this.BaseMoveSpeed = e.BaseMoveSpeed;
            this.LeaderTurnSpeed = e.LeaderTurnSpeed;
            this.AnimSpeedRateRange.Set(e.AnimSpeedRateRange.X, e.AnimSpeedRateRange.Y);
            this.StartTransform.FromUeTransform(e.StartTransform);
            for (let s = 0; s < e.LeaderGameplayTagList.GameplayTags.Num(); s++) this.LeaderGameplayTagList.push(e.LeaderGameplayTagList.GameplayTags.Get(s).TagId)
        }
    }
}(exports.AssistedWalkParams = AssistedWalkParams).Default = new AssistedWalkParams;
//# sourceMappingURL=AssistedWalkDefine.js.map
