"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AutoPilotTrackMark = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    Rotator_1 = require("../../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    Vector2D_1 = require("../../../../Core/Utils/Math/Vector2D"),
    Global_1 = require("../../../Global"),
    GlobalData_1 = require("../../../GlobalData"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    UiLayer_1 = require("../../../Ui/UiLayer"),
    AutoPilotDefine_1 = require("../../AutoPilot/AutoPilotDefine"),
    MapDefine_1 = require("../../Map/MapDefine"),
    TrackDefine_1 = require("../../Track/TrackDefine"),
    LguiUtil_1 = require("../../Util/LguiUtil");
class AutoPilotTrackMark extends UiPanelBase_1.UiPanelBase {
    constructor() {
        var t;
        super(), this.y$e = 0, this.I$e = 0, this.ScreenPositionRef = (0, puerts_1.$ref)(void 0), this
            .PointTransport = Vector2D_1.Vector2D.Create(1, -1), this.SCt = void 0, this.ScreenPosition =
            Vector2D_1.Vector2D.Create(), this.LastScreenPosition = Vector2D_1.Vector2D.Create(), this
            .InRange = !1, this.TempRotator = Rotator_1.Rotator.Create(), this.DCt = -1, this.xCt = void 0, this
            .DirectionComp = void 0, this.xst = void 0, this.N7m = !1, GlobalData_1.GlobalData.World && (t =
                UiLayer_1.UiLayer.UiRootItem, this.y$e = Math.min(TrackDefine_1.MAX_A, ((t?.GetWidth() ?? 0) -
                    TrackDefine_1.MARGIN_A) / 2), this.I$e = Math.min(TrackDefine_1.MAX_B, ((t?.GetHeight() ??
                    0) - TrackDefine_1.MARGIN_B) / 2))
    }
    Initialize(t) {
        this.CreateThenShowByResourceIdAsync("UiItem_Mark_Prefab", t, !0)
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UIText],
            [2, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UINiagara],
            [6, UE.UIItem]
        ]
    }
    OnStart() {
        this.xCt = this.GetItem(4), this.DirectionComp = this.GetItem(2), this.OnUiShow()
    }
    OnBeforeDestroy() {
        this.PointTransport = void 0, TimerSystem_1.TimerSystem.Has(this.SCt) && TimerSystem_1.TimerSystem
            .Remove(this.SCt)
    }
    OnUiShow() {
        this.RootItem?.SetRelativeScale3D(new UE.Vector(1, 1, 1))
    }
    OnUiHide() {}
    ehi() {
        this.N7m && (this.TrySetSpriteByPath(this.xst, this.GetSprite(0), !1), this.N7m = !1)
    }
    V7m() {
        var t, i = ModelManager_1.ModelManager.AutoPilotModel?.GetFindPathResult();
        i && (t = i.PlayerPoint, i = i.GetTrackingPoint(), this.InRange && i ? (t = Vector_1.Vector.Distance(t,
            i) * MapDefine_1.FLOAT_0_01, i = Math.round(t), this.DCt !== i && (this.DCt = i,
            LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), "Text_Meter_Text", this.DCt
                .toString())), this.xCt?.SetUIActive(!0)) : this.xCt?.SetUIActive(!1))
    }
    Update(t) {
        GlobalData_1.GlobalData.World && UiLayer_1.UiLayer.UiRootItem && this.RootItem && (this.tgt() ? (this
            .hj1(!0), this.UpdatePositionAndRotation(t), this.V7m(), this.ehi()) : this.hj1(!1))
    }
    UpdatePositionAndRotation(t) {
        var i, e, s, r = (ModelManager_1.ModelManager.AutoPilotModel?.GetFindPathResult())
            ?.GetTrackingPoint();
        r && (e = Global_1.Global.CharacterController, r = r.ToUeVector(), (i = UE.GameplayStatics
                .D_ProjectWorldToScreen(e, r, this.ScreenPositionRef)) || ((r = (s = ModelManager_1
                        .ModelManager.CameraModel.MainModel.CameraTransform)
                    .InverseTransformPositionNoScale(r))
                .X = -r.X, s = s.TransformPositionNoScale(r), UE.GameplayStatics.D_ProjectWorldToScreen(e,
                    s, this.ScreenPositionRef)), r = (0, puerts_1.$unref)(this.ScreenPositionRef), this
            .ScreenPosition.Set(r.X, r.Y), this.LastScreenPosition.Equals(this.ScreenPosition, 1) || (this
                .LastScreenPosition.DeepCopy(this.ScreenPosition), e = ModelManager_1.ModelManager
                .BattleUiModel, this.ScreenPosition.MultiplyEqual(e.ScreenPositionScale)
                .AdditionEqual(e.ScreenPositionOffset)
                .MultiplyEqual(this.PointTransport), this.InRange = this.ClampToEllipse(this.ScreenPosition,
                    i), s = this.ScreenPosition.AdditionEqual(TrackDefine_1.center), this.RootItem
                .SetAnchorOffset(s.ToUeVector2D()), this.InRange ? this.DirectionComp.SetUIActive(!1) : (
                    this.TempRotator.Reset(), this.TempRotator.Yaw = Math.atan2(this.ScreenPosition.Y, this
                        .ScreenPosition.X) * TrackDefine_1.RAD_2_DEG, this.DirectionComp
                    .SetUIRelativeRotation(this.TempRotator.ToUeRotator()), this.DirectionComp.SetUIActive(!
                        0))))
    }
    tgt() {
        var t = ModelManager_1.ModelManager.AutoPilotModel?.GetFindPathResult();
        return !!t && !(t.MapId !== ModelManager_1.ModelManager.MapModel?.CurrentWorldMapConfigId || !t
            .GetTrackingPoint() || (t = t.GetIsShowStartPoint() ? AutoPilotDefine_1.STARTPOPINT_ICONPATH :
                AutoPilotDefine_1.ENDPOINT_ICONPATH, this.xst !== t && (this.xst = t, this.N7m = !0), 0))
    }
    ClampToEllipse(t, i) {
        var e = t.X,
            s = t.Y,
            r = this.y$e,
            a = this.I$e;
        return !!(i && e * e / (r * r) + s * s / (a * a) <= 1) || (i = r * a / Math.sqrt(a * a * e * e + r * r *
            s * s), t.MultiplyEqual(i), !1)
    }
    hj1(t) {
        this.RootItem && this.RootItem.IsUIActiveSelf() !== t && this.RootItem.SetUIActive(t)
    }
}
exports.AutoPilotTrackMark = AutoPilotTrackMark;
//# sourceMappingURL=AutoPilotTrackMark.js.map
