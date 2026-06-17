"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.InfrastructureMainView = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../../Core/Common/CustomPromise"),
    Info_1 = require("../../../../../Core/Common/Info"),
    CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    ResourceSystem_1 = require("../../../../../Core/Resource/ResourceSystem"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiTickViewBase_1 = require("../../../../Ui/Base/UiTickViewBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    UiLayer_1 = require("../../../../Ui/UiLayer"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    ButtonItem_1 = require("../../../Common/Button/ButtonItem"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    MediaPlayer_1 = require("../../../Common/MediaPlayer"),
    InfrastructureController_1 = require("../../InfrastructureController"),
    InfrastructureDefine_1 = require("../../InfrastructureDefine"),
    InfrastructureFireExpPanel_1 = require("./InfrastructureFireExpPanel"),
    InfrastructureMissionPanel_1 = require("./InfrastructureMissionPanel");
class InfrastructureMainView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.dqc = new PopupCaptionItem_1.PopupCaptionItem, this.Xut =
            new InfrastructureMissionPanel_1.InfrastructureMissionPanel, this.Jig =
            new InfrastructureMissionPanel_1.InfrastructureMissionPanel, this.O5m =
            new InfrastructureFireExpPanel_1.InfrastructureFireExpPanel, this.sQm = new ButtonItem_1.ButtonItem,
            this.aQm = new ButtonItem_1.ButtonItem, this.hQm = new ButtonItem_1.ButtonItem, this.Zng = !1, this
            .esg = !1, this.Hea = void 0, this.wNo = void 0, this.hJ = ResourceSystem_1.ResourceSystem
            .InvalidId, this.G5m = () => {
                UiManager_1.UiManager.OpenView("InfrLimitTaskMainView", {
                    OpenSource: 1
                })
            }, this.F5m = () => {
                UiManager_1.UiManager.OpenView("InfrastructureShopMainView", {
                    OpenSource: 1
                })
            }, this.N5m = () => {
                UiManager_1.UiManager.OpenView("InfrArchiveMainView", {
                    OpenSource: 1
                })
            }, this.V5m = e => {
                this.O5m.UpdateExp()
            }, this.j5m = () => {
                UiManager_1.UiManager.OpenView("InfrRoadNetworkMainView")
            }, this.yct = e => {
                "Refresh" !== e && "Completed" !== e || UiManager_1.UiManager.OpenView(
                    "InfrastructureSettleView", this.OpenParam.SettleInfo)
            }, this.rQf = () => {
                this._Qm()
            }, this.oQf = () => {
                this.vHm()
            }, this.Xgg = () => {
                this.Ygg()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIVerticalLayout],
            [2, UE.UIItem],
            [3, UE.UIButtonComponent],
            [4, UE.UIButtonComponent],
            [5, UE.UIButtonComponent],
            [6, UE.UIItem],
            [7, UE.UIText],
            [8, UE.UIText],
            [9, UE.UIItem],
            [10, UE.UIText],
            [11, UE.UISprite],
            [12, UE.UIText],
            [13, UE.UIItem],
            [14, UE.UIText],
            [16, UE.UIButtonComponent],
            [15, UE.UIItem],
            [17, UE.UIItem],
            [18, UE.UIItem],
            [20, UE.UIItem],
            [21, UE.UITexture],
            [22, UE.UIItem]
        ], this.BtnBindInfo = [
            [16, this.j5m]
        ]
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.InfrastructureFireExpAdd, this.V5m),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshGoods, this.rQf), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.InfrastructureActivityTaskDataUpdate, this.oQf),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.UIViewPortSizeChanged, this.Xgg)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.InfrastructureFireExpAdd, this.V5m),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshGoods, this.rQf), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.InfrastructureActivityTaskDataUpdate, this.oQf),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.UIViewPortSizeChanged, this.Xgg)
    }
    async OnBeforeStartAsync() {
        this.wNo = new MediaPlayer_1.MediaPlayer(this.GetTexture(21)), await Promise.all([
            InfrastructureController_1.InfrastructureController.RequestInfrastructureInfoRequest(), this
            .H5m(), this.Zig(), this.e7a(), this.$5m(), this.oQm(), this.nQm(), this.lQm()
        ]), 2 === Info_1.Info.PlatformType && await this.A_g();
        var e = ModelManager_1.ModelManager.InfrastructureModel.FireLevel,
            e = ConfigManager_1.ConfigManager.InfrastructureConfig.GetLevelConfigById(e);
        await Promise.all([this.cQa(), this.wNo.LoadVideoAndPlay(e.VideoName, e.VideoPath, !0)])
    }
    async e7a() {
        await this.dqc.CreateThenShowByActorAsync(this.GetItem(0)
            .GetOwner())
    }
    async H5m() {
        await this.Xut.CreateByActorAsync(this.GetItem(2)
            .GetOwner())
    }
    async Zig() {
        await this.Jig.CreateByActorAsync(this.GetItem(20)
            .GetOwner())
    }
    async $5m() {
        await this.O5m.CreateThenShowByActorAsync(this.GetItem(15)
            .GetOwner())
    }
    async cQa() {
        this.dqc.SetCloseCallBack(() => {
            this.CloseMe()
        }), this.dqc.SetHelpCallBack(() => {
            var e = ConfigManager_1.ConfigManager.InfrastructureConfig.GetHelpIdActivity();
            ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(e)
        }), await this.dqc.SetCurrencyItemList([InfrastructureDefine_1.INFR_BATTLE_MATERIAL_ID,
            InfrastructureDefine_1.INFR_COLLECTION_MATERIAL_ID, InfrastructureDefine_1
            .INFR_QUEST_MATERIAL_ID
        ])
    }
    async oQm() {
        await this.sQm.CreateThenShowByActorAsync(this.GetButton(3)
            .GetOwner()), this.sQm.SetFunction(this.G5m)
    }
    async nQm() {
        await this.aQm.CreateThenShowByActorAsync(this.GetButton(4)
            .GetOwner()), this.aQm.SetFunction(this.F5m)
    }
    async lQm() {
        await this.hQm.CreateThenShowByActorAsync(this.GetButton(5)
            .GetOwner()), this.hQm.SetFunction(this.N5m), this.hQm.SetTextShowState(!1)
    }
    async A_g() {
        const t = new CustomPromise_1.CustomPromise;
        this.X3i();
        var e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("M_VideoTexture");
        this.hJ = ResourceSystem_1.ResourceSystem.LoadAsync(e, UE.MaterialInterface, e => {
            this.GetTexture(21)
                .SetCustomUIMaterial(e), t.SetResult()
        }, 102, this.MemoryTag), await t.Promise
    }
    X3i() {
        this.hJ !== ResourceSystem_1.ResourceSystem.InvalidId && (ResourceSystem_1.ResourceSystem
            .CancelAsyncLoad(this.hJ), this.hJ = ResourceSystem_1.ResourceSystem.InvalidId)
    }
    OnStart() {
        this.tsg(), this.lBf(), this.Q5m(), this.K5m(), this.Jag()
    }
    Ygg() {
        var e = UiLayer_1.UiLayer.UiRootItem.GetWidth(),
            t = UiLayer_1.UiLayer.UiRootItem.GetHeight(),
            i = CommonParamById_1.configCommonParamById.GetIntArrayConfig("InfMainVideoAspect"),
            i = i[0] / i[1],
            r = this.GetTexture(21);
        e / t < i ? (r.SetHeight(t), r.SetWidth(t * i)) : (r.SetHeight(e / i), r.SetWidth(e))
    }
    OnBeforeShow() {
        this.W5m(), this.vHm(), this._Qm(), this.Jag(), (ModelManager_1.ModelManager.InfrastructureModel
            .NeedHighlightTrackedRoad || this.esg) && (this.esg = !1, this.Jig.PlayFocusSequence(),
            ModelManager_1.ModelManager.InfrastructureModel.SetNeedHighlightTrackedRoad(!1)), this.Ygg()
    }
    OnAfterShow() {
        ModelManager_1.ModelManager.InfrastructureModel.CloseLoadingPanel(), this.Zng && (this.Zng = !1,
            ModelManager_1.ModelManager.InfrastructureModel.FireLevel === ConfigManager_1.ConfigManager
            .InfrastructureConfig.GetMaxLevel() ? this.Hea.PlayLevelSequenceByName("Completed") : this.Hea
            .PlayLevelSequenceByName("Refresh"))
    }
    OnBeforeDestroy() {
        this.wNo?.Clear(), this.wNo = void 0, this.X3i()
    }
    tsg() {
        this.Zng = this.OpenParam?.NeedPlayBuildSuccessSeq ?? !1, this.esg = this.OpenParam
            ?.NeedFocusBuildQuest ?? !1
    }
    lBf() {
        this.Hea = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetItem(18)), this.Hea
            .BindSequenceCloseEvent(this.yct)
    }
    W5m() {
        var e = ModelManager_1.ModelManager.InfrastructureModel,
            t = e.FireLevel;
        let i = !0;
        ConfigManager_1.ConfigManager.InfrastructureConfig.GetLevelConfigById(t) && t < ConfigManager_1
            .ConfigManager.InfrastructureConfig.GetMaxLevel() ? (this.Xut.Refresh({
                Index: 0
            }), this.Xut.SetUiActive(!0)) : (this.Xut.SetUiActive(!1), i = !1);
        t = CommonParamById_1.configCommonParamById.GetIntConfig("InfrTeachStageEndQuestId"), t = 3 ===
            ModelManager_1.ModelManager.QuestNewModel.GetQuestState(t);
        let r = !0;
        0 === e.TracedRoadId && 0 === e.RecommendRoadId || !t ? (this.Jig.SetUiActive(!1), r = !1) : (this.Jig
                .Refresh({
                    Index: 1
                }), this.Jig.SetUiActive(!0)), this.GetItem(22)
            .SetUIActive(i || r)
    }
    Q5m() {
        var e = ModelManager_1.ModelManager.InfrastructureModel.FireLevel,
            t = ModelManager_1.ModelManager.InfrastructureModel.FireExp,
            i = ConfigManager_1.ConfigManager.InfrastructureConfig.GetLevelConfigById(e),
            r = ConfigManager_1.ConfigManager.InfrastructureConfig.GetMaxLevel() <= e;
        this.GetItem(9)
            .SetUIActive(!r), this.GetItem(13)
            .SetUIActive(r), this.GetText(10)
            .ShowTextNew(i.Name), r ? (r = new Date(ModelManager_1.ModelManager.InfrastructureModel
                    .FireLevelReachTime * TimeUtil_1.TimeUtil.InverseMillisecond), this.GetText(14)
                .SetText(TimeUtil_1.TimeUtil.DateFormat3(r))) : (r = ConfigManager_1.ConfigManager
                .InfrastructureConfig.GetLevelConfigById(e + 1), e = Math.min(1, (t - i.Exp) / (r.Exp - i.Exp)),
                this.GetText(12)
                .SetText(Math.floor(100 * e) + "%"), this.GetSprite(11)
                .SetFillAmount(e))
    }
    vHm() {
        var e, t = ModelManager_1.ModelManager.InfrastructureModel.GetActivityData();
        t ? (e = t.GetActivityCountDownData())
            .RemainingTime <= 0 ? (this.GetItem(6)
                .SetUIActive(!1), this.GetButton(3)
                .RootUIComp.SetUIActive(!1)) : (t.EndOpenTime <= 0 && this.GetItem(6)
                .SetUIActive(!1), this.GetText(7)
                .SetText(e.CountDownText ?? ""), t = (e = t.GetActivityTaskDataList())
                .filter(e => e.Status === Protocol_1.Aki.Protocol.I$s.Proto_ActivityTaskTaken)
                .length, this.sQm.SetText(t + "/" + e.length), this.sQm.BindRedDot("InfrLimitedTask")) : this
            .GetItem(6)
            .SetUIActive(!1)
    }
    _Qm() {
        var e = ModelManager_1.ModelManager.InfrastructureModel,
            t = e.GetAllShopCurrencyNum();
        this.aQm.SetText(e.MoneyHistorySpent + "/" + t), this.aQm.BindRedDot("InfrShop")
    }
    Jag() {
        this.hQm.BindRedDot("InfrArchive")
    }
    K5m() {
        this.O5m.SetOnClickHelpCb(() => {
            var e = ConfigManager_1.ConfigManager.InfrastructureConfig.GetHelpIdRoadProcess();
            ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(e)
        })
    }
    GetGuideUiItemAndUiItemForShowEx(e) {
        return 0 !== e.length && "Mission" === e[0] && (0 === (e = Number(e[1])) || 1 === e) && (e = (0 === e ?
                this.Xut : this.Jig)
            .GetRootItem()) ? [e, e] : void 0
    }
}
exports.InfrastructureMainView = InfrastructureMainView;
//# sourceMappingURL=InfrastructureMainView.js.map
