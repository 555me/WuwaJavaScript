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
    ScrollingTipsController_1 = require("../../ScrollingTips/ScrollingTipsController"),
    TrackDefine_1 = require("../../Track/TrackDefine"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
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
        super(), this.FNl = t, this.TrackTarget = void 0, this.$pl = 0, this.IsSubTrack = !1, this.ihl = void 0, this.rhl = !1, this.pCt = !1, this.Xq1 = !1, this.xst = "", this.y$e = 0, this.I$e = 0, this.ScreenPositionRef = (0, puerts_1.$ref)(void 0), this.PointTransport = Vector2D_1.Vector2D.Create(1, -1), this.MarkHideDis = 0, this.vCt = 0, this.MCt = 0, this.ohl = 0, this.ECt = 0, this.SCt = void 0, this.IsInTrackRange = !1, this.TempTrackPosition = void 0, this.ScreenPosition = void 0, this.LastScreenPosition = void 0, this.InRange = !1, this.TempRotator = void 0, this.LCt = 0, this.DCt = -1, this.ShouldShowTrackMark = !0, this.RCt = void 0, this.yB = Vector_1.Vector.Create(), this.ACt = !1, this.PCt = !1, this.xCt = void 0, this.DirectionComp = void 0, this.BCt = void 0, this.bCt = void 0, this.NiagaraNeedActivateNextTick = !1, this.GCt = -0, this.NCt = -0, this.CurShowTime = -0, this.kCt = -0, this.FCt = !1, this.IsForceHideDirection = !1, this.HCt = !1, this.jCt = !1, this.WCt = 0, this.KCt = 0, this.QCt = 0, this.XCt = 0, this.Wza = void 0, this._Fl = !1, this.$6m = void 0, this.J6f = !1, this.Z6f = !1, this.e7f = void 0, this.t7f = void 0, this.i7f = void 0, this.r7f = void 0, this.o7f = void 0, this.ilt = () => {
            var t;
            ModelManager_1.ModelManager.TrackModel.IsForceCloseTracked() || (t = MapUtil_1.MapUtil.GetTrackPositionByTrackTarget(this.TrackTarget, !0)) && BattleUiControl_1.BattleUiControl.FocusToTargetLocation(t)
        }, this.Tct = t => {
            "Start" === t ? this.PCt = !1 : "Close" === t && this.RootItem?.SetUIActive(!1)
        }, this.VZa = [2, 4, 3], this.$Ct = t => {
            t !== Protocol_1.Aki.Protocol.hps.Proto_BtTypeQuest || this.IsInTrackRange || this.YCt()
        }, this.JCt = (t, i, s) => {
            6 === t.Type && t.BtType === Protocol_1.Aki.Protocol.hps.Proto_BtTypeQuest && this.YCt()
        }, this.zCt = t => {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Map", 39, "[TrackedMark] [疑难杂症] 播放点声源特效", ["MarkId", this.MCt], ["EffectDuration", t], ["TrackType", this.WCt], ["UIActiveSelf", this.RootItem?.IsUIActiveSelf()]), 1 !== this.WCt || t <= 0 || this.RootItem.IsUIActiveSelf() && (this.ZCt(), this.GCt = t / CommonDefine_1.MILLIONSECOND_PER_SECOND, this.NCt = 0, this.NiagaraNeedActivateNextTick = !0)
        }, this.YCt = () => {
            if (this.RCt) {
                let t = this.J6f ? TRACKB : TRACKA;
                this.Z6f || (t = TRACKC);
                var i = this.RCt.GetCurrentSequence();
                this.jCt ? (i !== t && this.RCt.PlayLevelSequenceByName(t), this.RCt.StopCurrentSequence(!0, !0)) : i !== t && this.BCt.bIsUIActive && (this.CurShowTime = 0, this.RCt.PlayLevelSequenceByName(t))
            }
        }, this.egt = (t, i, s, e, h) => {
            t === this.ECt && e === this.MCt && (this.IsInTrackRange = h, this.BCt?.SetUIActive(!h))
        }, GlobalData_1.GlobalData.World && (this.ECt = t.TrackSource, this.xst = t.IconPath, this.vCt = t.ShowGroupId, this.MCt = t.Id, this.ohl = t.MarkType ?? 0, this.J6f = t.WeakTrack ?? !1, t.TaskMarkConfigId && (i = ConfigManager_1.ConfigManager.MapConfig.GetTaskMarkConfig(t.TaskMarkConfigId)) && (this.Z6f = !0, this.e7f = i.MarkRingPic, this.t7f = i.MarkIcon, this.i7f = i.RingColor, this.r7f = i.SmallHaloColor, this.o7f = i.LargeHaloColor, this.Z6f = !(StringUtils_1.StringUtils.IsBlank(this.e7f) || StringUtils_1.StringUtils.IsBlank(this.t7f) || StringUtils_1.StringUtils.IsBlank(this.r7f) || StringUtils_1.StringUtils.IsBlank(this.o7f))), (i = ModelManager_1.ModelManager.MapModel.GetDynamicMark(this.MCt)) instanceof MapDefine_1.QuestMarkCreateInfo && (this.Wza = new TaskTrackedMarkItem_1.TaskTrackedMarkItem(i, this.ECt)), -1 !== t.TrackAutoCancelDistance && void 0 !== t.TrackAutoCancelDistance && (this.ihl = t.TrackAutoCancelDistance * MapDefine_1.FLOAT_0_01), this.rhl = !1, this.MarkHideDis = t.TrackHideDis, this.TrackTarget = t.TrackTarget, this.$pl = t.TrackInstanceId ?? ModelManager_1.ModelManager.GameModeModel.InstanceDungeon.Id, this.IsInTrackRange = t.IsInTrackRange ?? !1, this.ACt = t.AutoHideTrack ?? !1, this.kCt = CommonParamById_1.configCommonParamById.GetIntConfig("QuestMarkTrackStayTime") ?? 10, this.yB = t.Offset ?? Vector_1.Vector.Create(), this.GCt = 0, this.NCt = 0, this.NiagaraNeedActivateNextTick = !1, this.IsSubTrack = t.IsSubTrack ?? !1, this.WCt = t.TrackType ?? 0, 1 === this.WCt ? (this.FCt = !0, this.IsForceHideDirection = !0, this.jCt = !0, this.HCt = !0, i = ModelManager_1.ModelManager.CreatureModel.GetEntityById(this.MCt)?.Entity?.GetComponent(169), this.KCt = (i?.AudioPointNearRadius ?? 0) * MapDefine_1.FLOAT_0_01, this.QCt = (i?.AudioPointMiddleRadius ?? 0) * MapDefine_1.FLOAT_0_01, this.XCt = (i?.AudioPointFarRadius ?? 0) * MapDefine_1.FLOAT_0_01) : (this.FCt = !1, this.IsForceHideDirection = !1, this.jCt = !1, this.HCt = !1), this.TempTrackPosition = Vector_1.Vector.Create(), this.ScreenPosition = Vector2D_1.Vector2D.Create(), this.LastScreenPosition = Vector2D_1.Vector2D.Create(), this.TempRotator = Rotator_1.Rotator.Create(), t = UiLayer_1.UiLayer.UiRootItem, this.y$e = Math.min(TrackDefine_1.MAX_A, ((t?.GetWidth() ?? 0) - TrackDefine_1.MARGIN_A) / 2), this.I$e = Math.min(TrackDefine_1.MAX_B, ((t?.GetHeight() ?? 0) - TrackDefine_1.MARGIN_B) / 2), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TaskRangeTrackStateChange, this.egt))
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
            [11, UE.UIItem]
        ], this.BtnBindInfo = [
            [3, this.ilt]
        ]
    }
    async OnBeforeStartAsync() {
        var t = await LguiUtil_1.LguiUtil.LoadPrefabByResourceIdAsync("UiItem_AutocruiseMark", this.RootItem);
        this.$6m = t?.GetComponentByClass(UE.UIItem.StaticClass())
    }
    OnStart() {
        this.xCt = this.GetItem(4), this.DirectionComp = this.GetItem(2), this.BCt = this.GetItem(6), this.xCt.SetUIActive(!1), this.DirectionComp.SetUIActive(!this.IsInTrackRange && !this.IsForceHideDirection), this.BCt.SetUIActive(!1), this.GetSprite(7)?.SetUIActive(!1);
        var t = this.GetSprite(10),
            i = this.GetSprite(8),
            s = this.GetSprite(9),
            e = this.GetItem(11);
        i?.SetUIActive(this.Z6f), s?.SetUIActive(this.Z6f), t?.SetUIActive(this.Z6f), e.SetUIActive(this.Z6f), this.Z6f && (StringUtils_1.StringUtils.IsBlank(this.t7f) || this.SetSpriteByPath(this.e7f, t, !1), StringUtils_1.StringUtils.IsBlank(this.i7f) || (t.SetColor(UE.Color.FromHex(this.i7f)), e.SetColor(UE.Color.FromHex(this.i7f))), StringUtils_1.StringUtils.IsBlank(this.o7f) || i.SetColor(UE.Color.FromHex(this.o7f)), StringUtils_1.StringUtils.IsBlank(this.r7f) || s.SetColor(UE.Color.FromHex(this.r7f))), this.RCt = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.RCt.BindSequenceCloseEvent(this.Tct), this.bCt = this.GetUiNiagara(5), this.bCt.SetUIActive(!1), this.ehi(!0), this.BCt.SetUIActive(!this.IsInTrackRange && !this.HCt), 5 === this.ECt && this.RootItem?.SetHierarchyIndex(QUEST_TRACK_MARK_INDEX), this.CreateMark(), this.OnUiShow()
    }
    OnBeforeDestroy() {
        this.TrackTarget = void 0, this.Wza = void 0, this.PointTransport = void 0, this.RCt?.Clear(), this.RCt = void 0, TimerSystem_1.TimerSystem.Has(this.SCt) && TimerSystem_1.TimerSystem.Remove(this.SCt), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.TaskRangeTrackStateChange, this.egt) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TaskRangeTrackStateChange, this.egt), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnLogicTreeNodeStatusChange, this.JCt) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnLogicTreeNodeStatusChange, this.JCt), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnLogicTreeTrackUpdate, this.$Ct) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnLogicTreeTrackUpdate, this.$Ct), this.$6m && (UE.LGUIBPLibrary.DestroyActorWithHierarchy(this.$6m.GetOwner(), !0), this.$6m = void 0)
    }
    OnUiShow() {
        var t;
        1 === this.WCt && (t = ModelManager_1.ModelManager.CreatureModel.GetEntityById(this.MCt)) && !EventSystem_1.EventSystem.HasWithTarget(t.Entity, EventDefine_1.EEventName.PlaySoundTrackEffect, this.zCt) && EventSystem_1.EventSystem.AddWithTarget(t.Entity, EventDefine_1.EEventName.PlaySoundTrackEffect, this.zCt), this.SCt = TimerSystem_1.TimerSystem.Delay(this.YCt, DELAY_TIME), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnLogicTreeNodeStatusChange, this.JCt) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnLogicTreeNodeStatusChange, this.JCt), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnLogicTreeTrackUpdate, this.$Ct) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnLogicTreeTrackUpdate, this.$Ct), this.IsSubTrack ? this.RootItem?.SetRelativeScale3D(new UE.Vector(SUB_SCALE, SUB_SCALE, SUB_SCALE)) : this.RootItem?.SetRelativeScale3D(new UE.Vector(1, 1, 1))
    }
    OnUiHide() {
        var t;
        1 === this.WCt && (t = ModelManager_1.ModelManager.CreatureModel.GetEntityById(this.MCt)) && EventSystem_1.EventSystem.HasWithTarget(t.Entity, EventDefine_1.EEventName.PlaySoundTrackEffect, this.zCt) && EventSystem_1.EventSystem.RemoveWithTarget(t.Entity, EventDefine_1.EEventName.PlaySoundTrackEffect, this.zCt), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnLogicTreeNodeStatusChange, this.JCt) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnLogicTreeNodeStatusChange, this.JCt), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnLogicTreeTrackUpdate, this.$Ct) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnLogicTreeTrackUpdate, this.$Ct)
    }
    UpdateTrackTarget(t) {
        this.TrackTarget = t
    }
    ehi(t = !1) {
        var i = this.Z6f && !StringUtils_1.StringUtils.IsBlank(this.t7f) ? this.t7f : this.FNl.IconPath,
            t = t || i !== this.xst;
        this.xst = i, t && this.xst && this.SetSpriteByPath(this.xst, this.GetSprite(0), !1)
    }
    SetVisibleByOccupied(t) {
        this.pCt = t
    }
    SetVisibleByInteractionSpotOccupied(t) {
        this.Xq1 = t
    }
    UpdateTrackDistance() {
        var t, i = GeneralLogicTreeUtil_1.GeneralLogicTreeUtil.GetPlayerLocation();
        i && (MapUtil_1.MapUtil.GetTrackPositionByTrackTarget(this.TrackTarget, !0, this.TempTrackPosition, this.$pl), !this.yB.Equals(Vector_1.Vector.ZeroVectorProxy) && this.TrackTarget instanceof UE.Actor && this.TrackTarget.IsValid() && ((t = Vector_1.Vector.Create()).FromUeVector(this.TrackTarget.D_GetTransform().TransformPositionNoScale(this.yB.ToUeVector())), this.TempTrackPosition = t), t = Vector_1.Vector.Distance(i, this.TempTrackPosition) * MapDefine_1.FLOAT_0_01, this.LCt = t, ModelManager_1.ModelManager.TrackModel.UpdateGroupMinDistance(this.vCt, t))
    }
    Update(t) {
        var i, s, e;
        GlobalData_1.GlobalData.World ? UiLayer_1.UiLayer.UiRootItem ? this.RootItem && (this.Wza && this.Wza.Update(), i = this.LCt, this.rhl || this.ihl && this.ihl >= i && (0 !== this.ohl ? (MapController_1.MapController.RequestTrackMapMark({
            MarkType: this.ohl,
            MarkId: this.MCt,
            Track: !1
        }, (t, i) => {
            0 === t && ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId("MapTrackingCanceled_Text")
        }), this.rhl = !0) : Log_1.Log.CheckError() && Log_1.Log.Error("Map", 63, "[追踪标记]->自动取消标记追踪失败，请检查配置或是否逻辑漏传参数", ["MarkType", this.ohl], ["MarkId", this.MCt])), this.CurShowTime += t / CommonDefine_1.MILLIONSECOND_PER_SECOND, e = (s = this.tgt()) !== this._Fl, this._Fl = s, this._Fl ? (e && this.ehi(), i < this.MarkHideDis && !this.PCt ? (this.RootItem.SetUIActive(!1), 1 === this.WCt && this.ZCt()) : (this.hj1(!0), this.UpdatePositionAndRotation(t), s = this.GetItem(4), !this.InRange || this.IsInTrackRange || this.FCt ? s?.SetUIActive(!1) : (e = Math.round(i), this.DCt !== e && (this.DCt = e, LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), "Text_Meter_Text", this.DCt.toString())), s?.SetUIActive(!0)), 1 === this.WCt && this.ogt(t), this.GetItem(6)?.SetUIActive(!this.IsInTrackRange && !this.HCt), this.$6m?.SetUIActive(ModelManager_1.ModelManager.AutoPilotModel?.GetIsTracking(this.MCt) ?? !1))) : this.hj1(!1)) : Log_1.Log.CheckError() && Log_1.Log.Error("Map", 63, "【疑难杂症】标记固定在屏幕中心，RootItem为空") : Log_1.Log.CheckError() && Log_1.Log.Error("Map", 63, "【疑难杂症】标记固定在屏幕中心，GameWorld为空")
    }
    UpdatePositionAndRotation(t) {
        var i, s = Global_1.Global.CharacterController,
            e = this.TempTrackPosition.ToUeVector(),
            h = UE.GameplayStatics.D_ProjectWorldToScreen(s, e, this.ScreenPositionRef),
            e = (h || ((e = (i = ModelManager_1.ModelManager.CameraModel.CameraTransform).InverseTransformPositionNoScale(e)).X = -e.X, i = i.TransformPositionNoScale(e), UE.GameplayStatics.D_ProjectWorldToScreen(s, i, this.ScreenPositionRef)), (0, puerts_1.$unref)(this.ScreenPositionRef));
        this.ScreenPosition.Set(e.X, e.Y), this.LastScreenPosition.Equals(this.ScreenPosition, 1) && !this.NiagaraNeedActivateNextTick || (this.LastScreenPosition.DeepCopy(this.ScreenPosition), s = ModelManager_1.ModelManager.BattleUiModel, this.ScreenPosition.MultiplyEqual(s.ScreenPositionScale).AdditionEqual(s.ScreenPositionOffset).MultiplyEqual(this.PointTransport), this.InRange = this.ClampToEllipse(this.ScreenPosition, h), i = this.ScreenPosition.AdditionEqual(TrackDefine_1.center), this.RootItem.SetAnchorOffset(i.ToUeVector2D()), e = this.GetItem(2), this.InRange || this.IsInTrackRange || this.IsForceHideDirection ? e?.SetUIActive(!1) : (this.TempRotator.Reset(), this.TempRotator.Yaw = Math.atan2(this.ScreenPosition.Y, this.ScreenPosition.X) * TrackDefine_1.RAD_2_DEG, e?.SetUIRelativeRotation(this.TempRotator.ToUeRotator()), e?.SetUIActive(!0)), s = this.GetUiNiagara(5), this.InRange || 1 !== this.WCt ? s?.SetNiagaraVarFloat(VARNAME_WAVE_ROTATION, .25) : (h = Math.atan2(this.ScreenPosition.Y, this.ScreenPosition.X) / (2 * Math.PI), s?.SetNiagaraVarFloat(VARNAME_WAVE_ROTATION, h)))
    }
    MoveTowards(t, i, s) {
        var e = i.X - t.X,
            i = i.Y - t.Y,
            h = Math.sqrt(e * e + i * i),
            i = Math.atan2(i, e),
            e = s * Math.abs(h) / (h + 1);
        return new Vector2D_1.Vector2D(t.X + e * Math.cos(i), t.Y + e * Math.sin(i))
    }
    tgt() {
        if (this.TempTrackPosition?.IsNearlyZero()) return !1;
        if (this.pCt || this.Xq1) return !1;
        if (this.ACt && this.CurShowTime > this.kCt) return !1;
        if (this.Wza && this.Wza.TargetInDiffWorld()) return !1;
        if (!ModelManager_1.ModelManager.TrackModel.CanShowInGroup(this.vCt, this.LCt) || !this.ShouldShowTrackMark) return !1;
        if ("number" == typeof this.TrackTarget && !ModelManager_1.ModelManager.CreatureModel.CheckEntityVisible(this.TrackTarget)) return !1;
        if (ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance()) {
            let t = !1;
            for (const i of this.VZa)
                if (t = t || ModelManager_1.ModelManager.TrackModel.IsTracking(i, this.MCt)) break;
            return t
        }
        return ModelManager_1.ModelManager.TrackModel.IsTracking(this.ECt, this.MCt)
    }
    ClampToEllipse(t, i) {
        var s = t.X,
            e = t.Y,
            h = this.y$e,
            r = this.I$e;
        return !!(i && s * s / (h * h) + e * e / (r * r) <= 1) || (i = h * r / Math.sqrt(r * r * s * s + h * h * e * e), t.MultiplyEqual(i), !1)
    }
    ogt(t) {
        1 === this.WCt && (this.bCt.IsUIActiveSelf() || this.NiagaraNeedActivateNextTick) && (this.NiagaraNeedActivateNextTick && (this.NiagaraNeedActivateNextTick = !1, this.bCt.SetNiagaraVarFloat(VARNAME_WAVE_CYCLE_TIME, this.GCt), this.LCt <= this.KCt ? (this.bCt.SetNiagaraVarFloat(VARNAME_WAVE_NUM_SCALE, 1), this.bCt.SetNiagaraVarLinearColor(VARNAME_WAVE_COLOR, new UE.LinearColor(UE.Color.FromHex(WAVE_COLOR_NEAR)))) : this.LCt > this.KCt && this.LCt <= this.QCt ? (this.bCt.SetNiagaraVarFloat(VARNAME_WAVE_NUM_SCALE, 2 / 3), this.bCt.SetNiagaraVarLinearColor(VARNAME_WAVE_COLOR, new UE.LinearColor(UE.Color.FromHex(WAVE_COLOR_MIDDLE)))) : this.LCt > this.QCt && this.LCt <= this.XCt && (this.bCt.SetNiagaraVarFloat(VARNAME_WAVE_NUM_SCALE, 1 / 3), this.bCt.SetNiagaraVarLinearColor(VARNAME_WAVE_COLOR, new UE.LinearColor(UE.Color.FromHex(WAVE_COLOR_FAR)))), this.bCt.SetNiagaraUIActive(!0, !1), this.bCt.ActivateSystem(!1)), this.NCt >= this.GCt ? this.ZCt() : this.NCt += t / CommonDefine_1.MILLIONSECOND_PER_SECOND)
    }
    ZCt() {
        this.bCt.SetNiagaraUIActive(!1, !0), this.bCt.DeactivateSystem(), this.GCt = 0, this.NCt = 0, this.NiagaraNeedActivateNextTick = !1
    }
    hj1(t) {
        this.RootItem && this.RootItem.IsUIActiveSelf() !== t && (t ? (this.RootItem.SetUIActive(!0), this.YCt()) : this.DCt < 0 ? this.RootItem.SetUIActive(!1) : this.RCt?.PlayLevelSequenceByName("Close"))
    }
}
exports.TrackedMark = TrackedMark;
//# sourceMappingURL=TrackedMark.js.map