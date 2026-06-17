"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AutoPilotLineComponent = exports.AutoPilotLine = void 0;
const UE = require("ue"),
    Stats_1 = require("../../../Core/Common/Stats"),
    AutoPilotCirclesById_1 = require("../../../Core/Define/ConfigQuery/AutoPilotCirclesById"),
    InfrAutoPilotCircleByAutoPilotCirclePathId_1 = require(
        "../../../Core/Define/ConfigQuery/InfrAutoPilotCircleByAutoPilotCirclePathId"),
    Rotator_1 = require("../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    Vector2D_1 = require("../../../Core/Utils/Math/Vector2D"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../Ui/Base/UiPanelBase"),
    MapUtil_1 = require("../Map/MapUtil"),
    TransportNetworkController_1 = require("../Transport/TransportNetworkController"),
    LguiUtil_1 = require("../Util/LguiUtil"),
    AutoPilotUtil_1 = require("./AutoPilotUtil");
class AutoPilotLine {
    constructor(t) {
        this.Map = t, this.d8m = void 0, this.hHf = void 0, this.CTn = Vector2D_1.Vector2D.Create(), this.m8m =
            Vector2D_1.Vector2D.Create(), this.f8m = Vector2D_1.Vector2D.Create(), this.g8m = Vector2D_1.Vector2D
            .Create(), this.C8m = Vector2D_1.Vector2D.Create(), this.p8m = Rotator_1.Rotator.Create(), this.v8m =
            Rotator_1.Rotator.Create(), this.y8m = Rotator_1.Rotator.Create(), this.S8m = 1, this.nz = Vector_1
            .Vector.Create(), this.G_g = Stats_1.Stat.Create("DrawFindPathHighLightLine"), this.lHf = () => {
                this.CheckAutoPilotLineInfo()
            }, EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnUpdateAutoPilotLine, this.lHf)
    }
    Hgg() {
        var t = this.Map.MapTileMgr?.TotalTileSize;
        t && (this.d8m?.GetRootItem()
            ?.SetWidth(t.X), this.d8m?.GetRootItem()
            ?.SetHeight(t.Y))
    }
    async M8m() {
        var t;
        this.d8m ? await this.hHf : (this.d8m = new AutoPilotLineComponent, this.hHf = this.d8m
            .CreateThenShowByResourceIdAsync("UiItem_AutoPilot_Line", this.Map.GetRootItem()), await this.hHf,
            t = this.Map.MarkContainer.GetHierarchyIndex(), this.d8m.GetRootItem()
            .SetHierarchyIndex(t))
    }
    CheckAutoPilotLineInfo() {
        this._Hf()
    }
    async _Hf() {
        await this.M8m(), this.Hgg(), this.RefreshFindPathLine(), this.Wgf(), this.uHf()
    }
    Destroy() {
        this.d8m && (this.d8m.SkipDestroyActor = !1, this.d8m.Destroy(), this.d8m = void 0), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.OnUpdateAutoPilotLine, this.lHf)
    }
    RefreshFindPathLine() {
        var t = ModelManager_1.ModelManager.AutoPilotModel?.GetFindPathResult();
        !t || t.MapId !== this.Map.MapId && 105 !== t.MapId ? this.d8m?.FindPathRoot?.SetUIActive(!1) : (this.d8m
            ?.FindPathRoot?.SetUIActive(!0), this.SetScale(), this.T8m(t), this.b8m(t), this.R8m(t), this.w8m(
            t), this.L8m(t), this.Qgf(t))
    }
    T8m(t) {
        var i = ModelManager_1.ModelManager.WorldMapModel.MapScale <= ModelManager_1.ModelManager.WorldMapModel
            .MapScaleMin && 2 === this.Map.MapType;
        !t.GetIsShowStartPoint() || i ? this.d8m?.StartPoint?.SetUIActive(!1) : (this.d8m?.StartPoint?.SetUIActive(!
                0), this.CTn.Set(t.StartPoint.X, t.StartPoint.Y), MapUtil_1.MapUtil.WorldPosition2UiPosition2D(
                this.CTn, this.m8m), this.d8m?.StartPoint?.SetAnchorOffset(this.m8m.ToUeVector2D(!0)), this.d8m
            ?.StartPoint?.SetUIItemScale(this.nz.ToUeVectorOld(!0)))
    }
    b8m(t) {
        var i = ModelManager_1.ModelManager.WorldMapModel.MapScale <= ModelManager_1.ModelManager.WorldMapModel
            .MapScaleMin && 2 === this.Map.MapType;
        !t.GetIsShowEndPoint() || i ? this.d8m?.EndPoint?.SetUIActive(!1) : (this.d8m?.EndPoint?.SetUIActive(!0),
            this.CTn.Set(t.EndPoint.X, t.EndPoint.Y), MapUtil_1.MapUtil.WorldPosition2UiPosition2D(this.CTn,
                this.C8m), this.d8m?.EndPoint?.SetAnchorOffset(this.C8m.ToUeVector2D(!0)), this.d8m?.EndPoint
            ?.SetUIItemScale(this.nz.ToUeVectorOld(!0)))
    }
    R8m(t) {
        t.GetIsShowPlayerToStartLine() ? (this.d8m?.PlayerToStartLine?.SetUIActive(!0), this.CTn.Set(t.PlayerPoint
                    .X, t.PlayerPoint.Y), MapUtil_1.MapUtil.WorldPosition2UiPosition2D(this.CTn, this.f8m), this.d8m
                ?.PlayerToStartLine?.SetAnchorOffset(this.f8m.ToUeVector2D(!0)), this.CTn.Set(t.StartPoint.X, t
                    .StartPoint.Y), MapUtil_1.MapUtil.WorldPosition2UiPosition2D(this.CTn, this.m8m), t = Vector2D_1
                .Vector2D.Distance(this.f8m, this.m8m), t *= this.S8m, this.d8m?.PlayerToStartLine?.SetHeight(t),
                this.d8m?.PlayerToStartLine?.SetUIItemScale(this.nz.ToUeVectorOld(!0)), this.p8m.Yaw = Math.atan2(
                    this.m8m.Y - this.f8m.Y, this.m8m.X - this.f8m.X) * MathUtils_1.MathUtils.RadToDeg - 90, this
                .d8m?.PlayerToStartLine?.SetUIRelativeRotation(this.p8m.ToUeRotator())) : this.d8m
            ?.PlayerToStartLine?.SetUIActive(!1)
    }
    w8m(t) {
        t.GetIsShowEndToTargetLine() ? (this.d8m?.EndToTargetLine?.SetUIActive(!0), this.CTn.Set(t.EndPoint.X, t
                    .EndPoint.Y), MapUtil_1.MapUtil.WorldPosition2UiPosition2D(this.CTn, this.C8m), this.d8m
                ?.EndToTargetLine?.SetAnchorOffset(this.C8m.ToUeVector2D(!0)), this.CTn.Set(t.TargetPoint.X, t
                    .TargetPoint.Y), MapUtil_1.MapUtil.WorldPosition2UiPosition2D(this.CTn, this.g8m), t =
                Vector2D_1.Vector2D.Distance(this.C8m, this.g8m), t *= this.S8m, this.d8m?.EndToTargetLine
                ?.SetHeight(t), this.d8m?.EndToTargetLine?.SetUIItemScale(this.nz.ToUeVectorOld(!0)), this.v8m.Yaw =
                Math.atan2(this.g8m.Y - this.C8m.Y, this.g8m.X - this.C8m.X) * MathUtils_1.MathUtils.RadToDeg - 90,
                this.d8m?.EndToTargetLine?.SetUIRelativeRotation(this.v8m.ToUeRotator())) : this.d8m
            ?.EndToTargetLine?.SetUIActive(!1)
    }
    L8m(t) {
        t.GetIsShowPlayerToTargetLine() ? (this.d8m?.PlayerToTargetLine?.SetUIActive(!0), this.CTn.Set(t.PlayerPoint
                    .X, t.PlayerPoint.Y), MapUtil_1.MapUtil.WorldPosition2UiPosition2D(this.CTn, this.f8m), this.d8m
                ?.PlayerToTargetLine?.SetAnchorOffset(this.f8m.ToUeVector2D(!0)), this.CTn.Set(t.TargetPoint.X, t
                    .TargetPoint.Y), MapUtil_1.MapUtil.WorldPosition2UiPosition2D(this.CTn, this.g8m), t =
                Vector2D_1.Vector2D.Distance(this.f8m, this.g8m), t *= this.S8m, this.d8m?.PlayerToTargetLine
                ?.SetHeight(t), this.d8m?.PlayerToTargetLine?.SetUIItemScale(this.nz.ToUeVectorOld(!0)), this.y8m
                .Yaw = Math.atan2(this.g8m.Y - this.f8m.Y, this.g8m.X - this.f8m.X) * MathUtils_1.MathUtils
                .RadToDeg - 90, this.d8m?.PlayerToTargetLine?.SetUIRelativeRotation(this.y8m.ToUeRotator())) : this
            .d8m?.PlayerToTargetLine?.SetUIActive(!1)
    }
    Qgf(t) {
        t.GetIsShowHighLightLine() ? (this.G_g.Start(), this.d8m?.FindPathHighLightLine?.SetUIActive(!0), this.d8m
                ?.FindPathHighLightLine?.SetPoints(t.SplinePoints), this.G_g.Stop()) : this.d8m
            ?.FindPathHighLightLine?.SetUIActive(!1)
    }
    SetScale() {
        var t = 1 === this.Map.MapType,
            i = t ? 1 : ModelManager_1.ModelManager.WorldMapModel.MapScale,
            t = t ? this.Map?.GetRootItem()
            ?.RelativeScale3D.X ?? 1 : 1,
            i = (this.S8m = i * t, 1 / this.S8m);
        this.nz.Set(i, i, i)
    }
    Wgf() {
        var t = ModelManager_1.ModelManager.AutoPilotModel?.GetCirclePathResult();
        !t || t.MapId !== this.Map.MapId && 105 !== t.MapId ? (this.d8m?.CirclePathRoot?.SetUIActive(!1), this.d8m
            ?.ResetCircleId()) : (this.d8m?.CirclePathRoot?.SetUIActive(!0), this.Kgf(t), this.eRf(t))
    }
    Kgf(t) {
        this.d8m?.LoadCirclePathHighLightLine(t.CircleId)
    }
    eRf(t) {
        !t || t.GetIsInCircle() ? this.d8m?.PathToCircleHighLightLine?.SetUIActive(!1) : (this.d8m
            ?.PathToCircleHighLightLine?.SetUIActive(!0), this.d8m?.PathToCircleHighLightLine?.SetPoints(t
                .PathToCircleSplinePoints))
    }
    OnMiniMapTick() {
        this.CheckAutoPilotLineInfo()
    }
    DrawDebugLine(t) {
        this.d8m?.RecycleDebugLine();
        for (const h of t) {
            var i, s = TransportNetworkController_1.TransportNetworkController.GetTransportSystem()
                .GetRoadWay(h);
            s && s.RoadSpline && (i = UE.NewArray(UE.Vector2D), AutoPilotUtil_1.AutoPilotUtil
                .GenerateSingleSplinePoints(s.RoadSpline, i), this.d8m?.CreateDebugRoadLine(i))
        }
    }
    DebugDrawCircle(t) {
        var i = [];
        for (const h of t) {
            var s = TransportNetworkController_1.TransportNetworkController.GetTransportSystem()
                .GetRoadWay(h);
            s && s.RoadSpline && i.push(s)
        }
        t = UE.NewArray(UE.Vector2D);
        AutoPilotUtil_1.AutoPilotUtil.GenerateAllSplinePoints(i, t), this.d8m?.CreateDebugRoadLine(t)
    }
    uHf() {
        if (2 === this.Map.MapType) {
            let t = void 0;
            if (0 !== ModelManager_1.ModelManager.AutoPilotModel.DebugCircleId) return (t = AutoPilotCirclesById_1
                .configAutoPilotCirclesById.GetConfig(ModelManager_1.ModelManager.AutoPilotModel
                    .DebugCircleId)
                ?.WaySplines) && 0 !== t.length ? (this.DebugDrawCircle(t), void(ModelManager_1.ModelManager
                .AutoPilotModel.DebugCircleId = 0)) : void 0;
            (t = ModelManager_1.ModelManager.AutoPilotModel?.DebugRoadWayIds) && 0 !== t.length && (this
                .DrawDebugLine(t), ModelManager_1.ModelManager.AutoPilotModel.DebugRoadWayIds.length = 0)
        }
    }
}
exports.AutoPilotLine = AutoPilotLine;
class AutoPilotLineComponent extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.StartPoint = void 0, this.EndPoint = void 0, this.PlayerToStartLine = void 0,
            this.EndToTargetLine = void 0, this.PlayerToTargetLine = void 0, this.FindPathHighLightLine =
            void 0, this.FindPathRoot = void 0, this.CirclePathRoot = void 0, this.H_g = new Map, this
            .PathToCircleHighLightLine = void 0, this.DebugPathRoot = void 0, this.cHf =
            "/Game/Aki/UI/UIResources/UiWorldMap/Prefabs/UiItem_DebugHighLightLine.UiItem_DebugHighLightLine",
            this.dHf = [], this.mHf = [], this.G_g = Stats_1.Stat.Create("LoadCirclePathHighLightLine"), this
            .CurrentCircleId = 0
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
            [8, UE.UIItem],
            [9, UE.UIItem]
        ]
    }
    OnStart() {
        this.StartPoint = this.GetItem(4), this.EndPoint = this.GetItem(5), this.PlayerToStartLine = this
            .GetItem(0), this.EndToTargetLine = this.GetItem(1), this.PlayerToTargetLine = this.GetItem(2), this
            .FindPathHighLightLine = this.GetItem(3)
            ?.GetOwner()
            ?.GetComponentByClass(UE.UI2DLineRaw.StaticClass()), this.FindPathRoot = this.GetItem(6), this
            .CirclePathRoot = this.GetItem(7), this.PathToCircleHighLightLine = this.GetItem(8)
            ?.GetOwner()
            ?.GetComponentByClass(UE.UI2DLineRaw.StaticClass()), this.DebugPathRoot = this.GetItem(9)
    }
    async CreateDebugRoadLine(t) {
        let i = this.dHf.shift();
        var s;
        i || (s = await LguiUtil_1.LguiUtil.LoadPrefabByAsync(this.cHf, this.DebugPathRoot), i = s
            ?.GetComponentByClass(UE.UI2DLineRaw.StaticClass())), i.SetUIActive(!0), i?.SetPoints(t)
    }
    RecycleDebugLine() {
        for (const t of this.mHf) t.SetUIActive(!1), this.dHf.push(t);
        this.mHf.length = 0
    }
    async LoadCirclePathHighLightLine(i) {
        if (this.CurrentCircleId !== i) {
            this.CurrentCircleId = i;
            for (const t of this.H_g.values()) t.SetUIActive(!1);
            let t = this.H_g.get(i);
            if (!t) {
                var s = InfrAutoPilotCircleByAutoPilotCirclePathId_1
                    .configInfrAutoPilotCircleByAutoPilotCirclePathId.GetConfig(i);
                if (!s) return;
                this.G_g.Start();
                s = await LguiUtil_1.LguiUtil.LoadPrefabByAsync(s.PrefabPath, this.CirclePathRoot);
                if (this.G_g.Stop(), this.IsDestroy) return void s?.K2_DestroyActor();
                t = s?.GetComponentByClass(UE.UIItem.StaticClass()), this.H_g.set(i, t)
            }
            t.SetUIActive(!0)
        }
    }
    ResetCircleId() {
        this.CurrentCircleId = 0
    }
    OnBeforeDestroy() {
        for (const t of this.mHf) UE.LGUIBPLibrary.DestroyActorWithHierarchy(t.GetOwner());
        for (const i of this.dHf) UE.LGUIBPLibrary.DestroyActorWithHierarchy(i.GetOwner());
        for (const s of this.H_g.values()) UE.LGUIBPLibrary.DestroyActorWithHierarchy(s.GetOwner());
        this.dHf.length = 0, this.mHf.length = 0, this.H_g.clear(), this.ResetCircleId()
    }
}
exports.AutoPilotLineComponent = AutoPilotLineComponent;
//# sourceMappingURL=AutoPilotLine.js.map
