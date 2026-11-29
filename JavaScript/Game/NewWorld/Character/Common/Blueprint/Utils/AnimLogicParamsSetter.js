"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AnimLogicParamsSetter = void 0;
const FNameUtil_1 = require("../../../../../../Core/Utils/FNameUtil");
Rotator_1 = require("../../../../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../../../../Core/Utils/Math/Vector");
Vector2D_1 = require("../../../../../../Core/Utils/Math/Vector2D");
HoldingHandsUtils_1 = require("../../../../../Module/HoldHands/HoldingHandsUtils");
CharacterUnifiedStateTypes_1 = require("../../Component/Abilities/CharacterUnifiedStateTypes");
CharacterClimbComponent_1 = require("../../Component/Move/CharacterClimbComponent");
class AnimLogicParamsSetter
{
    constructor()
    {
        this.AcceptedNewBeHit = !1;
        this.BeHitAnim = 0;
        this.EnterFk = !1;
        this.DoubleHitInAir = !1;
        this.BeHitDirect = Vector_1.Vector.Create();
        this.BeHitLocation = Vector_1.Vector.Create();
        this.BeHitSocketName = FNameUtil_1.FNameUtil.EMPTY;
        this.BeHitBone = FNameUtil_1.FNameUtil.EMPTY;
        this.CharMoveState = CharacterUnifiedStateTypes_1.ECharMoveState.Other;
        this.CharPositionState = CharacterUnifiedStateTypes_1.ECharPositionState.Ground;
        this.CharCameraState = CharacterUnifiedStateTypes_1.ECharDirectionState.FaceDirection;
        this.BattleIdleTime = -0;
        this.DegMovementSlope = 0;
        this.SightDirect = Vector_1.Vector.Create();
        this.RagQuitState = !1;
        this.IsJump = !1;
        this.Acceleration = Vector_1.Vector.Create();
        this.IsMoving = !1;
        this.ForceExitStateStop = !1;
        this.Speed = 0;
        this.EnableAdditiveTurn = !1;
        this.InputDirect = Vector_1.Vector.Create();
        this.IsFallingIntoWater = !1;
        this.GroundedTime = -0;
        this.HasMoveInput = !1;
        this.ClimbInfo = new CharacterClimbComponent_1.SClimbInfo;
        this.ClimbState = new CharacterClimbComponent_1.SClimbState;
        this.ClimbRadius = 0;
        this.InputRotator = Rotator_1.Rotator.Create();
        this.ExtraFaceBsRotator = Rotator_1.Rotator.Create();
        this.ClimbOnWallAngle = 0;
        this.SprintSwimOffset = 0;
        this.SprintSwimOffsetLerpSpeed = 0;
        this.SlideForward = Vector_1.Vector.Create();
        this.SlideSwitchThisFrame = !1;
        this.SlideStandMode = !1;
        this.JumpUpRate = -0;
        this.SkillTarget = -0;
        this.HateTarget = -0;
        this.LastActiveSkillTime = 0;
        this.SitDownDirect = -1;
        this.StandUpDirect = -1;
        this.SitDownType = 0;
        this.SitDown = !1;
        this.IsInPerformingPlot = !1;
        this.IsInSequence = !1;
        this.IsInSplineMove = !1;
        this.IsInUiCamera = !1;
        this.LookAt = Vector2D_1.Vector2D.Create();
        this.EnableBlendSpaceLookAt = !1;
        this.CameraMode = 0;
        this.IsDriver = !1;
        this.IsOnVehicle = !1;
        this.IsOnVehicleWithOther = !1;
        this.IsLeavingVehicle = !1;
        this.VehicleType = 0;
        this.EnableLowerBlend = !1;
        this.EnableLeftArmBlend = !1;
        this.EnableRightArmBlend = !1;
        this.IsHoldingHands = !1;
        this.IsBeHoldingHands = !1;
        this.IsHoldingHandsReachable = !1;
        this.IsAcceptingInvitation = !1;
        this.LeftHandIkTarget = new HoldingHandsUtils_1.IkTarget;
        this.RightHandIkTarget = new HoldingHandsUtils_1.IkTarget;
        this.IgnoreMontageBlinkCurve = !1;
        this.DisableBlink = !1;
        this.DisableHumanIk = !1;
        this.IsRegionMoveMode = !1;
        this.FloatingLocalDirection = Vector_1.Vector.Create();
        this.FloatingMoveMix = 0;
        this.HookTargetLocation = Vector_1.Vector.Create();
        this.IsVehicleImpact = !1;
        this.VehicleCollisionAngle = 0;
        this.VehicleCollisionStrength = 0;
        this.YawInPassengerCoordinate = 0;
        this.VehicleVelocity = Vector_1.Vector.Create();
        this.IsRailSlideMove = !1;
        this.IsAirRailSlideMove = !1;
        this.RailSlideJumpType = 0;
        this.UseLandAnimation = !1;
        this.RailSlideAnimType = 0;
        this.QuadrupedFrontTurnAngle = 0;
        this.QuadrupedTurnStartAngle = 0;
        this.QuadrupedLeanAlpha = 0;
        this.QuadrupedSmoothedTurnAngle = 0;
        this.QuadrupedRawTurnAngleNormalized = 0
    }
}
exports.AnimLogicParamsSetter = AnimLogicParamsSetter;
//# sourceMappingURL=AnimLogicParamsSetter.js.map
