"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TrackedMark = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    CommonDefine_1 = require("../../../../Core/Define/CommonDefine"),
    CommonParamById_1 = require("../../../../Core/Define/ConfigCommon/CommonParamById"),
    Protocol_1 = require("../../../../Core/Define/Net/Protocol"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    Rotator_1 = require("../../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    Vector2D_1 = require("../../../../Core/Utils/Math/Vector2D"),
    StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    Global_1 = require("../../../Global"),
    GlobalData_1 = require("../../../GlobalData"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    UiLayer_1 = require("../../../Ui/UiLayer"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer"),
    GeneralLogicTreeUtil_1 = require("../../GeneralLogicTree/GeneralLogicTreeUtil"),
    MapController_1 = require("../../Map/Controller/MapController"),
    MapDefine_1 = require("../../Map/MapDefine"),
    MapUtil_1 = require("../../Map/MapUtil"),
    TaskTrackedMarkItem_1 = require("../../Map/Marks/MarkItem/TaskTrackedMarkItem"),
    MarkItemDataUtil_1 = require("../../Map/Marks/MarkItemDataUtil"),
    ScrollingTipsController_1 = require("../../ScrollingTips/ScrollingTipsController"),
    TrackDefine_1 = require("../../Track/TrackDefine"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    WorldMapDefine_1 = require("../../WorldMap/WorldMapDefine"),
    BattleUiControl_1 = require("../BattleUiControl"),
    WAVE_COLOR_NEAR = "86FF83",
    WAVE_COLOR_MIDDLE = "FFE683",
    WAVE_COLOR_FAR = "FFFFFF",
    VARNAME_WAVE_CYCLE_TIME = "LifeTime",
    VARNAME_WAVE_NUM_SCALE = "Scale",
    VARNAME_WAVE_COLOR = "Color",
    VARNAME_WAVE_ROTATION = "Rotation",
    TRACKA = "TrackA",
    TRACKB = "TrackB",
    TRACKC = "TrackC",
    DELAY_TIME = 500,
    SUB_SCALE = .8,
    QUEST_TRACK_MARK_INDEX = 999;
class TrackedMark extends UiPanelBase_1.UiPanelBase {
    constructor(t) {
        var i;
        super(), this.FNl = t, this.TrackTarget = void 0, this.$pl = 0, this.IsSubTrack = !1, this.ihl = void 0,
            this.rhl = !1, this.pCt = !1, this.Xq1 = !1, this.xst = "", this.y$e = 0, this.I$e = 0, this
            .ScreenPositionRef = (0, puerts_1.$ref)(void 0), this.PointTransport = Vector2D_1.Vector2D.Create(1,
                -1), this.MarkHideDis = 0, this.vCt = 0, this.MCt = 0, this.ohl = 0, this.ECt = 0, this.SCt =
            void 0, this.IsInTrackRange = !1, this.TempTrackPosition = void 0, this.ScreenPosition = void 0,
            this.LastScreenPosition = void 0, this.InRange = !1, this.TempRotator = void 0, this.LCt = 0, this
            .DCt = -1, this.ShouldShowTrackMark = !0, this.RCt = void 0, this.yB = Vector_1.Vector.Create(),
            this.ACt = !1, this.PCt = !1, this.xCt = void 0, this.DirectionComp = void 0, this.BCt = void 0,
            this.bCt = void 0, this.NiagaraNeedActivateNextTick = !1, this.GCt = -0, this.NCt = -0, this
            .CurShowTime = -0, this.kCt = -0, this.FCt = !1, this.IsForceHideDirection = !1, this.HCt = !1, this
            .jCt = !1, this.WCt = 0, this.KCt = 0, this.QCt = 0, this.XCt = 0, this.Wza = void 0, this._Fl = !1,
            this.SJf = !1, this.MJf = !1, this.EJf = void 0, this.IJf = void 0, this.TJf = void 0, this.bJf =
            void 0, this.RJf = void 0, this.ilt = () => {
                var t;
                ModelManager_1.ModelManager.TrackModel.IsForceCloseTracked() || (t = MapUtil_1.MapUtil
                        .GetTrackPositionByTrackTarget(this.TrackTarget, !0)) && BattleUiControl_1
                    .BattleUiControl.FocusToTargetLocation(t)
            }, this.Tct = t => {
                "Start" === t ? this.PCt = !1 : "Close" === t && this.RootItem?.SetUIActive(!1)
            }, this.VZa = [2, 4, 3], this.$Ct = t => {
                t !== Protocol_1.Aki.Protocol.hps.Proto_BtTypeQuest && t !== Protocol_1.Aki.Protocol.hps
                    .Proto_BtTypeRecall || this.IsInTrackRange || this.YCt()
            }, this.JCt = (t, i, e) => {
                6 !== t.Type || t.BtType !== Protocol_1.Aki.Protocol.hps.Proto_BtTypeQuest && t.BtType !==
                    Protocol_1.Aki.Protocol.hps.Proto_BtTypeRecall || this.YCt()
            }, this.zCt = t => {
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Map", 39, "[TrackedMark] [疑难杂症] 播放点声源特效", ["MarkId",
                    this.MCt
                ], ["EffectDuration", t], ["TrackType", this.WCt], ["UIActiveSelf", this.RootItem
                    ?.IsUIActiveSelf()
                ]), 1 !== this.WCt || t <= 0 || this.RootItem.IsUIActiveSelf() && (this.ZCt(), this.GCt =
                    t / CommonDefine_1.MILLIONSECOND_PER_SECOND, this.NCt = 0, this
                    .NiagaraNeedActivateNextTick = !0)
            }, this.YCt = () => {
                if (this.RCt) {
                    let t = this.SJf ? TRACKB : TRACKA;
                    this.MJf || (t = TRACKC);
                    var i = this.RCt.GetCurrentSequence();
                    this.jCt ? (i !== t && this.RCt.PlayLevelSequenceByName(t), this.RCt.StopCurrentSequence(!0,
                        !0)) : i !== t && this.BCt.bIsUIActive && (this.CurShowTime = 0, this.RCt
                        .PlayLevelSequenceByName(t))
                }
            }, this.egt = (t, i, e, s, h) => {
                t === this.ECt && s === this.MCt && (this.IsInTrackRange = h, this.BCt?.SetUIActive(!h))
            }, GlobalData_1.GlobalData.World && (this.ECt = t.TrackSource, this.xst = t.IconPath, this.vCt = t
                .ShowGroupId, this.MCt = t.Id, this.ohl = t.MarkType ?? 0, this.SJf = t.WeakTrack ?? !1, t
                .TaskMarkConfigId && (i = ConfigManager_1.ConfigManager.MapConfig.GetTaskMarkConfig(t
                    .TaskMarkConfigId)) && (this.MJf = !0, this.EJf = i.MarkRingPic, this.IJf = i.MarkIcon, this
                    .TJf = i.RingColor, this.bJf = i.SmallHaloColor, this.RJf = i.LargeHaloColor, this.MJf = !(
                        StringUtils_1.StringUtils.IsBlank(this.EJf) || StringUtils_1.StringUtils.IsBlank(this
                            .IJf) || StringUtils_1.StringUtils.IsBlank(this.bJf) || StringUtils_1.StringUtils
                        .IsBlank(this.RJf))), (i = ModelManager_1.ModelManager.MapModel.GetDynamicMark(this
                    .MCt)) instanceof MapDefine_1.QuestMarkCreateInfo && (this.Wza = new TaskTrackedMarkItem_1
                    .TaskTrackedMarkItem(i, this.ECt)), -1 !== t.TrackAutoCancelDistance && void 0 !== t
                .TrackAutoCancelDistance && (this.ihl = t.TrackAutoCancelDistance * MapDefine_1.FLOAT_0_01),
                this.rhl = !1, this.MarkHideDis = t.TrackHideDis, this.TrackTarget = t.TrackTarget, this.$pl = t
                .TrackInstanceId ?? ModelManager_1.ModelManager.GameModeModel.InstanceDungeon.Id, this
                .IsInTrackRange = t.IsInTrackRange ?? !1, this.ACt = t.AutoHideTrack ?? !1, this.kCt =
                CommonParamById_1.configCommonParamById.GetIntConfig("QuestMarkTrackStayTime") ?? 10, this.yB =
                t.Offset ?? Vector_1.Vector.Create(), this.GCt = 0, this.NCt = 0, this
                .NiagaraNeedActivateNextTick = !1, this.IsSubTrack = t.IsSubTrack ?? !1, this.WCt = t
                .TrackType ?? 0, 1 === this.WCt ? (this.FCt = !0, this.IsForceHideDirection = !0, this.jCt = !0,
                    this.HCt = !0, i = ModelManager_1.ModelManager.CreatureModel.GetEntityById(this.MCt)
                    ?.Entity?.GetComponent(174), this.KCt = (i?.AudioPointNearRadius ?? 0) * MapDefine_1
                    .FLOAT_0_01, this.QCt = (i?.AudioPointMiddleRadius ?? 0) * MapDefine_1.FLOAT_0_01, this
                    .XCt = (i?.AudioPointFarRadius ?? 0) * MapDefine_1.FLOAT_0_01) : (this.FCt = !1, this
                    .IsForceHideDirection = !1, this.jCt = !1, this.HCt = !1), this.TempTrackPosition = Vector_1
                .Vector.Create(), this.ScreenPosition = Vector2D_1.Vector2D.Create(), this.LastScreenPosition =
                Vector2D_1.Vector2D.Create(), this.TempRotator = Rotator_1.Rotator.Create(), t = UiLayer_1
                .UiLayer.UiRootItem, this.y$e = Math.min(TrackDefine_1.MAX_A, ((t?.GetWidth() ?? 0) -
                    TrackDefine_1.MARGIN_A) / 2), this.I$e = Math.min(TrackDefine_1.MAX_B, ((t?.GetHeight() ??
                    0) - TrackDefine_1.MARGIN_B) / 2), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                    .TaskRangeTrackStateChange, this.egt))
    }
    Initialize(t) {
        this.CreateThenShowByResourceIdAsync("UiItem_TrackedMarkMain", t, !0)
    }
    CreateMark() {
        this.PCt = !0, this.YCt()
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UIText],
            [2, UE.UIItem],
            [3, UE.UIButtonComponent],
            [4, UE.UIItem],
            [5, UE.UINiagara],
            [6, UE.UIItem],
            [7, UE.UISprite],
            [8, UE.UISprite],
            [9, UE.UISprite],
            [10, UE.UISprite],
            [11, UE.UIItem],
            [12, UE.UISprite],
            [13, UE.UISprite],
            [14, UE.UISprite]
        ], this.BtnBindInfo = [
            [3, this.ilt]
        ]
    }
    OnStart() {
        this.xCt = this.GetItem(4), this.DirectionComp = this.GetItem(2), this.BCt = this.GetItem(6), this.xCt
            .SetUIActive(!1), this.DirectionComp.SetUIActive(!this.IsInTrackRange && !this
            .IsForceHideDirection), this.BCt.SetUIActive(!1), this.GetSprite(7)
            ?.SetUIActive(!1);
        var t = this.GetSprite(10),
            i = this.GetSprite(8),
            e = this.GetSprite(9),
            s = this.GetItem(11);
        i?.SetUIActive(this.MJf), e?.SetUIActive(this.MJf), t?.SetUIActive(this.MJf), s.SetUIActive(this.MJf),
            this.MJf && (StringUtils_1.StringUtils.IsBlank(this.IJf) || this.SetSpriteByPath(this.EJf, t, !1),
                StringUtils_1.StringUtils.IsBlank(this.TJf) || (t.SetColor(UE.Color.FromHex(this.TJf)), s
                    .SetColor(UE.Color.FromHex(this.TJf))), StringUtils_1.StringUtils.IsBlank(this.RJf) || i
                .SetColor(UE.Color.FromHex(this.RJf)), StringUtils_1.StringUtils.IsBlank(this.bJf) || e
                .SetColor(UE.Color.FromHex(this.bJf))), this.RCt = new LevelSequencePlayer_1
            .LevelSequencePlayer(this.RootItem), this.RCt.BindSequenceCloseEvent(this.Tct), this.bCt = this
            .GetUiNiagara(5), this.bCt.SetUIActive(!1), this.ehi(!0), this.BCt.SetUIActive(!this
                .IsInTrackRange && !this.HCt), 5 === this.ECt && this.RootItem?.SetHierarchyIndex(
                QUEST_TRACK_MARK_INDEX), this.CreateMark(), this.OnUiShow()
    }
    OnBeforeDestroy() {
        this.TrackTarget = void 0, this.Wza = void 0, this.PointTransport = void 0, this.RCt?.Clear(), this
            .RCt = void 0, TimerSystem_1.TimerSystem.Has(this.SCt) && TimerSystem_1.TimerSystem.Remove(this
            .SCt), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.TaskRangeTrackStateChange, this
            .egt) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TaskRangeTrackStateChange, this
                .egt), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnLogicTreeNodeStatusChange, this
                .JCt) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnLogicTreeNodeStatusChange,
                this.JCt), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnLogicTreeTrackUpdate, this
                .$Ct) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnLogicTreeTrackUpdate, this
                .$Ct)
    }
    OnUiShow() {
        var t;
        1 === this.WCt && (t = ModelManager_1.ModelManager.CreatureModel.GetEntityById(this.MCt)) && !
            EventSystem_1.EventSystem.HasWithTarget(t.Entity, EventDefine_1.EEventName.PlaySoundTrackEffect,
                this.zCt) && EventSystem_1.EventSystem.AddWithTarget(t.Entity, EventDefine_1.EEventName
                .PlaySoundTrackEffect, this.zCt), this.SCt = TimerSystem_1.TimerSystem.Delay(this.YCt,
                DELAY_TIME), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnLogicTreeNodeStatusChange,
                this.JCt) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnLogicTreeNodeStatusChange,
                this.JCt), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnLogicTreeTrackUpdate, this
                .$Ct) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnLogicTreeTrackUpdate, this
                .$Ct), this.IsSubTrack ? this.RootItem?.SetRelativeScale3D(new UE.Vector(SUB_SCALE, SUB_SCALE,
                SUB_SCALE)) : this.RootItem?.SetRelativeScale3D(new UE.Vector(1, 1, 1)), this
            .UpdateUpStateSprite(), this.UpdateDownStateSprite(), this.UpdateGravity()
    }
    OnUiHide() {
        var t;
        1 === this.WCt && (t = ModelManager_1.ModelManager.CreatureModel.GetEntityById(this.MCt)) &&
            EventSystem_1.EventSystem.HasWithTarget(t.Entity, EventDefine_1.EEventName.PlaySoundTrackEffect,
                this.zCt) && EventSystem_1.EventSystem.RemoveWithTarget(t.Entity, EventDefine_1.EEventName
                .PlaySoundTrackEffect, this.zCt), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName
                .OnLogicTreeNodeStatusChange, this.JCt) && EventSystem_1.EventSystem.Remove(EventDefine_1
                .EEventName.OnLogicTreeNodeStatusChange, this.JCt), EventSystem_1.EventSystem.Has(EventDefine_1
                .EEventName.OnLogicTreeTrackUpdate, this.$Ct) && EventSystem_1.EventSystem.Remove(EventDefine_1
                .EEventName.OnLogicTreeTrackUpdate, this.$Ct)
    }
    UpdateTrackTarget(t) {
        this.TrackTarget = t
    }
    ehi(t = !1) {
        var i = this.MJf && !StringUtils_1.StringUtils.IsBlank(this.IJf) ? this.IJf : this.FNl.IconPath,
            t = t || i !== this.xst;
        this.xst = i, t && this.xst && this.SetSpriteByPath(this.xst, this.GetSprite(0), !1)
    }
    UpdateUpStateSprite() {
        var t = this.GetSprite(14),
            i = ModelManager_1.ModelManager.MapModel.GetMarkExtraShowState(this.MCt)
            .ShowFlag === Protocol_1.Aki.Protocol.U5s.Proto_ShowDisable,
            e = ModelManager_1.ModelManager.GameModeModel.InstanceDungeon?.MapConfigId,
            s = this.UQu(),
            h = this.Ulg();
        let r = !1;
        e && "number" == typeof this.TrackTarget && (r = ModelManager_1.ModelManager.MapModel
            .IsMarkHideByServer(e, this.TrackTarget)), s && h && (r ||= ModelManager_1.ModelManager
            .LevelPlayReportModel.IsCommonLevelPlayHide(h, s));
        e = i || r, h = 29 === this.ohl && MarkItemDataUtil_1.MarkItemDataUtil.IsCommonGamePlayMarkComplete(this
            .MCt), s = MarkItemDataUtil_1.MarkItemDataUtil.GetMarkTopRightIconPath(this.MCt, this.ohl, e, h);
        s ? (t?.SetUIActive(!0), t && this.SetSpriteByPath(s, t, !1)) : t?.SetUIActive(!1)
    }
    UQu() {
        var t = ConfigManager_1.ConfigManager.MapConfig.GetConfigMark(this.MCt);
        if (t) return t.RelativeId
    }
    Ulg() {
        var t = ConfigManager_1.ConfigManager.MapConfig.GetConfigMark(this.MCt);
        if (t) return t.RelativeDungeonId
    }
    UpdateDownStateSprite() {
        var t = this.GetSprite(13),
            i = ConfigManager_1.ConfigManager.MapConfig.GetConfigMark(this.MCt);
        let e = !1;
        var s = i?.ConnetMultiMapFloorId ?? [],
            h = 0 === i?.MultiMapFloorId && 0 < s.length;
        let r = 0,
            a = !1;
        (0 !== (r = i ? 0 === i.MultiMapFloorId && 0 < s.length ? s[0] : i.MultiMapFloorId : r) || h) && (e = !
            0, s = ModelManager_1.ModelManager.AreaModel.GetCurrentAreaId(), i = ConfigManager_1.ConfigManager
            .MapConfig.GetSubMapConfigById(r)) && i.Area.includes(s) && (a = !0), e ? (t?.SetUIActive(!0), h =
            ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(a ? WorldMapDefine_1
                .MULTI_MAP_SELECT_ICON_PATH : WorldMapDefine_1.MULTI_MAP_ICON_PATH), t && this
            .SetSpriteByPath(h, t, !1)) : t?.SetUIActive(!1)
    }
    UpdateGravity() {
        var t, i = ModelManager_1.ModelManager.GameModeModel.InstanceDungeon?.MapConfigId,
            e = this.GetSprite(7);
        e?.SetUIActive(!1), i && ModelManager_1.ModelManager.WorldMapModel.IsGravityMap(i) && 0 !== (i =
            ModelManager_1.ModelManager.MapModel.GetMarkMapGravity(this.MCt, this.ohl)) && (t =
            ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(1 === i ? "SP_OverviewDown" :
                "SP_OverviewUp"), i = ModelManager_1.ModelManager.MapModel.CurrentPlayerGravity === i, e &&
            (e.SetUIActive(!0), this.SetSpriteByPath(t, e, !1)), this.RootItem?.SetAlpha(i ? 1 : .4))
    }
    SetVisibleByOccupied(t) {
        this.pCt = t
    }
    SetVisibleByInteractionSpotOccupied(t) {
        this.Xq1 = t
    }
    UpdateTrackDistance() {
        var t, i = GeneralLogicTreeUtil_1.GeneralLogicTreeUtil.GetPlayerLocation();
        i && (MapUtil_1.MapUtil.GetTrackPositionByTrackTarget(this.TrackTarget, !0, this.TempTrackPosition, this
                .$pl), !this.yB.Equals(Vector_1.Vector.ZeroVectorProxy) && this.TrackTarget instanceof UE
            .Actor && this.TrackTarget.IsValid() && ((t = Vector_1.Vector.Create())
                .FromUeVector(this.TrackTarget.D_GetTransform()
                    .TransformPositionNoScale(this.yB.ToUeVector())), this.TempTrackPosition = t), t =
            Vector_1.Vector.Distance(i, this.TempTrackPosition) * MapDefine_1.FLOAT_0_01, this.LCt = t,
            ModelManager_1.ModelManager.TrackModel.UpdateGroupMinDistance(this.vCt, t))
    }
    Update(t) {
        var i, e, s;
        GlobalData_1.GlobalData.World ? UiLayer_1.UiLayer.UiRootItem ? this.RootItem && (this.Wza && this.Wza
                .Update(), i = this.LCt, this.rhl || this.ihl && this.ihl >= i && (0 !== this.ohl ? (
                    MapController_1.MapController.RequestTrackMapMark({
                        MarkType: this.ohl,
                        MarkId: this.MCt,
                        Track: !1
                    }, (t, i) => {
                        0 === t && ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(
                            "MapTrackingCanceled_Text")
                    }), this.rhl = !0) : Log_1.Log.CheckError() && Log_1.Log.Error("Map", 63,
                    "[追踪标记]->自动取消标记追踪失败，请检查配置或是否逻辑漏传参数", ["MarkType", this.ohl], ["MarkId", this.MCt])), this
                .CurShowTime += t / CommonDefine_1.MILLIONSECOND_PER_SECOND, s = (e = this.tgt()) !== this._Fl,
                this._Fl = e, this._Fl ? (s && this.ehi(), i < this.MarkHideDis && !this.PCt ? (this.RootItem
                    .SetUIActive(!1), 1 === this.WCt && this.ZCt()) : (this.hj1(!0), this
                    .UpdatePositionAndRotation(t), e = this.GetItem(4), !this.InRange || this
                    .IsInTrackRange || this.FCt ? (e?.SetUIActive(!1), this.GetSprite(12)
                        ?.SetUIActive(!1)) : (s = Math.round(i), this.DCt !== s && (this.DCt = s, LguiUtil_1
                            .LguiUtil.SetLocalTextNew(this.GetText(1), "Text_Meter_Text", this.DCt
                            .toString())), e?.SetUIActive(!0), this.GetSprite(12)
                        ?.SetUIActive(ModelManager_1.ModelManager.AutoPilotModel?.GetIsTracking(this.MCt) ??
                            !1)), 1 === this.WCt && this.ogt(t), this.GetItem(6)
                    ?.SetUIActive(!this.IsInTrackRange && !this.HCt))) : this.hj1(!1)) : Log_1.Log
        .CheckError() && Log_1.Log.Error("Map", 63, "【疑难杂症】标记固定在屏幕中心，RootItem为空") : Log_1.Log.CheckError() &&
            Log_1.Log.Error("Map", 63, "【疑难杂症】标记固定在屏幕中心，GameWorld为空")
    }
    UpdatePositionAndRotation(t) {
        var i, e = Global_1.Global.CharacterController,
            s = this.TempTrackPosition.ToUeVector(),
            h = UE.GameplayStatics.D_ProjectWorldToScreen(e, s, this.ScreenPositionRef),
            s = (h || ((s = (i = ModelManager_1.ModelManager.CameraModel.MainModel.CameraTransform)
                    .InverseTransformPositionNoScale(s))
                .X = -s.X, i = i.TransformPositionNoScale(s), UE.GameplayStatics.D_ProjectWorldToScreen(e,
                    i, this.ScreenPositionRef)), (0, puerts_1.$unref)(this.ScreenPositionRef));
        this.ScreenPosition.Set(s.X, s.Y), this.LastScreenPosition.Equals(this.ScreenPosition, 1) && !this
            .NiagaraNeedActivateNextTick || (this.LastScreenPosition.DeepCopy(this.ScreenPosition), e =
                ModelManager_1.ModelManager.BattleUiModel, this.ScreenPosition.MultiplyEqual(e
                    .ScreenPositionScale)
                .AdditionEqual(e.ScreenPositionOffset)
                .MultiplyEqual(this.PointTransport), this.InRange = this.ClampToEllipse(this.ScreenPosition, h),
                i = this.ScreenPosition.AdditionEqual(TrackDefine_1.center), this.RootItem.SetAnchorOffset(i
                    .ToUeVector2D()), s = this.GetItem(2), this.InRange || this.IsInTrackRange || this
                .IsForceHideDirection ? s?.SetUIActive(!1) : (this.TempRotator.Reset(), this.TempRotator.Yaw =
                    Math.atan2(this.ScreenPosition.Y, this.ScreenPosition.X) * TrackDefine_1.RAD_2_DEG, s
                    ?.SetUIRelativeRotation(this.TempRotator.ToUeRotator()), s?.SetUIActive(!0)), e = this
                .GetUiNiagara(5), this.InRange || 1 !== this.WCt ? e?.SetNiagaraVarFloat(VARNAME_WAVE_ROTATION,
                    .25) : (h = Math.atan2(this.ScreenPosition.Y, this.ScreenPosition.X) / (2 * Math.PI), e
                    ?.SetNiagaraVarFloat(VARNAME_WAVE_ROTATION, h)))
    }
    MoveTowards(t, i, e) {
        var s = i.X - t.X,
            i = i.Y - t.Y,
            h = Math.sqrt(s * s + i * i),
            i = Math.atan2(i, s),
            s = e * Math.abs(h) / (h + 1);
        return new Vector2D_1.Vector2D(t.X + s * Math.cos(i), t.Y + s * Math.sin(i))
    }
    tgt() {
        if (this.TempTrackPosition?.IsNearlyZero()) return !1;
        if (this.pCt || this.Xq1) return !1;
        if (this.ACt && this.CurShowTime > this.kCt) return !1;
        if (this.Wza && this.Wza.TargetInDiffWorld()) return !1;
        if (!ModelManager_1.ModelManager.TrackModel.CanShowInGroup(this.vCt, this.LCt) || !this
            .ShouldShowTrackMark) return !1;
        if ("number" == typeof this.TrackTarget && !ModelManager_1.ModelManager.CreatureModel
            .CheckEntityVisible(this.TrackTarget)) return !1;
        if (!ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance() || ModelManager_1
            .ModelManager.RecallQuestModel.IsInRecallInstance()) return ModelManager_1.ModelManager.TrackModel
            .IsTracking(this.ECt, this.MCt);
        {
            let t = !1;
            for (const i of this.VZa)
                if (t = t || ModelManager_1.ModelManager.TrackModel.IsTracking(i, this.MCt)) break;
            return t
        }
    }
    ClampToEllipse(t, i) {
        var e = t.X,
            s = t.Y,
            h = this.y$e,
            r = this.I$e;
        return !!(i && e * e / (h * h) + s * s / (r * r) <= 1) || (i = h * r / Math.sqrt(r * r * e * e + h * h *
            s * s), t.MultiplyEqual(i), !1)
    }
    ogt(t) {
        1 === this.WCt && (this.bCt.IsUIActiveSelf() || this.NiagaraNeedActivateNextTick) && (this
            .NiagaraNeedActivateNextTick && (this.NiagaraNeedActivateNextTick = !1, this.bCt
                .SetNiagaraVarFloat(VARNAME_WAVE_CYCLE_TIME, this.GCt), this.LCt <= this.KCt ? (this.bCt
                    .SetNiagaraVarFloat(VARNAME_WAVE_NUM_SCALE, 1), this.bCt.SetNiagaraVarLinearColor(
                        VARNAME_WAVE_COLOR, new UE.LinearColor(UE.Color.FromHex(WAVE_COLOR_NEAR)))) : this
                .LCt > this.KCt && this.LCt <= this.QCt ? (this.bCt.SetNiagaraVarFloat(
                    VARNAME_WAVE_NUM_SCALE, 2 / 3), this.bCt.SetNiagaraVarLinearColor(
                    VARNAME_WAVE_COLOR, new UE.LinearColor(UE.Color.FromHex(WAVE_COLOR_MIDDLE)))) : this
                .LCt > this.QCt && this.LCt <= this.XCt && (this.bCt.SetNiagaraVarFloat(
                    VARNAME_WAVE_NUM_SCALE, 1 / 3), this.bCt.SetNiagaraVarLinearColor(
                    VARNAME_WAVE_COLOR, new UE.LinearColor(UE.Color.FromHex(WAVE_COLOR_FAR)))), this.bCt
                .SetUIActive(!0)), this.NCt >= this.GCt ? this.ZCt() : this.NCt += t / CommonDefine_1
            .MILLIONSECOND_PER_SECOND)
    }
    ZCt() {
        this.bCt.SetUIActive(!1), this.GCt = 0, this.NCt = 0, this.NiagaraNeedActivateNextTick = !1
    }
    hj1(t) {
        this.RootItem && this.RootItem.IsUIActiveSelf() !== t && (t ? (this.RootItem.SetUIActive(!0), this
        .YCt()) : this.DCt < 0 ? this.RootItem.SetUIActive(!1) : this.RCt?.PlayLevelSequenceByName(
            "Close"))
    }
}
exports.TrackedMark = TrackedMark;
//# sourceMappingURL=TrackedMark.js.map
