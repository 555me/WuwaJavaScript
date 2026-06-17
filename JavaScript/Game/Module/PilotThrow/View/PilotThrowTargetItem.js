"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PilotThrowTargetItem = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    Rotator_1 = require("../../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    TraceElementCommon_1 = require("../../../../Core/Utils/TraceElementCommon"),
    IComponent_1 = require("../../../../UniverseEditor/Interface/IComponent"),
    EffectSystem_1 = require("../../../Effect/EffectSystem"),
    GlobalData_1 = require("../../../GlobalData"),
    CommonMarkItem_1 = require("../../../LevelGamePlay/Common/CommonMarkItem"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    EFFECT_PATH =
    "/Game/Aki/Effect/EffectGroup/BigWorld/LHL/DA_Fx_Group_Sl2_LHL_Guangzhu_60M.DA_Fx_Group_Sl2_LHL_Guangzhu_60M",
    LineTraceColor = new UE.LinearColor(1, 0, 0, 1),
    TEXT_TARGET_NAME_KEY = "FlagChallenge_BossWarning";
class PilotThrowTargetItem extends CommonMarkItem_1.CommonMarkItem {
        constructor(t) {
            super(Vector_1.Vector.Create(t.Position.X ?? 0, t.Position.Y ?? 0, t.Position.Z ?? 0)
                    .ToUeVector()), this.Config = t, this.lZm = void 0, this.RootActorRotation = Rotator_1.Rotator
                .Create(), this.IZd = Vector_1.Vector.Create(), this._Zm = !1, this.M$C = !1, this.$pt = void 0,
                this.OnTargetInOutRange = void 0, this.rvi = void 0, this.uZm = !1, this.yct = t => {
                    "Lock_Out_new" === t ? this.lZm?.SetUIActive(!1) : "Close" === t && this.CloseMeAsync()
                }, this.IZd.Set(this.TargetPosition.X, this.TargetPosition.Y, this.TargetPosition.Z), this._Zm = t
                .VisualType === IComponent_1.EPilotThrowPointVisualType.MainStory, this.M$C = t.VisualType ===
                IComponent_1.EPilotThrowPointVisualType.PlantFlag
        }
        OnRegisterComponent() {
            this.ComponentRegisterInfos = [
                [0, UE.UIItem],
                [1, UE.UIItem],
                [2, UE.UIItem],
                [3, UE.UIItem],
                [4, UE.UIItem],
                [5, UE.UIItem],
                [6, UE.UIItem],
                [7, UE.UIItem],
                [8, UE.UIText]
            ]
        }
        OnStart() {
            this.RootActorRotation.FromUeRotator(this.RootActor.K2_GetActorRotation()), this.lZm = this.GetItem(3),
                this.lZm?.SetUIActive(!1), this.RootItem?.SetAsFirstHierarchy(), this.GetItem(1)
                ?.SetUIActive(!this._Zm), this.GetItem(2)
                ?.SetUIActive(!!this._Zm), this.GetItem(4)
                ?.SetUIActive(!!this._Zm), this.GetItem(6)
                ?.SetUIActive(!this._Zm), this.GetItem(7)
                ?.SetUIActive(!!this._Zm), this.M$C ? (this.GetItem(5)
                    ?.SetUIActive(!0), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(8), TEXT_TARGET_NAME_KEY)) :
                this.GetItem(5)
                ?.SetUIActive(!1), this.$pt = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.$pt
                .BindSequenceCloseEvent(this.yct), this.$pt?.PlayLevelSequenceByName("Start"), this.RootItem
                ?.SetUIRelativeLocation(UE.KismetMathLibrary.Conv_VectorDoubleToVector(this.TargetPosition)), this
                .UpdateScale(), this.GetItem(0)
                ?.SetUIActive(!1), this.i3l(), Log_1.Log.CheckInfo() && Log_1.Log.Info("PilotThrow", 31,
                    "[PilotThrowTargetItem.OnStart] 初始化目标点", ["Id", ModelManager_1.ModelManager.PilotThrowModel
                        .GetCurrentInteractHookPoint()
                    ])
        }
        i3l() {
            PilotThrowTargetItem.uoe || PilotThrowTargetItem.k7r(), TraceElementCommon_1.TraceElementCommon
                .SetStartLocation(PilotThrowTargetItem.uoe, this.TargetPosition);
            var t, e = this.TargetPosition.op_Addition(new UE.VectorDouble(0, 0, -6e3)),
                e = (TraceElementCommon_1.TraceElementCommon.SetEndLocation(PilotThrowTargetItem.uoe, e),
                    TraceElementCommon_1.TraceElementCommon.LineTrace(PilotThrowTargetItem.uoe,
                        "PilotThrowTargetItem"));
            e && (e = Vector_1.Vector.Create(), TraceElementCommon_1.TraceElementCommon.GetHitLocation(
                    PilotThrowTargetItem.uoe.HitResult, 0, e), (t = new UE.TransformDouble(MathUtils_1.MathUtils
                    .DefaultTransform))
                .SetLocation(e.ToUeVector()), this.rvi = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1
                    .GlobalData.World, t, EFFECT_PATH, "PilotThrowTargetItem"))
        }
        static k7r() {
            this.uoe = UE.NewObject(UE.TraceLineElement.StaticClass()), this.uoe.WorldContextObject = GlobalData_1
                .GlobalData.World, this.uoe.bIsSingle = !1, this.uoe.bIgnoreSelf = !0, this.uoe.bIsProfile = !0,
                this.uoe.DrawTime = .5, TraceElementCommon_1.TraceElementCommon.SetTraceColor(this.uoe,
                    LineTraceColor), TraceElementCommon_1.TraceElementCommon.SetTraceHitColor(this.uoe, new UE
                    .LinearColor(0, 1, 0, 1))
        }
        Close() {
            this.$pt?.PlayLevelSequenceByName("Close"), this.rvi && EffectSystem_1.EffectSystem.StopEffectById(this
                .rvi, "PilotThrowTargetItem", !1), Log_1.Log.CheckInfo() && Log_1.Log.Info("PilotThrow", 31,
                "[PilotThrowTargetItem.Close] 关闭目标点", ["Id", ModelManager_1.ModelManager.PilotThrowModel
                    .GetCurrentInteractHookPoint()
                ])
        }
        OnTick(t) {
            this.UpdateRotation();
            var e = ModelManager_1.ModelManager.PilotThrowModel.IsInProjectileSplineLastPointRange(this.IZd);
            e !== this.uZm && (this.$pt?.StopPlayingSequence(), e ? (this.lZm?.SetUIActive(e), ModelManager_1
                    .ModelManager.PilotThrowModel.CurrentInRangePoint = Vector_1.Vector.Create(this
                        .TargetPosition.X, this.TargetPosition.Y, this.TargetPosition.Z)) : ModelManager_1
                .ModelManager.PilotThrowModel.CurrentInRangePoint = void 0, this.$pt?.PlayLevelSequenceByName(
                    e ? "Lock_In_new" : "Lock_Out_new"), this.uZm = e, this.OnTargetInOutRange?.(e))
        }
        UpdateRotation() {
            var t = ControllerHolder_1.ControllerHolder.CameraController.MainModel.CameraRotator;
            this.RootActorRotation.Yaw = t.Yaw + 90, this.RootActorRotation.Roll = t.Pitch - 90, this
                .RootActorRotation.Pitch = 0, this.RootItem.SetUIRelativeRotation(this.RootActorRotation
                    .ToUeRotator())
        }
        UpdateScale() {
            var t = Vector_1.Vector.Create(ControllerHolder_1.ControllerHolder.CameraController.MainModel
                    .CameraLocation),
                t = Vector_1.Vector.Dist(t, this.IZd) / 100,
                t = ModelManager_1.ModelManager.PilotThrowModel.Setting.缩放曲线.GetFloatValue(t);
            this.RootItem?.SetRelativeScale3D(new UE.Vector(t, t, t))
        }
    }(exports.PilotThrowTargetItem = PilotThrowTargetItem)
    .uoe = void 0;
//# sourceMappingURL=PilotThrowTargetItem.js.map
