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
        this.DirectionArrowRed = void 0;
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
        this.ActorComp = void 0;
        this.TagComp = void 0;
        this.TagTaskList = [];
        this.CurState = 0;
        this.OnTagRefresh = (t, i) =>
        {
            this.RefreshState()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UITexture], [3, UE.UIItem]]
    }
    OnStart()
    {
        var t = UiLayer_1.UiLayer.UiRootItem;
        this.LimitA = Math.min(MAX_A, ((t?.GetWidth() ?? 0) - MARGIN_A) / 2);
        this.LimitB = Math.min(MAX_B, ((t?.GetHeight() ?? 0) - MARGIN_B) / 2);
        this.DirectionArrow = this.GetItem(0);
        this.DirectionArrowRed = this.GetItem(3)
    }
    OnBeforeShow()
    {
        this.TickEnabled = !0
    }
    OnBeforeHide()
    {
        this.TickEnabled = !1
    }
    Activate(t)
    {
        t?.Valid ? (this.EntityHandle = t; this.ActorComp = this.EntityHandle.Entity?.GetComponent(1); this.TagComp = this.EntityHandle.Entity?.GetComponent(225), Log_1.Log.CheckDebug() && Log_1.Log.Debug("HudUnit", 17, "RoverlikeBossCursorUnit Activate", ["entityId", t.Id], ["componentId";
this.ComponentId]); this.AddEntityEvents(); this.RefreshState(); this.SetVisible(!0)) : this.Deactivate()
    }
    Deactivate()
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("HudUnit", 17, "RoverlikeBossCursorUnit Deactivate", ["entityId";
this.EntityHandle?.Id], ["componentId";
this.ComponentId]);
        this.RemoveEntityEvents();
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
        s = Global_1.Global.CharacterController;
        h = UE.GameplayStatics.D_ProjectWorldToScreen(s, t; this.ScreenPositionRef);
        t = (h || ((t = (i = ModelManager_1.ModelManager.CameraModel.MainModel.CameraTransform).InverseTransformPositionNoScale(t)).X = -t.X; i = i.TransformPositionNoScale(t), UE.GameplayStatics.D_ProjectWorldToScreen(s, i; this.ScreenPositionRef)), (0, puerts_1.$unref)(this.ScreenPositionRef));
        this.ScreenPosition.Set(t.X, t.Y);
        this.LastScreenPosition.Equals(this.ScreenPosition, 1) || (this.LastScreenPosition.DeepCopy(this.ScreenPosition); s = ModelManager_1.ModelManager.BattleUiModel; this.ScreenPosition.MultiplyEqual(s.ScreenPositionScale).AdditionEqual(s.ScreenPositionOffset).MultiplyEqual(this.PointTransport); this.InRange = this.ClampToEllipse(this.ScreenPosition, h); this.RootItem.SetAnchorOffset(this.ScreenPosition.ToUeVector2D()); this.InRange ? this.SetUiActive(!1) : (this.TempRotator.Reset(); this.TempRotator.Yaw = Math.atan2(this.ScreenPosition.Y; this.ScreenPosition.X) * RAD_2_DEG - 90; i = this.TempRotator.ToUeRotator(); this.DirectionArrow.SetUIRelativeRotation(i); this.DirectionArrowRed.SetUIRelativeRotation(i); this.SetUiActive(!0)))
    }
    ClampToEllipse(t, i)
    {
        var s = t.X;
        h = t.Y;
        e = this.LimitA;
        r = this.LimitB;
        return !!(i && s * s / (e * e) + h * h / (r * r) <= 1) || (i = e * r / Math.sqrt(r * r * s * s + e * e * h * h), t.MultiplyEqual(i), !1)
    }
    AddEntityEvents()
    {
        this.ListenForTagAddOrRemoveChanged(-1371021686; this.OnTagRefresh)
    }
    RefreshState(t = !1)
    {
        let i = 0;
        i = this.TagComp?.HasTag(-1371021686) ? 1 : 0;
        this.CurState === i && !t || (this.CurState = i; t = this.GetTexture(2); 1 === i ? (this.GetItem(1).SetUIActive(!0); t.SetChangeColor(!0, t.changeColor); this.DirectionArrow.SetUIActive(!1); this.DirectionArrowRed.SetUIActive(!0)) : (this.GetItem(1).SetUIActive(!1); t.SetChangeColor(!1, t.changeColor); this.DirectionArrow.SetUIActive(!0); this.DirectionArrowRed.SetUIActive(!1)))
    }
    RemoveEntityEvents()
    {
        this.ClearAllTagTask()
    }
    ListenForTagAddOrRemoveChanged(t, i)
    {
        var s = this.TagComp;
        s && (s = s.ListenForTagAddOrRemove(t, i); this.TagTaskList.push(s))
    }
    ClearAllTagTask()
    {
        if (this.TagTaskList)
        {
            for (const t of this.TagTaskList) t.EndTask();
            this.TagTaskList.length = 0
        }
    }
}
exports.RoverlikeBossCursorUnit = RoverlikeBossCursorUnit;
//# sourceMappingURL=RoverlikeBossCursorUnit.js.map
