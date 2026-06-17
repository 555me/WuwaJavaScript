"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RacingBetsGamePlayView = void 0;
const UE = require("ue"),
    Time_1 = require("../../../../Core/Common/Time"),
    ConfigCommon_1 = require("../../../../Core/Config/ConfigCommon"),
    CommonParamById_1 = require("../../../../Core/Define/ConfigCommon/CommonParamById"),
    CameraController_1 = require("../../../Camera/CameraController"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../Common/TimeUtil"),
    GlobalData_1 = require("../../../GlobalData"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    UiManager_1 = require("../../../Ui/UiManager"),
    ConfirmBoxDefine_1 = require("../../ConfirmBox/ConfirmBoxDefine"),
    ScrollingTipsController_1 = require("../../ScrollingTips/ScrollingTipsController"),
    UiCameraAnimationController_1 = require("../../UiCameraAnimation/UiCameraAnimationController"),
    UiCameraAnimationManager_1 = require("../../UiCameraAnimation/UiCameraAnimationManager"),
    GenericScrollViewNew_1 = require("../../Util/ScrollView/GenericScrollViewNew"),
    RacingBetsController_1 = require("../RacingBetsController"),
    RacingBetsDefine_1 = require("../RacingBetsDefine"),
    RacingBetsBulletScreenPanel_1 = require("./Item/RacingBetsBulletScreenPanel"),
    RacingBetsDangoDiceItem_1 = require("./Item/RacingBetsDangoDiceItem"),
    RacingBetsDangoOrderItem_1 = require("./Item/RacingBetsDangoOrderItem"),
    RacingBetsDangoRankPanel_1 = require("./Item/RacingBetsDangoRankPanel"),
    RacingBetsIconBulletScreenItem_1 = require("./Item/RacingBetsIconBulletScreenItem"),
    RacingBetsTextBulletScreenItem_1 = require("./Item/RacingBetsTextBulletScreenItem"),
    DANGO_ORDER_ITEM_START_INDEX = 24,
    DANGO_ORDER_ITEM_COUNT = 7,
    DANGO_DICE_ITEM_START_INDEX = 38,
    DANGO_DICE_ITEM_COUNT = 7;
class RacingBetsGamePlayView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.z01 = !1, this.J01 = !1, this.dx1 = !1, this.Z01 = 0, this.ep1 = 0, this.ty1 =
            0, this.vU1 = !1, this.iy1 = [], this.tt1 = void 0, this.Ckc = [], this.LT1 = void 0, this.ZFc =
            void 0, this.eNc = void 0, this.YT1 = [], this.nw1 = [], this.tNc = () => {
                var e = new RacingBetsIconBulletScreenItem_1.RacingBetsIconBulletScreenItem;
                return e.BindClickBulletScreenCallBack(this.tp1), e
            }, this.iNc = () => {
                var e = new RacingBetsTextBulletScreenItem_1.RacingBetsTextBulletScreenItem;
                return e.BindClickBulletScreenCallBack(this.tp1), e
            }, this.zT1 = (e, i, t) => {
                this.JT1(e, i, t)
            }, this.ZT1 = (e, i) => {
                this.eb1(e, i)
            }, this.it1 = (e, i) => {
                this.tt1.PushBulletScreen(e, i)
            }, this.an1 = e => {
                this.wT1(e)
            }, this.mmo = e => {
                "RacingBetsGamePlayView" === e.ViewName && (e = ModelManager_1.ModelManager.GameModeModel
                    .InstanceDungeon.GameplayMode, (e = ConfigManager_1.ConfigManager.InstanceDungeonConfig
                        .GetGameplayModeConfig(e)) && CameraController_1.CameraController.MainModel
                    .FreeCamera.LogicComponent.InitConfig(e.CameraParams), UiCameraAnimationController_1
                    .UiCameraAnimationController.ExitUiCameraMode())
            }, this.Akc = e => {
                this.tt1.SetActive(1 !== e)
            }, this.ip1 = () => {
                var e = !this.J01;
                this.GetButton(31)
                    .RootUIComp.SetUIActive(e), this.Jk1(e), this.Zk1(!1), this.eO1(!1)
            }, this.rp1 = () => {
                var e = !this.z01;
                this.GetButton(31)
                    .RootUIComp.SetUIActive(e), this.eO1(e), this.Zk1(!1), this.Jk1(!1)
            }, this.op1 = e => {
                this.GetExtendToggle(9)
                    .SetToggleStateForce(1);
                this.GetExtendToggle(10)
                    .SetToggleStateForce(0);
                var i = ModelManager_1.ModelManager.RacingBetsModel.GetRacingBetsBulletScreen(2);
                this.eNc.RefreshByData(i)
            }, this.sNc = e => {
                this.GetExtendToggle(9)
                    .SetToggleStateForce(0);
                this.GetExtendToggle(10)
                    .SetToggleStateForce(1);
                var i = ModelManager_1.ModelManager.RacingBetsModel.GetRacingBetsBulletScreen(3);
                this.eNc.RefreshByData(i)
            }, this.ay1 = () => {
                this.ty1 = (this.ty1 + 1) % this.iy1.length;
                var e = this.iy1[this.ty1];
                UE.GameplayStatics.SetGlobalTimeDilation(GlobalData_1.GlobalData.World, e), this.GetText(23)
                    .SetText("×" + e.toFixed(1))
            }, this.mx1 = () => {
                this.Zk1(!1), this.Jk1(!1), this.eO1(!1), this.GetButton(31)
                    .RootUIComp.SetUIActive(!1)
            }, this.fx1 = e => {
                e = Math.floor(e);
                ModelManager_1.ModelManager.RacingBetsModel.SetRacingBetsBulletScreenAlpha(e), this.GetText(34)
                    .SetText(e + "%"), this.tt1.GetRootItem()
                    .SetAlpha(e / 100)
            }, this.gx1 = () => {
                var e = !this.dx1;
                this.GetButton(31)
                    .RootUIComp.SetUIActive(e), this.Zk1(e), this.Jk1(!1), this.eO1(!1)
            }, this.Cx1 = e => {
                ModelManager_1.ModelManager.RacingBetsModel.SetRacingBetsBulletScreenShowType(2), this.tt1
                    .SetBulletScreenShowType(2), this.GetExtendToggle(37)
                    .SetToggleStateForce(0)
            }, this.px1 = e => {
                ModelManager_1.ModelManager.RacingBetsModel.SetRacingBetsBulletScreenShowType(1), this.tt1
                    .SetBulletScreenShowType(1), this.GetExtendToggle(36)
                    .SetToggleStateForce(0)
            }, this.WSn = () => {
                var e = ModelManager_1.ModelManager.RacingBetsModel.GetRacingBetsSeasonData()
                    .GetCurLegMatchData()
                    .Id,
                    e = ConfigManager_1.ConfigManager.RacingBetsConfig.GetRacingBetsLegMatches(e)
                    .ShowOrganList;
                UiManager_1.UiManager.OpenView("RacingBetsDangoTerrainView", e)
            }, this.lyt = () => {
                var e;
                this.vU1 ? ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(
                    "Dango_InGame_ExitError") : ((e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(308))
                    .FunctionMap.set(2, () => {
                        ModelManager_1.ModelManager.RacingBetsModel.RacingBetsAbortDungeon(), this
                            .vU1 = !0
                    }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e))
            }, this.Dkc = () => {
                var e = {
                    DangoList: this.Ckc
                };
                UiManager_1.UiManager.OpenView("RacingBetsDangoSkillView", e)
            }, this.tp1 = e => {
                this.ep1 > TimeUtil_1.TimeUtil.GetServerTimeStamp() ? ScrollingTipsController_1
                    .ScrollingTipsController.ShowTipsByTextId("Dango_BulletChat_SendError") : (this.ep1 =
                        TimeUtil_1.TimeUtil.GetServerTimeStamp() + this.Z01, RacingBetsController_1
                        .RacingBetsController.RacingBetsBulletScreenRequest(e.Id))
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIExtendToggle],
            [3, UE.UIButtonComponent],
            [4, UE.UIButtonComponent],
            [5, UE.UIItem],
            [6, UE.UIButtonComponent],
            [7, UE.UIButtonComponent],
            [8, UE.UIItem],
            [9, UE.UIExtendToggle],
            [10, UE.UIExtendToggle],
            [12, UE.UIScrollViewWithScrollbarComponent],
            [11, UE.UIScrollViewWithScrollbarComponent],
            [13, UE.UIItem],
            [14, UE.UIItem],
            [15, UE.UITexture],
            [16, UE.UIItem],
            [17, UE.UIHorizontalLayout],
            [18, UE.UIItem],
            [19, UE.UIItem],
            [20, UE.UIText],
            [21, UE.UIHorizontalLayout],
            [22, UE.UIButtonComponent],
            [23, UE.UIText],
            [24, UE.UIItem],
            [25, UE.UIItem],
            [26, UE.UIItem],
            [27, UE.UIItem],
            [28, UE.UIItem],
            [29, UE.UIItem],
            [30, UE.UIItem],
            [31, UE.UIButtonComponent],
            [32, UE.UIButtonComponent],
            [33, UE.UIItem],
            [34, UE.UIText],
            [35, UE.UISliderComponent],
            [36, UE.UIExtendToggle],
            [37, UE.UIExtendToggle],
            [38, UE.UIItem],
            [39, UE.UIItem],
            [40, UE.UIItem],
            [41, UE.UIItem],
            [42, UE.UIItem],
            [43, UE.UIItem],
            [44, UE.UIItem],
            [45, UE.UISprite],
            [46, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [2, this.Akc],
            [3, this.ip1],
            [4, this.rp1],
            [6, this.lyt],
            [7, this.Dkc],
            [9, this.op1],
            [10, this.sNc],
            [22, this.ay1],
            [31, this.mx1],
            [32, this.gx1],
            [35, this.fx1],
            [36, this.Cx1],
            [37, this.px1],
            [46, this.WSn]
        ]
    }
    async OnBeforeStartAsync() {
        var e = [],
            i = (this.Ckc = ModelManager_1.ModelManager.RacingBetsModel.GetDungeonRankDangoList(), this.LT1 =
                new RacingBetsDangoRankPanel_1.RacingBetsDangoRankPanel, await this.LT1
                .CreateThenShowByActorAsync(this.GetItem(0)
                    .GetOwner()), await this.LT1.InitAsync(this.Ckc), this.ZFc = new GenericScrollViewNew_1
                .GenericScrollViewNew(this.GetScrollViewWithScrollbar(12), this.tNc), ModelManager_1
                .ModelManager.RacingBetsModel.GetRacingBetsBulletScreen(1)),
            i = (e.push(this.ZFc.RefreshByDataAsync(i)), this.eNc = new GenericScrollViewNew_1
                .GenericScrollViewNew(this.GetScrollViewWithScrollbar(11), this.iNc), ModelManager_1
                .ModelManager.RacingBetsModel.GetRacingBetsBulletScreen(2));
        e.push(this.eNc.RefreshByDataAsync(i)), this.tt1 = new RacingBetsBulletScreenPanel_1
            .RacingBetsBulletScreenPanel, e.push(this.tt1.CreateThenShowByActorAsync(this.GetItem(14)
                .GetOwner())), e.push(this.tb1()), e.push(this.sw1()), await Promise.all(e), this.Z01 =
            CommonParamById_1.configCommonParamById.GetIntConfig("DangoRaceBulletChatCoolDown"), this.iy1 =
            ConfigCommon_1.ConfigCommon.ToList(CommonParamById_1.configCommonParamById.GetIntArrayConfig(
                "DangoRaceReplaySpeed")), this.vx1(), this.Hqe()
    }
    async tb1() {
        var i = [];
        for (let e = 0; e < DANGO_ORDER_ITEM_COUNT; e++) {
            var t = this.GetItem(DANGO_ORDER_ITEM_START_INDEX + e),
                s = new RacingBetsDangoOrderItem_1.RacingBetsDangoOrderItem;
            i.push(s.CreateThenShowByActorAsync(t.GetOwner())), this.YT1.push(s)
        }
        await Promise.all(i)
    }
    async sw1() {
        var i = [];
        for (let e = 0; e < DANGO_DICE_ITEM_COUNT; e++) {
            var t = this.GetItem(DANGO_DICE_ITEM_START_INDEX + e),
                s = new RacingBetsDangoDiceItem_1.RacingBetsDangoDiceItem;
            i.push(s.CreateThenShowByActorAsync(t.GetOwner())), this.nw1.push(s)
        }
        await Promise.all(i)
    }
    vx1() {
        this.z01 = !1, this.J01 = !1, this.dx1 = !1, this.GetItem(5)
            .SetUIActive(!1), this.GetItem(8)
            .SetUIActive(!1), this.GetItem(33)
            .SetUIActive(!1), this.GetButton(31)
            .RootUIComp.SetUIActive(!1);
        var e = ModelManager_1.ModelManager.RacingBetsModel.GetRacingBetsBulletScreenAlpha(),
            i = this.GetSlider(35),
            i = (i.MaxValue = RacingBetsDefine_1.RACING_BETS_BULLET_SCREEN_MAX_ALPHA, i.MinValue =
                RacingBetsDefine_1.RACING_BETS_BULLET_SCREEN_MIN_ALPHA, i.Value = e, this.tt1.GetRootItem()
                .SetAlpha(e / 100), ModelManager_1.ModelManager.RacingBetsModel
                .GetRacingBetsBulletScreenShowType()),
            t = 2 === i,
            s = this.GetExtendToggle(36),
            n = this.GetExtendToggle(37);
        s.SetToggleStateForce(t ? 1 : 0), s.bLockStateOnSelect = !0, n.SetToggleStateForce(t ? 0 : 1), n
            .bLockStateOnSelect = !0, this.tt1.SetBulletScreenShowType(i), this.GetText(34)
            .SetText(e + "%")
    }
    Hqe() {
        var e = ModelManager_1.ModelManager.RacingBetsModel.IsReplayDungeon;
        this.GetItem(13)
            .SetUIActive(!1), this.GetExtendToggle(9)
            .SetToggleStateForce(1), this.GetExtendToggle(10)
            .SetToggleStateForce(0), this.z01 = !1, this.J01 = !1, this.GetItem(5)
            .SetUIActive(!1), this.GetItem(8)
            .SetUIActive(!1), this.GetButton(22)
            .RootUIComp.SetUIActive(e);
        const i = this.GetSprite(45);
        i.SetUIActive(!1);
        var t = e ? "SP_RaceScheduleTitleBgRec" : "SP_RaceScheduleTitleBg",
            t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(t);
        this.SetSpriteByPath(t, i, !1, void 0, e => {
            i.SetUIActive(e)
        }), e && (t = this.iy1[this.ty1], UE.GameplayStatics.SetGlobalTimeDilation(GlobalData_1.GlobalData
                .World, t), this.GetText(23)
            .SetText("×" + t.toFixed(1)))
    }
    ib1(i) {
        for (let e = 0; e < i.length; e++) this.YT1[e].Refresh(i[e]), this.YT1[e].SetActive(!0);
        if (this.YT1.length > i.length)
            for (let e = i.length; e < this.YT1.length; e++) this.YT1[e].SetActive(!1)
    }
    aw1(i) {
        for (let e = 0; e < i.length; e++) this.nw1[e].Refresh(i[e]), this.nw1[e].SetActive(!0);
        if (this.nw1.length > i.length)
            for (let e = i.length; e < this.nw1.length; e++) this.nw1[e].SetActive(!1)
    }
    Zk1(e) {
        this.dx1 !== e && ((this.dx1 = e) ? (this.UiViewSequence.HasSequenceNameInPlaying("FuncHide03") && this
            .UiViewSequence.StopSequenceByKey("FuncHide03"), this.PlaySequence("FuncShow03")) : (this
            .UiViewSequence.HasSequenceNameInPlaying("FuncShow03") && this.UiViewSequence
            .StopSequenceByKey("FuncShow03"), this.PlaySequence("FuncHide03")))
    }
    Jk1(e) {
        this.J01 !== e && ((this.J01 = e) ? (this.UiViewSequence.HasSequenceNameInPlaying("FuncHide02") && this
            .UiViewSequence.StopSequenceByKey("FuncHide02"), this.PlaySequence("FuncShow02")) : (this
            .UiViewSequence.HasSequenceNameInPlaying("FuncShow02") && this.UiViewSequence
            .StopSequenceByKey("FuncShow02"), this.PlaySequence("FuncHide02")))
    }
    eO1(e) {
        this.z01 !== e && ((this.z01 = e) ? (this.UiViewSequence.HasSequenceNameInPlaying("FuncHide01") && this
            .UiViewSequence.StopSequenceByKey("FuncHide01"), this.PlaySequence("FuncShow01")) : (this
            .UiViewSequence.HasSequenceNameInPlaying("FuncShow01") && this.UiViewSequence
            .StopSequenceByKey("FuncShow01"), this.PlaySequence("FuncHide01")))
    }
    PushCameraHandle(e, i, t) {
        UiCameraAnimationController_1.UiCameraAnimationController.PushCameraHandle(e, i, !0)
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRacingBetsDiceAnim, this.ZT1), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.OnRacingBetsDangoOrderRefresh, this.zT1), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.OnRacingBetsPushBulletScreen, this.it1), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.OnRacingBetsDungeonDangoRankChange, this.an1),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnActivateUiCameraAnimationHandle, this.mmo)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRacingBetsDiceAnim, this.ZT1), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.OnRacingBetsDangoOrderRefresh, this.zT1), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.OnRacingBetsPushBulletScreen, this.it1), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.OnRacingBetsDungeonDangoRankChange, this.an1),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnActivateUiCameraAnimationHandle, this
                .mmo)
    }
    PopCameraHandle(e, i, t, s) {
        UiCameraAnimationController_1.UiCameraAnimationController.DeepCopyCamera(CameraController_1
                .CameraController.MainModel.FreeCamera.DisplayComponent.CameraActor), CameraController_1
            .CameraController.SetViewTarget(UiCameraAnimationManager_1.UiCameraAnimationManager.UiCamera
                ?.GetCameraActor(), "RacingBetsGamePlayView"), UiCameraAnimationController_1
            .UiCameraAnimationController.PopCameraHandle(e, i, t, s)
    }
    OnBeforeDestroy() {
        UE.GameplayStatics.SetGlobalTimeDilation(GlobalData_1.GlobalData.World, 1)
    }
    async JT1(e, i, t) {
        this.GetText(20)
            .SetText(e.toString()
                .padStart(2, "0")), this.ib1(i), this.GetItem(18)
            .SetUIActive(!0), await this.PlaySequenceAsync("OrderInA", !1, !1, Time_1.Time.TimeDilation), this
            .GetItem(18)
            .SetUIActive(!1), this.aw1(i), t.SetResult(void 0)
    }
    async eb1(e, i) {
        var t = [];
        t.push(this.PlaySequenceAsync("DiceAnim", !1, !1, Time_1.Time.TimeDilation)), t.push(this
                .PlaySequenceAsync("OrderOutA", !1, !1, Time_1.Time.TimeDilation)), await Promise.all(t), i
            .SetResult(void 0)
    }
    async wT1(e) {
        await this.LT1.RefreshRankItemAsync(), e.SetResult(void 0)
    }
}
exports.RacingBetsGamePlayView = RacingBetsGamePlayView;
//# sourceMappingURL=RacingBetsGamePlayView.js.map
