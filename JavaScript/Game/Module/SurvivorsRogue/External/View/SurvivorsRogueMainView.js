"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SurvivorsRogueMainView = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Log_1 = require("../../../../../Core/Common/Log"),
    CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById"),
    Vector2D_1 = require("../../../../../Core/Utils/Math/Vector2D"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiTickViewBase_1 = require("../../../../Ui/Base/UiTickViewBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    UiLayer_1 = require("../../../../Ui/UiLayer"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    LoadAsyncPromise_1 = require("../../../UiComponent/LoadAsyncPromise"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    SurvivorsActivityController_1 = require("../../Activity/SurvivorsActivityController"),
    SurvivorsActivityDefine_1 = require("../../Activity/SurvivorsActivityDefine"),
    SurvivorsFunctionButtonItem_1 = require("../Components/SurvivorsFunctionButtonItem"),
    SurvivorsLevelInfoItem_1 = require("../Components/SurvivorsLevelInfoItem"),
    SurvivorsLevelItem_1 = require("../Components/SurvivorsLevelItem"),
    diffIdToleSpineName = ["Idle1", "Idle2", "Idle3"],
    diffIdUnlockToSpineName = ["None", "Idle1to2", "Idle2to3"],
    CENTER_AREA_HALF_HEIGHT = 100;
class SurvivorsRogueMainView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.ActivityDataBase = void 0, this.ScrollViewComp = void 0, this.CaptionItem =
            void 0, this.ButtonTalentTree = void 0, this.ButtonHandbook = void 0, this.ButtonReward = void 0,
            this.LevelInfoItemMap = new Map, this.LevelItemMap = new Map, this.PGd = void 0, this.AGd = void 0,
            this.PWa = t => {
                this.ActivityDataBase.Id === t && this.WGd()
            }, this.Z9d = () => {
                this.WGd();
                var i = this.ActivityDataBase.GetAllLevelId();
                for (let t = i.length - 1; 0 <= t; t--) {
                    var e = i[t],
                        s = this.ActivityDataBase.GetCurrentLevelInfoByLevelId(e),
                        r = this.LevelItemMap.get(e),
                        h = this.LevelInfoItemMap.get(e);
                    s && h && (r.Refresh(e, s.IsEndlessMode), h.Refresh(s, !1, t))
                }
            }, this.Oli = (t, i) => {
                "SurvivorsWeaponUnlockView" === t && this.ejd()
            }, this.svm = () => {
                this.WGd()
            }, this.rH_ = [], this.tjd = 0, this.ijd = 0, this.Ra_ = .001, this.ScrollContentInitPosY = 0, this
            .ScrollContentLastPosY = 0, this.IsDragging = !1, this.StartElasticMovement = !1, this.pKe = () =>
            this.IsDragging = !0, this.SKe = () => (this.IsDragging = !1, this.StartElasticMovement = !0), this
            .Ga_ = t => {
                var t = t.Y;
                t !== this.Ra_ && (this.Ra_ = t, t = this.ScrollViewComp.ContentUIItem.GetAnchorOffsetY() ?? 0,
                    this.ScrollContentLastPosY = t, this.DGd(t), this.d$_(t), this.UGd(), this
                    .StartElasticMovement) && Math.abs(this.ScrollViewComp.GetVelocity()
                    .Y) < this.YWd && (t = this.DiffAreaUiInfoList[this.CurrentDiff], this
                    .ScrollLevelIdToBottom(t.LowerBoundLevelId, !0), this.StartElasticMovement = !1)
            }, this.zWd = CommonParamById_1.configCommonParamById.GetFloatConfig(
                "SurvivorsRogueChangeAreaDuration"), this.JWd = CommonParamById_1.configCommonParamById
            .GetFloatConfig("SurvivorsRogueAreaBottomScale"), this.ZWd = CommonParamById_1.configCommonParamById
            .GetFloatConfig("SurvivorsRogueBackgroundParallaxFactor"), this.YWd = CommonParamById_1
            .configCommonParamById.GetFloatConfig("SurvivorsRogueAutoAttachVelocityY"), this.Q_t = Vector2D_1
            .Vector2D.Create(), this.FW_ = !0, this.GW_ = !1, this.HW_ = () => {
                this.IsDestroyOrDestroying || this.ScrollTweenerEnd()
            }, this.DiffAreaUiInfoList = [], this.CurrentDiff = -1, this.CurrentUnlockDiff = -1, this.CUu =
            t => {
                t && (t = t.getAnimationName(), -1 !== (t = diffIdUnlockToSpineName.indexOf(t))) && this
                    .GetSpine(22)
                    ?.SetAnimation(0, diffIdToleSpineName[t], !0)
            }, this.BGd = () => {
                UiManager_1.UiManager.OpenView("SurvivorsRogueRewardView", void 0, (t, i) => {
                    t && this.AddChildViewById(i)
                })
            }, this.kGd = () => {
                UiManager_1.UiManager.OpenView("SurvivorsHandbookView")
            }, this.OGd = () => {
                UiManager_1.UiManager.OpenView("SurvivorsTalentTreeView")
            }, this.qGd = () => {
                var t;
                this.IsDragging || this.FW_ && !this.GGd() && (t = this.DiffAreaUiInfoList[this.CurrentDiff +
                    1], this.ScrollLevelIdToBottom(t.LowerBoundLevelId, !0))
            }, this.FGd = () => {
                var t;
                this.IsDragging || this.FW_ && !this.NGd() && (t = this.DiffAreaUiInfoList[this.CurrentDiff -
                    1], this.ScrollLevelIdToBottom(t.LowerBoundLevelId, !0))
            }, this.RNd = t => {
                if (t) {
                    this.PGd = new SurvivorsActivityDefine_1.SurvivorsLevelInfo;
                    for (const i of this.LevelInfoItemMap.values()) i.SetSaveFile(this.PGd)
                }
            }, this.VGd = t => {
                var i = this.ActivityDataBase.IsEndlessMode(t);
                if (this.ActivityDataBase.GetLevelUnlockState(t, i)) {
                    var e, i = ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetSurvivorsLevel(t);
                    if (ModelManager_1.ModelManager.SurvivorsRogueModel.SelectLevelInfo = this.PGd, this.PGd
                        .IsSaveFile) return this.PGd.LevelId !== t ? void ControllerHolder_1.ControllerHolder
                        .ScrollingTipsController.ShowTipsByTextId("SurvivorsEnterHasSaveTips") : (e = {
                            IsExternal: !0,
                            Batch: this.PGd.Batch,
                            MaxBatch: this.PGd.MaxBatch
                        }, void UiManager_1.UiManager.OpenView("SurvivorsRogueExitView", e));
                    this.PGd.LevelId = t, this.PGd.InstId = i.InstId, this.PGd.IsEndless = this.ActivityDataBase
                        .IsEndlessMode(t), UiManager_1.UiManager.OpenView("SurvivorsLevelDetailView")
                } else ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
                    "SurvivorsEnterLockTips")
            }, this.CEd = () => {
                this.CloseMe()
            }, this.jGd = () => {
                var t = ModelManager_1.ModelManager.SurvivorsRogueModel.GetRogueActivityConfig()
                    ?.HelpId;
                t && ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(t)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIScrollViewWithScrollbarComponent],
            [2, UE.UIScrollViewWithScrollbarComponent],
            [3, UE.UIScrollViewWithScrollbarComponent],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIButtonComponent],
            [8, UE.UIButtonComponent],
            [9, UE.UIExtendToggle],
            [10, UE.UIExtendToggle],
            [11, UE.UIExtendToggle],
            [12, UE.UIItem],
            [13, UE.UIItem],
            [14, UE.UIItem],
            [15, UE.UIItem],
            [16, UE.UIItem],
            [17, UE.UIItem],
            [18, UE.UIItem],
            [19, UE.UIItem],
            [20, UE.UIItem],
            [21, UE.UIText],
            [22, UE.SpineSkeletonAnimationComponent],
            [25, UE.UIItem]
        ], this.BtnBindInfo = [
            [7, this.qGd],
            [8, this.FGd]
        ]
    }
    async OnCreateAsync() {
        this.AGd = await this.SAo("UiCurve_AreaMove")
    }
    async OnBeforeStartAsync() {
        var t = ModelManager_1.ModelManager.SurvivorsRogueModel.ActivityData;
        t && (this.ActivityDataBase = t, (t = [])
            .push(this.HGd()), this.CaptionItem = new PopupCaptionItem_1.PopupCaptionItem, t.push(this
                .CaptionItem.CreateThenShowByActorAsync(this.GetItem(0)
                    .GetOwner())), this.CaptionItem.SetCloseCallBack(this.CEd), this.CaptionItem
            .SetHelpCallBack(this.jGd), this.ButtonTalentTree = new SurvivorsFunctionButtonItem_1
            .SurvivorsFunctionButtonItem, t.push(this.ButtonTalentTree.CreateThenShowByActorAsync(this
                .GetItem(4)
                .GetOwner())), this.ButtonTalentTree.SetFunction(this.OGd), this.ButtonHandbook =
            new SurvivorsFunctionButtonItem_1.SurvivorsFunctionButtonItem, t.push(this.ButtonHandbook
                .CreateThenShowByActorAsync(this.GetItem(5)
                    .GetOwner())), this.ButtonHandbook.SetFunction(this.kGd), this.ButtonReward =
            new SurvivorsFunctionButtonItem_1.SurvivorsFunctionButtonItem, t.push(this.ButtonReward
                .CreateThenShowByActorAsync(this.GetItem(6)
                    .GetOwner())), this.ButtonReward.SetFunction(this.BGd), await Promise.all(t), t =
            await ControllerHolder_1.ControllerHolder.SurvivorsRogueController.RequestLastFile()) && (this
            .PGd = t, this.sH_(), this.Jfo(), this.rjd())
    }
    OnStart() {
        this.ScrollViewComp.OnLateUpdate.Bind(() => {
            this.$Gd(), this.ScrollViewComp.OnLateUpdate.Unbind()
        })
    }
    OnBeforeShow() {
        ControllerHolder_1.ControllerHolder.SplashScreenController.FinishCurTask(), this.WGd(), this.iHd(),
            UiLayer_1.UiLayer.SetShowNormalMaskLayer(!0), SurvivorsActivityController_1
            .SurvivorsActivityController.CheckIsActivityClose()
    }
    OnAfterShow() {
        ControllerHolder_1.ControllerHolder.SurvivorsRogueController.TryOpenWeaponUnlockView()
            .then(t => {
                t || this.ejd()
            })
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.SurvivorsInstSettle, this.RNd), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.PWa), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.ActivityCrossDayRefresh, this.Z9d), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.CloseView, this.Oli), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.SurvivorsRogueTalentNodeUpdate, this.svm)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.SurvivorsInstSettle, this.RNd), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.PWa), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.ActivityCrossDayRefresh, this.Z9d), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.CloseView, this.Oli), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.SurvivorsRogueTalentNodeUpdate, this.svm)
    }
    OnBeforeDestroy() {
        this.rH_.length = 0, this.ScrollViewComp.OnScrollValueChange.Unbind(), this.ScrollViewComp
            .OnPointerBeginDragCallBack.Unbind(), this.ScrollViewComp.OnPointerEndDragCallBack.Unbind(), this
            .GetSpine(22)
            ?.AnimationComplete.Remove(this.CUu), this.QW_()
    }
    async SAo(t) {
        t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(t);
        return new LoadAsyncPromise_1.LoadAsyncPromise(t, UE.CurveFloat)
            .Promise
    }
    OnTick(t) {
        for (const i of this.LevelInfoItemMap.values()) i.OnTick(t)
    }
    Jfo() {
        this.ScrollViewComp = this.GetScrollViewWithScrollbar(2), this.ScrollViewComp.ScrollToEaseType = 28,
            this.ScrollViewComp.OnScrollValueChange.Bind(this.Ga_), this.ScrollViewComp
            .OnPointerBeginDragCallBack.Bind(this.pKe), this.ScrollViewComp.OnPointerEndDragCallBack.Bind(this
                .SKe), this.ScrollContentInitPosY = this.ScrollViewComp.ContentUIItem.GetAnchorOffsetY() ?? 0,
            this.ScrollContentLastPosY = this.ScrollContentInitPosY, this.ijd = CENTER_AREA_HALF_HEIGHT, this
            .tjd = this.ScrollViewComp.RootUIComp.GetHeight() / 2
    }
    sH_() {
        var t = this.GetScrollViewWithScrollbar(1)
            .ContentUIItem;
        this.rH_.push({
            Item: t,
            InitPosY: t.GetAnchorOffsetY() ?? 0,
            ParallaxFactor: this.ZWd
        })
    }
    $Gd() {
        var t = this.PGd.LevelId;
        t ? this.ScrollLevelIdToCenter(t) : (t = this.ActivityDataBase.GetFocusLevelId(), this
            .ScrollLevelIdToCenter(t));
        for (const i of this.LevelInfoItemMap.values()) i.SetSaveFile(this.PGd)
    }
    d$_(e) {
        this.rH_.forEach(t => {
            var i = t.InitPosY + (e - this.ScrollContentInitPosY) * t.ParallaxFactor;
            t.Item.SetAnchorOffsetY(Math.max(0, i))
        })
    }
    ScrollLevelIdToBottom(t, i = !0) {
        var e, s = this.LevelItemMap.get(t);
        s && (e = (0, puerts_1.$ref)(new UE.Vector2D(this.ScrollViewComp.ContentUIItem.RelativeLocation)), s = s
                .GetBottomPosItem(), this.ScrollViewComp.StopMovement(), i && this.KGd(), this.ScrollViewComp
                .ScrollToBottom(e, s, i), i && (this.ScrollViewComp.Tweener?.SetDuration(this.zWd), this
                    .ScrollViewComp.Tweener?.SetCurveFloat(this.AGd), this.YW_()), Log_1.Log.CheckDebug()) &&
            Log_1.Log.Debug("SurvivorsRogue", 37, "指定关卡滚动至下方", ["LevelId", t], ["Tween", i])
    }
    ScrollLevelIdToCenter(t) {
        var i = this.LevelItemMap.get(t);
        !i || (i = -i.GetOriginalItem()
            .GetAnchorOffsetY() - this.tjd) <= 0 || (this.Q_t.Reset(), this.Q_t.Y = i, this.ScrollViewComp
            .StopMovement(), this.ScrollViewComp.ContentUIItem.SetAnchorOffset(this.Q_t.ToUeVector2D()),
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("SurvivorsRogue", 37, "指定关卡滚动至中心区域", ["LevelId", t], [
                "PosY", i
            ]))
    }
    KGd() {
        this.FW_ = !1, this.ScrollViewComp.SetRayCastTargetForScrollView(!1), this.XGd(!1), Log_1.Log
            .CheckDebug() && Log_1.Log.Debug("SurvivorsRogue", 37, "ScrollTweenerStart")
    }
    ScrollTweenerEnd() {
        this.FW_ = !0, this.ScrollViewComp.SetRayCastTargetForScrollView(!0), this.XGd(!0), Log_1.Log
            .CheckDebug() && Log_1.Log.Debug("SurvivorsRogue", 37, "ScrollTweenerEnd")
    }
    YW_() {
        this.GW_ || this.ScrollViewComp.Tweener && (this.GW_ = !0, this.ScrollViewComp.Tweener
            .OnCompleteCallBack.Bind(this.HW_))
    }
    QW_() {
        this.GW_ = !1, this.ScrollViewComp.Tweener?.OnCompleteCallBack.Unbind()
    }
    GGd() {
        return 2 === this.CurrentDiff
    }
    NGd() {
        return 0 === this.CurrentDiff
    }
    async HGd() {
        var i = this.ActivityDataBase.GetAllLevelId(),
            e = [],
            s = [18, 17, 16, 15, 14, 13, 12],
            r = this.GetItem(20),
            h = this.GetItem(25),
            o = (r.SetUIActive(!1), h.SetUIActive(!1), this.GetItem(19));
        for (let t = i.length - 1; 0 <= t; t--) {
            var n = i[t],
                a = 0 === ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetSurvivorsLevel(n)
                .LevelInfoType ? r : h,
                v = new SurvivorsLevelInfoItem_1.SurvivorsLevelInfoItem,
                a = LguiUtil_1.LguiUtil.CopyItem(a, o),
                a = (e.push(v.CreateThenShowByActorAsync(a.GetOwner())), a.SetUIActive(!0), this
                    .LevelInfoItemMap.set(n, v), new SurvivorsLevelItem_1.SurvivorsLevelItem),
                v = (a.OnButtonClickedCallback = this.VGd, this.GetItem(s[t]));
            e.push(a.CreateThenShowByActorAsync(v.GetOwner())), this.LevelItemMap.set(n, a)
        }
        await Promise.all(e)
    }
    rjd() {
        var i = ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetSurvivorsActivityConfigByActivityId(this
                .ActivityDataBase.Id)
            .AreaBoundLevelId,
            e = this.ScrollViewComp.RootUIComp.GetHeight() * this.JWd;
        for (let t = 0; t < i.length; t++) {
            var s = i[t],
                r = this.LevelItemMap.get(s)
                .GetOriginalItem(),
                h = r.GetHeight(),
                r = r.GetAnchorOffsetY(),
                s = {
                    Diff: 0 + t,
                    LowerBoundLevelId: s,
                    LowerBoundPosY: r - h + e
                };
            this.DiffAreaUiInfoList.push(s)
        }
        this.CurrentUnlockDiff = this.ActivityDataBase.GetCurrentUnlockDiffId();
        var t = diffIdToleSpineName[this.CurrentUnlockDiff];
        this.GetSpine(22)
            .AnimationComplete.Add(this.CUu), this.GetSpine(22)
            .SetAnimation(0, t, !0)
    }
    UGd() {
        for (var [t, i] of this.LevelItemMap.entries()) {
            i = i.GetRootActor()
                .D_K2_GetActorLocation();
            this.LevelInfoItemMap.get(t)
                .GetRootActor()
                .D_K2_SetActorLocation(i, !1, void 0, !1)
        }
    }
    DGd(i) {
        let e = 0;
        for (let t = 1; t < this.DiffAreaUiInfoList.length; t++) {
            var s = this.DiffAreaUiInfoList[t];
            if (0 < i + s.LowerBoundPosY) break;
            e = s.Diff
        }
        this.CurrentDiff !== e && (this.ojd(this.CurrentDiff)
            .SetToggleState(0), this.CurrentDiff = e, this.njd())
    }
    njd() {
        var t = this.GetText(21);
        let i = "";
        switch (this.CurrentDiff) {
            case 2:
                i = "SurvivorsLevelDifficult_TagName";
                break;
            case 1:
                i = "SurvivorsLevelOrdinary_TagName";
                break;
            case 0:
                i = "SurvivorsLevelSimple_TagName"
        }
        LguiUtil_1.LguiUtil.SetLocalTextNew(t, i), this.ojd(this.CurrentDiff)
            .SetToggleState(1)
    }
    GetNearestCenterLevelId() {
        let t = 0;
        var i, e, s = MathUtils_1.MathUtils.Int32Max,
            r = this.ScrollViewComp.ContentUIItem.GetAnchorOffsetY(),
            h = r - this.ijd,
            o = r + this.ijd;
        for ([i, e] of this.LevelItemMap.entries()) {
            var n = e.GetOriginalItem(),
                n = n.GetHeight() - n.GetAnchorOffsetY() - this.tjd;
            h <= n && n <= o && Math.abs(n - this.tjd) < s && (t = i)
        }
        return t
    }
    ojd(t) {
        switch (t) {
            case 2:
                return this.GetExtendToggle(9);
            case 1:
                return this.GetExtendToggle(10);
            case 0:
                return this.GetExtendToggle(11)
        }
        return this.GetExtendToggle(10)
    }
    XGd(i) {
        this.LevelItemMap.forEach(t => {
            t.SetButtonInteractive(i)
        })
    }
    ejd() {
        let t = !1;
        for (var [i, e] of this.LevelInfoItemMap.entries()) {
            var s = this.ActivityDataBase.TryRemoveLevelNewUnlock(i, !1),
                r = this.ActivityDataBase.TryRemoveLevelNewUnlock(i, !0),
                i = this.ActivityDataBase.TryRemoveLevelNewFinished(i);
            r ? (e.PlaySequenceByName("EndlessOpen"), t = !0) : s ? (e.PlaySequenceByName("Unlock"), t = !0) :
                i && e.PlaySequenceByName("Complete")
        }
        t && this.ActivityDataBase.RefreshActivityRedDot(), this.ActivityDataBase.IsEndlessFirstOpenCheck() &&
            ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
                "SurvivorsLevelSelection_EndlessTips");
        var h = this.ActivityDataBase.GetCurrentUnlockDiffId();
        h > this.CurrentUnlockDiff && (this.CurrentUnlockDiff = h, h = diffIdUnlockToSpineName[this
                .CurrentUnlockDiff], this.GetSpine(22)
            .SetAnimation(0, h, !1)), UiLayer_1.UiLayer.SetShowNormalMaskLayer(!1)
    }
    iHd() {
        let t = this.LevelItemMap.size;
        for (var [i, e] of this.LevelItemMap.entries()) {
            var s = this.ActivityDataBase.GetCurrentLevelInfoByLevelId(i),
                r = this.LevelInfoItemMap.get(i);
            s && (e.Refresh(i, s.IsEndlessMode), r.Refresh(s, !1, t), t--)
        }
    }
    WGd() {
        var t = this.ActivityDataBase.GetFinishedRewardTaskCount()
            .toString(),
            i = this.ActivityDataBase.RewardTaskMap.size.toString(),
            t = (this.ButtonReward.SetDescText("SurvivorsReward", t, i), this.ButtonReward.SetRedDotVisible(this
                    .ActivityDataBase.GetRewardRedDotState()), this.ActivityDataBase.GetAllItemUnlockCount()
                .toString()),
            i = this.ActivityDataBase.GetAllItemCount()
            .toString(),
            t = (this.ButtonHandbook.SetDescText("SurvivorsCollection", t, i), this.ActivityDataBase
                .TalentNodeMap);
        let e = 0;
        for (const s of t.values()) 1 === s.Status && e++;
        i = t.size.toString();
        this.ButtonTalentTree.SetRedDotVisible(this.ActivityDataBase.GetTalentTreeRed()), this.ButtonTalentTree
            .SetDescText("SurvivorsSkillTree", e.toString(), i)
    }
}
exports.SurvivorsRogueMainView = SurvivorsRogueMainView;
//# sourceMappingURL=SurvivorsRogueMainView.js.map
