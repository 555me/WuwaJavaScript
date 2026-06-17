"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.InfrMaterialsDeliveryInfoPanel = void 0;
const UE = require("ue"),
    CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById"),
    ConditionGroupById_1 = require("../../../../../Core/Define/ConfigQuery/ConditionGroupById"),
    MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    TimeUtil_1 = require("../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    ButtonItem_1 = require("../../../Common/Button/ButtonItem"),
    SkipTaskManager_1 = require("../../../SkipInterface/SkipTaskManager"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    WorldMapController_1 = require("../../../WorldMap/WorldMapController"),
    InfrastructureController_1 = require("../../InfrastructureController"),
    InfrastructureDefine_1 = require("../../InfrastructureDefine"),
    InfrMaterialsDeliveryConsumeItem_1 = require("./InfrMaterialsDeliveryConsumeItem"),
    InfrMaterialsDeliveryEffectItem_1 = require("./InfrMaterialsDeliveryEffectItem"),
    InfrMaterialsDeliveryLockItem_1 = require("./InfrMaterialsDeliveryLockItem");
class InfrMaterialsDeliveryInfoPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.z5m = 0, this.J5m = 0, this.Z5m = Protocol_1.Aki.Protocol.a4m.Proto_Road, this
            .pji = void 0, this.eVm = void 0, this.tVm = new ButtonItem_1.ButtonItem, this.iVm =
            new ButtonItem_1.ButtonItem, this.rVm = new ButtonItem_1.ButtonItem, this.oVm = new ButtonItem_1
            .ButtonItem, this.BZa = new InfrMaterialsDeliveryLockItem_1.InfrMaterialsDeliveryLockItem, this
            .nVm = new InfrMaterialsDeliveryLockItem_1.InfrMaterialsDeliveryLockItem, this.sVm =
            new InfrMaterialsDeliveryLockItem_1.InfrMaterialsDeliveryDoneItem, this.Qyi = new PopupCaptionItem_1
            .PopupCaptionItem, this.aVm = !1, this.hVm = void 0, this.TZm = void 0, this.cVm = () => {
                this.yHm()
            }, this.dVm = () => {
                this.b3f()
            }, this.mVm = () => {
                var t;
                this.Z5m === Protocol_1.Aki.Protocol.a4m.Proto_Road && (this.RVm()
                    .Status === Protocol_1.Aki.Protocol.g4m.Proto_InfrStatusLock ? (t = CommonParamById_1
                        .configCommonParamById.GetIntConfig("InfrTeachStageEndQuestId"), UiManager_1
                        .UiManager.OpenView("QuestView", t)) : UiManager_1.UiManager.OpenView("QuestView",
                        this.yVm()
                        ?.BuildQuest))
            }, this.fVm = () => {
                this.hVm?.()
            }, this.I5t = () => {
                this.TZm?.()
            }, this.gVm = () => {
                this.aVm = !1, this.CVm()
            }, this.pVm = () => {
                this.aVm = !0, this.CVm()
            }, this.bZm = () => {
                this.TZm?.()
            }, this.vVm = () => {}
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UIItem],
            [3, UE.UIText],
            [4, UE.UIButtonComponent],
            [5, UE.UIItem],
            [6, UE.UIText],
            [7, UE.UIItem],
            [8, UE.UIText],
            [9, UE.UIItem],
            [10, UE.UIText],
            [11, UE.UIItem],
            [12, UE.UISprite],
            [13, UE.UISprite],
            [14, UE.UISprite],
            [15, UE.UIText],
            [16, UE.UIItem],
            [17, UE.UIHorizontalLayout],
            [18, UE.UIItem],
            [19, UE.UIText],
            [20, UE.UIVerticalLayout],
            [21, UE.UIItem],
            [22, UE.UIText],
            [23, UE.UIItem],
            [24, UE.UIButtonComponent],
            [25, UE.UIText],
            [26, UE.UIButtonComponent],
            [27, UE.UIText],
            [28, UE.UIItem],
            [29, UE.UITexture],
            [30, UE.UIItem],
            [31, UE.UIItem],
            [32, UE.UIItem],
            [33, UE.UIButtonComponent],
            [34, UE.UIButtonComponent],
            [35, UE.UIButtonComponent],
            [36, UE.UIButtonComponent],
            [37, UE.UIText],
            [38, UE.UIText],
            [39, UE.UIItem],
            [40, UE.UISprite],
            [41, UE.UIText]
        ], this.BtnBindInfo = [
            [4, this.gVm],
            [35, this.pVm],
            [36, this.I5t]
        ]
    }
    yVm() {
        return ConfigManager_1.ConfigManager.InfrastructureConfig.GetRoadConfigById(this.J5m)
    }
    SVm() {
        return ConfigManager_1.ConfigManager.InfrastructureConfig.GetLevelConfigById(ModelManager_1.ModelManager
            .InfrastructureModel.FireLevel)
    }
    MVm() {
        return this.Z5m === Protocol_1.Aki.Protocol.a4m.Proto_Road ? Array.from(this.yVm()
                .Requirement.entries())
            .sort((t, i) => t[0] - i[0]) : Array.from(this.SVm()
                .Requirement.entries())
            .sort((t, i) => t[0] - i[0])
    }
    EVm() {
        var t, i;
        return this.Z5m !== Protocol_1.Aki.Protocol.a4m.Proto_Observatory && (t = this.yVm(), this.RVm()
            .Status === Protocol_1.Aki.Protocol.g4m.Proto_InfrStatusProgress) ? (i = MultiTextLang_1
            .configMultiTextLang.GetLocalTextNew(t.EffectDes[0]), [StringUtils_1.StringUtils.Format(i, t
                .FireExpReward.toString())]) : []
    }
    eBn() {
        return (this.Z5m === Protocol_1.Aki.Protocol.a4m.Proto_Road ? this.yVm() : this.SVm())
            .Name
    }
    IVm() {
        return this.Z5m === Protocol_1.Aki.Protocol.a4m.Proto_Road ? this.RVm()
            .Status === Protocol_1.Aki.Protocol.g4m.Proto_InfrStatusComplete ? this.yVm()
            .BuildDoneDes : this.yVm()
            .Description : this.SVm()
            .StageDescription
    }
    TVm() {
        return this.Z5m === Protocol_1.Aki.Protocol.a4m.Proto_Road ? this.yVm()
            .Length : 0
    }
    bVm() {
        return (this.Z5m === Protocol_1.Aki.Protocol.a4m.Proto_Road ? this.yVm() : this.SVm())
            .InfoPicturePath
    }
    RVm() {
        return ModelManager_1.ModelManager.InfrastructureModel.GetRoadDataByRoadId(this.J5m)
    }
    get wVm() {
        var t = this.MVm();
        const e = ModelManager_1.ModelManager.InventoryModel;
        return t.every(([t, i]) => e.GetItemCountByConfigId(t) >= i)
    }
    async OnBeforeStartAsync() {
        await Promise.all([this.e7a(), this.LVm(), this.PVm(), this.AVm(), this.DVm(), this.UVm(), this.xVm(),
            this.BVm()
        ]), this.kVm(), this.qVm()
    }
    async e7a() {
        await this.Qyi.CreateThenShowByActorAsync(this.GetItem(39)
            .GetOwner()), await this.Qyi.SetCurrencyItemList([InfrastructureDefine_1
            .INFR_BATTLE_MATERIAL_ID, InfrastructureDefine_1.INFR_COLLECTION_MATERIAL_ID,
            InfrastructureDefine_1.INFR_QUEST_MATERIAL_ID
        ])
    }
    kVm() {
        this.pji = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(17), () =>
            new InfrMaterialsDeliveryConsumeItem_1.InfrMaterialsDeliveryConsumeItem)
    }
    qVm() {
        this.eVm = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(20), () =>
            new InfrMaterialsDeliveryEffectItem_1.InfrMaterialsDeliveryEffectItem)
    }
    async LVm() {
        await this.tVm.CreateByActorAsync(this.GetButton(24)
            .GetOwner()), this.tVm.SetFunction(this.cVm)
    }
    async PVm() {
        await this.iVm.CreateByActorAsync(this.GetButton(26)
            .GetOwner()), this.iVm.SetFunction(this.dVm)
    }
    async AVm() {
        await this.rVm.CreateByActorAsync(this.GetButton(33)
            .GetOwner()), this.rVm.SetFunction(this.mVm)
    }
    async DVm() {
        await this.oVm.CreateByActorAsync(this.GetButton(34)
            .GetOwner()), this.oVm.SetFunction(this.fVm)
    }
    async UVm() {
        await this.BZa.CreateByActorAsync(this.GetItem(31)
            .GetOwner())
    }
    async BVm() {
        await this.sVm.CreateByActorAsync(this.GetItem(32)
            .GetOwner())
    }
    async xVm() {
        await this.nVm.CreateByActorAsync(this.GetItem(30)
            .GetOwner()), this.nVm.SetOnClickFunction(this.vVm)
    }
    OnStart() {
        this.Refresh(this.OpenParam)
    }
    Refresh(t) {
        this.Fq(t), this.Z5m === Protocol_1.Aki.Protocol.a4m.Proto_Road && 0 === this.J5m || (this.cQa(), this
            .mGe(), this.CVm(), this.GVm(), this.pB1(), this.SHm(), this.Pke(), this.FVm(), this.NVm())
    }
    Fq(t) {
        this.J5m = t?.RoadId ?? 0, this.Z5m = t?.DeliveryType ?? Protocol_1.Aki.Protocol.a4m.Proto_Road, this
            .z5m = t?.OpenSource ?? 1, this.aVm = !0
    }
    cQa() {
        0 === this.z5m ? (this.Qyi.SetHelpCallBack(() => {
                var t = ConfigManager_1.ConfigManager.InfrastructureConfig.GetHelpIdActivity();
                ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(t)
            }), this.Qyi.SetCloseCallBack(this.bZm)) : this.Qyi.SetUiActive(!1), this.GetButton(36)
            .RootUIComp.SetUIActive(!1)
    }
    mGe() {
        this.GetText(0)
            .ShowTextNew(this.eBn()), this.GetSprite(40)
            .SetUIActive(!1), this.GetText(41)
            .SetUIActive(!1);
        var t, i = ModelManager_1.ModelManager.InfrastructureModel;
        this.Z5m === Protocol_1.Aki.Protocol.a4m.Proto_Road ? (this.GetText(1)
                .SetText(this.TVm() + "m"), this.J5m === i.TracedRoadId ? (this.GetSprite(40)
                    .SetUIActive(!0), t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(
                        "SP_InfrastructureMapMark1"), this.SetSpriteByPath(t, this.GetSprite(40), !1)) : this
                .J5m === i.RecommendRoadId && (this.GetSprite(40)
                    .SetUIActive(!0), t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(
                        "SP_InfrastructureMapMark2"), this.SetSpriteByPath(t, this.GetSprite(40), !1))) : (this
                .GetText(41)
                .SetUIActive(!1), this.GetText(41)
                .ShowTextNew(this.SVm()
                    .Description), this.GetText(1)
                .SetUIActive(!1)), 1 === this.z5m && this.bVm() ? this.SetTextureByPath(this.bVm(), this
                .GetTexture(29)) : this.GetTexture(29)
            .SetUIActive(!1)
    }
    CVm() {
        this.GetText(3)
            .ShowTextNew(this.IVm()), this.GetText(6)
            .ShowTextNew(this.IVm()), this.GetText(8)
            .ShowTextNew(this.IVm()), this.GetText(8)
            .GetRealSize(), this.GetText(8)
            .GetRenderLineNum() > InfrastructureDefine_1.MAX_INFR_MARK_INFO_LINE_NUM ? (this.GetItem(2)
                .SetUIActive(this.aVm), this.GetItem(5)
                .SetUIActive(!1), this.GetItem(7)
                .SetUIActive(!this.aVm)) : (this.GetItem(2)
                .SetUIActive(!1), this.GetItem(5)
                .SetUIActive(!0), this.GetItem(7)
                .SetUIActive(!1))
    }
    GVm() {
        this.Z5m === Protocol_1.Aki.Protocol.a4m.Proto_Road ? this.M8f() : this.E8f()
    }
    M8f() {
        this.GetItem(9)
            .SetUIActive(!0);
        var t = this.yVm(),
            i = this.RVm(),
            e = i?.Status ?? Protocol_1.Aki.Protocol.g4m.Proto_InfrStatusLock,
            r = (this.GetItem(11)
                .SetUIActive(e !== Protocol_1.Aki.Protocol.g4m.Proto_InfrStatusComplete), this.GetText(15)
                .SetUIActive(e === Protocol_1.Aki.Protocol.g4m.Proto_InfrStatusComplete), ConfigManager_1
                .ConfigManager.UiResourceConfig.GetResourceConfig(InfrastructureDefine_1
                    .difficultySpriteResourceId[t.Difficulty])
                .Path),
            r = (this.SetSpriteByPath(r, this.GetSprite(12), !0), this.GetSprite(12)
                .SetUIActive(1 <= t.Difficulty), this.GetSprite(13)
                .SetUIActive(!1), this.GetSprite(14)
                .SetUIActive(!1), new Date((i?.CompleteTime ?? 0) * TimeUtil_1.TimeUtil.InverseMillisecond));
        this.GetText(15)
            .SetText(TimeUtil_1.TimeUtil.DateFormat3(r)), e === Protocol_1.Aki.Protocol.g4m
            .Proto_InfrStatusComplete ? this.GetText(10)
            .ShowTextNew("Build_CompleteTime") : this.GetText(10)
            .ShowTextNew("Build_BuildingDiff")
    }
    E8f() {
        var t;
        ModelManager_1.ModelManager.InfrastructureModel.FireLevel < ConfigManager_1.ConfigManager
            .InfrastructureConfig.GetMaxLevel() ? this.GetItem(9)
            .SetUIActive(!1) : (this.GetText(10)
                .ShowTextNew("Build_CompleteTime"), t = new Date(ModelManager_1.ModelManager.InfrastructureModel
                    .FireLevelReachTime * TimeUtil_1.TimeUtil.InverseMillisecond), this.GetItem(11)
                .SetUIActive(!1), this.GetText(15)
                .SetUIActive(!0), this.GetText(15)
                .SetText(TimeUtil_1.TimeUtil.DateFormat3(t)))
    }
    Pke() {
        var t = this.MVm()
            .sort((t, i) => t[0] - i[0])
            .map(([t, i]) => [{
                ItemId: t,
                IncId: 0
            }, i]);
        this.pji.RefreshByData(t), 0 === t.length ? this.GetItem(16)
            .SetUIActive(!1) : this.Z5m === Protocol_1.Aki.Protocol.a4m.Proto_Road ? (t = this.RVm()
                ?.Status ?? Protocol_1.Aki.Protocol.g4m.Proto_InfrStatusLock, this.GetItem(16)
                .SetUIActive(t === Protocol_1.Aki.Protocol.g4m.Proto_InfrStatusProgress)) : this.GetItem(16)
            .SetUIActive(ModelManager_1.ModelManager.InfrastructureModel.FireLevel < ConfigManager_1
                .ConfigManager.InfrastructureConfig.GetMaxLevel())
    }
    pB1() {
        var t;
        this.Z5m === Protocol_1.Aki.Protocol.a4m.Proto_Observatory || this.RVm()
            .Status !== Protocol_1.Aki.Protocol.g4m.Proto_InfrStatusProgress ? this.GetItem(18)
            .SetUIActive(!1) : (t = this.EVm(), this.GetItem(18)
                .SetUIActive(0 < t.length), this.eVm.RefreshByData(this.EVm()))
    }
    SHm() {
        this.Z5m === Protocol_1.Aki.Protocol.a4m.Proto_Road || ModelManager_1.ModelManager.InfrastructureModel
            .FireLevel >= ConfigManager_1.ConfigManager.InfrastructureConfig.GetMaxLevel() ? this.GetItem(21)
            .SetUIActive(!1) : (this.GetItem(21)
                .SetUIActive(!0), this.GetText(22)
                .ShowTextNew("Observatory_FunctionOpenDesc"))
    }
    FVm() {
        var t;
        this.mGe(), this.GetButton(33)
            .RootUIComp.SetUIActive(!1), this.GetButton(34)
            .RootUIComp.SetUIActive(!1), this.GetButton(26)
            .RootUIComp.SetUIActive(!1), this.GetButton(24)
            .RootUIComp.SetUIActive(!1), this.GetItem(31)
            .SetUIActive(!1), this.GetItem(30)
            .SetUIActive(!1), this.GetItem(32)
            .SetUIActive(!1), this.Z5m === Protocol_1.Aki.Protocol.a4m.Proto_Road ? (t = this.RVm()
                ?.Status ?? Protocol_1.Aki.Protocol.g4m.Proto_InfrStatusLock, this.VVm(t)) : this.jVm(
                ModelManager_1.ModelManager.InfrastructureModel.FireStatus)
    }
    VVm(t) {
        var i;
        t === Protocol_1.Aki.Protocol.g4m.Proto_InfrStatusLock ? (this.GetItem(31)
                .SetUIActive(!0), i = ConditionGroupById_1.configConditionGroupById.GetConfig(this.yVm()
                    .ConditionId), this.BZa.Refresh({
                    LockDescriptionTextId: i.HintText
                }), this.GetButton(33)
                .RootUIComp.SetUIActive(!0)) : t === Protocol_1.Aki.Protocol.g4m.Proto_InfrStatusProgress ? ((
                    0 === this.z5m ? (this.GetButton(24)
                        .RootUIComp.SetUIActive(!this.yVm()
                            .DisableMark), this.GetButton(26)) : this.GetButton(34))
                .RootUIComp.SetUIActive(!0), this.tVm.SetLocalTextNew(ModelManager_1.ModelManager
                    .InfrastructureModel.TracedRoadId === this.J5m ? "BuildRoadNet_RoadButton_2" :
                    "BuildRoadNet_RoadButton_1"), this.wVm ? this.oVm.SetEnableClick(!0) : (this.GetItem(31)
                    .SetUIActive(!0), this.BZa.Refresh({
                        LockDescriptionTextId: "BuildRoad_MaterialShortageTips"
                    }), this.oVm.SetEnableClick(!1))) : this.GetButton(26)
            .RootUIComp.SetUIActive(!0)
    }
    jVm(t) {
        var i = ConfigManager_1.ConfigManager.InfrastructureConfig,
            e = i.GetMaxLevel();
        ModelManager_1.ModelManager.InfrastructureModel.FireLevel >= e ? this.GetButton(26)
            .RootUIComp.SetUIActive(!0) : t === Protocol_1.Aki.Protocol.g4m.Proto_InfrStatusLock ? (this
                .GetItem(31)
                .SetUIActive(!0), e = ConditionGroupById_1.configConditionGroupById.GetConfig(this.SVm()
                    .ConditionId), this.BZa.Refresh({
                    LockDescriptionTextId: e.HintText
                }), this.GetButton(33)
                .RootUIComp.SetUIActive(!0)) : t === Protocol_1.Aki.Protocol.g4m.Proto_InfrStatusProgress ? (
                this.GetButton(26)
                .RootUIComp.SetUIActive(!0), t = (e = ModelManager_1.ModelManager.InfrastructureModel)
                .FireExp >= i.GetLevelConfigById(e.FireLevel + 1)
                .Exp, 1 === this.z5m && this.GetButton(34)
                .RootUIComp.SetUIActive(!0), this.wVm && t ? this.oVm.SetEnableClick(!0) : (this.GetItem(31)
                    .SetUIActive(!0), this.oVm.SetEnableClick(!1), this.BZa.Refresh({
                        LockDescriptionTextId: "BuildRoad_ObserMaterialShortageTips"
                    }))) : this.GetButton(26)
            .RootUIComp.SetUIActive(!0)
    }
    NVm() {
        this.Z5m === Protocol_1.Aki.Protocol.a4m.Proto_Road ? this.GetItem(23)
            .SetUIActive(!1) : (this.GetItem(23)
                .SetUIActive(ModelManager_1.ModelManager.InfrastructureModel.FireLevel >= ConfigManager_1
                    .ConfigManager.InfrastructureConfig.GetMaxLevel()), LguiUtil_1.LguiUtil.SetLocalTextNew(this
                    .GetText(37), "BuildRoad_CompleteDes_1", MultiTextLang_1.configMultiTextLang
                    .GetLocalTextNew(this.eBn()) ?? ""))
    }
    SetClickBtnBuildCb(t) {
        this.hVm = t
    }
    SetClickCaptionCloseBtnCb(t) {
        this.TZm = t
    }
    async yHm() {
        ModelManager_1.ModelManager.InfrastructureModel.TracedRoadId === this.J5m ? (
            await InfrastructureController_1.InfrastructureController
            .RequestInfrManualCancelTraceRoadRequest(), this.FVm()) : (await InfrastructureController_1
            .InfrastructureController.RequestInfrastructureManualSwitchTraceRoad(this.J5m), ModelManager_1
            .ModelManager.InfrastructureModel.TracedRoadId === this.J5m && (0 === this.z5m ? (UiManager_1
                    .UiManager.CloseView("InfrRoadNetworkInfoView"), UiManager_1.UiManager.CloseView(
                        "InfrRoadNetworkMainView"), ModelManager_1.ModelManager.InfrastructureModel
                    .SetNeedHighlightTrackedRoad(!0)) : InfrastructureController_1.InfrastructureController
                .OpenInfrastructureMainView({
                    NeedFocusBuildQuest: !0,
                    NeedPlayBuildSuccessSeq: !1
                })))
    }
    async b3f() {
        var t, i;
        this.Z5m !== Protocol_1.Aki.Protocol.a4m.Proto_Road || this.RVm()
            .Status !== Protocol_1.Aki.Protocol.g4m.Proto_InfrStatusProgress || ModelManager_1.ModelManager
            .InfrastructureModel.TracedRoadId === this.J5m || this.yVm()
            .DisableMark || await InfrastructureController_1.InfrastructureController
            .RequestInfrastructureManualSwitchTraceRoad(this.J5m), this.Z5m === Protocol_1.Aki.Protocol.a4m
            .Proto_Road ? (t = this.yVm(), 3 === ModelManager_1.ModelManager.QuestNewModel.GetQuestState(t
                    .BuildConditionQuestId) ? (i = {
                    MarkType: 43,
                    MarkId: this.yVm()
                        .MarkId
                }, WorldMapController_1.WorldMapController.OpenView(2, !1, i)) : SkipTaskManager_1
                .SkipTaskManager.RunByConfigId(t.JumpId)) : 0 !== this.SVm()
            .JumpId && SkipTaskManager_1.SkipTaskManager.RunByConfigId(this.SVm()
                .JumpId)
    }
}
exports.InfrMaterialsDeliveryInfoPanel = InfrMaterialsDeliveryInfoPanel;
//# sourceMappingURL=InfrMaterialsDeliveryInfoPanel.js.map
