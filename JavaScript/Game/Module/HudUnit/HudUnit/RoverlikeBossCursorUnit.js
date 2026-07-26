"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeBossCursorUnit = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
Log_1 = require("../../../../Core/Common/Log");
Rotator_1 = require("../../../../Core/Utils/Math/Rotator");
Vector2D_1 = require("../../../../Core/Utils/Math/Vector2D");
Global_1 = require("../../../Global");
ModelManager_1 = require("../../../Manager/ModelManager");
UiLayer_1 = require("../../../Ui/UiLayer");
LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer");
HudUnitBase_1 = require("../HudUnitBase");
MAX_A = 1176;
MARGIN_A = 1008;
MAX_B = 712.5;
MARGIN_B = 495;
RAD_2_DEG = 180 / Math.PI;
class RoverlikeBossCursorUnit extends HudUnitBase_1.HudUnitBase
{
    constructor()
    {
        super(...arguments);
        this.DirectionArrow = void 0;
        this.MarkerActor = void 0;
        this.AnimSequencePlayer = void 0;
        this.ScreenPositionRef = (0, puerts_1.$ref)(void 0);
        this.ScreenPosition = Vector2D_1.Vector2D.Create();
        this.LastScreenPosition = Vector2D_1.Vector2D.Create();
        this.PointTransport = Vector2D_1.Vector2D.Create(1, -1);
        this.InRange = !1;
        this.TempRotator = Rotator_1.Rotator.Create();
        this.LimitA = 0;
        this.LimitB = 0;
        this.TickEnabled = !1;
        this.EntityHandle = void 0;
        this.ActorComp = void 0
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem]]
    }
    OnStart()
    {
        var t = UiLayer_1.UiLayer.UiRootItem;
        this.LimitA = Math.min(MAX_A, ((t?.GetWidth() ?? 0) - MARGIN_A) / 2);
        this.LimitB = Math.min(MAX_B, ((t?.GetHeight() ?? 0) - MARGIN_B) / 2);
        this.DirectionArrow = this.GetItem(0);
        this.AnimSequencePlayer = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetRootItem())
    }
    OnAfterShow()
    {
        super.OnAfterShow();
        this.AnimSequencePlayer.IsPlayingSequence("Close") && this.AnimSequencePlayer.StopSequenceByKey("Close");
        this.AnimSequencePlayer.PlayOrReplaySequenceByName("Start")
    }
    OnBeforeShow()
    {
        this.TickEnabled = !0
    }
    OnBeforeHide()
    {
        if (this.TickEnabled = !1; this.AnimSequencePlayer.IsPlayingSequence("Start")) this.AnimSequencePlayer.StopSequenceByKey("Start");
        else if (this.AnimSequencePlayer.IsPlayingSequence("Close")) return;
        this.AnimSequencePlayer.PlayOrReplaySequenceByName("Close")
    }
    Activate(t)
    {
        t?.Valid ? (this.EntityHandle = t; this.ActorComp = this.EntityHandle.Entity?.GetComponent(1), Log_1.Log.CheckDebug() && Log_1.Log.Debug("HudUnit", 17, "RoverlikeBossCursorUnit Activate", ["entityId", t.Id], ["componentId";
this.ComponentId]); this.SetVisible(!0)) : this.Deactivate()
    }
    Deactivate()
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("HudUnit", 17, "RoverlikeBossCursorUnit Deactivate", ["entityId";
this.EntityHandle?.Id], ["componentId";
this.ComponentId]);
        this.EntityHandle = void 0;
        this.ActorComp = void 0;
        this.SetVisible(!1)
    }
    Tick(t)
    {
        this.TickEnabled && this.ActorComp && (this.EntityHandle?.Valid ? this.UpdateTargetPosition(this.ActorComp.ActorLocation) : this.Deactivate())
    }
    UpdateTargetPosition(t)
    {
        var i;
        e = Global_1.Global.CharacterController;
        s = UE.GameplayStatics.D_ProjectWorldToScreen(e, t; this.ScreenPositionRef);
        t = (s || ((t = (i = ModelManager_1.ModelManager.CameraModel.MainModel.CameraTransform).InverseTransformPositionNoScale(t)).X = -t.X; i = i.TransformPositionNoScale(t), UE.GameplayStatics.D_ProjectWorldToScreen(e, i; this.ScreenPositionRef)), (0, puerts_1.$unref)(this.ScreenPositionRef));
        this.ScreenPosition.Set(t.X, t.Y);
        this.LastScreenPosition.Equals(this.ScreenPosition, 1) || (this.LastScreenPosition.DeepCopy(this.ScreenPosition); e = ModelManager_1.ModelManager.BattleUiModel; this.ScreenPosition.MultiplyEqual(e.ScreenPositionScale).AdditionEqual(e.ScreenPositionOffset).MultiplyEqual(this.PointTransport); this.InRange = this.ClampToEllipse(this.ScreenPosition, s); this.RootItem.SetAnchorOffset(this.ScreenPosition.ToUeVector2D()); this.InRange ? this.SetUiActive(!1) : (this.TempRotator.Reset(); this.TempRotator.Yaw = Math.atan2(this.ScreenPosition.Y; this.ScreenPosition.X) * RAD_2_DEG; this.DirectionArrow.SetUIRelativeRotation(this.TempRotator.ToUeRotator()); this.SetUiActive(!0)))
    }
    ClampToEllipse(t, i)
    {
        var e = t.X;
        s = t.Y;
        h = this.LimitA;
        r = this.LimitB;
        return !!(i && e * e / (h * h) + s * s / (r * r) <= 1) || (i = h * r / Math.sqrt(r * r * e * e + h * h * s * s), t.MultiplyEqual(i), !1)
    }
}
exports.RoverlikeBossCursorUnit = RoverlikeBossCursorUnit;
//# sourceMappingURL=RoverlikeBossCursorUnit.js.map
